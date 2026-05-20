/**
 * Arabic Language Switcher Component
 * ===================================
 * 
 * A reusable language switching system for English/Arabic with RTL support
 * 
 * USAGE:
 * ------
 * 1. Include this script in your HTML file
 * 2. Add the button HTML:
 *    <button class="lang-toggle-btn" id="lang-toggle" onclick="toggleLanguage()" aria-label="Toggle Language">
 *      <span class="lang-toggle-track">
 *        <span class="lang-toggle-thumb">
 *          <span class="lang-label" id="lang-label-en">EN</span>
 *          <span class="lang-label" id="lang-label-ar">AR</span>
 *        </span>
 *      </span>
 *    </button>
 * 3. Mark your content with data-i18n attributes:
 *    <h1 data-i18n="hero_title"></h1>
 *    <p data-i18n="hero_desc"></p>
 *    <input placeholder="Name" data-i18n-ph="form_name">
 * 4. Update the translations object below with your content
 * 5. Call initLanguage() when page is ready
 */

// ============ TRANSLATIONS DATA ============
// Add your translations here
const translations = {
  en: {
    // Brand & Site
    brand_title: "Tailor ERP",
    brand_subtitle: "Premium Redesign",
    site_name: "AL-INJAZZ",

    // Navigation
    nav_home: "Home",
    nav_new_measurement: "New Measurement",
    nav_all_measurements: "All Measurements",
    nav_daily_deliveries: "Daily Deliveries",
    nav_daily_expenses: "Daily Expenses",
    nav_stock: "Stock",
    nav_receivable: "Receivable",
    nav_payable: "Payable",
    nav_employees: "Employees",
    nav_sales_report: "Sales Report",
    nav_workshop: "Workshop/Production",
    nav_payroll: "Payroll",
    nav_delivery: "Delivery",
    nav_site_settings: "Site Settings",
    nav_tracking: "Live Tracking",
    nav_backup: "Backup",

    // Status Tabs
    status_invoice: "Stitching Invoice",
    status_not_printed: "Not Printed",
    status_confirm_cut: "Confirm Cut",
    status_delivery: "Delivery",

    // Search
    search_placeholder: "Search customer, serial or mobile...",

    // Home Page
    home_welcome: "Welcome",
    home_todays_deliveries: "Today's Deliveries",
    home_expenses_sales: "Expenses & Sales",
    home_recent_measurements: "Recent Measurements",
    home_pending_deliveries: "Pending Deliveries Today",

    // Professional Tailoring Form - Headers
    form_title: "Professional Tailoring Form",
    form_customer_info: "Customer Information",
    form_design_details: "Design Details",
    form_measurements: "Measurements",

    // Customer Info Labels
    label_serial_no: "Serial No",
    label_name: "Name",
    label_mobile: "Mobile No",
    label_booking: "Booking",
    label_delivery: "Delivery",
    label_design: "Design",
    label_type: "Type",
    label_fabric: "Fabric",
    label_price_per_piece: "Price per Piece",
    label_total_pieces: "Total Pieces",
    label_total_amount: "Total Amount",
    label_advance: "Advance",
    label_due_amount: "Due Amount",
    label_sleeve: "Sleeve",
    label_shoulder_to_sleeve: "Shoulder to Sleeve",
    label_collar_size: "Collar Size",
    label_shoulder: "Shoulder",
    label_back_length: "Back Length",
    label_front_length: "Front Length",
    label_chest: "Chest",
    label_waist: "Waist",
    label_hip: "Hip",
    label_cuff: "Cuff",
    label_armpit: "Armpit",
    label_tailor_note: "Tailor Note",

    // Additional Tailoring Measurements
    label_front: "Front",
    label_back: "Back",
    label_mohra: "Mohra",
    label_middle: "Middle",
    label_rest: "Rest",
    label_khabna: "Khabna",
    label_bottom_width: "Bottom width",
    label_chest_up: "Chest up",
    label_chest_down: "Chest down",
    label_wasa: "Wasa",
    label_down: "Down",
    label_pocket_length: "Pocket length",

    // Image Upload Labels
    label_front_image: "Front Image",
    label_back_image: "Back Image",
    label_shoulder_image: "Shoulder Image",
    label_sleeve_image: "Sleeve Image",
    label_mohra_image: "Mohra Image",
    label_middle_image: "Middle Image",
    label_bottom_width_image: "Bottom Width Image",
    label_chest_up_image: "Chest Up Image",
    label_chest_down_image: "Chest Down Image",
    label_wasa_image: "Wasa Image",
    label_hip_image: "Hip Image",
    label_down_image: "Down Image",
    label_bottom_length_image: "Bottom Length Image",
    label_collar_size_image: "Collar Size Image",
    label_takhalis_image: "Takhalis Image",
    label_side_jeb_image: "Side Jeb Image",
    label_rest_image: "Rest Image",
    label_pocket_length_image: "Pocket Length Image",
    label_khayat_name_image: "Khayat Name Image",

    // Options
    opt_select_design: "Select Design",
    opt_select_type: "Select Type",

    // Form
    form_name: "Full Name",
    form_email: "Email Address",
    form_phone: "Phone Number",
    form_submit: "Submit",

    // Measurement Labels
    measurement_length: "LENGTH",
    measurement_sleeve: "SLEEVE",

    // Tailoring Form - Additional Labels
    label_takhalis: "Takhalis",
    label_side_jeb: "Side Jeb",
    label_note: "Note",
    label_tailor_note_placeholder: "Write note...",

    // Buttons
    btn_save_form: "SAVE FORM",
    btn_save_print: "SAVE & PRINT",
    btn_print_only: "PRINT ONLY",
    btn_whatsapp: "WhatsApp",
    btn_invoice: "Invoice",
    btn_print: "Print",
    btn_load: "Load",
    btn_search: "Search",
    btn_delete: "Delete",
    btn_edit: "Edit",
    btn_download: "Download",
    btn_upload: "Upload",
    btn_cancel: "Cancel",
    btn_confirm: "Confirm",

    // Page Headers
    page_all_measurements: "All measurements",
    page_daily_deliveries: "Daily deliveries",
    page_daily_expenses: "Daily expenses",
    page_stock: "Stock management",
    page_receivable: "Receivable",
    page_payable: "Payable",
    page_employees: "Employees",
    page_sales_report: "Sales Report",
    page_production: "Production",
    page_payroll: "Payroll",
    page_settings: "Settings",
    page_calendar: "Calendar",
    page_backup: "Backup / Restore",

    // Search & Filter
    search_name_mobile_serial: "Search name/mobile/serial",
    search_placeholder: "Search customer, serial or mobile...",

    // Placeholders
    ph_write_text: "Write Text",
    ph_select_design: "Select Design",

    // Sidebar Design Selectors
    sidebar_select_design: "Select Design",
    sidebar_collar_text: "Write Text",
    sidebar_sleeve_text: "Write Text",
    sidebar_patti_text: "Write Text",
    sidebar_pocket_text: "Write Text",

    // Sales Report & Analytics Page
    sales_title: "Sales Report & Analytics",
    sales_filter_today: "Today",
    sales_filter_week: "Week",
    sales_filter_month: "Month",
    sales_filter_year: "Year",
    sales_total_income: "Total Income",
    sales_total_expense: "Total Expense",
    sales_net_cash: "Net Cash",
    sales_deliveries: "Deliveries",
    sales_revenue_trends: "Revenue Trends",
    sales_monthly_analysis: "Monthly income analysis",
    sales_income_label: "INCOME",
    sales_expense_label: "EXPENSE",
    sales_net_label: "NET",
    sales_calc: "Calc",
    sales_order_distribution: "Order Distribution",
    sales_orders_by_category: "Orders by category",
    sales_report: "Report",
    sales_year_deliveries: "YEAR DELIVERIES",

    // Employees Section
    page_employees_title: "Employees (Production & Payments)",
    label_emp_name: "Name",
    label_emp_mobile: "Mobile",
    label_emp_rate: "Rate per piece",
    label_emp_role: "Position (Role)",
    role_cutter: "Cutting (Cutter)",
    role_tailor: "Tailor (Tailor)",
    role_master: "Zerar Arabi (Master)",
    btn_add_employee: "Add employee",
    page_emp_list: "Employee list",
    page_add_production: "Add Production",
    label_emp_select: "Employee",
    label_emp_pieces: "Pieces",
    label_emp_date: "Date",
    btn_add_production: "Add Production",
    page_add_payment: "Add Payment",
    label_emp_amount: "Amount",
    label_emp_note: "Note",
    btn_add_payment: "Add Payment",
    placeholder_emp_note: "Payment note",

    // Production Section
    page_production_floor: "Production Floor",
    btn_use_camera: "Use Camera",
    label_scan_order: "Scan or Enter Order Serial",
    placeholder_scan: "Scan QR Code or Type Serial...",
    text_press_enter: "Press Enter after typing serial",

    // Payroll Section
    page_payroll_history: "Employee Payroll & Work History",
    label_select_employee: "Select Employee",
    placeholder_select_emp: "Select Employee...",
    label_total_earnings: "Total Earnings",
    label_paid_amount: "Paid Amount",
    label_balance_due: "Balance Due",
    label_total_pieces_payroll: "Total Pieces",
  },

  ar: {
    // Brand & Site
    brand_title: "نظام الخياطة",
    brand_subtitle: "إعادة تصميم متميزة",
    site_name: "الإنجاز",

    // Navigation
    nav_home: "الرئيسية",
    nav_new_measurement: "قياس جديد",
    nav_all_measurements: "جميع القياسات",
    nav_daily_deliveries: "التسليمات اليومية",
    nav_daily_expenses: "المصاريف اليومية",
    nav_stock: "المخزون",
    nav_receivable: "المستحقات",
    nav_payable: "الالتزامات",
    nav_employees: "الموظفون",
    nav_sales_report: "تقرير المبيعات",
    nav_workshop: "ورشة العمل/الإنتاج",
    nav_payroll: "الرواتب",
    nav_delivery: "التسليم",
    nav_site_settings: "إعدادات الموقع",
    nav_tracking: "التتبع المباشر",
    nav_backup: "النسخ الاحتياطي",

    // Status Tabs
    status_invoice: "فاتورة الخياطة",
    status_not_printed: "لم تتم الطباعة",
    status_confirm_cut: "تأكيد القص",
    status_delivery: "التسليم",

    // Search
    search_placeholder: "ابحث عن عميل أو رقم تسلسلي أو رقم جوال...",

    // Home Page
    home_welcome: "أهلا وسهلا",
    home_todays_deliveries: "تسليمات اليوم",
    home_expenses_sales: "المصاريف والمبيعات",
    home_recent_measurements: "القياسات الأخيرة",
    home_pending_deliveries: "التسليمات المعلقة اليوم",

    // Professional Tailoring Form - Headers
    form_title: "نموذج الخياطة المحترف",
    form_customer_info: "معلومات العميل",
    form_design_details: "تفاصيل التصميم",
    form_measurements: "القياسات",

    // Customer Info Labels
    label_serial_no: "الرقم التسلسلي",
    label_name: "الاسم",
    label_mobile: "رقم الجوال",
    label_booking: "تاريخ الحجز",
    label_delivery: "تاريخ التسليم",
    label_design: "التصميم",
    label_type: "النوع",
    label_fabric: "النسيج",
    label_price_per_piece: "السعر للقطعة",
    label_total_pieces: "إجمالي القطع",
    label_total_amount: "المبلغ الإجمالي",
    label_advance: "المقدم",
    label_due_amount: "المبلغ المستحق",
    label_sleeve: "الكم",
    label_shoulder_to_sleeve: "من الكتف إلى الكم",
    label_collar_size: "مقاس الياقة",
    label_shoulder: "الكتف",
    label_back_length: "طول الظهر",
    label_front_length: "طول الأمام",
    label_chest: "الصدر",
    label_waist: "الخصر",
    label_hip: "الورك",
    label_cuff: "الرسغ",
    label_armpit: "تحت الإبط",
    label_tailor_note: "ملاحظة الخياط",

    // Additional Tailoring Measurements
    label_front: "الأمام",
    label_back: "الخلف",
    label_mohra: "مهرة",
    label_middle: "وسط",
    label_rest: "باقي",
    label_khabna: "خبنة",
    label_bottom_width: "عرض القاع",
    label_chest_up: "الصدر العلوي",
    label_chest_down: "الصدر السفلي",
    label_wasa: "وسع",
    label_down: "نزول",
    label_pocket_length: "طول الجيب",

    // Image Upload Labels
    label_front_image: "صورة الأمام",
    label_back_image: "صورة الخلف",
    label_shoulder_image: "صورة الكتف",
    label_sleeve_image: "صورة الكم",
    label_mohra_image: "صورة المهرة",
    label_middle_image: "صورة الوسط",
    label_bottom_width_image: "صورة عرض القاع",
    label_chest_up_image: "صورة الصدر العلوي",
    label_chest_down_image: "صورة الصدر السفلي",
    label_wasa_image: "صورة الوسع",
    label_hip_image: "صورة الورك",
    label_down_image: "صورة الأسفل",
    label_bottom_length_image: "صورة طول القاع",
    label_collar_size_image: "صورة مقاس الياقة",
    label_takhalis_image: "صورة التخليص",
    label_side_jeb_image: "صورة الجيب الجانبي",
    label_rest_image: "صورة الباقي",
    label_pocket_length_image: "صورة طول الجيب",
    label_khayat_name_image: "صورة اسم الخياط",

    // Options
    opt_select_design: "اختر التصميم",
    opt_select_type: "اختر النوع",

    // Form
    form_name: "الاسم الكامل",
    form_email: "عنوان البريد الإلكتروني",
    form_phone: "رقم الهاتف",
    form_submit: "إرسال",

    // Measurement Labels
    measurement_length: "الطول",
    measurement_sleeve: "الكم",

    // Tailoring Form - Additional Labels
    label_takhalis: "تخليص",
    label_side_jeb: "جيب جانبي",
    label_note: "ملاحظة",
    label_tailor_note_placeholder: "اكتب ملاحظة...",

    // Buttons
    btn_save_form: "حفظ النموذج",
    btn_save_print: "حفظ وطباعة",
    btn_print_only: "طباعة فقط",
    btn_whatsapp: "واتساب",
    btn_invoice: "فاتورة",
    btn_print: "طباعة",
    btn_load: "تحميل",
    btn_search: "بحث",
    btn_delete: "حذف",
    btn_edit: "تعديل",
    btn_download: "تحميل",
    btn_upload: "رفع",
    btn_cancel: "إلغاء",
    btn_confirm: "تأكيد",

    // Page Headers
    page_all_measurements: "جميع القياسات",
    page_daily_deliveries: "التسليمات اليومية",
    page_daily_expenses: "المصاريف اليومية",
    page_stock: "إدارة المخزون",
    page_receivable: "المستحقات",
    page_payable: "الالتزامات",
    page_employees: "الموظفون",
    page_sales_report: "تقرير المبيعات",
    page_production: "الإنتاج",
    page_payroll: "الرواتب",
    page_settings: "الإعدادات",
    page_calendar: "التقويم",
    page_backup: "النسخ الاحتياطي / الاستعادة",

    // Search & Filter
    search_name_mobile_serial: "ابحث عن الاسم/الجوال/الرقم التسلسلي",
    search_placeholder: "ابحث عن عميل أو رقم تسلسلي أو رقم جوال...",

    // Placeholders
    ph_write_text: "اكتب النص",
    ph_select_design: "اختر التصميم",

    // Sidebar Design Selectors
    sidebar_select_design: "اختر التصميم",
    sidebar_collar_text: "اكتب النص",
    sidebar_sleeve_text: "اكتب النص",
    sidebar_patti_text: "اكتب النص",
    sidebar_pocket_text: "اكتب النص",

    // Sales Report & Analytics Page
    sales_title: "تقرير المبيعات والتحليلات",
    sales_filter_today: "اليوم",
    sales_filter_week: "هذا الأسبوع",
    sales_filter_month: "هذا الشهر",
    sales_filter_year: "هذا العام",
    sales_total_income: "إجمالي الدخل",
    sales_total_expense: "إجمالي النفقات",
    sales_net_cash: "صافي النقد",
    sales_deliveries: "التسليمات",
    sales_revenue_trends: "اتجاهات الإيرادات",
    sales_monthly_analysis: "تحليل الدخل الشهري",
    sales_income_label: "الدخل",
    sales_expense_label: "النفقات",
    sales_net_label: "صافي",
    sales_calc: "حساب",
    sales_order_distribution: "توزيع الطلبات",
    sales_orders_by_category: "الطلبات حسب الفئة",
    sales_report: "تقرير",
    sales_year_deliveries: "تسليمات السنة",

    // Employees Section
    page_employees_title: "الموظفون (الإنتاج والدفع)",
    label_emp_name: "الاسم",
    label_emp_mobile: "رقم الجوال",
    label_emp_rate: "السعر لكل قطعة",
    label_emp_role: "المنصب (الدور)",
    role_cutter: "قص (حائك)",
    role_tailor: "خياط (خياط)",
    role_master: "زرار عربي (رئيس)",
    btn_add_employee: "إضافة موظف",
    page_emp_list: "قائمة الموظفين",
    page_add_production: "إضافة إنتاج",
    label_emp_select: "الموظف",
    label_emp_pieces: "القطع",
    label_emp_date: "التاريخ",
    btn_add_production: "إضافة الإنتاج",
    page_add_payment: "إضافة دفع",
    label_emp_amount: "المبلغ",
    label_emp_note: "ملاحظة",
    btn_add_payment: "إضافة الدفع",
    placeholder_emp_note: "ملاحظة الدفع",

    // Production Section
    page_production_floor: "أرضية الإنتاج",
    btn_use_camera: "استخدام الكاميرا",
    label_scan_order: "مسح أو إدخال سلسلة الطلب",
    placeholder_scan: "مسح رمز الاستجابة السريعة أو اكتب السلسلة...",
    text_press_enter: "اضغط على Enter بعد كتابة السلسلة",

    // Payroll Section
    page_payroll_history: "الموظف الرواتب وسجل العمل",
    label_select_employee: "اختر الموظف",
    placeholder_select_emp: "اختر موظف...",
    label_total_earnings: "إجمالي الأرباح",
    label_paid_amount: "المبلغ المدفوع",
    label_balance_due: "الرصيد المستحق",
    label_total_pieces_payroll: "إجمالي القطع",
  }
};

// ============ LANGUAGE STATE ============
let currentLang = localStorage.getItem('selectedLang') || 'en';

// ============ LANGUAGE FUNCTIONS ============

/**
 * Toggle between English and Arabic languages
 * - Updates HTML direction and language attributes
 * - Applies all translations
 * - Saves preference to localStorage
 */
function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem('selectedLang', currentLang);

  // Update HTML attributes for RTL/LTR
  document.body.classList.toggle('rtl', currentLang === 'ar');
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  // Apply translations to page
  applyTranslations();

  // Trigger custom event for any additional processing
  window.dispatchEvent(new CustomEvent('languageChanged', {
    detail: { language: currentLang }
  }));
}

/**
 * Get translation for a key
 * @param {string} key - The translation key
 * @returns {string} - The translated text, or key if not found
 */
function t(key) {
  return translations[currentLang][key] || key;
}

/**
 * Apply translations to all elements with i18n attributes
 * Supports:
 * - data-i18n: for text content
 * - data-i18n-ph: for placeholder attributes
 * - data-i18n-value: for input values
 * - data-i18n-title: for title attributes
 * - data-i18n-aria: for aria-label attributes
 */
function applyTranslations() {
  // Translate text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = t(key);
  });

  // Translate option elements
  document.querySelectorAll('option[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    el.placeholder = t(key);
  });

  // Translate input values
  document.querySelectorAll('[data-i18n-value]').forEach(el => {
    const key = el.getAttribute('data-i18n-value');
    el.value = t(key);
  });

  // Translate titles
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    el.title = t(key);
  });

  // Translate aria labels
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    el.setAttribute('aria-label', t(key));
  });

  // Handle currency symbol - SAR Riyal
  if (currentLang === 'ar') {
    // Replace currency symbols with Riyal symbol
    document.querySelectorAll('input[type="number"]').forEach(el => {
      const parentLabel = el.closest('[class*="group"]')?.querySelector('label');
      if (parentLabel && (parentLabel.textContent.includes('Amount') || parentLabel.getAttribute('data-i18n').includes('amount') || parentLabel.getAttribute('data-i18n').includes('price'))) {
        if (el.dataset.currencyFormat !== 'true') {
          el.dataset.currencyFormat = 'true';
          el.style.direction = 'rtl';
          el.style.textAlign = 'right';
        }
      }
    });
  } else {
    // Reset currency formatting for English
    document.querySelectorAll('input[type="number"]').forEach(el => {
      if (el.dataset.currencyFormat === 'true') {
        delete el.dataset.currencyFormat;
        el.style.direction = 'ltr';
        el.style.textAlign = 'left';
      }
    });
  }
}

/**
 * Initialize language system on page load
 * Sets up RTL if needed and applies initial translations
 */
function initLanguage() {
  // Set initial RTL if Arabic
  if (currentLang === 'ar') {
    document.body.classList.add('rtl');
    document.documentElement.dir = 'rtl';
  } else {
    document.body.classList.remove('rtl');
    document.documentElement.dir = 'ltr';
  }

  document.documentElement.lang = currentLang;

  // Apply initial translations
  applyTranslations();

  console.log(`Language initialized: ${currentLang}`);
}

/**
 * Add a new translation or update existing one
 * @param {string} lang - 'en' or 'ar'
 * @param {string} key - Translation key
 * @param {string} value - Translation value
 */
function addTranslation(lang, key, value) {
  if (!translations[lang]) {
    translations[lang] = {};
  }
  translations[lang][key] = value;
}

/**
 * Add multiple translations at once
 * @param {object} data - { en: {...}, ar: {...} }
 */
function addTranslations(data) {
  if (data.en) {
    translations.en = { ...translations.en, ...data.en };
  }
  if (data.ar) {
    translations.ar = { ...translations.ar, ...data.ar };
  }
}

/**
 * Get current language
 * @returns {string} - 'en' or 'ar'
 */
function getCurrentLanguage() {
  return currentLang;
}

/**
 * Set language without toggle
 * @param {string} lang - 'en' or 'ar'
 */
function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'ar') {
    console.error('Language must be either "en" or "ar"');
    return;
  }

  currentLang = lang;
  localStorage.setItem('selectedLang', currentLang);

  document.body.classList.toggle('rtl', currentLang === 'ar');
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  applyTranslations();
}

// ============ AUTO INITIALIZATION ============
// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLanguage);
} else {
  initLanguage();
}

// ============ EXPORTS (for ES6 modules) ============
// If using as ES6 module, export the functions
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    toggleLanguage,
    t,
    applyTranslations,
    initLanguage,
    addTranslation,
    addTranslations,
    getCurrentLanguage,
    setLanguage,
    translations,
  };
}
