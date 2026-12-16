# ویرا وب ورنا

پروژهٔ پایهٔ دورهٔ **Blazor** با رابط فارسی، راست‌چین و Tailwind CSS.

## راه‌اندازی

پوشهٔ حاوی `BlazorApp.csproj` را در VS Code باز کنید. پس از نصب SDK دات‌نت ۱۱، این دستورها را در PowerShell اجرا کنید. در ویندوز، `setup.cmd` در صورت نیاز Node.js را هم نصب می‌کند.

```powershell
.\setup.cmd
npm.cmd run dev
```

پس از آماده‌شدن سرور، [صفحهٔ پروژه](http://localhost:5254) را باز کنید. پس از ذخیرهٔ تغییرات صبر کنید تا ساخت دوباره کامل شود و صفحه را تازه کنید. برای توقف پروژه در همان ترمینال یک بار `Ctrl+C` بزنید.

در VS Code، بخش **Extensions** را باز و `@recommended` را جست‌وجو کنید. افزونه‌های **C# Dev Kit** و **Tailwind CSS IntelliSense** برای صفحه‌های Razor معرفی شده‌اند.

## فونت وزیرمتن

کلاس `font-vazirmatn` روی `body` در `wwwroot/index.html` قرار دارد و فونت پیش‌فرض همهٔ صفحه‌هاست. نسخهٔ متغیر [وزیرمتن](https://github.com/rastikerdar/vazirmatn/tree/v33.003) در `wwwroot/fonts/vazirmatn` قرار دارد و وزن‌های ۱۰۰ تا ۹۰۰ را پوشش می‌دهد. `font-medium` وزن متن و `font-extrabold` وزن عنوان‌هاست.

```razor
<h1 class="font-vazirmatn font-extrabold text-3xl">عنوان صفحه</h1>
<p class="font-vazirmatn font-medium">متن نمونه</p>
```

## آیکن‌های Bootstrap Icons

آیکن‌ها با کلاس‌های HTML در فایل‌های Razor در دسترس هستند. کلاس `bi` را بنویسید و کلاس آیکن موردنظر را از [راهنما و فهرست کامل کلاس‌ها](docs/bootstrap-icons.md) انتخاب کنید. در مثال زیر `bi-house-door` شکل آیکن، `text-xl` اندازه و `text-primary` رنگ آن را تعیین می‌کند.

```razor
<i class="bi bi-house-door text-xl text-primary"></i>
```

## ویرایش نمونه‌ها

صفحهٔ اصلی در `Pages/Home.razor` با مسیر `/` قرار دارد. قالب کارت در `Component/MagicBox.razor` است و دو نمونه از آن در `Pages/ProjectManagement.razor` با مسیر `/project-management` استفاده شده‌اند. عنوان، توضیح، نشان وضعیت و کلاس آیکن را با پارامترهای کارت تنظیم کنید. محتوای بین `<MagicBox>` و `</MagicBox>` از طریق `ChildContent` در کارت نمایش داده می‌شود. جدول آب‌وهوا نمونهٔ HTML در `Pages/Weather.razor` است.

## استایل و تغییرات

رنگ‌ها، فونت، سایه‌ها و گرادینت‌های مشترک در `@theme` داخل `Styles/tailwind.css` تعریف شده‌اند. کلاس‌ها مستقیم روی عناصر نوشته شده‌اند. برای نمونه، `--shadow-card` با کلاس `shadow-card` روی کارت استفاده می‌شود. `dotnet build` و `dotnet publish` خروجی را در `wwwroot/css/tailwind.css` تولید می‌کنند.

برای دیدن تغییرات نسبت به آخرین کامیت، در VS Code پنل **Source Control** را باز کنید یا `git diff HEAD` را اجرا کنید.
