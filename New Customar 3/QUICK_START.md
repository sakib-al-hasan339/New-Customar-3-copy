ট# 🚀 আরবি বাটন - দ্রুত শুরু করুন

আপনার নতুন প্রকল্পে এই আরবি ভাষা সুইচার ৩০ সেকেন্ডে যুক্ত করুন!

---

## ⚡ সবচেয়ে দ্রুত উপায় (১ মিনিট)

### ১. HTML ফাইল ডাউনলোড করুন
শুধুমাত্র এই একটি ফাইল ডাউনলোড করুন এবং ব্যবহার করুন:
```
📄 arabic-language-switcher.html
```

### ২. আপনার HTML এ যুক্ত করুন
```html
<div id="lang-widget">
  <iframe src="arabic-language-switcher.html" 
          width="60" height="40" 
          frameborder="0" 
          style="border: none;">
  </iframe>
</div>
```

**Done!** ✅ বাটনটি এখন কাজ করছে।

---

## 📦 পূর্ণ ইন্টিগ্রেশন (৫ মিনিট)

আরও নিয়ন্ত্রণ এবং কাস্টমাইজেশনের জন্য:+


### ধাপ ১: ফাইল যুক্ত করুন
আপনার প্রকল্পে এই তিনটি ফাইল কপি করুন:
```
📄 arabic-language-switcher.js
📄 arabic-language-switcher.css
```

### ধাপ ২: HTML সেটআপ করুন
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>আপনার সাইট</title>
  
  <!-- CSS লাইন যুক্ত করুন -->
  <link rel="stylesheet" href="arabic-language-switcher.css">
</head>
<body>
  <!-- বাটন যুক্ত করুন (নেভিগেশনে রাখুন) -->
  <nav>
    <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()">
      <span class="lang-toggle-track">
        <span class="lang-toggle-thumb">
          <span class="lang-label" id="lang-label-en">EN</span>
          <span class="lang-label" id="lang-label-ar">AR</span>
        </span>
      </span>
    </button>
  </nav>

  <!-- আপনার কন্টেন্ট -->
  <main>
    <h1 data-i18n="title">English Default Text</h1>
    <p data-i18n="description">Description here...</p>
  </main>

  <!-- Script লাইন যুক্ত করুন -->
  <script src="arabic-language-switcher.js"></script>
</body>
</html>
```

### ধাপ ৩: অনুবাদ যুক্ত করুন
```javascript
// আপনার script ট্যাগের পরে:
<script src="arabic-language-switcher.js"></script>
<script>
  addTranslations({
    en: {
      title: "Welcome to Our Store",
      description: "Best products, best prices",
      btn_shop: "Shop Now",
    },
    ar: {
      title: "أهلا وسهلا بمتجرنا",
      description: "أفضل المنتجات بأفضل الأسعار",
      btn_shop: "تسوق الآن",
    }
  });
</script>
```

**Done!** ✅ সম্পূর্ণ সিস্টেম চলছে।

---

## 🎯 ব্যবহার করার জন্য মূল HTML অ্যাট্রিবিউটস

প্রতিটি উপাদানে এই অ্যাট্রিবিউটস যুক্ত করুন যা অনুবাদ প্রয়োজন:

### টেক্সট কন্টেন্ট
```html
<h1 data-i18n="key_name">English Default</h1>
<p data-i18n="welcome_msg">Welcome message</p>
```

### ফর্ম প্লেসহোল্ডার
```html
<input type="text" data-i18n-ph="form_name" placeholder="Name">
<input type="email" data-i18n-ph="form_email" placeholder="Email">
```

### বাটন লেবেল
```html
<button data-i18n="btn_submit">Submit</button>
<button data-i18n="btn_cancel">Cancel</button>
```

### অন্যান্য অ্যাট্রিবিউটস
```html
<img data-i18n-title="image_description" title="Hover text">
<a data-i18n-aria="link_help" aria-label="Help">?</a>
```

---

## 📝 অনুবাদ ডেটা উদাহরণ

```javascript
addTranslations({
  en: {
    // নেভিগেশন
    nav_home: "Home",
    nav_products: "Products",
    nav_about: "About",
    nav_contact: "Contact",
    
    // হিরো সেকশন
    hero_title: "Welcome to Our Store",
    hero_subtitle: "Best quality products",
    hero_cta: "Shop Now",
    
    // ফর্ম
    form_name: "Full Name",
    form_email: "Email Address",
    form_message: "Your Message",
    form_submit: "Send Message",
    
    // সাধারণ
    loading: "Loading...",
    error: "Error occurred",
    success: "Success!",
  },

  ar: {
    // نافبار
    nav_home: "الرئيسية",
    nav_products: "المنتجات",
    nav_about: "من نحن",
    nav_contact: "اتصل بنا",
    
    // قسم البطل
    hero_title: "أهلا وسهلا بمتجرنا",
    hero_subtitle: "منتجات عالية الجودة",
    hero_cta: "تسوق الآن",
    
    // نموذج
    form_name: "الاسم الكامل",
    form_email: "عنوان البريد الإلكتروني",
    form_message: "رسالتك",
    form_submit: "إرسال الرسالة",
    
    // عام
    loading: "جاري التحميل...",
    error: "حدث خطأ",
    success: "نجح!",
  }
});
```

---

## 🎨 CSS কাস্টমাইজেশন

বাটন রঙ পরিবর্তন করুন:

```css
:root {
  --gold: #FF6B35;           /* নতুন প্রধান রঙ */
  --gold-light: #FFA07A;     /* হালকা রঙ */
  --gold-dark: #CC5500;      /* গাঢ় রঙ */
}
```

---

## 🔗 আপনার প্রকল্পে বাটন স্থাপন করুন

### নেভিগেশনে
```html
<nav class="navbar">
  <div class="navbar-brand">Logo</div>
  <ul class="nav-links">
    <li><a href="#">Home</a></li>
    <li><a href="#">Products</a></li>
  </ul>
  
  <!-- এখানে যুক্ত করুন -->
  <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()">
    <span class="lang-toggle-track">
      <span class="lang-toggle-thumb">
        <span class="lang-label" id="lang-label-en">EN</span>
        <span class="lang-label" id="lang-label-ar">AR</span>
      </span>
    </span>
  </button>
</nav>
```

### হেডারে
```html
<header class="site-header">
  <div class="header-content">
    <h1>My Website</h1>
    <!-- এখানে যুক্ত করুন -->
    <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()">
      <!-- বাটন HTML -->
    </button>
  </div>
</header>
```

### সাইডবারে
```html
<aside class="sidebar">
  <div class="sidebar-menu">
    <!-- মেনু আইটেম -->
  </div>
  
  <!-- এখানে যুক্ত করুন -->
  <div class="language-section">
    <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()">
      <!-- বাটন HTML -->
    </button>
  </div>
</aside>
```

---

## 🧪 পরীক্ষা করুন

এই সহজ স্টেপ দিয়ে পরীক্ষা করুন:

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="arabic-language-switcher.css">
</head>
<body>
  <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()">
    <span class="lang-toggle-track">
      <span class="lang-toggle-thumb">
        <span class="lang-label" id="lang-label-en">EN</span>
        <span class="lang-label" id="lang-label-ar">AR</span>
      </span>
    </span>
  </button>

  <h1 data-i18n="test">Test Heading</h1>

  <script src="arabic-language-switcher.js"></script>
  <script>
    addTranslations({
      en: { test: "English Test" },
      ar: { test: "اختبار عربي" }
    });
  </script>
</body>
</html>
```

বাটন ক্লিক করুন এবং পরীক্ষা করুন! ✅

---

## ❓ সাধারণ প্রশ্ন

### Q: আমার নিজের অনুবাদ কীভাবে যুক্ত করি?
**A:** `addTranslations()` ফাংশন ব্যবহার করুন:
```javascript
addTranslations({
  en: { my_key: "English text" },
  ar: { my_key: "النص العربي" }
});
```

### Q: বাটন রঙ কীভাবে পরিবর্তন করি?
**A:** CSS ভেরিয়েবল পরিবর্তন করুন:
```css
:root { --gold: #your-color; }
```

### Q: ভাষা পছন্দ সংরক্ষণ হয়?
**A:** হ্যাঁ! এটি `localStorage`-এ স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়।

### Q: মোবাইলে কাজ করে?
**A:** হ্যাঁ! এটি সম্পূর্ণ রেসপন্সিভ।

### Q: আমি কি শুধু আরবি ব্যবহার করতে পারি?
**A:** হ্যাঁ! শুধু `setLanguage('ar')` কল করুন।

---

## 📚 সম্পূর্ণ ডকুমেন্টেশন

বিস্তারিত ডকুমেন্টেশনের জন্য `README_ARABIC_BUTTON.md` পড়ুন।

---

## ✨ বৈশিষ্ট্য

✅ সহজ ইন্টিগ্রেশন  
✅ কোন ডিপেন্ডেন্সি নেই  
✅ মোবাইল রেসপন্সিভ  
✅ RTL সাপোর্ট  
✅ LocalStorage সংরক্ষণ  
✅ কাস্টমাইজযোগ্য  
✅ অ্যাক্সেসিবিলিটি সমর্থিত  

---

## 🎉 শেষ হয়েছে!

আপনার সাইট এখন সম্পূর্ণ ইংরেজি/আরবি সাপোর্ট সহ চলছে। 

**যদি কোন সমস্যা হয়, console-এ ত্রুটি দেখুন বা ফাইল পুনরায় চেক করুন।**

---

**Happy Coding! 🚀**
