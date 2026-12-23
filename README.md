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
- 💾 **Real database (Supabase, free tier)** — every edit auto-saves; officers log in with email + password and see only their own village
- 🗂️ Every imported Excel file is kept in Supabase Storage, and every change is recorded in an audit log
- 🧪 Without Supabase settings the app still runs as the old browser-only demo (localStorage)

## Database setup (free, ~10 minutes)

1. Create a free project at https://supabase.com (region: Mumbai `ap-south-1`).
2. **SQL Editor → New query →** paste all of [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
3. **Authentication → Sign In / Providers → Email:** keep email login on and turn **off** "Allow new users to sign up" (officers are added by the admin only).
4. **Add each officer:** Authentication → Users → *Add user* (email + password, tick *Auto confirm*). Then run the `insert into public.profiles …` snippet at the bottom of `schema.sql` with that email, the officer's name and village.
5. **Project Settings → API:** copy the *Project URL* and the *anon public* key.
6. **Vercel → Project → Settings → Environment Variables:** add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (all environments) → **Redeploy**.

The anon key is designed to be public; security comes from Row Level Security in `schema.sql`. Never put the `service_role` key in this app.

### How data is stored

| Table | What it holds |
|---|---|
| `profiles` | officer → village link |
| `village_data` | one JSONB document per (village, section 1–11) |
| `uploads` + Storage bucket `uploads` | the original Excel/CSV files that were imported |
| `audit_log` | automatic before/after snapshot of every save |

A daily Vercel Cron (`/api/keepalive`) pings the database so the free project is not paused after 7 idle days. Free tier has no automatic backups — use **Excel निर्यात** or Supabase → Database → Backups/`pg_dump` regularly.

## Tech

React + TypeScript + Vite + Tailwind CSS · Supabase (Postgres, Auth, Storage) · Recharts · SheetJS (xlsx) · lucide-react · Noto Sans Devanagari

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in Supabase values (or leave out for demo mode)
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```

## Deploy

Deploys to Vercel; `vercel.json` handles SPA routing and the daily keep-alive cron.
