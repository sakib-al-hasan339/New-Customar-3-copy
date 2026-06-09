# System Architecture: No-Code Visual Web Scraper & Data Migration Dashboard

## 1. Master Plan & System Architecture

### High-Level Architecture Diagram
```text
[ Client / Browser ]
        |
        | (React/Vue Dashboard)
        | 1. Configures Scraper (Visual XPath Selector)
        | 2. Views Iframe (via Reverse Proxy)
        | 3. Submits Scraping Jobs
        v
[ API Gateway / Reverse Proxy (FastAPI) ]
        |-- /proxy -> Strips X-Frame-Options/CORS -> [ Target ERP ]
        |-- /api   -> Core System Backend
        v
[ Backend Service (FastAPI / Python) ]
        |
        |-- Session Manager (AES-256 Cookie Encryption)
        |-- Job Dispatcher (Celery)
        v
[ Redis ] <-- Job Queue & Caching
        v
[ Celery Worker Fleet (Python / Playwright) ]
        |-- Worker 1
        |-- Worker 2
        |-- Worker N
        v
[ Target ERP (AJAX-heavy) ]
```

### Folder Structure
```text
scraper_dashboard/
├── backend/
│   ├── app/
│   │   ├── main.py                # FastAPI entry point
│   │   ├── api/
│   │   │   ├── routes.py          # API Endpoints
│   │   │   └── proxy.py           # Reverse Proxy Logic
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── security.py        # AES-256 Session Crypto
│   │   ├── worker/
│   │   │   ├── celery_app.py      # Celery Configuration
│   │   │   └── tasks.py           # Playwright Scraper Jobs
│   │   ├── scraper/
│   │   │   ├── engine.py          # Playwright Controller
│   │   │   └── dom_analyzer.js    # Client-side XPath Generator
│   │   └── models/
│   │       ├── db_models.py       # SQLAlchemy Models
│   │       └── schemas.py         # Pydantic JSON Schemas
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VisualSelector.tsx
│   │   │   └── ProxyIframe.tsx
│   └── package.json
└── docker-compose.yml
```

### Secure Session Management (AES-256)
Authentication cookies are captured once (either via user input or one-time headful login) and encrypted at rest using AES-256-GCM. During background scraping, the Celery worker decrypts the cookies in memory and injects them into the Playwright `BrowserContext`.

```python
# backend/app/core/security.py
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os
import json

KEY = os.environ.get("AES_SECRET_KEY") # 32 bytes

def encrypt_cookies(cookies_dict: dict) -> bytes:
    aesgcm = AESGCM(KEY.encode())
    nonce = os.urandom(12)
    data = json.dumps(cookies_dict).encode('utf-8')
    return nonce + aesgcm.encrypt(nonce, data, None)

def decrypt_cookies(encrypted_data: bytes) -> dict:
    aesgcm = AESGCM(KEY.encode())
    nonce, ciphertext = encrypted_data[:12], encrypted_data[12:]
    data = aesgcm.decrypt(nonce, ciphertext, None)
    return json.loads(data.decode('utf-8'))
```

## 2. Reverse Proxy & Visual DOM Selector

To allow the dashboard to render the target ERP system for visual selection without running into `X-Frame-Options` or CORS restrictions, a reverse proxy route is implemented in FastAPI.

```python
# backend/app/api/proxy.py
from fastapi import APIRouter, Request
from fastapi.responses import StreamingResponse
import httpx

router = APIRouter()

@router.get("/proxy/{path:path}")
async def reverse_proxy(request: Request, path: str):
    target_url = f"https://target-erp.com/{path}"
    client = httpx.AsyncClient()

    # Forward original headers but bypass restrictions
    headers = dict(request.headers)
    headers.pop("host", None)

    req = client.build_request(request.method, target_url, headers=headers)
    response = await client.send(req, stream=True)

    # Strip security headers restricting iframe embedding
    filtered_headers = {
        k: v for k, v in response.headers.items()
        if k.lower() not in [
            "x-frame-options",
            "content-security-policy",
            "access-control-allow-origin"
        ]
    }
    filtered_headers["access-control-allow-origin"] = "*"

    return StreamingResponse(
        response.aiter_raw(),
        status_code=response.status_code,
        headers=filtered_headers
    )
```

## 3. Stable Selector Algorithm

To prevent fragile CSS selectors from breaking workflows, a JavaScript script is injected into the Iframe. This algorithm calculates a structural XPath based on DOM tree hierarchy, IDs (if static), and index positions.

```javascript
// backend/app/scraper/dom_analyzer.js
function generateStableXPath(element) {
    if (element.id && !/\d+/.test(element.id)) {
        return `//*[@id="${element.id}"]`;
    }
    if (element === document.body) return '/html/body';

    let ix = 0;
    let siblings = element.parentNode.childNodes;
    for (let i = 0; i < siblings.length; i++) {
        let sibling = siblings[i];
        if (sibling === element) {
            return generateStableXPath(element.parentNode) + '/' + element.tagName.toLowerCase() + '[' + (ix + 1) + ']';
        }
        if (sibling.nodeType === 1 && sibling.tagName === element.tagName) {
            ix++;
        }
    }
}

// Injected via Playwright / Iframe postMessage to capture user clicks
document.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    const xpath = generateStableXPath(e.target);
    window.parent.postMessage({ type: 'SELECTOR_CHOSEN', xpath: xpath }, '*');
}, true);
```

## 4. Backend Execution & Job Queue (Celery + Redis)

Celery is used to manage massive batch processing of scraping jobs. Jobs are dispatched to Redis, and Python Celery workers execute the Playwright logic asynchronously to prevent server crashes.

```python
# backend/app/worker/celery_app.py
from celery import Celery

celery_app = Celery(
    "scraper_worker",
    broker="redis://redis:6379/0",
    backend="redis://redis:6379/1"
)
celery_app.conf.task_acks_late = True
celery_app.conf.worker_prefetch_multiplier = 1

# backend/app/worker/tasks.py
from .celery_app import celery_app
from backend.app.scraper.engine import run_playwright_extraction
import asyncio

@celery_app.task(bind=True, max_retries=3)
def process_customer_extraction(self, config_id: int, encrypted_cookies: bytes):
    try:
        # Run asynchronous Playwright logic inside sync Celery worker wrapper
        result = asyncio.run(run_playwright_extraction(config_id, encrypted_cookies))
        return result
    except Exception as exc:
        raise self.retry(exc=exc, countdown=60)
```

## 5. Asynchronous Modal Handling (Playwright)

The core scraping engine handles dynamic AJAX data extraction precisely. Instead of arbitrary timeouts, it intercepts the exact XHR/Fetch API payload response before extracting data from the DOM modal.

```python
# backend/app/scraper/engine.py
from playwright.async_api import async_playwright
from backend.app.core.security import decrypt_cookies

async def run_playwright_extraction(config, encrypted_cookies):
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context()

        # Inject Decrypted Secure Sessions
        cookies = decrypt_cookies(encrypted_cookies)
        await context.add_cookies(cookies)

        page = await context.new_page()
        await page.goto("https://target-erp.com/customers")

        extracted_data = []

        # Assume we are iterating through rows of customers/invoices
        # Trigger the Modal opening
        async with page.expect_response(lambda response: "api/v1/measurements" in response.url and response.status == 200) as response_info:
            await page.locator("//table/tbody/tr[1]/td[5]/button").click() # Click 'View Measurements'

        # Ensure DOM reflects the AJAX data
        modal_xpath = "//div[contains(@class, 'modal-measurements')]"
        await page.wait_for_selector(modal_xpath, state="visible")

        # Extract data
        measurement_data = await page.locator(f"{modal_xpath}//span[@class='measure-val']").inner_text()

        await browser.close()
        return {"measurements": measurement_data}
```

## 6. Database & JSON Schema

### SQLAlchemy Database Schema
Used to store user-defined workflows, target configurations, and encrypted session data.

```python
# backend/app/models/db_models.py
from sqlalchemy import Column, Integer, String, LargeBinary, JSON
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class ScrapingWorkflow(Base):
    __tablename__ = "scraping_workflows"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    target_url = Column(String)
    encrypted_session = Column(LargeBinary) # AES-256 encrypted cookies
    extraction_rules = Column(JSON) # Stores the XPaths
```

### Output Nested JSON Schema
The final generated payload maintains strict relational integrity for the migration dashboard.

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "TailoringERPMigrationPayload",
  "type": "array",
  "items": {
    "type": "object",
    "properties": {
      "customer_id": { "type": "string" },
      "customer_name": { "type": "string" },
      "contact": { "type": "string" },
      "invoices": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "invoice_id": { "type": "string" },
            "date": { "type": "string", "format": "date" },
            "amount": { "type": "number" },
            "status": { "type": "string" },
            "measurements": {
              "type": "object",
              "properties": {
                "neck": { "type": "number" },
                "chest": { "type": "number" },
                "waist": { "type": "number" },
                "sleeve": { "type": "number" },
                "inseam": { "type": "number" }
              },
              "required": ["chest", "waist"]
            }
          },
          "required": ["invoice_id", "measurements"]
        }
      }
    },
    "required": ["customer_id", "invoices"]
  }
}
```
