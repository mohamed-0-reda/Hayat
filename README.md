<div align="center">

<img src="docs/banner.svg" alt="Hayat حياة — دكتورك في منطقتك في كل وقت" width="100%"/>

# Hayat · حياة

### دكتورك في منطقتك.. في كل وقت

منصة عيادات مصرية بتوصل المريض بالدكتور الصح **في منطقته هو** — بحث وحجز كشف وتقارير متابعة من مكان واحد، بعربي RTL وإنجليزي LTR.

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-hayat--murex.vercel.app-009688?style=for-the-badge)](https://hayat-murex.vercel.app)
[![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres_+_RLS-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

**[🌐 جرّب الموقع الحي](https://hayat-murex.vercel.app)** · **[⚙️ التشغيل المحلي](#-التشغيل)** · **[📌 الحالة](#-الحالة-بصدق)**

</div>

---

## ✨ المميزات

| | |
|---|---|
| 📍 **دكاترة منطقتك** | 27 محافظة و342 مدينة/منطقة في مصر كلها — اختيار يدوي بالبحث، وشبرا الخيمة هي الافتراضية. المريض يشوف دكاترة منطقته بس، وتوسيع البحث اختياري وصريح. |
| 🔎 **بحث وفلترة** | بالاسم والتخصص والمنطقة، مع ترتيب بالسعر والانتظار والتقييم، وحالة فارغة صادقة لو مفيش دكاترة في المنطقة. |
| 🩺 **كروت دكاترة** | صورة وتخصص وتقييم ⭐ وسعر الكشف وخبرة وموعد أقرب حجز، في كاروسيل scroll-snap بسحب وأسهم متحركة وإيقاف/تشغيل. |
| 📅 **حجز كشف** | 14 يوم من النهاردة بمواعيد فعلية لكل دكتور، تسجيل دخول أولًا، وتأكيد وملخص واضح. |
| 🆘 **فرز أعراض آمن** | كتابة الأعراض بالعربي/الإنجليزي وتوجيه للتخصص المناسب — **مش تشخيص** — مع تصعيد فوري للطوارئ واتصال `123` عند أعراض خطيرة. |
| 📋 **تقارير ومتابعة** | ملف المريض: حجوزات وتقارير قابلة للتنزيل وإعدادات حساب. |
| 🔐 **حسابات وأدوار** | دخول/تسجيل بإيميل وباسورد مع فحص ضد الروبوت، ولوحة أدمن خلف الدخول لإدارة الدكاترة وطلبات الانضمام والتوثيق. |
| 💚 **تبرع لكشف محتاج** | خطوات واضحة وملخص وإيصال مرجعي موضح إنه **طلب غير مدفوع** لحد ربط بوابة دفع رسمية — بدون أي خصم وهمي. |
| 🌗 **عربي/إنجليزي + ليل/نهار** | RTL/LTR كامل بدون تسريب لغة، ووضع داكن كامل، وأنيميشن سكرول على كل عنصر مع احترام `prefers-reduced-motion`. |
| 📱 **موبايل أولًا** | متجاوب ومتحقق عند 360px و500px والديسكتوب، أهداف لمس ≥44px، وخط IBM Plex Sans Arabic. |

## 🛠️ التقنيات

- **Angular 22** — standalone components + signals
- **TypeScript 6** · CSS حديث بمتغيرات تصميم (`src/design/design-tokens.json`)
- **Supabase** — Postgres + Auth + Row Level Security (السكيما في `supabase/migrations/`)
- **Vercel** — نشر مستمر من فرع `main`

## 🎨 الهوية

- الشعار: حرف **H** هندسي بنبضة قلب، تدرج Teal `#009688` → Blue `#0077B6` ونبضة Mint `#2EE6A8`
- الخلفية الفاتحة `#F7F3EC` والداكنة `#07181C`، والذهبي `#F5A623` للتقييمات فقط
- الخط: **IBM Plex Sans Arabic** بأوزان 400/500/600/700

## 🚀 التشغيل

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build
```

## 🗂️ بنية المشروع

```text
src/app/            واجهة المنصة: بحث، حجز، فرز أعراض، تقارير، حساب، أدمن
src/app/core/       بيانات الدكاترة والمناطق (342 منطقة) ومنطق البحث
src/design/         توكنز التصميم
public/             الشعار والأيقونة وصور التخصصات
supabase/migrations سكيما قاعدة البيانات وسياسات RLS
docs/               البانر ومواصفات الفيديو التعريفي
```

## 📌 الحالة بصدق

الموقع الحي شغال ومتحقق منه تصميمًا ومنطقًا على الموبايل والكمبيوتر. حاليًا الحسابات وتعديلات الدكاترة محلية في المتصفح (`localStorage`) والدكاترة بيانات عرض تجريبية موسومة بوضوح، لحد ما يتم ربط مشروع Supabase الخاص بحياة وتوثيق الدكاترة الحقيقيين وبوابة دفع رسمية — وساعتها بس تبقى إنتاجية بالكامل.

## 👨‍💻 صاحب المشروع

**Eng || Mohamed Reda** — [GitHub @mohamed-0-reda](https://github.com/mohamed-0-reda)

> حياة.. اطمئنانك يبدأ من هنا 💚
