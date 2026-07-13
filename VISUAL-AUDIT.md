# Audit vizual — „Cinematic Glam Editorial"

Audit realizat cu Playwright (Chromium), la 390×844, 768×1024, 1440×900 și 1920×1080, pe
build-ul local (`next build` + `next start`), pe toate rutele principale (`/`, `/contact`).
Pentru fiecare breakpoint: captură full-page + verificare automată de overflow orizontal
(`scrollWidth` vs `clientWidth`).

## Constatări și remedieri

### 1. Placeholder-uri vizuale „de tip machetă" (critic)

**Constatare:** imaginile demonstrative anterioare erau dreptunghiuri aproape goale, cu text
vizibil „fotografie de înlocuit" ars în imagine — exact tiparul pe care direcția
„Cinematic Glam Editorial" îl interzice explicit.

**Remediere:** toate cele 21 de imagini din `public/placeholders/` au fost regenerate ca artă
vectorială originală, bogată vizual (fundaluri color-block, siluetă-linie tip fashion croquis,
motive de pensulă/botanice/arhitecturale, textură grain) — vezi `scripts/generate-placeholders.mjs`
și `DEMO-MEDIA-SOURCES.md` pentru detalii complete și instrucțiuni de înlocuire din Sanity.
Niciun text „de înlocuit" nu mai este vizibil pe nicio imagine.

### 2. Date de contact placeholder, vizibile ca atare (critic)

**Constatare:** telefon, WhatsApp și adresă erau valori evident false (`+40 7XX XXX XXX`,
`Râmnicu Vâlcea (adresă de completat)`), afișate identic în header, footer, homepage, pagina de
contact, JSON-LD și seed script.

**Remediere:** înlocuite peste tot cu datele reale furnizate (`0771 673 761`, adresa
„Regina Maria nr. 7, Spațiu Comercial, Râmnicu Vâlcea, Vâlcea", program „Doar pe bază de
programare"). `lib/utils.ts` normalizează acum orice format local/internațional de telefon la
E.164 pentru `tel:`/WhatsApp. Email și Instagram **nu au fost inventate** — rămân necompletate
(`undefined`) și pur și simplu nu apar pe site până nu sunt introduse în Sanity (fără notă de
placeholder vizibilă, pentru a nu introduce un gol vizual inutil).

### 3. Secțiune de locație minimală, fără acțiune (major)

**Constatare:** secțiunea finală de contact de pe homepage era un rând de text simplu, fără hartă,
fără buton de navigare, fără fotografie.

**Remediere:** `LocationEditorial` — compoziție split-screen, fotografie de fundal, adresă, program
și trei acțiuni reale: „Deschide în Google Maps", „Pornește navigarea" (link `dir/?api=1`), „Sună
acum". Pagina `/contact` a primit aceleași trei acțiuni lângă harta încorporată (`MapEmbed`), plus
o imagine de rezervă dacă harta nu se încarcă.

### 4. Buton WhatsApp generic (minor–major)

**Constatare:** buton rotund static, mesaj predefinit generic, fără adaptare mobil/desktop.

**Remediere:** buton icon-only care se extinde cu text la `hover` pe desktop, poziționat cu
`env(safe-area-inset-bottom)` pe mobil, mesaj predefinit exact cel cerut („Bună, Alexandra! Am
văzut site-ul și doresc informații despre o programare."), eveniment de analytics trimis doar
după consimțământul de cookie-uri (`lib/consent.ts`).

### 5. Lipsă elemente de identitate vizuală distinctă (major)

**Constatare:** în afara paletei/fontului, site-ul nu avea niciun element grafic recognoscibil
propriu brandului.

**Remediere — 3 elemente de identitate implementate:**
- **Look Index** — numerotare editorială (01, 02...) pe lista de cursuri și pe mozaicul de
  portofoliu.
- **Before/After Reveal slider** — comparator accesibil (input `range` nativ, navigabil de la
  tastatură, `aria-label`) în secțiunea „Înainte și după".
- **Signature Mark** — o mică semnătură grafică desenată de mână (`SignatureMark.tsx`), folosită
  lângă cuvintele Alexandrei în secțiunea „Artist".

### 6. Verificare full-page cu animații scroll-triggered

**Constatare tehnică (proces de audit, nu bug de producție):** capturile full-page inițiale au
arătat secțiuni aparent „goale" sub prima fereastră vizibilă — cauza a fost că scriptul de
verificare făcea `screenshot({ fullPage: true })` fără să parcurgă efectiv pagina prin scroll
incremental, așa că animațiile `whileInView` (Framer Motion, componenta `Reveal`) nu apucau să se
declanșeze înainte de captură. Corectat în scriptul de audit (scroll incremental cu pauze înainte
de fiecare captură); nu a fost nevoie de nicio modificare de cod în site.

## Verificare finală

- Niciun overflow orizontal detectat la niciunul dintre cele 4 breakpoints, pe `/` sau `/contact`.
- `npm run lint`, `npm run typecheck`, `npm run build` — toate fără erori.
- `prefers-reduced-motion` respectat (verificare globală CSS existentă, nemodificată).

## Limitare cunoscută, comunicată explicit

Mediul de lucru blochează la nivel de rețea orice host de stock photo/video (vezi
`DEMO-MEDIA-SOURCES.md`). Toate imaginile rămân artă vectorială generativă — nu fotografii reale
— până la încărcarea de conținut real în Sanity.

---

## Runda 2 — restructurare pe scene + audit repetat

Audit repetat cu Playwright la aceleași 4 breakpoints, pe rute suplimentare
(`/`, `/contact`, `/servicii`, `/cursuri`, `/portofoliu`, `/despre`), full-page + capturi
punctuale pe fiecare scenă a homepage-ului.

### 7. Homepage restructurat pe 10 scene cinematice

Hero („The Reveal”, cu cod de ediție și microtext), Manifest, „The Face” (close-up full-bleed cu
text suprapus — scenă nouă), Bridal („BRIDAL, REIMAGINED”), Occasion („YOUR MOMENT. AMPLIFIED.”),
Înainte/După, Beauty Motion (bandă de detalii cu scroll-scrub), Academy (sintaxă de curs
numerotată, cu status/durată/nivel), Portofoliu (film strip orizontal cu lightbox), Alexandra
(portret artist), CTA final („READY TO BE UNFORGETTABLE?”), Locație. Copy nou pe fiecare scenă,
în română cu accente în engleză, conform direcției cerute — toate textele rămân editabile din
Sanity (`homepage.*`, nu hardcodate în componente).

### 8. Bug real găsit și reparat: overflow orizontal pe mobil (critic)

**Constatare:** după rescrierea copy-ului homepage cu titluri pe mai multe linii
(`whitespace-pre-line`), titlul final „READY TO BE\nUNFORGETTABLE?” producea un overflow
orizontal real de 68px la 390px lățime (`scrollWidth: 458` vs `clientWidth: 390`) — cuvântul
„UNFORGETTABLE?” nu avea niciun punct de rupere posibil la dimensiunea mare de font.

**Diagnostic:** ancheta inițială a suspectat benzile orizontale noi (Beauty Motion, Portofoliu),
dar testarea izolată (ascunderea pe rând a fiecărei secțiuni) a identificat exact secțiunea
`CtaStatement` ca sursă reală — benzile orizontale erau deja corect izolate prin
`overflow-hidden`/`overflow-x-auto` și nu contribuiau la overflow-ul paginii.

**Remediere:** adăugat `break-words` pe toate titlurile homepage cu `whitespace-pre-line`
(Hero, Manifest, „The Face”, Alexandra, CTA final), ca plasă de siguranță pentru orice cuvânt
lung la dimensiuni mari de font. Verificat: overflow-ul a dispărut complet, la toate cele 4
breakpoints.

### 9. Elemente de identitate suplimentare adăugate

Pe lângă Look Index, Before/After și Signature Mark (runda 1), s-au adăugat:
- **Beauty Film Scrub** — banda „Beauty Motion” se deplasează discret (±4/8%) cu progresul de
  scroll (Framer Motion `useScroll`/`useTransform`), fără scroll hijacking; dezactivat complet la
  `prefers-reduced-motion`.
- **Signature Cursor** — un cerc mic cu etichetă („VIEW” pe portofoliu, „DRAG” pe sliderul
  Before/After, „PLAY” pe video hero dacă există), activ doar pe desktop cu mouse fin
  (`hover: hover) and (pointer: fine)`), dezactivat la touch și reduced-motion, pur decorativ
  (`pointer-events-none`, `aria-hidden`), nu interferează cu tastatura sau click-urile.

### Verificare finală (runda 2)

- Niciun overflow orizontal la niciunul dintre cele 4 breakpoints, pe nicio rută verificată.
- `npm run lint`, `npm run typecheck`, `npm run build` — toate fără erori.
- Reverificat: mediul de rețea tot blochează stock photo/video (vezi actualizarea din
  `DEMO-MEDIA-SOURCES.md`).
