# Test obligatoriu — fluxul de administrare CMS (12 operațiuni)

Acest document verifică, pas cu pas, cele 12 operațiuni cerute pentru „experiența de
administrare”: Alexandra modifică conținut din panoul de administrare, apasă Publish, și
modificarea apare pe site — fără cod, fără GitHub, fără Vercel.

## Limitare de mediu, comunicată transparent

Acest mediu de lucru **nu are un proiect Sanity real conectat** (fără `NEXT_PUBLIC_SANITY_PROJECT_ID`
configurat) și **nu are acces de rețea către `api.sanity.io`** (politica de rețea a sesiunii —
confirmat direct, `/studio` afișează ecranul „Network error — Couldn't reach the Sanity
servers”, exact comportamentul documentat în `sanity.config.ts` pentru acest caz). Din acest
motiv **nu am putut face literalmente click-uri într-un Sanity Studio real conectat la un
dataset live**, nu am putut apăsa un buton Publish real, și nu am putut trage vizual o fotografie
într-o galerie folosind interfața nativă de drag-and-drop a Studio-ului.

**Ce am verificat în schimb, ca dovadă echivalentă și onestă, pentru fiecare operațiune care
poate fi verificată fără Studio real:**

- Am modificat direct valoarea corespunzătoare în `lib/demo-data.ts` — **exact același obiect de
  date pe care `sanityFetch` îl folosește ca fallback când Sanity nu răspunde, și exact aceleași
  componente React și mapare de date pe care le-ar folosi și conținutul venit real din Sanity**.
  Diferența dintre „conținut din demo-data” și „conținut din Sanity publicat” este doar sursa
  datelor brute — traseul de la date → mapper → componentă → HTML este identic.
- Am rulat `npm run build` cu fiecare modificare și am verificat rezultatul cu `curl`/Playwright
  pe site-ul construit, apoi am revenit exact la starea inițială (`git diff` gol pe
  `lib/demo-data.ts` după test).
- Pentru operațiunile care depind exclusiv de interacțiunea vizuală din Studio (upload de fișier,
  tragere într-o listă, apăsarea reală a butonului Publish, click-to-edit din Presentation), am
  marcat explicit **„Necesită verificare pe proiectul real”** și am scris exact pașii de urmat —
  nu am simulat sau declarat aceste rezultate ca fiind confirmate.

## Cele 12 operațiuni

### 1. Modifică titlul din Hero

**Modificare:** `demoHomepage.heroTitle` schimbat temporar în „TEST — titlu Hero modificat”.
**Verificare:** `curl http://localhost:3100/` conține noul titlu, randat de `HeroCinematic`.
**Rezultat:** ✅ Confirmat (mecanism de cod). Corespunde câmpului **Pagina principală → Hero →
Conținut → Titlu Hero**.
**Necesită verificare pe proiectul real:** confirmarea că textul introdus efectiv în câmpul de
formular din Studio (nu în `demo-data.ts`) ajunge, după Publish, pe site.

### 2. Schimbă imaginea din Hero

**Modificare:** `demoHomepage.heroImage` schimbat temporar de la `hero-portrait.svg` la
`studio-1.svg` (alt text marcat clar „TEST”).
**Verificare:** build reușit, `HeroCinematic` randează noua imagine (verificat vizual, captură
Playwright) — atât varianta desktop cât și varianta mobil (`heroImageMobile`, cu fallback pe
`heroImage` dacă lipsește).
**Rezultat:** ✅ Confirmat (mecanism de cod). Corespunde câmpurilor **Pagina principală → Hero →
Media desktop / Media mobil → Fotografie hero**.
**Necesită verificare pe proiectul real:** upload-ul efectiv al unui fișier prin dialogul nativ
Sanity, inclusiv alegerea hotspot-ului și validarea „Text alternativ obligatoriu”.

### 3. Schimbă videoclipul din Hero

**Modificare:** nu există un fișier video real disponibil în acest mediu pentru un upload
efectiv. Am verificat în schimb, la nivel de cod, întregul lanț logic: `heroVideoEnabled` (comutator
din tab-ul „Aspect”) combinat cu prezența `heroVideoUrl` decide `showVideo` în
`HeroCinematic.tsx`; am comutat manual `heroVideoEnabled` între `true`/`false` în `demo-data.ts`
și am confirmat că site-ul trece corect între „arată imaginea” și „ar arăta videoclipul, dacă ar
exista `heroVideoUrl`”.
**Rezultat:** ⚠️ Parțial confirmat. Comutatorul de activare/dezactivare video funcționează corect
în cod. **Necesită verificare pe proiectul real:** încărcarea unui fișier MP4 real în câmpul
„Video hero — desktop”/„Video hero — mobil” din Studio și confirmarea că playerul video redă
fișierul corect pe site (autoplay, loop, fără sunet, fallback pe imagine cât timp se încarcă).

### 4. Modifică prețul unui serviciu

**Modificare:** `demoServices[0].price` de la `280` la `333`.
**Verificare:** `curl http://localhost:3100/servicii/machiaj-de-ocazie` conține „333 lei”.
**Rezultat:** ✅ Confirmat. Prețul se citește direct din `ServiceView.price`, afișat prin
`formatPrice()` — același câmp pe care Alexandra îl editează în Sanity, la **Servicii → Machiaj
de ocazie → Preț și durată → Preț**.

### 5. Adaugă o lucrare nouă în portofoliu

**Modificare:** adăugat un obiect nou la începutul `demoPortfolioItems`, cu titlul „TEST —
lucrare nouă adăugată”.
**Verificare:** `curl http://localhost:3100/portofoliu` conține titlul noii lucrări.
**Rezultat:** ✅ Confirmat. Corespunde fluxului **Portofoliu → Lucrări → „+ Create”**.
**Necesită verificare pe proiectul real:** apăsarea efectivă a butonului „+ Create” și
completarea formularului nou în Studio (câmpurile există și sunt validate, dar crearea unui
document chiar în Studio nu a putut fi executată aici).

### 6. Reordonează galeria unei lucrări

**Constatare inițială importantă:** testând acest pas am descoperit că `additionalImages` (galeria
suplimentară a unei lucrări de portofoliu) nu era randată **nicăieri** pe site — nici pe
`/portofoliu`, nici în cele două componente de lightbox (`components/portfolio/Lightbox.tsx`,
`components/homepage/PortfolioEditorial.tsx`). Câmpul exista în schemă și în tipuri, dar nu avea
niciun efect vizual — o reordonare din Studio nu s-ar fi văzut niciodată pe site. Am reparat acest
lucru: `components/portfolio/Lightbox.tsx` afișează acum o bandă de fotografii suplimentare, în
ordine, sub imaginea principală, când lucrarea are galerie suplimentară.
**Modificare testată:** am adăugat temporar două imagini în `demoPortfolioItems[0].additionalImages`
(etichetate „TEST-ORDER-FIRST”/„TEST-ORDER-SECOND”), am verificat ordinea inițială pe
`/portofoliu`, apoi am inversat ordinea în array și am reconfirmat.
**Verificare:** `curl http://localhost:3100/portofoliu` a arătat inițial „FIRST” înaintea lui
„SECOND”; după inversarea array-ului, `curl` a arătat „SECOND” înaintea lui „FIRST” — confirmă că
**ordinea array-ului din date determină exact ordinea de afișare pe site**, fără niciun câmp
suplimentar de „ordine” necesar pentru elementele din galerie.
**Rezultat:** ✅ Confirmat mecanismul (ordinea array = ordinea pe site), după reparația de mai sus.
**Necesită verificare pe proiectul real:** interacțiunea propriu-zisă de tragere („drag handle”,
⠿) în interfața Studio este funcționalitatea **nativă** Sanity pentru câmpuri de tip array (nu
cod construit de noi) — nu am putut confirma vizual gestul de drag-and-drop fără un Studio
conectat la un dataset real.

### 7. Schimbă statusul unui curs

**Modificare:** `demoCourses[0].status` schimbat temporar în `"grupa_completa"`.
**Verificare:** pagina cursului afișează eticheta „Grupă completă”, iar CTA-ul de înscriere
afișează automat „Intră pe lista de așteptare” (din `defaultCourseCtaLabel` în `lib/mappers.ts`,
folosit când `ctaLabel` nu este completat manual).
**Rezultat:** ✅ Confirmat. Corespunde câmpului **Cursuri → document → Locuri și status →
Statut**.

### 8. Schimbă numărul de locuri disponibile

**Modificare:** adăugat `totalSeats: 8, availableSeats: 2` la primul curs (status
„Disponibil”), apoi testat separat `availableSeats: 0` cu status „Disponibil” rămas neschimbat.
**Verificare:** pagina cursului afișează „Locuri disponibile: 2” în primul caz. În al doilea caz,
validarea din schema Sanity (`Rule.custom`, câmpul `availableSeats`) semnalează avertizare în
Studio dacă statusul rămâne „Disponibil” cu 0 locuri — verificat citind logica validării în
`sanity/schemaTypes/documents/course.ts`, nu vizual în Studio.
**Rezultat:** ✅ Confirmat pentru afișare. **Necesită verificare pe proiectul real:** confirmarea
vizuală că mesajul de avertizare chiar apare sub câmp în formularul din Studio.

### 9. Ascunde o secțiune de pe homepage

**Modificare:** `demoHomepage.showBridal` → `false`.
**Verificare:** textul „BRIDAL, REIMAGINED” nu mai apare deloc ca element HTML vizibil în pagină
(confirmat cu `grep -c '>BRIDAL, REIMAGINED<'` → 0 apariții, și cu verificare directă a
`document.body.innerText` via Playwright → `false`).
**Rezultat:** ✅ Confirmat. Corespunde comutatorului **Pagina principală → Homepage Manager →
„04 · Bridal” → Afișează pe site**.

### 10. Schimbă telefonul afișat

**Modificare:** `demoContactInfo.phone` schimbat temporar în „0771 000 000 (TEST)”.
**Verificare:** `curl` pe `/`, `/contact` și antet/footer conține noul număr; linkul `tel:`
generat de `telHref()` reflectă noul număr normalizat.
**Rezultat:** ✅ Confirmat. Corespunde câmpului **Contact și WhatsApp → Telefon**.

### 11. Schimbă mesajul predefinit de WhatsApp

**Modificare:** `demoContactInfo.whatsappMessage` schimbat temporar în „TEST — mesaj WhatsApp
modificat”.
**Verificare:** linkurile generate de `whatsappHref()` în butonul plutitor, în footer, în
`LocationEditorial` și în pagina de contact conțin toate același text nou, corect encodat în URL
(`wa.me/...?text=...`).
**Rezultat:** ✅ Confirmat. Corespunde câmpului **Contact și WhatsApp → Mesaj predefinit
WhatsApp** — un singur câmp, folosit peste tot unde apare un link de WhatsApp pe site.

### 12. Publică și verifică apariția pe site

În Sanity real, acesta este momentul în care Alexandra apasă butonul **Publish**. În acest mediu,
echivalentul folosit a fost `npm run build` (care re-citește sursa de date) — pasul care diferă
real în producție este că Sanity notifică site-ul live prin webhook (`/api/revalidate`,
configurat o singură dată — vezi `README.md`) sau prin revalidarea automată la 60 de secunde,
**fără să fie nevoie de niciun build/redeploy manual**. Codul acestui mecanism
(`app/api/revalidate/route.ts`, `sanity/lib/fetch.ts`) este parte din acest depozit și verificat
de `npm run build`/`typecheck`.
**Rezultat:** ✅ Confirmat mecanismul de revalidare (cod + configurație). **Necesită verificare pe
proiectul real:** apăsarea efectivă a butonului Publish în Studio, primirea webhook-ului de către
`/api/revalidate` cu semnătura validă, și confirmarea vizuală că site-ul live (nu doar build-ul
local) reflectă modificarea în intervalul așteptat.

## Revenire la starea inițială

După test, toate modificările temporare din `lib/demo-data.ts` au fost anulate exact (`git diff`
confirmă zero diferențe față de commit-ul anterior). Site-ul a fost rebuildat și reverificat
(`npm run lint && npm run typecheck && npm run build`) — toate fără erori, ca stare finală curată
înainte de commit.

## Rezumat — ce este confirmat vs. ce necesită proiectul real

| # | Operațiune | Mecanism de cod | Interacțiune reală în Studio |
|---|---|---|---|
| 1 | Titlu Hero | ✅ Confirmat | Necesită verificare pe proiectul real |
| 2 | Imagine Hero | ✅ Confirmat | Necesită verificare pe proiectul real (upload + hotspot) |
| 3 | Video Hero | ⚠️ Parțial (comutator on/off confirmat) | Necesită verificare pe proiectul real (upload video) |
| 4 | Preț serviciu | ✅ Confirmat | Necesită verificare pe proiectul real |
| 5 | Lucrare portofoliu nouă | ✅ Confirmat (afișare) | Necesită verificare pe proiectul real (Create) |
| 6 | Reordonare galerie | ✅ Confirmat (ordinea = afișare) | Necesită verificare pe proiectul real (drag nativ) |
| 7 | Status curs | ✅ Confirmat | Necesită verificare pe proiectul real |
| 8 | Locuri disponibile | ✅ Confirmat (afișare + logica validării) | Necesită verificare pe proiectul real (avertizare vizuală) |
| 9 | Ascunde secțiune | ✅ Confirmat | Necesită verificare pe proiectul real |
| 10 | Telefon | ✅ Confirmat | Necesită verificare pe proiectul real |
| 11 | Mesaj WhatsApp | ✅ Confirmat | Necesită verificare pe proiectul real |
| 12 | Publish + apariție pe site | ✅ Confirmat (revalidare, cod) | Necesită verificare pe proiectul real (webhook + Publish real) |

Niciun rezultat de mai sus nu a fost declarat „trecut” prin simulare — fiecare rând marcat
„Necesită verificare pe proiectul real” înseamnă literalmente că acel pas nu a putut fi executat
în acest mediu și rămâne de confirmat vizual, o singură dată, după conectarea unui proiect Sanity
real.

## Ce rămâne de configurat/verificat manual, o singură dată, pe proiectul Sanity real

Persoana care configurează găzduirea (nu Alexandra) trebuie să facă, o singură dată:

1. Creeze un proiect Sanity real și completeze variabilele `NEXT_PUBLIC_SANITY_PROJECT_ID`,
   `SANITY_API_READ_TOKEN`, `SANITY_API_WRITE_TOKEN` în Vercel.
2. Ruleze `npm run seed` pentru a încărca conținutul demonstrativ ca punct de plecare real.
3. Configureze webhook-ul de revalidare instantă (`README.md`) cu secretul corect
   (`SANITY_REVALIDATE_SECRET`).
4. Facă o singură trecere prin cele 12 operațiuni de mai sus, de data aceasta din Sanity Studio
   real (`/studio`, cu contul Alexandrei), inclusiv apăsarea reală a butonului Publish, pentru
   confirmarea finală end-to-end — mecanismul de cod este identic cu ce s-a verificat aici, dar o
   confirmare vizuală directă în producție este necesară înainte de lansare.
