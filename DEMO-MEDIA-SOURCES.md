# Sursele media demonstrative

Acest document explică exact ce media (imagini/video) folosește site-ul în starea sa actuală,
de ce, și ce trebuie făcut înainte de lansarea publică.

## De ce nu sunt fotografii/videoclipuri reale

Mediul de dezvoltare în care a fost construit acest site are o politică de rețea la nivel de
organizație care blochează explicit orice conexiune către hosturile de stock photo/video
(Pexels, Unsplash, Pixabay, Videezy etc. — inclusiv `images.pexels.com`, `images.unsplash.com`,
`api.pexels.com`). Cererile către aceste hosturi returnează un refuz `403` la nivel de proxy de
rețea, indiferent de conținutul cerut. Aceasta este o restricție de infrastructură a mediului de
lucru, nu o alegere de design, iar instrucțiunile mediului sunt explicite: aceste refuzuri nu
trebuie ocolite.

Acest lucru a fost re-verificat explicit în cadrul celei de-a doua runde de lucru (cea care a
adus scenele „The Reveal”, „The Face”, „Beauty Motion” etc.) — solicitarea a repetat cerința de
media reală din Pexels/Unsplash, iar verificarea directă a proxy-ului de rețea al sesiunii a
confirmat același refuz `403` (fără excepții noi în lista albă de hosturi). Nu a fost reîncercat
în buclă, conform politicii mediului.

**Nu s-a folosit nicio fotografie sau cadru video real, de pe niciun site, brand sau rețea
socială.** Nu a fost copiat sau reprodus conținut Dior, Chanel, Vogue sau al altui brand.

## Ce s-a folosit în loc

Toate imaginile din `public/placeholders/*.svg` sunt **artă vectorială 100% originală**,
generată programatic de `scripts/generate-placeholders.mjs` (rulează cu
`node scripts/generate-placeholders.mjs` pentru a le regenera/varia). Compozițiile combină:

- fundaluri color-block duotone (specifice fiecărei palete de secțiune: bridal, glam, academy,
  studio etc.);
- o siluetă-linie unică, în stil schiță de modă ("fashion croquis"), complet abstractă — nu
  reprezintă nicio persoană reală, nu este derivată din nicio fotografie;
- motive editoriale secundare (pensulă/brush stroke, ramură botanică, arc arhitectural pentru
  secțiunile de studio);
- textură fină de tip "grain" pentru profunzime.

Aceste compoziții sunt intenționat vectoriale și grafice — nu simulează o fotografie — tocmai
pentru a nu induce în eroare vizitatorii sau echipa că ar fi fotografii reale ale studioului,
ale Alexandrei sau ale clientelor.

## Fișiere și unde sunt folosite

| Fișier | Folosit în | Notă |
|---|---|---|
| `hero-portrait.svg` | Homepage — hero cinematic | poate fi înlocuit și cu video (`heroVideoUrl` în Sanity) |
| `service-bridal.svg` | Serviciu „Machiaj de mireasă" | |
| `service-occasion.svg` | Serviciu „Machiaj de ocazie" | |
| `course-selfmakeup.svg` | Curs „Automachiaj" | |
| `course-refinement.svg` | Curs „Perfecționare" | |
| `course-professional.svg` | Curs „Profesional de bază" | |
| `portfolio-bride-1.svg`, `portfolio-bride-2.svg` | Portofoliu — categoria mireasă | |
| `portfolio-softglam-1.svg`, `portfolio-softglam-2.svg` | Portofoliu — soft glam | |
| `portfolio-glam-1.svg`, `portfolio-glam-2.svg` | Portofoliu — glam | |
| `portfolio-editorial-1.svg`, `portfolio-editorial-2.svg` | Portofoliu — editorial | |
| `about-portrait.svg` | Pagina Despre — portret Alexandra | |
| `studio-1.svg`, `studio-2.svg` | Despre + Contact — galerie studio / fundal locație | |
| `editorial-story.svg` | Scena „The Face" (close-up full-bleed, homepage) | |
| `before-1.svg` / `after-1.svg` | Secțiunea „Înainte și după" (slider comparativ) | |
| `detail-eyes.svg`, `detail-lips.svg`, `detail-brushes.svg` | Scena „Beauty Motion" (banda de detalii) | |
| `generic-editorial.svg` | Fallback generic (`lib/images.ts`) când nu există nicio imagine | |
| `og-default.svg` | Imagine implicită pentru social sharing (Open Graph) | |

Niciun videoclip demonstrativ (`hero-film.mp4`, `bridal-film.mp4`, `academy-film.mp4`,
`detail-film.mp4`) nu a fost adăugat — nu doar din lipsă de sursă, ci pentru că nu există niciun
echivalent vectorial/generativ rezonabil pentru video (spre deosebire de imagini). Câmpul
`homepage.heroVideo` (fișier video opțional) rămâne gol până la încărcarea unui videoclip real în
Sanity — homepage funcționează complet doar cu `heroImage`, iar `HeroCinematic` comută automat pe
`<video>` în momentul în care câmpul este completat.

## Cum înlocuiești fiecare imagine cu una reală (din Sanity Studio)

Toate imaginile de mai sus sunt **fallback-uri de demo** — ele apar doar atunci când câmpul
corespunzător din Sanity este necompletat. Pentru fiecare:

1. Deschide `/studio` (Sanity Studio).
2. Mergi la documentul corespunzător (ex: „Servicii" → „Machiaj de mireasă", „Pagina Despre",
   „Date de contact", „Homepage", „Portofoliu").
3. Încarcă fotografia reală în câmpul de imagine (ex: „Imagine principală", „Portret",
   „Fotografie locație / studio").
4. Completează textul alternativ (accesibilitate + SEO) — este obligatoriu la fiecare imagine.
5. Publică documentul. Site-ul preia automat imaginea reală și placeholder-ul dispare — nu este
   nevoie de nicio modificare de cod.

Pentru videoclipul din hero: încarcă fișierul MP4 direct în câmpul „Video hero” din documentul
„Homepage” (tip fișier, nu link extern) — imaginea de fallback (`heroImage`) rămâne poster-ul
afișat înainte de încărcare și pentru vizitatorii care preferă `prefers-reduced-motion`/conexiuni
lente (videoclipul nu se afișează dacă nu este încărcat).

Câmpuri noi de media adăugate în această rundă (toate opționale, cu fallback automat la demo):

- „Cod de ediție / campanie” și „Microtext hero” (text, nu media, dar fac parte din scena 1);
- „Fotografie close-up — scena „The Face”” (`editorialImage`);
- „Galerie detalii — scena „Beauty Motion”” (`detailGallery`, array de imagini);
- „Fotografie locație / studio” pe documentul „Date de contact” (`locationImage`).

## Actualizare — a doua rundă („The Reveal” → „Final Statement”)

Runda a doua a cerut din nou explicit fotografii/video reale din Pexels/Unsplash. Verificarea
directă a proxy-ului de rețea al sesiunii (`__agentproxy/status`) a confirmat din nou un refuz
`403` hard pentru `images.pexels.com` — nicio schimbare față de runda anterioară. Am extins în
schimb sistemul de artă generativă (3 imagini noi de detaliu: ochi, buze, pensule — vezi tabelul
de mai sus) și am reorganizat homepage-ul pe scenele cerute, cu tot copy-ul nou. Rămâne valabilă
invitația: dacă poți trimite fotografii/videoclipuri reale direct în conversație, le pot integra
imediat în locurile documentate mai sus.

## Data acestei documentații

Generat: 2026-07-12. Actualizat: 2026-07-13, în cadrul rundei a doua a redesignului
„Cinematic Glam Editorial”.
