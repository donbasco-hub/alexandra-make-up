# Alexandra Make Up — alexandramakeup.ro

Site premium pentru studioul de machiaj **Alexandra Make Up** (Râmnicu Vâlcea): servicii de
machiaj, cursuri, portofoliu, programări și panou de administrare (Sanity Studio).

Construit cu Next.js 16 (App Router), TypeScript strict, Tailwind CSS v4 și Sanity CMS.

## Cuprins

1. [Cerințe](#1-cerințe)
2. [Instalare](#2-instalare)
3. [Configurarea unui proiect Sanity real (ghid complet)](#3-configurarea-unui-proiect-sanity-real-ghid-complet-pas-cu-pas)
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

## 3. Configurarea unui proiect Sanity real (ghid complet, pas cu pas)

> **Notă onestă despre acest ghid.** Interfața `manage.sanity.io` se poate schimba ușor în timp
> (denumiri de butoane, poziția meniurilor). Pașii de mai jos descriu fluxul standard, documentat
> de Sanity, pentru un proiect nou — nu au fost verificați printr-un click-through live pe un
> proiect real în acest mediu de lucru (mediul de dezvoltare în care a fost scris acest cod nu are
> acces de rețea către `api.sanity.io`). Dacă un buton nu poartă exact numele de mai jos, caută
> funcționalitatea descrisă (nu doar eticheta exactă) în meniul apropiat.

### 3.1 Unde creezi proiectul

- Intri pe **[manage.sanity.io](https://manage.sanity.io)** și te autentifici (cont Google, GitHub
  sau email).
- Apeși **„Create project”**.
- **Rezultat așteptat:** ajungi la un formular cu câmpuri pentru numele proiectului și planul de
  facturare (planul **Free** este suficient pentru acest site).
- **Eroare frecventă:** dacă ai deja alte proiecte Sanity pe cont, s-ar putea să ajungi direct pe
  lista de proiecte — caută butonul **„Create project”** (de obicei sus, în dreapta).

### 3.2 Ce nume îi dai

- Nume recomandat: **„Alexandra Make Up”** (sau „Alexandra Make Up — producție”, dacă vrei să
  păstrezi opțiunea unui al doilea proiect de test separat mai târziu).
- Numele proiectului este doar etichetă administrativă — **nu** apare pe site și **nu** influențează
  Project ID-ul (care se generează automat, aleatoriu).

### 3.3 Ce dataset alegi

- La crearea proiectului, Sanity îți cere un dataset inițial. Alege numele **`production`** și
  vizibilitate **„Private”** (nu „Public” — conținutul nepublicat/draft nu trebuie să fie
  accesibil oricui prin API-ul brut).
- Acest nume trebuie să corespundă exact cu `NEXT_PUBLIC_SANITY_DATASET` din variabilele de mediu
  (implicit deja `production` în `.env.example` — dacă alegi alt nume, actualizează variabila).
- **Eroare frecventă:** alegerea vizibilității „Public” din grabă — se poate schimba ulterior din
  **API → Datasets**, dar verifică asta explicit dacă ai ales greșit.

### 3.4 Ce Project ID trebuie copiat

- După creare, ajungi pe pagina proiectului (`manage.sanity.io/projects/<id>`). ID-ul apare:
  - în URL-ul paginii, sau
  - în **Project → Settings → General**, câmpul **„Project ID”** (un șir scurt, de obicei 8
    caractere alfanumerice, ex. `abc12345` — exemplu ilustrativ, nu o valoare reală).
- Această valoare merge în `NEXT_PUBLIC_SANITY_PROJECT_ID`.
- **Eroare frecventă:** confuzia dintre „Project ID” și „Display name” (numele de la pasul 3.2) —
  Display name-ul nu funcționează ca variabilă de mediu; ai nevoie strict de ID-ul tehnic.

### 3.5 Ce tokenuri creezi

Mergi la **Project → API → Tokens → „Add API token”**. Ai nevoie de **exact două** tokenuri:

1. Un token pentru citire (folosit de site pentru preview/draft mode).
2. Un token pentru scriere (folosit doar de scriptul de seed și pentru salvarea cererilor din
   formularele de programare/înscriere).

Pentru fiecare: introduci un nume descriptiv (ex. `read-token-vercel`, `write-token-vercel`),
alegi permisiunea (vezi 3.6), apeși **„Add token”**/**„Create”**. **Valoarea tokenului se
afișează o singură dată** — copiaz-o imediat într-un manager de parole sau direct în variabilele
de mediu; dacă o pierzi, trebuie să ștergi tokenul și să generezi altul nou.

### 3.6 Ce permisiuni are fiecare token

| Token | Permisiune (rol) | Folosit pentru |
|---|---|---|
| `SANITY_API_READ_TOKEN` | **Viewer** (doar citire, inclusiv draft-uri nepublicate) | Preview / draft mode / Presentation Tool (`app/api/draft-mode/enable/route.ts`) |
| `SANITY_API_WRITE_TOKEN` | **Editor** (citire + scriere de conținut, fără drepturi administrative) | `scripts/seed.ts` și salvarea cererilor din formulare ca documente `formSubmission` |

Nu alege **Administrator** pentru niciunul dintre cele două — nu este nevoie de el pentru
funcționarea site-ului, iar principiul de bază este „cel mai mic privilegiu necesar”. Autentificarea
Alexandrei în `/studio` **nu** folosește aceste tokenuri — ea se conectează cu propriul cont
Sanity (vezi 3.16), cu drepturi acordate ca membru al proiectului (Project → Members → „Invite
members”, rol **Editor** sau **Administrator**, după cât de multă libertate vrei să-i dai).

### 3.7 Ce variabile adaugi în Vercel

În Vercel → proiectul tău → **Settings → Environment Variables**, adaugi (numele exact, cu
valorile tale reale — vezi și `.env.example`):

```
NEXT_PUBLIC_SANITY_PROJECT_ID
NEXT_PUBLIC_SANITY_DATASET          (production)
NEXT_PUBLIC_SANITY_API_VERSION      (2025-01-01 — nu schimba fără motiv)
SANITY_API_READ_TOKEN
SANITY_API_WRITE_TOKEN
SANITY_REVALIDATE_SECRET            (vezi 3.13)
NEXT_PUBLIC_SITE_URL                (https://alexandramakeup.ro)
```

(`RESEND_*` sunt separate, pentru email — vezi secțiunea 11, neschimbată de acest ghid.)

### 3.8 În ce medii le adaugi (Production / Preview / Development)

Când adaugi fiecare variabilă în Vercel, bifezi mediile în care se aplică:

- **Production**: obligatoriu pentru toate variabilele de mai sus.
- **Preview** (deploy-urile automate pentru fiecare Pull Request): recomandat să bifezi aceleași
  variabile, altfel preview-urile de PR nu vor avea CMS conectat (vor rula pe fallback demonstrativ,
  ceea ce e sigur dar nu reflectă conținutul real).
- **Development** (dacă rulezi `vercel dev` local prin CLI — majoritatea nu au nevoie de asta,
  fiindcă rulează `npm run dev` local cu `.env.local`): opțional, doar dacă folosești explicit
  fluxul `vercel dev`.
- **Eroare frecventă:** variabilă adăugată doar pe „Production” apoi testată pe un deploy de
  Preview → Studio-ul din acel preview arată eroare de conexiune Sanity, deși pe site-ul live
  funcționează corect. Verifică bifele exacte dacă acest lucru se întâmplă.

### 3.9 Cum configurezi CORS

Studio-ul (`/studio`) rulează în browser și face cereri direct către API-ul Sanity — Sanity
respinge implicit cererile venite de la un domeniu neautorizat.

1. **Project → API → CORS Origins → „Add CORS origin”**.
2. Adaugă, pe rând, fiecare domeniu de pe care vei deschide `/studio`:
   - `http://localhost:3000` (dezvoltare locală)
   - `https://alexandramakeup.ro` (domeniul de producție)
   - domeniul implicit Vercel al proiectului, dacă îl folosești vreodată direct
     (`https://<nume-proiect>.vercel.app`)
3. Pentru fiecare, bifează **„Allow credentials”** — Studio-ul are nevoie de asta pentru sesiunea
   de autentificare (cookie-uri).
4. **Rezultat așteptat:** `/studio` se încarcă și afișează formularele, fără eroare de rețea.
5. **Eroare frecventă:** consola browserului arată `CORS error`/`Access-Control-Allow-Origin` sau
   Studio-ul rămâne blocat pe un ecran de încărcare gol — de obicei lipsește exact domeniul curent
   din listă, sau ai uitat „Allow credentials”. Domeniile de Preview Vercel (fiecare cu URL unic,
   ex. `https://alexandra-make-up-git-<branch>.vercel.app`) nu pot fi adăugate individual pentru
   fiecare PR — dacă vrei Studio funcțional și pe preview-uri, adaugă domeniul Vercel „stabil” de
   producție și testează Studio-ul mai ales pe domeniul final.

### 3.10 Cum configurezi Presentation Tool

**Acest pas este deja făcut în cod** — nu necesită nicio configurare suplimentară în
`manage.sanity.io`. `sanity.config.ts` din acest depozit include deja `presentationTool` cu
rutele de draft mode (`/api/draft-mode/enable` și `/disable`, deja implementate). Ce trebuie tu
să verifici, nu să configurezi:

- Variabilele de la 3.7 sunt setate (fără `NEXT_PUBLIC_SANITY_PROJECT_ID`, Presentation Tool nu
  poate porni).
- Domeniul din care accesezi Studio este în lista CORS (3.9).
- `SANITY_API_READ_TOKEN` este setat — fără el, ruta `/api/draft-mode/enable` eșuează silențios,
  iar preview-ul afișează conținutul publicat în loc de draft.

### 3.11 Cum configurezi Preview URL

**Nu există un câmp separat „Preview URL” de completat manual în `manage.sanity.io`** pentru acest
proiect — asta e un concept specific altor integrări (ex. Vercel's vechi „Preview Mode secret”).
Aici, Presentation Tool determină automat originea de preview din `window.location.origin` (vezi
`sanity.config.ts`, `previewUrl.origin`) — adică folosește exact domeniul de pe care ai deschis
`/studio`. Nu trebuie să introduci niciun URL manual; verifică doar (ca la 3.10) că variabilele și
CORS-ul sunt corect setate.

### 3.12 Cum configurezi webhook-ul către `/api/revalidate`

1. **Project → API → Webhooks → „Add webhook”**.
2. **Name**: orice, ex. „Revalidare site live”.
3. **URL**: `https://alexandramakeup.ro/api/revalidate` (domeniul tău real de producție — nu
   `localhost`, un webhook de producție nu poate ajunge la mașina ta locală).
4. **Dataset**: `production` (sau cel ales la 3.3).
5. **Trigger on**: bifează Create, Update, Delete.
6. **Filter**: lasă gol (implicit, toate documentele).
7. **Projection**: `{"_type": _type, "slug": slug.current}`.
8. **HTTP method**: `POST`.
9. **API version**: cea mai recentă disponibilă în listă.
10. **Secret**: valoarea generată la pasul 3.13 (exact aceeași, caracter cu caracter).
11. Apeși **„Save”**.
12. **Rezultat așteptat:** webhook-ul apare în listă, cu status activ (de obicei un indicator
    verde/„Enabled”).
13. **Eroare frecventă:** webhook-ul e salvat dar nu declanșează nimic → cel mai adesea secretul nu
    coincide exact cu `SANITY_REVALIDATE_SECRET` din Vercel (spații suplimentare copiate din
    greșeală), sau domeniul din URL e greșit/vechi după o schimbare de domeniu.

### 3.13 Cum creezi și unde salvezi secretul webhook

- Generezi o valoare aleatorie lungă, local, cu: `openssl rand -hex 32` (sau orice generator de
  chei sigure — nu inventa manual un șir simplu, ghicibil).
- **O salvezi în exact două locuri**, identic caracter cu caracter:
  1. Variabila de mediu `SANITY_REVALIDATE_SECRET` în Vercel (3.7), pentru mediul Production
     (și Preview, dacă vrei revalidare instantă și pe preview-uri).
  2. Câmpul **„Secret”** al webhook-ului, la pasul 3.12.11.
- **Nu** o pui niciodată în cod, în commit-uri, în `.env.example` (care rămâne fără valori reale)
  sau într-un loc public.
- Dacă bănuiești că a fost expusă undeva, generezi una nouă și actualizezi ambele locuri.

### 3.14 Cum rulezi `npm run seed` fără să strici datele existente

**Citește această secțiune înainte de a rula scriptul a doua oară — este cel mai ușor mod de a
pierde din greșeală conținut real.**

`scripts/seed.ts` scrie documente cu **ID-uri fixe** (ex. `homepage`, `contactInfo`,
`service.machiaj-de-ocazie`, `course.curs-automachiaj`, `portfolioItem.p1`, etc.) folosind
`createOrReplace` — adică **înlocuiește complet** conținutul acelor documente, de fiecare dată
când rulează, cu valorile demonstrative din `lib/demo-data.ts`.

- **Prima rulare** (imediat după ce ai completat `.env.local` cu Project ID și
  `SANITY_API_WRITE_TOKEN`, **înainte** ca Alexandra să fi editat orice în Studio):
  ```bash
  npm run seed
  ```
  Rezultat așteptat: în consolă apare `[seed] Conținutul demonstrativ a fost încărcat cu succes...`,
  iar în `/studio` apar toate documentele (servicii, cursuri, portofoliu, homepage etc.) populate.
- **După ce Alexandra a început să editeze conținut real**: **nu mai rula `npm run seed`** pe
  acest dataset. Dacă îl rulezi din nou, orice modificare reală făcută pe un document cu unul din
  ID-urile fixe de mai sus (ex. dacă a schimbat prețul unui serviciu, sau titlul homepage-ului)
  **va fi suprascrisă înapoi cu textul demonstrativ**, fără avertisment.
- Singurul caz în care rulezi din nou scriptul, intenționat, este dacă vrei să **resetezi**
  deliberat dataset-ul la conținutul demonstrativ (ex. pe un dataset de test separat, nu pe cel de
  producție folosit de Alexandra).
- **Eroare frecventă:** cineva rulează `npm run seed` „ca să vadă dacă merge” pe dataset-ul real
  de producție, după lansare → conținutul real dispare vizual, înlocuit cu textele demonstrative.
  Vezi 3.24 pentru cum verifici dacă s-a întâmplat asta și cum recuperezi.

### 3.15 Cum verifici că `/studio` se deschide

1. Cu variabilele din 3.7 setate (local în `.env.local` sau, pentru testare pe live, în Vercel +
   un redeploy), accesează `https://alexandramakeup.ro/studio` (sau `http://localhost:3000/studio`
   local).
2. **Rezultat așteptat:** se încarcă meniul Studio în stânga, complet în română, cu „Start aici”
   ca prim element.
3. **Eroare frecventă — „Network error / Couldn't reach the Sanity servers”:** de obicei
   `NEXT_PUBLIC_SANITY_PROJECT_ID` lipsește sau e greșit, sau nu există conexiune la internet către
   `api.sanity.io` din mediul respectiv. Verifică exact valoarea din variabilele de mediu.
4. **Eroare frecventă — pagină albă / eroare CORS în consolă:** vezi 3.9.

### 3.16 Cum testezi autentificarea

1. La prima accesare a `/studio` de pe un cont neautentificat, apare ecranul de login Sanity, cu
   opțiuni tipice: „Continue with Google”, „Continue with GitHub” sau email + parolă.
2. Pentru ca Alexandra să se poată autentifica, trebuie invitată ca membru:
   **Project → Members → „Invite members”**, introduci adresa ei de email, alegi rolul
   (**Editor** — poate crea/edita/publica documente, dar nu poate schimba setările proiectului;
   sau **Administrator**, dacă vrei să poată invita și alți membri).
3. Alexandra primește un email de invitație, apasă link-ul, își creează/leagă un cont Sanity (de
   obicei prin Google, cel mai simplu pentru cineva fără experiență tehnică).
4. **Rezultat așteptat:** după autentificare, ajunge direct pe pagina „Start aici” din Studio.
5. **Eroare frecventă:** invitația e trimisă către emailul greșit, sau Alexandra încearcă să se
   autentifice cu un cont Google diferit de cel invitat → apare mesaj „You don't have access to
   this project”. Retrimite invitația către adresa corectă.

### 3.17 Cum testezi modificarea unui titlu

1. **Pagina principală → Hero → tab „Conținut” → câmpul „Titlu Hero”**.
2. Modifică textul (poți scrie ceva temporar, ex. „TEST TITLU”), apoi apasă **Publish**.
3. **Rezultat așteptat:** vezi noul titlu pe `https://alexandramakeup.ro` (vezi 3.21 pentru timpi).
4. Readu titlul la valoarea corectă și apasă din nou Publish.

### 3.18 Cum testezi schimbarea unei imagini

1. Orice document → tab **„Media”** → click pe caseta imaginii principale → **„Replace”** (sau
   „Upload”, dacă e goală) → alege un fișier de pe calculator.
2. Completează **„Text alternativ”** dacă e cerut.
3. Apasă **Publish**.
4. **Rezultat așteptat:** noua imagine apare pe pagina corespunzătoare a site-ului (respectă
   timpii de la 3.21).
5. **Eroare frecventă:** upload blocat/„Failed to upload asset” → verifică drepturile tokenului cu
   care e conectat contul Alexandrei (rol Editor sau mai mare) și conexiunea la internet.

### 3.19 Cum testezi schimbarea unui video

1. **Pagina principală → Hero → tab „Media desktop”** (sau „Media mobil”) → câmpul „Video hero” →
   încarcă un fișier MP4 mic (câteva secunde, sub 15 MB, pentru un test rapid).
2. Apasă **Publish**.
3. **Rezultat așteptat:** videoclipul se redă pe homepage, fără sunet, în buclă
   (`HeroCinematic.tsx` — comportament deja implementat).
4. **Eroare frecventă:** videoclipul nu apare deloc → verifică dacă „Activează videoclipul” (tab
   „Aspect”) este pornit; fără el, site-ul arată doar fotografia, intenționat.

### 3.20 Cum testezi Publish

1. Orice document cu o modificare nesalvată are, în colțul din dreapta sus, butonul **Publish**
   activ (de obicei evidențiat, cu un punct/indicator care arată că există modificări nepublicate).
2. Apasă **Publish**.
3. **Rezultat așteptat:** indicatorul de modificări nepublicate dispare; documentul arată ca
   „publicat”, nu „draft”.
4. **Eroare frecventă:** butonul e dezactivat (gri) → de obicei un câmp obligatoriu lipsește sau o
   validare eșuează (Studio arată eroarea exactă lângă câmpul respectiv, de obicei marcat cu roșu).

### 3.21 Cum verifici că site-ul se actualizează

- **Cu webhook configurat corect (3.12–3.13):** reîmprospătează pagina site-ului (Ctrl/Cmd+R) la
  câteva secunde după Publish — de obicei sub 10 secunde.
- **Verificare a webhook-ului însuși:** `manage.sanity.io → Project → API → Webhooks → click pe
  webhook → tab „Attempts”/„Logs”` — ar trebui să vezi o cerere recentă cu status `200`. Un status
  `401` înseamnă secret greșit (3.13); un status `404`/`timeout` înseamnă URL greșit sau site-ul
  nu era accesibil în acel moment.
- **Fără webhook configurat, sau dacă acesta eșuează temporar:** site-ul tot se actualizează
  automat, garantat, în maximum 60 de secunde (revalidare pe bază de timp, `sanity/lib/fetch.ts`,
  fără nicio acțiune suplimentară).

### 3.22 Cum verifici Visual Editing

1. În `/studio`, tab-ul **„Presentation”**.
2. **Rezultat așteptat:** site-ul se încarcă într-un panou/iframe alături de meniu; când treci cu
   mouse-ul peste un titlu sau o imagine editabilă, apare un contur/evidențiere discretă; un click
   pe acel element te duce direct la câmpul corespunzător din formular.
3. **Eroare frecventă:** panoul de preview rămâne gol sau arată o eroare → de obicei
   `SANITY_API_READ_TOKEN` lipsește (3.10) sau domeniul nu e în CORS (3.9). Dacă preview-ul se
   încarcă dar niciun element nu e evidențiat la hover, verifică dacă documentul respectiv chiar
   are conținut vizibil în acel moment pe pagină (unele câmpuri, cum ar fi conținutul unui
   serviciu afișat pe homepage, pot direcționa click-ul către documentul sursă — Servicii/Cursuri —
   în loc de homepage; comportament documentat în `ALEXANDRA-ADMIN-GUIDE.md`, nu o eroare).

### 3.23 Cum testezi revenirea la o versiune anterioară

1. Deschide un document pe care tocmai l-ai modificat și publicat (ex. testul de la 3.17).
2. Iconul de istoric (ceas) din bara de sus a documentului, sau meniul „···” → **„History”**.
3. Alege versiunea anterioară din listă → **„Restore”** → apoi **Publish**.
4. **Rezultat așteptat:** conținutul documentului (și site-ul, după revalidare) revine la
   versiunea aleasă.

### 3.24 Cum verifici că datele demo nu mai suprascriu conținutul real

- **Cel mai simplu test:** alege un document pe care Alexandra l-a editat cu siguranță cu date
  reale (ex. `contactInfo` — telefonul real, dacă a fost deja actualizat) și verifică vizual, în
  Studio, că valoarea reală e încă acolo, nu cea demonstrativă din `lib/demo-data.ts`
  (`0771 673 761`, marcat ca atare în cod).
- **Dacă bănuiești că `npm run seed` a fost rulat din greșeală după lansare:** verifică tab-ul
  **„History”** al documentului suspect — dacă ultima modificare majoră coincide cu momentul în
  care cineva a rulat scriptul (nu cu o acțiune a Alexandrei în Studio) și conținutul s-a întors
  brusc la textul demonstrativ, aceasta confirmă suprascrierea. Recuperarea: **„Restore”** pe
  versiunea de dinainte de rularea scriptului (History păstrează exact acest istoric).
- **Cea mai sigură prevenție, permanentă:** după prima rulare reușită (3.14), nu mai păstra
  comanda `npm run seed` în niciun script automat (CI/CD, cron) — rulează manual, o singură dată,
  și documentează explicit în echipă că nu se mai repetă pe dataset-ul de producție.

---

Pornește site-ul local (`npm run dev`) și accesează `http://localhost:3000/studio` pentru a te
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
niciun cost suplimentar de infrastructură, configurează webhook-ul — pașii exacți, cu ce buton
apeși și ce valoare introduci, sunt la **secțiunea 3.12 (webhook) și 3.13 (secretul webhook)**.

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
