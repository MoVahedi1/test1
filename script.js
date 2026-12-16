/* ============================================================
   Physiotherapy Clinic — script.js
   ------------------------------------------------------------
   1. Bilingual engine (FA default / EN) with localStorage
   2. RTL / LTR direction switching
   3. Sticky header state + mobile menu
   4. Scroll-spy (active nav link)
   5. Intersection Observer reveal animations
   6. Appointment form (FRONTEND DEMO ONLY — no data is sent)
   ============================================================ */

(function () {
  "use strict";

  /* ------------------------------------------------------------
     CONFIG
  ------------------------------------------------------------ */
  var STORAGE_KEY = "physio-lang";
  var DEFAULT_LANG = "fa";
  var PHONE_TEL = "tel:+447763514734"; // change here if the clinic number changes

  var currentLang = DEFAULT_LANG;

  /* ------------------------------------------------------------
     TRANSLATIONS
     Every key used in index.html via data-i18n attributes.
  ------------------------------------------------------------ */
  var translations = {
    fa: {
      "meta.title": "کلینیک فیزیوتراپی | حرکت بدون درد، زندگی با کیفیت‌تر",
      "meta.desc": "کلینیک فیزیوتراپی با خدمات ارزیابی و تشخیص، مدیریت درد، ماساژ ورزشی و درمانی، تقویت و توان‌بخشی و تمرینات تحرک. حرکت بدون درد، زندگی با کیفیت‌تر.",

      "brand.name": "کلینیک فیزیوتراپی",
      "skip.link": "پرش به محتوای اصلی",

      "nav.ariaLabel": "ناوبری اصلی",
      "nav.home": "خانه",
      "nav.about": "درباره ما",
      "nav.services": "خدمات",
      "nav.why": "چرا ما؟",
      "nav.gallery": "گالری",
      "nav.contact": "تماس",
      "nav.cta": "رزرو نوبت",
      "nav.menuOpen": "باز کردن منو",
      "nav.menuClose": "بستن منو",
      "lang.aria": "انتخاب زبان",

      "hero.badge": "مراقبت تخصصی فیزیوتراپی",
      "hero.title1": "حرکت بدون درد،",
      "hero.title2": "زندگی با کیفیت‌تر.",
      "hero.subtitle": "فیزیوتراپی حرفه‌ای با تمرکز بر حرکت، توان‌بخشی و کیفیت زندگی شما؛ با برنامه درمانی اختصاصی که برای هر بیمار به‌طور جداگانه طراحی می‌شود.",
      "hero.ctaPrimary": "رزرو نوبت",
      "hero.ctaSecondary": "مشاهده خدمات",
      "hero.trust1": "برنامه درمانی شخصی‌سازی‌شده",
      "hero.trust2": "رویکرد مبتنی بر شواهد",
      "hero.trust3": "تمرکز کامل بر بیمار",
      "hero.card1.title": "رزرو سریع نوبت",
      "hero.card2.title": "ارزیابی و مشاوره",
      "hero.card2.sub": "شروع مسیر درمانی شما",
      "hero.imgAlt": "جلسه فیزیوتراپی و درمان دستی بیمار",

      "about.label": "درباره ما",
      "about.title": "سلامتی و حرکت، اولویت ماست",
      "about.p1": "ما با این باور که حرکت، پایه زندگی سالم است، خدمات فیزیوتراپی را در محیطی آرام و حرفه‌ای ارائه می‌کنیم. هر مراجعه‌کننده پیش از شروع درمان، به‌طور کامل ارزیابی می‌شود و برنامه درمانی دقیقاً بر اساس شرایط، اهداف و سبک زندگی او طراحی می‌گردد.",
      "about.p2": "رویکرد ما مبتنی بر شواهد و بیمارمحور است؛ یعنی پیشرفت شما در طول جلسات به‌طور مستمر پایش می‌شود و برنامه درمانی متناسب با آن به‌روزرسانی می‌گردد. آموزش تمرینات خانگی و نحوه مراقبت صحیح از بدن نیز بخشی از فرآیند درمان است تا نقش فعالی در مسیر بهبودی خود داشته باشید.",
      "about.check1": "ارزیابی جامع وضعیت حرکتی",
      "about.check2": "برنامه درمانی متناسب با هر فرد",
      "about.check3": "آموزش تمرینات خانگی",
      "about.check4": "پایش مستمر پیشرفت درمان",
      "about.cardTitle": "برنامه‌ای منحصربه‌فرد برای هر بیمار",
      "about.cardSub": "ارزیابی دقیق، درمان هدفمند",
      "about.cta": "رزرو جلسه ارزیابی",
      "about.imgAlt": "ارزیابی حرکتی بیمار توسط فیزیوتراپیست",

      "services.label": "خدمات ما",
      "services.title": "خدمات تخصصی فیزیوتراپی",
      "services.subtitle": "از ارزیابی اولیه تا تقویت و بازگشت به فعالیت؛ طیف کامل خدمات حرکتی و توان‌بخشی در یک مکان.",
      "svc1.title": "ارزیابی و تشخیص",
      "svc1.desc": "ارزیابی جامع وضعیت حرکتی، شناسایی علت درد و طراحی نقشه راه درمانی اختصاصی برای شما.",
      "svc2.title": "مدیریت درد",
      "svc2.desc": "استفاده از تکنیک‌های دستی و روش‌های مدرن برای کاهش درد و بهبود عملکرد در زندگی روزمره.",
      "svc3.title": "ماساژ ورزشی",
      "svc3.desc": "ماساژ تخصصی ورزشی؛ آماده‌سازی بدن پیش از تمرین و مسابقه و حمایت از بازیابی پس از آن.",
      "svc4.title": "ماساژ درمانی",
      "svc4.desc": "ماساژ درمانی برای کاهش تنش عضلانی، بهبود گردش خون و آرام‌سازی بدن و ذهن.",
      "svc5.title": "تقویت و توان‌بخشی",
      "svc5.desc": "برنامه‌های تمرینی هدفمند برای بازگرداندن قدرت، تعادل و اعتماد به حرکت.",
      "svc6.title": "انعطاف و تحرک",
      "svc6.desc": "تمرینات کششی و حرکتی برای افزایش دامنه حرکتی و پیشگیری از محدودیت‌های حرکتی.",
      "services.note": "مطمئن نیستید کدام خدمت برای شما مناسب است؟",
      "services.noteLink": "با ما تماس بگیرید",

      "why.label": "چرا ما؟",
      "why.title": "چرا بیماران ما را انتخاب می‌کنند",
      "why.subtitle": "تجربه‌ای حرفه‌ای و انسانی؛ از نخستین جلسه تا پایان مسیر درمان.",
      "why1.title": "رویکرد فردمحور",
      "why1.desc": "هر بیمار منحصربه‌فرد است؛ برنامه درمانی دقیقاً بر اساس نیازها و اهداف شما طراحی می‌شود.",
      "why2.title": "برنامه درمانی شخصی",
      "why2.desc": "بدون نسخه یکسان برای همه؛ هر جلسه بر اساس پیشرفت شما بازبینی و تنظیم می‌شود.",
      "why3.title": "محیط آرام و حرفه‌ای",
      "why3.desc": "فضایی آسوده و مجهز که هر جلسه را به تجربه‌ای مثبت تبدیل می‌کند.",
      "why4.title": "آموزش و پیگیری",
      "why4.desc": "به شما یاد می‌دهیم چگونه از بدن خود مراقبت کنید؛ با تمرینات خانگی و راهنمایی مستمر.",

      "gallery.label": "گالری",
      "gallery.title": "فضای کلینیک ما",
      "gallery.subtitle": "نگاهی به محیط آرام و حرفه‌ای جلسات درمان.",
      "gal1.alt": "فضای پذیرش و انتظار کلینیک",
      "gal1.caption": "پذیرش و فضای انتظار",
      "gal2.alt": "اتاق درمان",
      "gal2.caption": "اتاق درمان",
      "gal3.alt": "سالن تمرین و توان‌بخشی",
      "gal3.caption": "سالن تمرین و توان‌بخشی",
      "gal4.alt": "جلسه درمان و ارزیابی بیمار",
      "gal4.caption": "جلسه درمان و ارزیابی",
      "gal5.alt": "ماساژ و درمان دستی",
      "gal5.caption": "ماساژ و درمان دستی",
      "gal6.alt": "تمرینات کششی و تحرک با کمک فیزیوتراپیست",
      "gal6.caption": "تمرینات کششی و تحرک",

      "cta.title": "امروز اولین قدم را به سوی حرکتی بهتر بردارید",
      "cta.text": "برای رزرو نوبت یا دریافت راهنمایی با ما تماس بگیرید؛ خوشحال می‌شویم صدایتان را بشنویم.",
      "cta.btn": "رزرو نوبت",
      "cta.call": "تماس مستقیم:",

      "contact.label": "تماس با ما",
      "contact.title": "رزرو نوبت",
      "contact.subtitle": "فرم زیر را تکمیل کنید یا مستقیماً با ما تماس بگیرید.",
      "contact.phoneLabel": "تلفن",
      "contact.addressLabel": "آدرس",
      "contact.addressValue": "[آدرس کلینیک — پس از راه‌اندازی ویرایش کنید]",
      "contact.hoursLabel": "ساعات کاری",
      "contact.hoursValue": "[ساعات کاری — پس از راه‌اندازی ویرایش کنید]",
      "contact.infoNote": "برای پاسخگویی سریع‌تر، تماس تلفنی بهترین راه ارتباطی است.",

      "form.title": "درخواست نوبت",
      "form.name": "نام و نام خانوادگی",
      "form.namePh": "نام شما",
      "form.phone": "شماره تماس",
      "form.phonePh": "شماره تلفن شما",
      "form.date": "تاریخ مورد نظر",
      "form.message": "توضیحات (اختیاری)",
      "form.messagePh": "لطفاً مشکل یا هدف خود را به‌طور خلاصه بنویسید",
      "form.submit": "ارسال درخواست",
      "form.sending": "در حال ارسال…",
      "form.demoNote": "این فرم فعلاً نمایشی است و اطلاعاتی به سرور ارسال نمی‌شود. راهنمای اتصال به بک‌اند در فایل README آمده است.",
      "form.successTitle": "درخواست شما ثبت شد",
      "form.successText": "از ثبت درخواست شما متشکریم. لطفاً توجه داشته باشید این فرم در حال حاضر نمایشی است و برای دریافت درخواست‌های واقعی باید به یک سرویس ارسال متصل شود.",
      "form.another": "ثبت درخواست جدید",
      "form.errRequired": "لطفاً این فیلد را تکمیل کنید.",
      "form.errPhone": "لطفاً یک شماره تماس معتبر وارد کنید.",

      "footer.tagline": "حرکت بدون درد، زندگی با کیفیت‌تر.",
      "footer.linksTitle": "دسترسی سریع",
      "footer.contactTitle": "اطلاعات تماس",
      "footer.rights": "همه حقوق محفوظ است"
    },

    en: {
      "meta.title": "Physiotherapy Clinic | Move Better. Live Pain-Free.",
      "meta.desc": "Physiotherapy clinic offering assessment & diagnosis, pain management, sports and therapeutic massage, strengthening & rehabilitation, and mobility training. Move better, live pain-free.",

      "brand.name": "Physiotherapy Clinic",
      "skip.link": "Skip to main content",

      "nav.ariaLabel": "Main navigation",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.why": "Why Us",
      "nav.gallery": "Gallery",
      "nav.contact": "Contact",
      "nav.cta": "Book an Appointment",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",
      "lang.aria": "Language",

      "hero.badge": "Expert Physiotherapy Care",
      "hero.title1": "Move Better.",
      "hero.title2": "Live Pain-Free.",
      "hero.subtitle": "Professional physiotherapy focused on your movement, rehabilitation, and quality of life — with a treatment plan designed individually for every patient.",
      "hero.ctaPrimary": "Book an Appointment",
      "hero.ctaSecondary": "Explore Services",
      "hero.trust1": "Personalized Treatment Plans",
      "hero.trust2": "Evidence-Based Approach",
      "hero.trust3": "Patient-First Focus",
      "hero.card1.title": "Quick Booking",
      "hero.card2.title": "Assessment & Consultation",
      "hero.card2.sub": "Your recovery journey starts here",
      "hero.imgAlt": "Physiotherapist giving a hands-on treatment session",

      "about.label": "About Us",
      "about.title": "Your Movement, Our Priority",
      "about.p1": "We believe movement is the foundation of a healthy life. Our physiotherapy services are delivered in a calm, professional environment. Every patient is thoroughly assessed before treatment begins, and their plan is built around their condition, goals, and lifestyle.",
      "about.p2": "Our approach is evidence-based and patient-centered: your progress is monitored throughout your sessions and your program is updated accordingly. Home-exercise education and proper body-care guidance are part of the process, so you play an active role in your own recovery.",
      "about.check1": "Comprehensive movement assessment",
      "about.check2": "Treatment tailored to each individual",
      "about.check3": "Home-exercise education",
      "about.check4": "Ongoing progress monitoring",
      "about.cardTitle": "A unique plan for every patient",
      "about.cardSub": "Precise assessment, focused treatment",
      "about.cta": "Book an Assessment",
      "about.imgAlt": "Physiotherapist assessing patient movement",

      "services.label": "Our Services",
      "services.title": "Specialist Physiotherapy Services",
      "services.subtitle": "From initial assessment to strengthening and return to activity — the full range of movement and rehabilitation services in one place.",
      "svc1.title": "Assessment & Diagnosis",
      "svc1.desc": "A comprehensive movement assessment to identify the cause of your pain and design your personal treatment roadmap.",
      "svc2.title": "Pain Management",
      "svc2.desc": "Hands-on techniques and modern methods to reduce pain and improve everyday function.",
      "svc3.title": "Sports Massage",
      "svc3.desc": "Specialist sports massage — preparing the body before training and competition, and supporting recovery afterwards.",
      "svc4.title": "Therapeutic Massage",
      "svc4.desc": "Therapeutic massage to ease muscle tension, support circulation, and help body and mind relax.",
      "svc5.title": "Strengthening & Rehabilitation",
      "svc5.desc": "Targeted exercise programs to rebuild strength, balance, and confidence in movement.",
      "svc6.title": "Flexibility & Mobility",
      "svc6.desc": "Stretching and mobility work to improve range of motion and prevent movement restrictions.",
      "services.note": "Not sure which service is right for you?",
      "services.noteLink": "Get in touch",

      "why.label": "Why Choose Us",
      "why.title": "Why Patients Choose Us",
      "why.subtitle": "A professional, human experience — from your very first session to your last.",
      "why1.title": "Patient-Centered Care",
      "why1.desc": "Every patient is unique — your treatment plan is built around your needs and your goals.",
      "why2.title": "Personalized Treatment Plans",
      "why2.desc": "No one-size-fits-all approach — every session is reviewed and adjusted to your progress.",
      "why3.title": "A Calm, Professional Space",
      "why3.desc": "A relaxed, well-equipped environment designed to make every visit a positive experience.",
      "why4.title": "Education & Follow-Up",
      "why4.desc": "We teach you how to care for your body — with home exercises and ongoing guidance.",

      "gallery.label": "Gallery",
      "gallery.title": "Inside Our Clinic",
      "gallery.subtitle": "A glimpse of the calm, professional space where your sessions take place.",
      "gal1.alt": "Clinic reception and waiting area",
      "gal1.caption": "Reception & waiting area",
      "gal2.alt": "Treatment room",
      "gal2.caption": "Treatment room",
      "gal3.alt": "Rehabilitation and exercise area",
      "gal3.caption": "Rehab & exercise area",
      "gal4.alt": "Treatment and assessment session",
      "gal4.caption": "Treatment & assessment",
      "gal5.alt": "Massage and manual therapy",
      "gal5.caption": "Massage & manual therapy",
      "gal6.alt": "Stretching and mobility exercise with a physiotherapist",
      "gal6.caption": "Stretching & mobility",

      "cta.title": "Take the First Step Toward Better Movement",
      "cta.text": "Book an appointment or simply get in touch for guidance — we would be glad to hear from you.",
      "cta.btn": "Book an Appointment",
      "cta.call": "Call directly:",

      "contact.label": "Contact Us",
      "contact.title": "Book an Appointment",
      "contact.subtitle": "Fill in the form below, or reach us directly by phone.",
      "contact.phoneLabel": "Phone",
      "contact.addressLabel": "Address",
      "contact.addressValue": "[Clinic address — edit after setup]",
      "contact.hoursLabel": "Working Hours",
      "contact.hoursValue": "[Working hours — edit after setup]",
      "contact.infoNote": "For the quickest response, calling us directly is the best option.",

      "form.title": "Request an Appointment",
      "form.name": "Full Name",
      "form.namePh": "Your name",
      "form.phone": "Phone Number",
      "form.phonePh": "Your phone number",
      "form.date": "Preferred Date",
      "form.message": "Message (optional)",
      "form.messagePh": "Briefly describe your concern or goal",
      "form.submit": "Send Request",
      "form.sending": "Sending…",
      "form.demoNote": "This form is currently a demo — nothing is sent to a server. See README.md for how to connect a backend.",
      "form.successTitle": "Your request has been received",
      "form.successText": "Thank you for your request. Please note this form is a demo for now — connect it to a backend service to receive real requests.",
      "form.another": "Submit another request",
      "form.errRequired": "Please fill in this field.",
      "form.errPhone": "Please enter a valid phone number.",

      "footer.tagline": "Move Better. Live Pain-Free.",
      "footer.linksTitle": "Quick Links",
      "footer.contactTitle": "Contact",
      "footer.rights": "All rights reserved"
    }
  };

  /* ------------------------------------------------------------
     SMALL HELPERS
  ------------------------------------------------------------ */
  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function $all(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function t(key) {
    var dict = translations[currentLang] || translations[DEFAULT_LANG];
    return dict[key] !== undefined ? dict[key] : key;
  }

  /* ------------------------------------------------------------
     1 + 2. LANGUAGE SWITCHING (text, dir, fonts, meta)
  ------------------------------------------------------------ */
  function applyTranslations() {
    $all("[data-i18n]").forEach(function (el) {
      var val = t(el.getAttribute("data-i18n"));
      if (val !== undefined) { el.textContent = val; }
    });

    $all("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    $all("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });

    $all("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    document.title = t("meta.title");

    var metaDesc = $('meta[name="description"]');
    if (metaDesc) { metaDesc.setAttribute("content", t("meta.desc")); }
  }

  function updateLangButtons() {
    $all(".lang-btn").forEach(function (btn) {
      var isCurrent = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", isCurrent);
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });
  }

  function updateYear() {
    var el = $("#year");
    if (!el) { return; }
    var y = String(new Date().getFullYear());
    if (currentLang === "fa") {
      y = y.replace(/\d/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[d]; });
    }
    el.textContent = y;
  }

  function refreshToggleLabel() {
    if (!navToggle) { return; }
    var open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-label", t(open ? "nav.menuClose" : "nav.menuOpen"));
  }

  function setLanguage(lang) {
    if (lang !== "fa" && lang !== "en") { lang = DEFAULT_LANG; }
    currentLang = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "fa") ? "rtl" : "ltr";

    applyTranslations();
    updateLangButtons();
    updateYear();
    refreshToggleLabel();

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* storage unavailable — ignore */ }
  }

  $all(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  /* ------------------------------------------------------------
     3a. STICKY HEADER SHADOW
  ------------------------------------------------------------ */
  var header = $("#siteHeader");

  function onScroll() {
    if (!header) { return; }
    header.classList.toggle("scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------
     3b. MOBILE MENU
  ------------------------------------------------------------ */
  var navToggle = $("#navToggle");
  var mainNav = $("#mainNav");

  function closeMenu() {
    if (!mainNav || !navToggle) { return; }
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    refreshToggleLabel();
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var willOpen = !mainNav.classList.contains("open");
      mainNav.classList.toggle("open", willOpen);
      navToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
      refreshToggleLabel();
    });

    // Close after choosing a link
    $all(".main-nav a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); }
    });

    // Close on click outside the menu
    document.addEventListener("click", function (e) {
      if (mainNav.classList.contains("open") &&
          !mainNav.contains(e.target) &&
          !navToggle.contains(e.target)) {
        closeMenu();
      }
    });

    // Reset when resizing to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 940) { closeMenu(); }
    });
  }

  /* ------------------------------------------------------------
     4. SCROLL-SPY — highlight the nav link of the visible section
  ------------------------------------------------------------ */
  var navLinks = $all(".nav-link");
  var spySections = $all("main section[id]");

  if ("IntersectionObserver" in window && spySections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var id = "#" + entry.target.id;
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    spySections.forEach(function (sec) { spy.observe(sec); });
  }

  /* ------------------------------------------------------------
     5. SCROLL-REVEAL ANIMATIONS
  ------------------------------------------------------------ */
  var revealEls = $all(".reveal");

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ------------------------------------------------------------
     6. APPOINTMENT FORM — FRONTEND DEMO ONLY
     ------------------------------------------------------------
     Nothing is sent anywhere. To connect a real backend, replace
     the demo block marked below with a fetch() call, e.g.:

       fetch("https://formspree.io/f/YOUR_FORM_ID", {
         method: "POST",
         headers: { "Accept": "application/json" },
         body: new FormData(form)
       })
         .then(function (res) { if (res.ok) showSuccess(); })
         .catch(function () { showError(); });

     See README.md for the full step-by-step guide.
  ------------------------------------------------------------ */
  var form = $("#appointmentForm");
  var successBox = $("#formSuccess");
  var submitBtn = $("#submitBtn");
  var submitLabel = submitBtn ? submitBtn.querySelector("span") : null;
  var nameInput = $("#fullName");
  var phoneInput = $("#phone");
  var dateInput = $("#date");

  // Prevent picking a date in the past
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  function setFieldError(input, messageKey) {
    var field = input.closest(".form-field");
    if (!field) { return; }
    var err = field.querySelector(".field-error");
    if (messageKey) {
      field.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
      if (err) { err.textContent = t(messageKey); }
    } else {
      field.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
      if (err) { err.textContent = ""; }
    }
  }

  function validateName() {
    if (!nameInput.value.trim()) {
      setFieldError(nameInput, "form.errRequired");
      return false;
    }
    setFieldError(nameInput, null);
    return true;
  }

  function validatePhone() {
    var digits = phoneInput.value.replace(/\D/g, "");
    var charsOk = /^[+()\-\s\d]+$/.test(phoneInput.value.trim());
    if (!phoneInput.value.trim()) {
      setFieldError(phoneInput, "form.errRequired");
      return false;
    }
    if (!charsOk || digits.length < 7 || digits.length > 15) {
      setFieldError(phoneInput, "form.errPhone");
      return false;
    }
    setFieldError(phoneInput, null);
    return true;
  }

  if (form && successBox && submitBtn) {

    nameInput.addEventListener("input", function () { setFieldError(nameInput, null); });
    phoneInput.addEventListener("input", function () { setFieldError(phoneInput, null); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var okName = validateName();
      var okPhone = validatePhone();
      if (!okName || !okPhone) {
        var firstInvalid = form.querySelector(".form-field.invalid input");
        if (firstInvalid) { firstInvalid.focus(); }
        return;
      }

      /* ---- DEMO SUBMISSION (no data leaves the browser) ----
         Replace this block with your real fetch() request. */
      submitBtn.classList.add("loading");
      if (submitLabel) { submitLabel.textContent = t("form.sending"); }

      window.setTimeout(function () {
        submitBtn.classList.remove("loading");
        if (submitLabel) { submitLabel.textContent = t("form.submit"); }

        form.hidden = true;
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 900);
      /* ---- END DEMO BLOCK ---- */
    });

    // "Submit another request"
    var resetBtn = $("#resetForm");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        $all(".form-field.invalid", form).forEach(function (f) {
          f.classList.remove("invalid");
        });
        successBox.hidden = true;
        form.hidden = false;
        if (nameInput) { nameInput.focus(); }
      });
    }
  }

  /* ------------------------------------------------------------
     IMAGE FALLBACK — hide broken images, keep gradient background
  ------------------------------------------------------------ */
  $all("img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.classList.add("is-broken");
    });
  });

  /* ------------------------------------------------------------
     INIT — restore the saved language (fa is the default)
  ------------------------------------------------------------ */
  var stored = null;
  try { stored = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  setLanguage(stored === "en" || stored === "fa" ? stored : DEFAULT_LANG);

})();
