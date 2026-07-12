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
| `editorial-story.svg` | Rezervă pentru conținut editorial homepage | |
| `before-1.svg` / `after-1.svg` | Secțiunea „Înainte și după" (slider comparativ) | |
| `generic-editorial.svg` | Fallback generic (`lib/images.ts`) când nu există nicio imagine | |
| `og-default.svg` | Imagine implicită pentru social sharing (Open Graph) | |

Niciun videoclip demonstrativ nu a fost adăugat (nu există echivalent vectorial rezonabil pentru
video); `homepage.heroVideoUrl` rămâne un câmp opțional, gol până la încărcarea unui videoclip
real în Sanity — homepage funcționează complet doar cu `heroImage`.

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

Pentru videoclipul din hero: completează câmpul `heroVideoUrl` din documentul „Homepage" cu un
link direct către un fișier video (mp4, găzduit extern sau printr-un CDN) — imaginea de fallback
(`heroImage`) va rămâne poster-ul afișat înainte de încărcare.

## Data acestei documentații

Generat/actualizat: 2026-07-12, în cadrul redesignului „Cinematic Glam Editorial".
