# Ghid de conținut — pentru administratorul site-ului

Acest ghid este pentru Alexandra (sau orice persoană care administrează site-ul), fără a
presupune cunoștințe tehnice. Toate modificările se fac din panoul de administrare, la adresa:

**`https://alexandramakeup.ro/studio`** (sau `http://localhost:3000/studio` dacă lucrezi local)

La prima accesare, te vei autentifica cu contul tău Sanity (email + parolă sau Google).

> **Pentru un ghid pas-cu-pas, scris foarte simplu, cu exact fluxurile pe care le folosești zi
> de zi** (schimbat o poză, adăugat o lucrare, ascuns o secțiune, revenit la o versiune veche),
> vezi **`ALEXANDRA-ADMIN-GUIDE.md`**. Acest fișier (`CONTENT-GUIDE.md`) rămâne o referință mai
> tehnică, pentru cine dezvoltă sau extinde site-ul.

---

## Cum schimb un preț

1. Intră în `/studio`.
2. Din meniul din stânga, alege **Servicii** (pentru machiaj) sau **Cursuri**.
3. Dă click pe serviciul/cursul dorit.
4. Găsește tab-ul **„Detalii & preț"**.
5. Modifică valoarea din câmpul **Preț**.
6. Apasă butonul **Publish** din dreapta sus (modificarea nu este vizibilă pe site până nu
   apeși Publish).

## Cum modific un curs

1. **Cursuri** → alege cursul.
2. Poți modifica: titlul, descrierea, prețul, prețul promoțional, durata, formatul, numărul de
   locuri, data următoare de start, programa (modulele cursului), beneficiile, ce este inclus.
3. Nu uita să apeși **Publish** după fiecare modificare.

## Cum încarc fotografii

1. Intră pe documentul dorit (un serviciu, un curs, o lucrare din portofoliu etc.).
2. Găsește câmpul de fotografie (ex: „Fotografie principală") și dă click pe zona goală sau pe
   „Upload".
3. Trage fotografia din calculator sau alege un fișier.
4. **Completează întotdeauna textul alternativ** — o scurtă descriere a fotografiei (ex:
   „Machiaj de mireasă, ten natural"). Este important pentru accesibilitate și pentru Google.
5. Poți ajusta cadrarea trăgând punctul din centrul imaginii (hotspot), util mai ales pentru
   telefon.
6. Apasă **Publish**.

## Cum ascund temporar un serviciu

1. **Servicii** → alege serviciul.
2. Tab-ul „Detalii & preț" → dezactivează comutatorul **„Activ (vizibil pe site)"**.
3. Apasă **Publish**. Serviciul dispare din site, dar rămâne salvat — îl poți reactiva oricând.

## Cum marchez un curs drept complet (sau cu locuri limitate)

1. **Cursuri** → alege cursul.
2. Tab-ul „Detalii & preț" → câmpul **Statut** → alege una dintre: „Disponibil", „Locuri
   limitate", „Grupă completă", „În pregătire", „Indisponibil".
3. Apasă **Publish**. Pe site va apărea eticheta corespunzătoare în loc de „Disponibil".
4. Când se eliberează locuri, schimbă înapoi statutul și actualizează numărul de **„Locuri
   disponibile"**.

## Cum schimb numărul de telefon, WhatsApp, email sau adresa

1. Din meniul din stânga, alege **Studio și locație** sau **Contact și WhatsApp** — amândouă
   deschid același document (`contactInfo`), doar din unghiuri diferite, ca să nu existe
   niciodată două locuri unde se editează același număr.
2. Modifică telefonul, numărul de WhatsApp (accepți formatul local, ex: `0771 673 761` — este
   normalizat automat la formatul internațional pentru linkurile de `tel:`/WhatsApp), emailul
   sau adresa completă a studioului.
3. Apasă **Publish**. Aceste date apar automat în antet, subsol, homepage, pagina de contact,
   pagina de programare, structured data (JSON-LD) și în butonul de WhatsApp.

## Cum schimb linkul de Instagram

1. **Contact și WhatsApp** → câmpurile **„Nume utilizator Instagram"** și **„Link Instagram"**.
2. Apasă **Publish**. Dacă le lași necompletate, linkul de Instagram pur și simplu nu apare pe
   site — nu se afișează niciodată un cont inventat.

## Cum editez textele de pe pagina principală

1. Din meniul din stânga, alege **Pagina principală**.
2. Are mai multe tab-uri: „Vizibilitate secțiuni" (ascunde/arată fiecare scenă), „Hero" (titlul
   mare de la început), „Secțiuni" (Manifest, The Face, Bridal, Occasion, Academy, Portofoliu,
   CTA final) și „Înainte / după".
3. Editează textul dorit și apasă **Publish**.

## Cum ascund o secțiune întreagă de pe homepage

1. **Pagina principală** → tab-ul **„Vizibilitate secțiuni"**.
2. Dezactivează comutatorul secțiunii dorite (ex: „Arată secțiunea Bridal").
3. Apasă **Publish**. Conținutul rămâne salvat — doar nu mai apare pe site, până reactivezi
   comutatorul.

## Cum previzualizez o modificare înainte de publicare

1. Orice modificare este salvată automat ca **ciornă** (draft), dar nu este vizibilă pe site
   până nu apeși **Publish**.
2. Pentru a vedea cum arată o ciornă înainte de publicare, folosește tab-ul **„Presentation"**
   din meniul de sus al Studio-ului — afișează site-ul live, cu modificările tale nepublicate
   vizibile doar pentru tine.
3. În modul Presentation, poți da click direct pe un text din pagină pentru a ajunge la câmpul
   corespunzător din formular.

## Cum public o modificare

Apasă butonul **Publish** (verde/plin), aflat de obicei în colțul din dreapta sus al
documentului pe care îl editezi. Dacă butonul este gri/inactiv, înseamnă că nu există
modificări nepublicate.

Odată apăsat Publish, modificarea ajunge automat pe site — de obicei în câteva secunde (dacă
webhook-ul de revalidare este configurat, vezi `README.md` → secțiunea despre
`SANITY_REVALIDATE_SECRET`), cel târziu în 60 de secunde (revalidare automată pe bază de timp,
activă implicit). Nu este nevoie de redeploy, de GitHub sau de Vercel în niciun caz.

## Testimoniale — atenție

Testimonialele existente la lansare sunt **exemple demonstrative**, marcate clar
(„conținut demonstrativ"). Înlocuiește-le cu testimoniale reale de la cliente (cu acordul lor)
înainte de a le prezenta ca fiind autentice — bifează/debifează câmpul **„Conținut
demonstrativ"** din fiecare testimonial pentru a controla eticheta afișată pe site.

## Cereri de programare și înscriere

Toate cererile trimise de vizitatori prin formularele de pe site apar automat în secțiunea
**„Cereri primite (programări și cursuri)"** din meniul Studio, chiar dacă nu ai configurat încă
trimiterea de emailuri. Poți marca fiecare cerere ca „Nou", „Contactat" sau „Rezolvat" pentru a
ține evidența.
