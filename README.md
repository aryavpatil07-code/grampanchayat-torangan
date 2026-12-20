# ग्रामपंचायत तोरंगण — गाव माहिती व्यवस्थापन प्रणाली

A working prototype of a village-data management app for **Grampanchayat Torangan**, built so a government official can log in and record, update, and store village information — either by filling forms manually or by **uploading / exporting Excel (.xlsx / .csv)**.

The UI/UX follows the Figma design and is fully in Marathi.

## Sections (१–११)

1. **ग्रामपंचायत नोंदवही** — family / household register
2. **भौगोलिक क्षेत्र** — land use (charts), crops, farmer lists
3. **शिक्षण व्यवस्था** — anganwadi staff, children, facilities
4. **आरोग्य उपकेंद्र** — health sub-centre staff & services
5. **गावातील सुविधा** — village facilities
6. **नळ पाणी पुरवठा योजना** — water connections (per hamlet)
7. **आवास योजना** — housing scheme beneficiaries
8. **समित्या व गट** — committees & groups with members
9. **गावातील बचत गट** — self-help groups & loans
10. **आपले सरकार सेवा केंद्र** — service centre & operators
11. **ग्रामपंचायत कर वसुली** — tax & water-charge collection

## Features

- 🔐 Officer login with village selection
- 📝 Add / edit / delete records in every table
- 📤 **Excel import** and 📥 **Excel export** + downloadable templates on each table
- 🖼️ Photo upload for staff (stored locally, auto-resized)
- 📊 Charts for land-use distribution
- 💾 All data saved in the **browser (localStorage)** — refresh-safe, with a reset-to-sample option

## No backend, no secrets

This is a 100% client-side app. There is **no API, no server, no database and no secret keys** — so nothing can leak. Village data lives only in the user's own browser.

## Tech

React + TypeScript + Vite + Tailwind CSS · Recharts · SheetJS (xlsx) · lucide-react · Noto Sans Devanagari

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```

## Deploy

Static SPA — deploys to Vercel with zero config (`vercel.json` handles SPA routing).
