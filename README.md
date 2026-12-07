# Chat — React + Vite PWA

Ikki foydalanuvchi o'rtasidagi oddiy chat ilovasi. Sayt **PWA**: uni telefonga ilova sifatida o'rnatish mumkin va internet bo'lmaganda ham ishlaydi (xabarlar brauzerning localStorage'ida saqlanadi).

## Ishga tushirish

```bash
npm install
npm run dev       # ishlab chiqish rejimi
npm run build     # production build (dist/)
npm run preview   # build'ni lokal tekshirish: PWA faqat build'da ishlaydi
```

## PWA

- `vite.config.js` — `vite-plugin-pwa` sozlamalari: ilova nomi, ranglar, ikonkalar va offline kesh.
- `public/` — ikonkalar: `icon.svg` (favicon), `pwa-*.png` (Android), `maskable-icon-512x512.png` (Android moslashuvchan ikonka), `apple-touch-icon-180x180.png` (iPhone).
- Yangi versiya joylanganda ilova keyingi ochilishida o'zi yangilanadi.

### Telefonga o'rnatish

Sayt tepasida **"O'rnatish"** paneli chiqadi (`src/components/InstallBanner.jsx`). Ilova o'rnatilgan bo'lsa yoki panel yopilsa (7 kunga), u ko'rinmaydi.

- **Android (Chrome, Edge, Samsung Internet):** "O'rnatish" tugmasi tizimning o'rnatish oynasini ochadi — bitta bosish bilan ikonka ekranga chiqadi.
- **iPhone (Safari):** Apple saytlarga ilovani o'zi o'rnatishga ruxsat bermaydi, shuning uchun tugma ekranda ko'rsatma ochadi: **Ulashish** → **Bosh ekranga qo'shish** → **Qo'shish**.
- Boshqa Android brauzerlarda (masalan Firefox) tugma menyu orqali o'rnatish ko'rsatmasini ochadi.

## Netlify'ga joylash

`netlify.toml` tayyor: build buyrug'i, `dist` papkasi, Node 22 va PWA fayllari uchun kesh sarlavhalari.

1. [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → GitHub → shu repo.
2. Sozlamalar `netlify.toml` dan avtomatik olinadi → **Deploy**.

PWA faqat HTTPS orqali ishlaydi; Netlify buni avtomatik ta'minlaydi.
