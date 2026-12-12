# Mening moliyam

Daromad va xarajatlarni hisobga olish ilovasi (HTML + CSS + JavaScript). Tillar: O'zbekcha / Русский.

## Ikki rejim
- **Lokal rejim** (`config.js` bo'sh): ma'lumotlar shu brauzerda saqlanadi. Sinov hisobi: `admin / 1234`.
- **Bulut rejimi** (`config.js` to'ldirilgan): hisoblar va operatsiyalar Supabase'da saqlanadi, istalgan qurilmadan kirish mumkin.

## Bulut rejimini yoqish (Supabase, bepul)
1. supabase.com → New project (bepul tarif).
2. **SQL Editor** → `supabase.sql` faylidagi kodni qo'yib, **Run** bosing.
3. **Authentication → Sign In / Providers → Email**: **Confirm email** ni **o'chiring** → Save.
4. **Project Settings → API** (yoki Connect): *Project URL* va *Publishable (anon) key* ni nusxalang.
5. `config.js` ga joylang:
   ```js
   supabaseUrl: "https://XXXX.supabase.co",
   supabaseKey: "sb_publishable_...",
   ```
6. Fayllarni GitHub'ga qayta yuklang (config.js ni almashtiring). Sayt 1–2 daqiqada yangilanadi.

Publishable/anon kalit ochiq bo'lishi normal: ma'lumotlarni `supabase.sql` dagi RLS qoidasi himoya qiladi (har kim faqat o'z yozuvlarini ko'radi). Hech qachon `service_role` kalitni qo'ymang.

Agar ro'yxatdan o'tishda "email invalid" xatosi chiqsa, `config.js` dagi `emailDomain` ni boshqa domenga o'zgartiring.

## GitHub Pages
Settings → Pages → Branch: `main`, Folder: `/ (root)`.
