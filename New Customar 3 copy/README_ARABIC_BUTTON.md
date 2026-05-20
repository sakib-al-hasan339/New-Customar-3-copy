# Arabic Language Switcher Component

একটি সম্পূর্ণ ইংরেজি/আরবি ভাষা সুইচার সিস্টেম যা RTL সাপোর্ট সহ যেকোনো ওয়েবসাইটে ব্যবহার করা যায়।

---

## 📁 ফাইলের বিবরণ

### 1. **arabic-language-switcher.html**
একটি standalone HTML ফাইল যা সম্পূর্ণ সিস্টেম নিয়ে আসে - ডেমোর জন্য পারফেক্ট।

**বৈশিষ্ট্য:**
- স্বয়ংসম্পূর্ণ HTML ফাইল
- অন্তর্নিহিত CSS এবং JavaScript
- ডেমো কন্টেন্ট সহ
- কোন বাহ্যিক ডিপেন্ডেন্সি নেই

### 2. **arabic-language-switcher.js**
মূল জাভাস্ক্রিপ্ট ফাইল যাতে সমস্ত ভাষা পরিচালনা লজিক আছে।

**মূল ফাংশনস:**
- `toggleLanguage()` - ইংরেজি এবং আরবির মধ্যে স্যুইচ করে
- `t(key)` - একটি কীর্র অনুবাদ পায়
- `applyTranslations()` - পৃষ্ঠার সমস্ত উপাদানে অনুবাদ প্রয়োগ করে
- `setLanguage(lang)` - একটি নির্দিষ্ট ভাষা সেট করে
- `addTranslation(lang, key, value)` - নতুন অনুবাদ যোগ করে
- `addTranslations(data)` - একাধিক অনুবাদ যোগ করে

### 3. **arabic-language-switcher.css**
সমস্ত স্টাইল এবং অ্যানিমেশন।

**বৈশিষ্ট্য:**
- সুন্দর স্লাইডিং বাটন অ্যানিমেশন
- লাইট মোড সাপোর্ট
- রেসপন্সিভ ডিজাইন
- অ্যাক্সেসিবিলিটি সাপোর্ট (উচ্চ কনট্রাস্ট, কমানো গতি)

---

## 🚀 ব্যবহার করার উপায়

### **পদ্ধতি ১: Standalone HTML (সহজ)**

সবচেয়ে সহজ উপায় - শুধুমাত্র `arabic-language-switcher.html` ব্যবহার করুন।

```html
<!-- এটি সরাসরি ব্যবহার করুন -->
<iframe src="arabic-language-switcher.html" width="100" height="50"></iframe>

<!-- অথবা এটি খুলুন একটি নতুন উইন্ডোতে -->
<a href="arabic-language-switcher.html" target="_blank">Language Switcher</a>
```

---

### **পদ্ধতি ২: আপনার প্রকল্পে সংহত করুন (সুপারিশকৃত)**

#### ধাপ ১: ফাইল যোগ করুন
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>আপনার সাইট</title>
  
  <!-- CSS যোগ করুন -->
  <link rel="stylesheet" href="arabic-language-switcher.css">
</head>
<body>
  <!-- বাটন যোগ করুন -->
  <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()" aria-label="Toggle Language" title="Switch Language">
    <span class="lang-toggle-track">
      <span class="lang-toggle-thumb">
        <span class="lang-label" id="lang-label-en">EN</span>
        <span class="lang-label" id="lang-label-ar">AR</span>
      </span>
    </span>
  </button>

  <!-- আপনার কন্টেন্ট -->
  <h1 data-i18n="hero_title"></h1>
  <p data-i18n="hero_desc"></p>

  <!-- JavaScript যোগ করুন -->
  <script src="arabic-language-switcher.js"></script>
</body>
</html>
```

#### ধাপ ২: অনুবাদ যোগ করুন
```javascript
// আপনার প্রকল্পে কাস্টম অনুবাদ যোগ করুন
addTranslations({
  en: {
    hero_title: "Welcome to Our Store",
    hero_desc: "Best products at the lowest prices",
  },
  ar: {
    hero_title: "أهلا وسهلا بمتجرنا",
    hero_desc: "أفضل المنتجات بأسعار منخفضة",
  }
});
```

#### ধাপ ৩: HTML চিহ্নিত করুন
```html
<!-- ইংরেজি এবং আরবি উভয় ভাষায় স্বয়ংক্রিয় অনুবাদ হবে -->
<h1 data-i18n="hero_title"></h1>
<p data-i18n="hero_desc"></p>
<input placeholder="Name" data-i18n-ph="form_name">
<button data-i18n="btn_submit">Submit</button>
```

---

## 📋 ডেটা অ্যাট্রিবিউটস

HTML উপাদানগুলিতে ব্যবহার করার জন্য সমর্থিত অ্যাট্রিবিউটস:

| অ্যাট্রিবিউট | উদ্দেশ্য | উদাহরণ |
|---|---|---|
| `data-i18n` | পাঠ্য কন্টেন্ট | `<h1 data-i18n="title"></h1>` |
| `data-i18n-ph` | প্লেসহোল্ডার | `<input data-i18n-ph="form_name">` |
| `data-i18n-value` | ইনপুট মান | `<input data-i18n-value="initial_text">` |
| `data-i18n-title` | টাইটেল অ্যাট্রিবিউট | `<button data-i18n-title="help_text">?</button>` |
| `data-i18n-aria` | aria-label | `<button data-i18n-aria="close_btn">×</button>` |

---

## 🎨 স্টাইলিং কাস্টমাইজ করুন

CSS ভেরিয়েবল দিয়ে সহজেই কাস্টমাইজ করুন:

```css
:root {
  --gold: #c9a84c;           /* প্রধান রঙ */
  --gold-light: #e8d48b;     /* হালকা রঙ */
  --gold-dark: #a07d2e;      /* গাঢ় রঙ */
  --text-primary: #ffffff;   /* প্রধান পাঠ্য */
  --text-secondary: #b0a89e; /* মাধ্যমিক পাঠ্য */
}

body.light-mode {
  --text-primary: #1a1208;
  --text-secondary: #5a5048;
}
```

---

## 🔄 ইভেন্ট শোনুন

ভাষা পরিবর্তন সনাক্ত করুন:

```javascript
window.addEventListener('languageChanged', (event) => {
  console.log('Language changed to:', event.detail.language);
  // আপনার কাস্টম লজিক এখানে
});
```

---

## 💾 LocalStorage

ভাষার পছন্দ স্বয়ংক্রিয়ভাবে সংরক্ষণ হয়:

```javascript
// সংরক্ষিত ভাষা পাওয়া যায়:
let lang = localStorage.getItem('selectedLang');

// ম্যানুয়ালি সেট করুন:
localStorage.setItem('selectedLang', 'ar'); // আরবি
localStorage.setItem('selectedLang', 'en'); // ইংরেজি
```

---

## 🌐 RTL সাপোর্ট

বডিতে `rtl` ক্লাস স্বয়ংক্রিয়ভাবে যুক্ত হয়:

```html
<!-- আরবিতে সক্রিয় হলে: -->
<body class="rtl" dir="rtl">

<!-- ইংরেজিতে: -->
<body dir="ltr">
```

CSS এ RTL স্টাইলিং করুন:

```css
body.rtl {
  direction: rtl;
  text-align: right;
}

body.rtl .sidebar {
  float: right;
  margin-left: 20px;
}
```

---

## 📱 ভাষা-নির্দিষ্ট কন্টেন্ট

শুধুমাত্র একটি নির্দিষ্ট ভাষায় কন্টেন্ট দেখান:

```html
<!-- শুধুমাত্র ইংরেজিতে দেখা যাবে -->
<div class="lang-en">
  <p>This is English only content</p>
</div>

<!-- শুধুমাত্র আরবিতে দেখা যাবে -->
<div class="lang-ar">
  <p>هذا محتوى باللغة العربية فقط</p>
</div>

<!-- Inline এর জন্য: -->
<p>
  <span class="lang-inline-en">English text</span>
  <span class="lang-inline-ar">النص العربي</span>
</p>
```

---

## 🔍 জাভাস্ক্রিপ্ট API

### ফাংশন রেফারেন্স

```javascript
// ভাষা টগল করুন
toggleLanguage();

// একটি অনুবাদ পান
let text = t('hero_title');

// বর্তমান ভাষা পান
let lang = getCurrentLanguage(); // 'en' or 'ar'

// নির্দিষ্ট ভাষা সেট করুন
setLanguage('ar'); // বা 'en'

// নতুন অনুবাদ যোগ করুন
addTranslation('en', 'new_key', 'New Value');
addTranslation('ar', 'new_key', 'قيمة جديدة');

// একাধিক অনুবাদ যোগ করুন
addTranslations({
  en: {
    key1: 'Value 1',
    key2: 'Value 2',
  },
  ar: {
    key1: 'القيمة 1',
    key2: 'القيمة 2',
  }
});

// পৃষ্ঠায় অনুবাদ প্রয়োগ করুন
applyTranslations();
```

---

## 🎯 উদাহরণ: সম্পূর্ণ প্রকল্প

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>আমার দোকান</title>
  <link rel="stylesheet" href="arabic-language-switcher.css">
  <style>
    body {
      font-family: Arial, sans-serif;
      padding: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
    }
    .hero {
      text-align: center;
      margin: 40px 0;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>আমার দোকান</h1>
    <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()">
      <span class="lang-toggle-track">
        <span class="lang-toggle-thumb">
          <span class="lang-label" id="lang-label-en">EN</span>
          <span class="lang-label" id="lang-label-ar">AR</span>
        </span>
      </span>
    </button>
  </div>

  <div class="hero">
    <h2 data-i18n="hero_title"></h2>
    <p data-i18n="hero_desc"></p>
  </div>

  <div>
    <h3 data-i18n="about_title"></h3>
    <p data-i18n="about_desc"></p>
  </div>

  <script src="arabic-language-switcher.js"></script>
  <script>
    // কাস্টম অনুবাদ যোগ করুন
    addTranslations({
      en: {
        hero_title: "Welcome to My Store",
        hero_desc: "Best products at great prices",
        about_title: "About Us",
        about_desc: "We provide quality products for everyone",
      },
      ar: {
        hero_title: "أهلا وسهلا بمتجري",
        hero_desc: "أفضل المنتجات بأسعار رائعة",
        about_title: "من نحن",
        about_desc: "نوفر منتجات عالية الجودة للجميع",
      }
    });
  </script>
</body>
</html>
```

---

## 🌗 লাইট/ডার্ক মোড

CSS ক্লাস ব্যবহার করে লাইট মোড সাপোর্ট করুন:

```javascript
// লাইট মোডে স্যুইচ করুন
document.body.classList.add('light-mode');

// ডার্ক মোডে স্যুইচ করুন
document.body.classList.remove('light-mode');
```

---

## ♿ অ্যাক্সেসিবিলিটি

সিস্টেম সম্পূর্ণ অ্যাক্সেসিবিলিটি সাপোর্ট সহ আসে:

- ✅ Keyboard navigation (Tab, Enter)
- ✅ ARIA labels
- ✅ High contrast mode support
- ✅ Reduced motion support
- ✅ Screen reader friendly

---

## 📝 নোট

1. **LocalStorage**: ব্যবহারকারীর ভাষা পছন্দ `selectedLang` কীতে সংরক্ষিত হয়
2. **Default**: ডিফল্ট ভাষা ইংরেজি
3. **RTL**: আরবি নির্বাচন করলে স্বয়ংক্রিয়ভাবে RTL অ্যাক্টিভ হয়
4. **Mobile**: সম্পূর্ণ রেসপন্সিভ ডিজাইন

---

## 🐛 সমস্যা সমাধান

**অনুবাদ কাজ করছে না?**
- ডেটা-i18n অ্যাট্রিবিউট সঠিক আছে কিনা চেক করুন
- স্ক্রিপ্ট লোড হয়েছে কিনা ব্রাউজার কনসোল দেখুন
- `initLanguage()` কল হয়েছে কিনা নিশ্চিত করুন

**বাটন কাজ করছে না?**
- CSS ফাইল লোড হয়েছে কিনা চেক করুন
- JavaScript কনসোল ত্রুটি দেখুন
- বাটনের ID সঠিক আছে কিনা নিশ্চিত করুন

**RTL কাজ করছে না?**
- `<html dir="rtl">` অ্যাট্রিবিউট স্বয়ংক্রিয়ভাবে যুক্ত হয়
- CSS RTL সাপোর্ট সেট করেছেন কিনা চেক করুন

---

## 📞 সাপোর্ট

যেকোনো প্রশ্ন বা সমস্যার জন্য, নিশ্চিত করুন যে:
1. সমস্ত তিনটি ফাইল সঠিক ফোল্ডারে আছে
2. পাথ সঠিকভাবে সেট করেছেন
3. JavaScript কনসোল কোন ত্রুটি দেখাচ্ছে কিনা চেক করুন

---

## 📄 লাইসেন্স

এই কম্পোনেন্ট অবাধে ব্যবহার এবং সংশোধন করা যায়।

**তৈরি: 2026** | **ভাষা সমর্থন: English & العربية**
