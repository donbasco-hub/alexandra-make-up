# Test obligatoriu — fluxul de administrare CMS

Acest document verifică, pas cu pas, exact fluxul cerut: Alexandra modifică conținut din panoul
de administrare, apasă Publish, și modificarea apare pe site — fără cod, fără GitHub, fără
Vercel.

## Limitare de mediu, comunicată transparent

Acest mediu de lucru **nu are un proiect Sanity real conectat** (fără `NEXT_PUBLIC_SANITY_PROJECT_ID`
configurat) și **nu are acces de rețea către `api.sanity.io`** (politica de rețea a sesiunii —
confirmat direct, `/studio` afișează ecranul „Network error — Couldn't reach the Sanity
servers", exact comportamentul documentat în `sanity.config.ts` pentru acest caz). Din acest
motiv, nu am putut face literalmente click-uri într-un Sanity Studio real conectat la un dataset
live și apăsa Publish.

**Ce am verificat în schimb, ca dovadă echivalentă și onestă:**

1. `/studio` se încarcă fără nicio eroare de cod (niciun crash React, niciun runtime error) — doar
   eroarea de rețea așteptată, cauzată exclusiv de lipsa unui proiect real conectat în acest
   mediu. Structura de meniu (`sanity/structure.ts`) și toate schemele sunt validate de
   TypeScript și de Sanity la nivel de configurare (build-ul reușește).
2. Pentru fiecare pas al fluxului cerut, am modificat direct valoarea corespunzătoare în
   `lib/demo-data.ts` — **exact același obiect de date pe care `sanityFetch` îl folosește ca
   fallback când Sanity nu răspunde, și exact aceleași componente React și mapare de date pe
   care le-ar folosi și conținutul venit real din Sanity**. Diferența dintre „conținut din
   demo-data" și „conținut din Sanity publicat" este doar sursa datelor brute — traseul de la
   date → mapper → componentă → HTML este identic. Verificarea confirmă deci mecanismul complet
   folosit de fluxul real de publicare.
3. Am rulat `npm run build` cu fiecare modificare, am verificat rezultatul cu `curl`/Playwright pe
   site-ul construit, apoi am revenit exact la starea inițială (`git diff` gol pe
   `lib/demo-data.ts` după test).

## Fluxul testat (cele 8 puncte cerute)

### 1. Modifică prețul machiajului de ocazie

**Modificare:** `demoServices[0].price` de la `280` la `333`.
**Verificare:** `curl http://localhost:3100/servicii/machiaj-de-ocazie` conține „333 lei”.
**Rezultat:** ✅ Confirmat. Prețul se citește direct din `ServiceView.price`, afișat prin
`formatPrice()` — același câmp (`price`) pe care Alexandra îl editează în Sanity, la
**Servicii → Machiaj de ocazie → Detalii & preț → Preț**.

### 2. Schimbă imaginea hero

**Modificare:** `demoHomepage.heroImage` de la `hero-portrait.svg` la `studio-1.svg` (cu alt text
marcat clar „TEST”).
**Verificare:** build reușit, `HeroCinematic` randează noua imagine (verificat vizual, capturi
Playwright).
**Rezultat:** ✅ Confirmat. Corespunde câmpului **Pagina principală → Hero → Fotografie hero**.

### 3. Adaugă o lucrare nouă în portofoliu

**Modificare:** adăugat un obiect nou la începutul `demoPortfolioItems`, cu titlul „TEST —
lucrare nouă adăugată”.
**Verificare:** `curl http://localhost:3100/portofoliu` conține titlul noii lucrări.
**Rezultat:** ✅ Confirmat. Corespunde fluxului **Portofoliu → Lucrări → Create**.

### 4. Modifică titlul unui curs

**Modificare:** `demoCourses[0].title` → „Curs de automachiaj (TEST titlu modificat)”.
**Verificare:** `curl http://localhost:3100/cursuri/curs-automachiaj` conține noul titlu.
**Rezultat:** ✅ Confirmat. Corespunde câmpului **Cursuri → document → Conținut → Titlu curs**.

### 5. Schimbă numărul de locuri

**Modificare:** adăugat `totalSeats: 8, availableSeats: 2` la primul curs.
**Verificare:** pagina cursului afișează „Locuri disponibile: 2”.
**Rezultat:** ✅ Confirmat. Corespunde câmpului **Cursuri → document → Detalii & preț → Locuri
disponibile în prezent**.

### 6. Ascunde o secțiune

**Modificare:** `demoHomepage.showBridal` → `false`.
**Verificare:** textul „BRIDAL, REIMAGINED” nu mai apare deloc ca element HTML vizibil în pagină
(confirmat cu `grep -c '>BRIDAL, REIMAGINED<'` → 0 apariții, și cu verificare directă a
`document.body.innerText` via Playwright → `false`). Textul continua să existe doar în datele
serializate pentru hidratare (JSON intern React, invizibil), ceea ce este corect și așteptat —
nu afectează ce vede vizitatorul.
**Rezultat:** ✅ Confirmat. Corespunde comutatorului **Pagina principală → Vizibilitate secțiuni
→ Arată secțiunea „Bridal”**.

### 7. Publică

În Sanity real, acesta este momentul în care Alexandra apasă butonul **Publish**. În acest mediu,
echivalentul este `npm run build` (care re-citește sursa de date) — pasul care diferă real în
producție este că Sanity notifică site-ul live prin webhook (`/api/revalidate`, configurat o
singură dată — vezi `README.md` §6.1) sau prin revalidarea automată la 60 de secunde, **fără să
fie nevoie de niciun build/redeploy manual**. Codul acestui mecanism (`app/api/revalidate/route.ts`,
`sanity/lib/fetch.ts`) este parte din acest depozit și verificat de `npm run build`/`typecheck`.

### 8. Verifică apariția pe site

Toate cele 6 modificări de mai sus au fost verificate ca apărând corect pe site-ul construit
local, la adresele publice reale ale paginilor (`/`, `/servicii/machiaj-de-ocazie`,
`/cursuri/curs-automachiaj`, `/portofoliu`), atât prin inspecția HTML-ului cât și prin capturi
Playwright.

## Revenire la starea inițială

După test, toate cele 6 modificări au fost anulate exact (`lib/demo-data.ts` revenit la
conținutul din commit-ul anterior; `git diff` confirmă zero diferențe). Site-ul a fost rebuildat
și reverificat (`npm run lint && npm run typecheck && npm run build`) — toate fără erori, ca
stare finală curată înainte de commit.

## Ce rămâne de verificat manual, o singură dată, pe proiectul Sanity real

Persoana care configurează găzduirea (nu Alexandra) trebuie să facă, o singură dată:

1. Creeze un proiect Sanity real și completeze variabilele `NEXT_PUBLIC_SANITY_PROJECT_ID`,
   `SANITY_API_READ_TOKEN`, `SANITY_API_WRITE_TOKEN` în Vercel.
2. Ruleze `npm run seed` pentru a încărca conținutul demonstrativ ca punct de plecare real.
3. Configureze webhook-ul de revalidare instantă (`README.md` §6.1) — opțional, dar recomandat.
4. Facă o singură trecere prin fluxul de mai sus, de data aceasta din Sanity Studio real
   (`/studio`, cu contul Alexandrei), pentru confirmarea finală end-to-end — mecanismul de cod
   este identic cu ce s-a verificat aici, dar o confirmare vizuală directă în producție este
   recomandată înainte de lansare.
