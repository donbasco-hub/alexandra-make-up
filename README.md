# Alexandra Make Up — alexandramakeup.ro

Site premium pentru studioul de machiaj **Alexandra Make Up** (Râmnicu Vâlcea): servicii de
machiaj, cursuri, portofoliu, programări și panou de administrare (Sanity Studio).

Construit cu Next.js 16 (App Router), TypeScript strict, Tailwind CSS v4 și Sanity CMS.

## Cuprins

1. [Cerințe](#1-cerințe)
2. [Instalare](#2-instalare)
3. [Configurarea Sanity](#3-configurarea-sanity)
4. [Variabile de mediu](#4-variabile-de-mediu)
5. [Rularea locală](#5-rularea-locală)
6. [Preview / live editing](#6-preview--live-editing)
7. [Publicarea pe Vercel](#7-publicarea-pe-vercel)
8. [Conectarea domeniului alexandramakeup.ro](#8-conectarea-domeniului-alexandramakeupro)
9. [Modificarea conținutului din Sanity](#9-modificarea-conținutului-din-sanity)
10. [Încărcarea fotografiilor](#10-încărcarea-fotografiilor)
11. [Configurarea Resend (email)](#11-configurarea-resend-email)
12. [Configurarea Analytics](#12-configurarea-analytics)
13. [Verificări înainte de producție](#13-verificări-înainte-de-producție)
14. [Backup și întreținere](#14-backup-și-întreținere)

---

## 1. Cerințe

- Node.js **20.9+** (recomandat 22 LTS)
- npm (nu folosi yarn/pnpm/bun, decât dacă ai un motiv tehnic clar)
- Un cont [sanity.io](https://www.sanity.io) (gratuit) pentru CMS
- Opțional: cont [resend.com](https://resend.com) pentru emailuri, cont Vercel pentru găzduire

## 2. Instalare

```bash
npm install
cp .env.example .env.local
```

Completează `.env.local` conform secțiunii [Variabile de mediu](#4-variabile-de-mediu). Fără
niciun Sanity configurat, site-ul rulează în continuare, cu conținut demonstrativ (fallback)
definit în `lib/demo-data.ts`.

## 3. Configurarea Sanity

1. Creează un proiect nou pe [manage.sanity.io](https://manage.sanity.io) (sau rulează
   `npx sanity@latest init` dintr-un alt folder și copiază ID-ul de proiect).
2. Adaugă în `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=id-ul-tău-de-proiect
   NEXT_PUBLIC_SANITY_DATASET=production
   ```
3. Generează un token cu drept de **citire** (Viewer) din
   `manage.sanity.io → API → Tokens` și pune-l în `SANITY_API_READ_TOKEN` — este folosit pentru
   preview/draft mode.
4. Generează un token cu drept de **scriere** (Editor) și pune-l în `SANITY_API_WRITE_TOKEN` —
   este folosit de scriptul de seed și pentru salvarea cererilor din formulare.
5. Rulează `npm run seed` pentru a încărca automat conținutul demonstrativ (servicii, cursuri,
   portofoliu, testimoniale, FAQ, homepage, despre, contact, setări) în dataset-ul tău. Poți
   rula scriptul din nou oricând — suprascrie aceleași documente, nu creează duplicate.
6. Pornește site-ul (`npm run dev`) și accesează `http://localhost:3000/studio` pentru a te
   autentifica cu contul tău Sanity și a edita conținutul.

## 4. Variabile de mediu

Vezi `.env.example` pentru lista completă, cu explicații. Rezumat:

| Variabilă                        | Obligatorie | Descriere                                                          |
| -------------------------------- | ----------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Nu*         | ID-ul proiectului Sanity                                           |
| `NEXT_PUBLIC_SANITY_DATASET`     | Nu          | Implicit `production`                                              |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Nu          | Implicit o dată fixă                                               |
| `SANITY_API_READ_TOKEN`          | Nu*         | Necesar pentru preview/draft mode                                  |
| `SANITY_API_WRITE_TOKEN`         | Nu*         | Necesar pentru seed și salvarea cererilor din formulare            |
| `SANITY_REVALIDATE_SECRET`       | Nu*         | Actualizare instantă la Publish — vezi secțiunea 6.1                |
| `NEXT_PUBLIC_SITE_URL`           | Recomandat  | Domeniul public, folosit în SEO                                    |
| `RESEND_API_KEY`                 | Nu*         | Fără ea, formularele funcționează demonstrativ (fără email trimis) |
| `RESEND_FROM_EMAIL`              | Nu          | Adresa expeditor                                                   |
| `RESEND_TO_EMAIL`                | Nu*         | Adresa administratorului care primește cererile                    |

\* Site-ul se construiește și rulează fără aceste variabile, folosind conținut demonstrativ /
mod demonstrativ pentru formulare — dar pentru producție reală ele trebuie completate.

## 5. Rularea locală

```bash
npm run dev
```

Deschide `http://localhost:3000`. Panoul de administrare este la `http://localhost:3000/studio`.

## 6. Preview / live editing

Studio-ul include **Presentation Tool** cu Visual Editing: din `/studio`, tab-ul „Presentation"
afișează site-ul live într-un iframe, cu editare vizuală — poți da click pe un text din preview
pentru a ajunge direct la câmpul corespunzător din formularul de editare. Modificările nepublicate
apar imediat în preview (draft mode), fără să afecteze vizitatorii site-ului public.

## 6.1 Actualizare instantă a site-ului la Publish (webhook)

Fără nicio configurare suplimentară, site-ul preia oricum conținutul nou din Sanity automat, în
cel mult 60 de secunde (revalidare pe bază de timp, activă implicit — vezi
`sanity/lib/fetch.ts`). Pentru actualizare aproape instantă (de obicei sub 10 secunde), fără
niciun cost suplimentar de infrastructură:

1. Generează o valoare secretă (orice șir aleatoriu lung, ex. cu `openssl rand -hex 32`) și
   pune-o în variabila de mediu `SANITY_REVALIDATE_SECRET` (local și în Vercel).
2. Pe [manage.sanity.io](https://manage.sanity.io) → proiectul tău → **API** → **Webhooks** →
   „Add webhook".
3. **URL**: `https://alexandramakeup.ro/api/revalidate` (sau domeniul tău).
4. **Dataset**: `production` (sau cel folosit).
5. **Trigger on**: Create, Update, Delete.
6. **Projection**: `{"_type": _type, "slug": slug.current}`.
7. **Secret**: aceeași valoare pusă la pasul 1.
8. Salvează. Din acest moment, orice Publish din Studio declanșează instant actualizarea site-ului
   (`app/api/revalidate/route.ts` verifică semnătura webhook-ului și invalidează cache-ul exact
   pentru tipul de conținut modificat).

Această configurare se face o singură dată, de către persoana care administrează găzduirea — nu
necesită nicio acțiune ulterioară din partea Alexandrei.

## 7. Publicarea pe Vercel

1. Împinge (push) codul într-un repository GitHub.
2. Pe [vercel.com](https://vercel.com), „Add New Project" → importă repository-ul.
3. Framework Preset: Next.js (detectat automat).
4. Adaugă toate variabilele din `.env.local` în Vercel → Project Settings → Environment
   Variables (pentru Production, Preview și Development, după caz).
5. Deploy. Build command implicit (`next build`) și output implicit funcționează fără configurare
   suplimentară.

## 8. Conectarea domeniului alexandramakeup.ro

1. În Vercel → Project → Settings → Domains, adaugă `alexandramakeup.ro` (și, dacă vrei,
   `www.alexandramakeup.ro` cu redirect către domeniul principal).
2. La registrarul de domeniu, configurează DNS-ul conform instrucțiunilor afișate de Vercel
   (de regulă un record `A`/`ALIAS` către Vercel pentru domeniul rădăcină și un `CNAME` pentru
   `www`).
3. Actualizează `NEXT_PUBLIC_SITE_URL=https://alexandramakeup.ro` în variabilele de mediu de
   producție și redeployează.
4. Așteaptă propagarea DNS (poate dura până la 24-48h) și verifică certificatul SSL emis automat
   de Vercel.

## 9. Modificarea conținutului din Sanity

Vezi și `CONTENT-GUIDE.md` pentru instrucțiuni simple, pas cu pas, destinate administratorului
fără experiență tehnică. Pe scurt: accesează `/studio`, alege secțiunea din meniul din stânga
(Servicii, Cursuri, Portofoliu, etc.), editează câmpurile și apasă **Publish**.

## 10. Încărcarea fotografiilor

În Studio, orice câmp de tip fotografie are un buton de upload (drag & drop este acceptat).
Recomandări:

- Fotografii mari, de calitate (minim 1600px lățime pentru imaginile principale).
- Format JPG sau WebP pentru fotografii reale (nu SVG — SVG-urile din `public/placeholders/`
  sunt doar substitute temporare, clar etichetate, pentru dezvoltare).
- Completează întotdeauna **textul alternativ** (alt) — este obligatoriu pentru accesibilitate
  și SEO.
- Folosește instrumentul de hotspot din Sanity pentru a controla cadrarea pe ecrane mici.

## 11. Configurarea Resend

1. Creează un cont pe [resend.com](https://resend.com) și verifică-ți domeniul de trimitere
   (`alexandramakeup.ro`) conform instrucțiunilor lor (înregistrări DNS).
2. Generează o cheie API și pune-o în `RESEND_API_KEY`.
3. Setează `RESEND_FROM_EMAIL` (o adresă de pe domeniul verificat) și `RESEND_TO_EMAIL` (adresa
   administratorului care trebuie să primească cererile de programare/înscriere).
4. Fără aceste variabile, formularele rămân complet funcționale pentru vizitatori (validare,
   confirmare pe ecran), dar emailurile nu se trimit — este afișat un mesaj clar în consola
   serverului (`[email] Resend nu este configurat...`).

## 12. Configurarea Analytics

Vercel Analytics și Speed Insights sunt incluse (`@vercel/analytics`, `@vercel/speed-insights`)
și pornesc automat pe Vercel, fără cheie API — dar **doar după ce vizitatorul acceptă
cookie-urile** din bannerul afișat (`components/CookieConsent.tsx`). Poți dezactiva complet
analytics-ul din Studio → Setări generale → „Activează Vercel Analytics & Speed Insights".

## 13. Verificări înainte de producție

```bash
npm run lint
npm run typecheck
npm run build
```

Verifică manual: toate rutele se încarcă, formularele trimit cereri (verifică emailul sau log-ul
din consolă), fotografiile au alt text, `/sitemap.xml` și `/robots.txt` sunt corecte, datele de
contact din `contactInfo` nu mai sunt placeholder-e, iar cursul profesional de bază are statutul
corect (nu-l prezenta ca „acreditat" până nu este confirmat oficial).

## 14. Backup și întreținere

- Sanity păstrează automat un istoric al documentelor (tab „History" pe fiecare document) — poți
  restaura o versiune anterioară din Studio.
- Pentru un backup complet al dataset-ului: `npx sanity@latest dataset export production backup.tar.gz`
  (rulează periodic și păstrează arhiva într-un loc sigur).
- Actualizează periodic dependențele (`npm outdated`, apoi `npm update` cu grijă, testând
  `npm run build` după fiecare actualizare majoră).

---

## Structura proiectului

```
app/                    Rute Next.js (App Router)
  (site)/                 Grupul de rute al site-ului public (layout propriu)
  studio/                 Sanity Studio, la /studio
  api/draft-mode/         Rute pentru activarea/dezactivarea preview-ului
components/
  ui/                     Componente vizuale reutilizabile (Button, Container, ...)
  layout/                 Header, Footer, navigare mobilă, buton WhatsApp
  sections/               Secțiunile paginii principale și carduri de listare
  forms/                  Formulare (React Hook Form + Zod)
  portfolio/              Galerie + lightbox
  motion/                 Wrapper de animație (Reveal)
  seo/                    JSON-LD
sanity/
  schemaTypes/            Toate schemele Sanity (singletons, documente, obiecte)
  lib/                    Client Sanity, image builder, fetch cu fallback
  structure.ts             Structura meniului din Studio (în română)
lib/
  queries/                Interogări Sanity + fallback la demo-data
  actions/                Server Actions pentru formulare
  validations/            Scheme Zod
  email/                  Integrare Resend
  seo/                    Metadata + JSON-LD helpers
  demo-data.ts             Conținut demonstrativ (fallback + sursă pentru seed)
types/                  Tipuri TypeScript (Sanity brut + „view models")
scripts/seed.ts         Script de populare a unui proiect Sanity real
public/placeholders/    Fotografii placeholder, clar etichetate, de înlocuit
```

## Comenzi disponibile

```bash
npm run dev          # server de dezvoltare
npm run build        # build de producție
npm run start        # rulează build-ul de producție
npm run lint         # ESLint
npm run typecheck    # verificare TypeScript
npm run format       # Prettier (scrie modificările)
npm run seed         # populează Sanity cu conținut demonstrativ
```
