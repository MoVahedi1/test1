# کلینیک فیزیوتراپی — وب‌سایت دوزبانه (فارسی / English)

وب‌سایت تک‌صفحه‌ای، کاملاً واکنش‌گرا و دوزبانه برای کلینیک فیزیوتراپی — ساخته‌شده فقط با **HTML5، CSS3 و JavaScript خالص** و بدون هیچ ابزار Build. آماده انتشار مستقیم روی **GitHub Pages**.

---

## امکانات

- **دوزبانه با پیش‌فرض فارسی**: تغییر زبان لحظه‌ای و بدون رفرش صفحه (دکمه FA / EN در هدر)
- **چیدمان راست‌به‌چپ (RTL) و چپ‌به‌راست (LTR)**: کل صفحه با تغییر زبان به‌طور کامل آینه می‌شود
- **ذخیره انتخاب زبان** در `localStorage` (بازدید بعدی با همان زبان باز می‌شود)
- **فونت‌های میزبانی‌شده محلی**: وزیرمتن (Vazirmatn) و Inter به‌صورت فونت متغیر (وزن ۱۰۰ تا ۹۰۰) داخل پروژه — بدون نیاز به CDN یا Google Fonts و بدون وابستگی به سرویس‌های خارجی
- ۹ بخش کامل: ناوبری چسبان، هیرو، درباره ما، ۶ کارت خدمات، چرا ما، گالری، CTA، تماس و فرم نوبت، فوتر
- انیمیشن‌های ظاهرشدن هنگام اسکرول (Intersection Observer) با پشتیبانی از `prefers-reduced-motion` — و نمایش کامل محتوا حتی با جاوااسکریپت غیرفعال
- دکمه‌های **کلیک برای تماس** (`tel:+447763514734`) در هیرو، CTA، بخش تماس و فوتر
- فرم نوبت‌دهی **فقط فرانت‌اند** (نسخه نمایشی — راهنمای اتصال به بک‌اند در پایین)
- منوی همبرگری موبایل، اسکرول نرم، هایلایت خودکار لینک فعال، دسترس‌پذیری کلیدی (skip link، aria، focus)
- متا تگ‌های SEO و Open Graph + آیکون‌های favicon کامل (SVG / ICO / PNG / Apple Touch)
- تصاویر میزبانی‌شده محلی + صفحه ۴۰۴ دوزبانه + فایل `.nojekyll` برای GitHub Pages

## ساختار پروژه

```
physiotherapy-website/
├── index.html      ← کل ساختار صفحه (پیش‌فرض فارسی)
├── style.css       ← فونت‌های محلی + سیستم طراحی، رنگ‌ها، RTL/LTR، ریسپانسیو
├── script.js       ← ترجمه‌ها + منطق زبان، منو، فرم، انیمیشن‌ها
├── 404.html        ← صفحه ۴۰۴ دوزبانه (GitHub Pages به‌صورت خودکار نمایش می‌دهد)
├── .nojekyll       ← جلوگیری از پردازش Jekyll در GitHub Pages
├── assets/
│   ├── fonts/      ← وزیرمتن و Inter (فونت متغیر، میزبانی محلی)
│   ├── images/     ← تصاویر هیرو، درباره ما، گالری و OG
│   └── icons/      ← favicon (SVG/ICO/PNG) و Apple Touch Icon
└── README.md
```

همه تصاویر و فونت‌ها به‌صورت محلی میزبانی می‌شوند؛ پس سایت حتی در صورت فیلتر بودن سرویس‌هایی مثل Google Fonts یا Unsplash هم کامل و سریع بارگذاری می‌شود. برای استفاده از عکس‌های واقعی کلینیک، فایل‌های خود را در `assets/images/` قرار دهید و `src` تصاویر را در `index.html` عوض کنید.

## اجرای محلی

فایل `index.html` را در مرورگر باز کنید، یا برای تجربه کامل‌تر:

```bash
# Python
python3 -m http.server 8000
# سپس: http://localhost:8000
```

---

## شخصی‌سازی (مهم)

| مورد | محل تغییر |
|---|---|
| **نام کلینیک** | عبارت «کلینیک فیزیوتراپی» را در `index.html` و کلید `brand.name` در `script.js` |
| **شماره تلفن** | همه موارد `07763 514734` و `tel:+447763514734` در `index.html` و `script.js` |
| **آدرس و ساعات کاری** | کلیدهای `contact.addressValue` و `contact.hoursValue` در `script.js` (فعلاً placeholder هستند) |
| **متن‌های هر دو زبان** | دیکشنری `translations` در ابتدای `script.js` |
| **رنگ‌ها** | متغیرهای `:root` در ابتدای `style.css` |
| **تصاویر هیرو، درباره ما و گالری** | فایل‌های پوشه `assets/images/` یا خصیصه `src` در `index.html` |
| **عکس اشتراک‌گذاری شبکه‌های اجتماعی** | فایل `assets/images/og-image.jpg` (بعد از انتشار، آدرس آن را در متا تگ `og:image` مطلق کنید) |

> **یادآوری:** آدرس، ساعات کاری و نام تجاری عمداً به‌صورت placeholder قرار داده شده‌اند تا اطلاعات غیرواقعی منتشر نشود. حتماً قبل از انتشار نهایی مقدار واقعی را جایگزین کنید.

---

## انتشار روی GitHub Pages

### روش ۱ — از طریق مرورگر (بدون نصب چیزی)

1. در [github.com](https://github.com) وارد شوید و یک مخزن جدید بسازید (مثلاً `physio-clinic`، عمومی/Public).
2. روی **Add file → Upload files** کلیک کنید.
3. هر ۴ فایل `index.html`، `style.css`، `script.js`، `README.md` (و پوشه `assets`) را بکشید و رها کنید.
4. روی **Commit changes** کلیک کنید.
5. به **Settings → Pages** بروید.
6. در بخش **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` و پوشه `/ (root)`
7. روی **Save** کلیک کنید و ۱ تا ۲ دقیقه صبر کنید.
8. سایت شما آماده است: `https://USERNAME.github.io/physio-clinic/`

> نکته: حتماً کل پوشه `assets` (فونت‌ها، تصاویر و آیکون‌ها) را هم آپلود کنید؛ سایت بدون آن‌ها بدون فونت و تصویر نمایش داده می‌شود.

### روش ۲ — با Git (خط فرمان)

```bash
cd physiotherapy-website
git init
git add .
git commit -m "Initial commit: bilingual physiotherapy clinic website"
git branch -M main
git remote add origin https://github.com/USERNAME/physio-clinic.git
git push -u origin main
```

سپس مثل بالا: **Settings → Pages → Branch: main → / (root) → Save**.

نکته: اگر مخزن را `USERNAME.github.io` نام‌گذاری کنید، سایت روی ریشه دامنه شما منتشر می‌شود. همه مسیرهای فایل در این پروژه نسبی هستند، پس در هر دو حالت کار می‌کند.

---

## اتصال فرم نوبت به بک‌اند (اختیاری)

فرم فعلاً فقط نمایشی است و چیزی ارسال نمی‌شود. برای دریافت واقعی درخواست‌ها، ساده‌ترین راه استفاده از یک سرویس فرم رایگان مثل [Formspree](https://formspree.io) است:

1. در Formspree یک فرم بسازید و شناسه آن (مثل `f/abcdwxyz`) را بردارید.
2. در `script.js` بلوک **DEMO SUBMISSION** را پیدا کنید (داخل بخش ۶) و این کد را جایگزین آن کنید:

```js
fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { "Accept": "application/json" },
  body: new FormData(form)
})
  .then(function (res) {
    submitBtn.classList.remove("loading");
    if (submitLabel) { submitLabel.textContent = t("form.submit"); }
    if (res.ok) {
      form.hidden = true;
      successBox.hidden = false;
    }
  })
  .catch(function () {
    submitBtn.classList.remove("loading");
    if (submitLabel) { submitLabel.textContent = t("form.submit"); }
    alert("Error sending the form. Please try again.");
  });
```

3. متن یادداشت نمایشی زیر دکمه (`form.demoNote`) را از `index.html` و `script.js` حذف کنید.

جایگزین‌های دیگر: Getform، Netlify Forms (در صورت میزبانی روی Netlify)، یا یک API اختصاصی خودتان.

---

## نکات فنی

- جابه‌جایی زبان فقط محتوای متن را عوض می‌کند؛ جهت صفحه (`dir`)، فونت و `lang` نیز به‌روزرسانی می‌شوند — بدون رفرش.
- زبان انتخاب‌شده در کلید `physio-lang` ذخیره می‌شود؛ پیش‌فرض `fa` است.
- همه فاصله‌ها در CSS با ویژگی‌های منطقی (`margin-inline`، `inset-inline-start` و…) نوشته شده‌اند تا آینه‌شدن RTL/LTR خودکار و بی‌نقص باشد.
- شماره‌های تلفن با کلاس `ltr-num` احاطه شده‌اند تا در متن فارسی ترتیب ارقام به‌هم نریزد.

---

## English Summary

A premium, fully responsive, single-page bilingual (Farsi/English, Farsi default) landing site for a physiotherapy clinic. Pure HTML5/CSS3/vanilla JS — no build tools, GitHub Pages ready. Features instant in-page language switching with full RTL/LTR mirroring, localStorage persistence, self-hosted variable fonts (Vazirmatn + Inter, weights 100–900) and locally hosted images (zero external CDN dependencies), sticky nav with hamburger menu, scroll-reveal animations (respects `prefers-reduced-motion`, content stays visible without JS), click-to-call links, a bilingual 404 page, and a frontend-only demo appointment form (backend hookup guide above). Customize the clinic name, phone, address, working hours and gallery images as described in the table above, then deploy with **Settings → Pages → Branch: main → root**.

License: free to use and modify for your own clinic.
