import re

file_path = r"c:\Users\shopd\OneDrive\Desktop\3.0\New Customar\New Customar\index.html"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace(
    'style="width: 75px !important; height: 26px !important; font-size: 11px; font-weight: bold; border-radius: 4px;',
    'style="width: 130px !important; height: 30px !important; font-size: 12px; font-weight: bold; border-radius: 6px;'
)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
