# Ghidul Alexandrei — cum administrez singură site-ul

Acest ghid este scris pentru tine, Alexandra, fără presupunerea că știi să programezi. Nu ai
nevoie de GitHub, nu ai nevoie de Vercel, nu ai nevoie de niciun cod. Tot ce faci se întâmplă
într-un singur loc: **panoul de administrare** al site-ului (Sanity Studio).

## Prima configurare a panoului

Această secțiune se citește **o singură dată**, înainte ca panoul să fie gata de folosit zilnic.
De obicei, pașii tehnici de mai jos sunt făcuți de persoana care îți administrează site-ul
(dezvoltatorul), nu de tine — dar e util să știi ce se întâmplă „în spate”, ca să înțelegi ce
înseamnă fiecare valoare pe care ți-o vor cere sau ți-o vor da.

**Ce se întâmplă la prima configurare, pe scurt:**

1. Se creează un cont/proiect pe [sanity.io](https://www.sanity.io) — acesta este „depozitul” unde
   locuiesc toate textele, prețurile și fotografiile site-ului tău.
2. Se generează câteva chei tehnice (Project ID, tokenuri) care leagă acest proiect de site-ul
   `alexandramakeup.ro`.
3. Se încarcă o singură dată conținutul inițial (textele și fotografiile cu care pornește site-ul).
4. **Tu ești invitată ca membru al proiectului**, printr-un email de invitație de la Sanity —
   apeși link-ul din email, te autentifici (recomandat cu contul tău Google, e cel mai simplu) și
   de atunci încolo intri direct la `alexandramakeup.ro/studio` cu propriul cont, oricând.
5. Se activează actualizarea automată a site-ului la fiecare Publish.

Pașii tehnici complet detaliați — pas cu pas, cu exact ce buton se apasă și ce valoare se
introduce — sunt în **`README.md`, secțiunea 3 („Configurarea unui proiect Sanity real”)**. Sunt
scriși pentru persoana care configurează găzduirea, nu neapărat pentru tine, dar poți citi
oricând ca să înțelegi fluxul.

### Ce trebuie să-i comunici dezvoltatorului (sau invers, ce primești tu)

- **Adresa ta de email**, ca să fii invitată ca membru al proiectului Sanity.
- **Numărul de telefon, WhatsApp, adresa, programul și rețelele sociale reale** ale studioului —
  ca să fie introduse corect din prima, nu cu valori placeholder.

### Ce nu trebuie să faci niciodată tu

- Nu rula comenzi tehnice (`npm run seed` sau altele) — este pasul unui dezvoltator, o singură
  dată, înainte să începi să editezi conținut real. Dacă se repetă din greșeală după ce ai
  introdus deja date reale, acestea pot fi suprascrise înapoi la conținutul demonstrativ (detalii
  în `README.md`, secțiunea 3.14) — dar chiar și atunci, nimic nu se pierde definitiv: se poate
  reveni din istoricul fiecărui document (secțiunea 15 din acest ghid).
- Nu modifica variabile de mediu, Vercel sau setări CORS — nu ai nevoie de ele pentru folosirea
  zilnică a panoului.

## 1. Cum intru în panou

1. Deschide un browser (Chrome, Safari, Edge — orice) și mergi la:

   **`https://alexandramakeup.ro/studio`**

2. La prima intrare, ți se cere să te autentifici — cu un cont Google sau cu un email + parolă
   (contul se creează o singură dată, de obicei de către persoana care a lansat site-ul, care îți
   trimite o invitație pe email).
3. După autentificare, ajungi direct pe pagina **„Start aici"** — un ecran simplu, doar pentru
   tine, cu:
   - butoane mari pentru cele mai dese acțiuni (editează pagina principală, schimbă Hero, adaugă
     o lucrare în portofoliu, editează servicii, editează cursuri, modifică datele de contact,
     previzualizează site-ul);
   - câteva numere reale (câte servicii, cursuri, lucrări de portofoliu și testimoniale ai active
     acum) — nu sunt statistici inventate, sunt numărate direct din conținutul tău.
4. Meniul din stânga, complet în limba română, conține toate secțiunile: Start aici, Modificări
   recente, Pagina principală, Servicii, Cursuri, Portofoliu, Alexandra, Studio și locație,
   Testimoniale, Întrebări frecvente, Contact și WhatsApp, Cereri primite, Meniu și footer, SEO,
   Setări generale.
5. **Modificări recente** îți arată, într-o listă simplă, ultimele documente pe care tu (sau
   altcineva) le-a modificat — util dacă vrei să vezi rapid ce s-a schimbat de curând.

Nu poți "strica" site-ul umblând prin panou — nimic nu se schimbă pe site până nu apeși butonul
**Publish** (explicat la punctul 13).

## 2. Cum arată un formular de editare

Fiecare pagină/document este împărțit pe **tab-uri** (file), afișate sus, ca să nu vezi zeci de
câmpuri deodată. De exemplu, un serviciu are tab-urile: „Prezentare", „Preț și durată", „Media",
„Detalii", „Afișare", „SEO". Dă click pe tab-ul care te interesează.

Unele câmpuri au o mică descriere gri dedesubt, care îți explică exact ce să pui acolo și ce
dimensiune/format e recomandat. Dacă un câmp are o problemă (de exemplu ai activat o secțiune dar
ai uitat să pui o poză), formularul îți arată un mesaj de avertizare chiar sub câmp.

## 3. Cele mai frecvente 10 operațiuni

Un tabel rapid, pentru zilele în care nu vrei să citești tot ghidul:

| # | Vreau să... | Merg la... |
|---|---|---|
| 1 | Schimb fotografia principală a unui serviciu/curs/lucrări | document → tab „Media" → caseta imaginii principale |
| 2 | Schimb videoclipul din Hero | Pagina principală → „Hero" → tab „Media desktop"/„Media mobil" |
| 3 | Schimb un preț | Servicii sau Cursuri → document → tab „Preț și durată" / „Preț și format" |
| 4 | Adaug o lucrare nouă în portofoliu | Portofoliu → „+ Create" |
| 5 | Reordonez pozele dintr-o galerie | document → tab „Media" → galerie → tragi imaginea de mânerul „⠿" |
| 6 | Editez un curs (descriere, programă, ce e inclus) | Cursuri → document → tab-urile „Prezentare" / „Programă" / „Ce este inclus" |
| 7 | Schimb locurile disponibile la un curs | Cursuri → document → tab „Locuri și status" → „Locuri disponibile" |
| 8 | Ascund o secțiune de pe homepage | Pagina principală → tab „Homepage Manager" → comutatorul secțiunii |
| 9 | Schimb telefonul/WhatsApp-ul/adresa | Contact și WhatsApp |
| 10 | Public o modificare | butonul **Publish**, colțul din dreapta sus |

## 4. Cum schimb o poză

1. Intră pe documentul dorit (un serviciu, un curs, o lucrare din portofoliu, pagina principală
   etc.) și mergi la tab-ul „Media" (sau grupul relevant).
2. Dă click pe caseta imaginii (sau pe „Upload" dacă e goală). Dacă imaginea există deja, click pe
   ea îți arată opțiunea „Replace" (înlocuiește) — nu trebuie să o ștergi întâi.
3. Alege fotografia de pe calculator sau telefon.
4. **Completează mereu „Text alternativ"** — o propoziție scurtă care descrie fotografia (ex:
   „Machiaj de mireasă, lumină naturală"). E important pentru Google și pentru persoanele care
   folosesc cititoare de ecran. Multe câmpuri de imagine nu te lasă să publici fără acest text.
5. Poți trage punctul din mijlocul fotografiei (hotspot-ul) ca să alegi ce parte rămâne
   vizibilă atunci când imaginea este decupată diferit pe telefon față de calculator. Nu trebuie
   să decupezi tu manual imaginea în alt program — Studio face asta automat, pe baza acestui
   punct.
6. Apasă **Publish** (colțul din dreapta sus).

Fotografia veche rămâne salvată în istoricul documentului — dacă te răzgândești sau ai încărcat
poza greșită, poți reveni (vezi secțiunea 15).

## 5. Cum schimb videoclipul din Hero (prima scenă a homepage-ului)

1. **Pagina principală** → tab-ul **„Hero"**, apoi sub-tab-ul **„Media desktop"**.
2. Câmpul **„Video hero — desktop"** — încarcă un fișier MP4 (format recomandat: H.264, fără
   sunet, 8–15 secunde, maximum recomandat 15 MB, ca să se încarce rapid pe telefon).
3. Sub-tab-ul **„Media mobil"**: opțional, poți încărca un **„Video hero — mobil"** separat, mai
   mic sau cu alt cadraj. Dacă îl lași gol, telefonul va folosi automat videoclipul de desktop.
4. Tot în „Media desktop"/„Media mobil", câmpul **„Fotografie hero"** (și varianta pentru mobil)
   rămâne important — este imaginea afișată cât timp videoclipul se încarcă, și înlocuiește
   complet videoclipul dacă acesta lipsește sau dacă îl dezactivezi.
5. Sub-tab-ul **„Aspect"**: comutatorul **„Activează videoclipul"** îți permite să oprești rapid
   videoclipul (site-ul arată doar fotografia) fără să-l ștergi — util dacă vrei să testezi sau
   dacă videoclipul are o problemă temporară. Tot aici alegi **poziția textului** (jos sau centrat)
   și **intensitatea umbririi** de peste imagine/video, dacă textul nu se mai citește suficient de
   clar.
6. Apasă **Publish**.

## 6. Cum schimb un preț

1. **Servicii** (pentru machiaj) sau **Cursuri**.
2. Alege serviciul/cursul dorit.
3. Tab-ul **„Preț și durată"** (servicii) sau **„Preț și format"** (cursuri).
4. Modifică valoarea din câmpul **Preț** (și, pentru cursuri, opțional **Preț promoțional**). Poți
   folosi și prefixul **„de la"** dacă prețul variază.
5. Apasă **Publish**.

## 7. Cum adaug o lucrare nouă în portofoliu

1. **Portofoliu** → **Lucrări** → butonul **„+ Create"** (sau butonul „Adaugă lucrare în
   portofoliu" din pagina „Start aici").
2. Completează: titlul, categoria (Bridal / Soft Glam / Glam / Editorial), descrierea.
3. Tab-ul „Media" → încarcă fotografia principală (obligatorie, minimum 1200×1500 px) și,
   opțional, o galerie suplimentară de fotografii sau un videoclip scurt (sub 15 secunde, fără
   sunet).
4. Dacă vrei ca lucrarea să apară în evidență, bifează **„Evidențiată"**. Comutatorul **„Activă"**
   controlează dacă lucrarea apare deloc pe site.
5. Câmpul **„Ordine afișare"** controlează ce apare primul — un număr mai mic apare mai devreme.
6. Apasă **Publish**.

## 8. Cum reordonez fotografiile dintr-o galerie

Galeriile (galeria suplimentară a unei lucrări de portofoliu, galeria unui serviciu sau a unui
curs) se reordonează direct din listă, fără niciun buton special:

1. Deschide documentul și mergi la tab-ul „Media", la galeria dorită.
2. În stânga fiecărei fotografii din listă vezi un mâner (șase puncte, „⠿").
3. Ține apăsat pe mâner și trage fotografia în sus sau în jos, în ordinea în care vrei să apară.
4. Apasă **Publish**.

Nu trebuie să introduci niciun număr sau ID manual — ordinea vizuală din listă este exact ordinea
în care apar fotografiile pe site.

## 9. Cum modific un curs

1. **Cursuri** → alege cursul.
2. Tab-ul **„Prezentare"**: titlul, subtitlul, descrierea scurtă, descrierea completă, beneficiile.
3. Tab-ul **„Programă"**: modulele cursului (titlu + descriere pentru fiecare).
4. Tab-ul **„Ce este inclus"**: ce primește cursanta (kit, materiale, cerințe).
5. Apasă **Publish** după fiecare grup de modificări.

## 10. Cum marchez un curs ca fiind complet, sau cu locuri limitate

1. **Cursuri** → alege cursul → tab-ul **„Locuri și status"**.
2. Câmpul **Statut** → alege una dintre variante:
   - **Disponibil**
   - **Locuri limitate**
   - **Grupă completă** — butonul de înscriere de pe site oferă automat lista de așteptare, nu
     înscriere directă.
   - **În pregătire** — site-ul nu afirmă nicăieri, în acest statut, că cursul este acreditat.
   - **Indisponibil**
3. Actualizează și câmpul **„Locuri disponibile"** cu numărul exact rămas. Dacă pui 0 locuri dar
   lași statutul pe „Disponibil", formularul te avertizează — schimbă statutul în „Grupă completă"
   sau „Locuri limitate" în acest caz.
4. Apasă **Publish** — eticheta se schimbă imediat pe site (pe homepage și pe pagina cursului).

## 11. Cum ascund o secțiune de pe homepage

Homepage-ul este împărțit pe 12 „scene", în ordinea reală în care apar pe site: 01 Hero, 02
Manifest, 03 The Face, 04 Bridal, 05 Occasion, 06 Înainte și după, 07 Beauty Motion, 08 Academy,
09 Portofoliu, 10 Alexandra, 11 CTA final (Programare), 12 Locație. Fiecare (cu excepția Hero, care
rămâne mereu activ) poate fi ascunsă temporar, fără să ștergi nimic din conținut:

1. **Pagina principală** → tab-ul **„Homepage Manager"** (primul tab, implicit deschis).
2. Fiecare secțiune are un nume, o scurtă explicație a rolului ei și un comutator **„Afișează pe
   site"**. Dezactivează comutatorul secțiunii pe care vrei să o ascunzi.
3. Dacă o secțiune este activă dar îi lipsește fotografia sau videoclipul principal, formularul
   îți arată o avertizare — nu publica secțiunea activă până nu adaugi conținutul lipsă.
4. Apasă **Publish**. Secțiunea dispare de pe homepage — restul conținutului ei rămâne salvat,
   gata de reactivat oricând, printr-un singur click.

Ordinea celor 12 scene este fixă (nu se poate reordona prin tragere) — asta protejează structura
cinematică a site-ului. Poți doar activa sau dezactiva fiecare scenă.

Pentru a ascunde complet un serviciu sau un curs din tot site-ul (nu doar din homepage), folosește
comutatorul **„Activă"** din tab-ul „Afișare" al documentului respectiv (Servicii / Cursuri /
Portofoliu).

## 12. Cum schimb telefonul, WhatsApp-ul, adresa sau rețelele sociale

1. **Contact și WhatsApp** din meniu.
2. Modifică: **Telefon**, **Număr WhatsApp**, **Mesaj predefinit WhatsApp** (textul care apare
   automat în conversație când cineva apasă butonul de WhatsApp de pe site), **Adresă completă**,
   **Județ**, **Program**.
3. Câmpul **Link Google Maps** se completează automat pornind de la adresă, dacă îl lași gol —
   nu trebuie să cauți sau să inventezi coordonate.
4. **Email**, **Instagram**, **Facebook** și **TikTok** rămân necompletate până le introduci chiar
   tu aici — nu apar pe site cu date inventate.
5. Apasă **Publish**. Telefonul, linkul de WhatsApp (inclusiv mesajul predefinit) și adresa se
   actualizează peste tot pe site: antet, subsol, homepage, pagina de contact, pagina de programare
   și butonul plutitor de WhatsApp — dintr-un singur loc, ca să nu existe niciodată două numere
   sau două mesaje diferite pe site.

Nu există un câmp separat „telefon internațional" — site-ul transformă automat numărul local
(ex: `0771 673 761`) în formatul internațional necesar pentru linkurile de apel și WhatsApp.

## 13. Cum verific înainte de publicare (Preview)

Înainte să apeși Publish, poți vedea exact cum arată modificarea pe site:

1. În partea de sus a Studio-ului, apasă pe fila **„Presentation"** (sau butonul
   **„Previzualizează site-ul"** din pagina „Start aici").
2. Se deschide site-ul într-un panou lângă formular, arătând inclusiv modificările nepublicate
   încă (draft).
3. Poți da click direct pe un titlu sau pe o imagine din previzualizare — Studio-ul te duce
   automat la câmpul corect din formular, ca să nu cauți prin meniu. Pentru câteva conținuturi mai
   speciale (de exemplu textele care vin din alt document, cum e un serviciu afișat în listă pe
   homepage), click-ul direct din previzualizare te poate duce la homepage în loc de documentul
   sursă — în acest caz, mergi din meniu direct la documentul respectiv (Servicii/Cursuri).
4. Când ești mulțumită de rezultat, revino la formular și apasă **Publish**.

## 14. Cum public o modificare

Butonul **Publish** este mereu în colțul din dreapta sus al documentului pe care îl editezi.
Apasă-l după fiecare modificare (sau grup de modificări). Odată apăsat:

- modificarea apare automat pe site, de obicei în câteva secunde, cel târziu într-un minut;
- **nu trebuie să intri pe GitHub**;
- **nu trebuie să intri pe Vercel**;
- **nu trebuie să rulezi nicio comandă**;
- **nu trebuie să ceri ajutor unui programator**.

Dacă modificarea nu apare imediat, dă refresh la pagina site-ului (Ctrl/Cmd + R). Actualizarea
instantanee funcționează prin conectarea unică (o singură dată, la lansare) dintre Sanity și site
— dacă dintr-un motiv oarecare nu s-a mai configurat sau întâmpină o problemă temporară, site-ul
tot se actualizează automat, cel târziu în 60 de secunde, fără nicio acțiune din partea ta.

## 15. Cum revin la o versiune anterioară

Fiecare document își ține istoricul modificărilor:

1. Deschide documentul respectiv.
2. Apasă pe iconul de „ceas"/istoric din bara de sus a documentului (sau meniul „···" →
   „History"/„Istoric").
3. Alege o versiune anterioară din listă — vezi exact ce s-a schimbat.
4. Apasă **„Restore"** ca să aduci acel conținut înapoi în formular, apoi **Publish** ca să-l
   faci din nou live.

Nimic nu se pierde definitiv doar pentru că ai publicat o greșeală — poți oricând reveni.

## 16. Am încărcat poza greșită — ce fac?

1. Dacă **nu ai apăsat încă Publish**: revino pur și simplu la câmpul imaginii și apasă din nou pe
   ea → „Replace" → alege fotografia corectă. Draftul greșit nu a ajuns niciodată pe site.
2. Dacă **ai apăsat Publish** cu poza greșită: intră imediat pe document, înlocuiește imaginea
   (același pas „Replace") și apasă din nou **Publish**. Actualizarea corectă înlocuiește
   greșeala în câteva secunde, cel târziu într-un minut.
3. Dacă vrei să te asiguri că nimeni nu a apucat să vadă imaginea greșită mult timp: verifică ora
   la care ai publicat prima dată (din istoricul documentului, secțiunea 15) — de obicei diferența
   este de câteva minute, nesemnificativă.
4. Nu este nevoie să ștergi manual fișierul vechi din bibliotecă — imaginea neutilizată rămâne pur
   și simplu nefolosită, fără să afecteze site-ul.

## 17. Dimensiuni recomandate pentru fotografii și video

| Conținut | Recomandare |
|---|---|
| Fotografie hero (desktop) | orizontală, minimum 1920×1080 px |
| Fotografie hero (mobil) | verticală, minimum 1080×1600 px |
| Fotografie principală portofoliu | minimum 1200×1500 px |
| Video hero / portofoliu / servicii | MP4, format H.264, fără sunet, 8–15 secunde, maximum recomandat 15 MB |
| Orice fotografie | completează mereu „Text alternativ" — o propoziție scurtă și clară |

Pentru toate imaginile, Studio îți lasă să alegi punctul central (hotspot) — nu trebuie să
decupezi tu manual fotografia pentru telefon vs. calculator.

## Ce nu trebuie să modifici

Câteva zone din Studio există doar pentru configurare tehnică sau pentru structura site-ului, nu
pentru conținut zilnic. Nu este nimic „interzis" — dar dacă nu ești sigură, mai bine întrebi
înainte de a schimba:

- **SEO** (titluri/meta-descrieri implicite, verificare Google) — se schimbă rar și are impact
  asupra modului în care site-ul apare în căutări.
- **Setări generale** (activare/dezactivare cookie banner, analytics, buton WhatsApp global) —
  are impact asupra întregului site, nu doar a unei pagini.
- **Meniu și footer** — schimbă structura de navigare pentru toate paginile deodată.
- **Ordinea celor 12 scene de pe homepage** — este fixă, intenționat, ca să păstreze structura
  cinematică a site-ului; poți doar activa/dezactiva fiecare scenă, nu le poți rearanja.
- **Cereri primite** — aceasta este doar o listă de citire (cereri de programare/înscriere
  trimise de clienți); nu introduce conținut aici, e generată automat de formularele de pe site.

## Rezumat rapid

| Vreau să... | Merg la... |
|---|---|
| Schimb un preț | Servicii / Cursuri → document → „Preț și durată" / „Preț și format" |
| Schimb o poză sau un video | orice document → tab „Media" |
| Ascund o secțiune de homepage | Pagina principală → „Homepage Manager" |
| Marchez un curs plin/în pregătire | Cursuri → document → „Locuri și status" |
| Adaug o lucrare în portofoliu | Portofoliu → Lucrări → Create |
| Reordonez o galerie | document → „Media" → tragere de mâner „⠿" |
| Schimb telefonul/adresa/WhatsApp | Contact și WhatsApp |
| Văd cum arată înainte să public | Presentation (previzualizare) |
| Public o modificare | Publish (dreapta sus) |
| Revin la o versiune veche | Istoric document → Restore → Publish |
