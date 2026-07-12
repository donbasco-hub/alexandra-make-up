# CLAUDE.md — Alexandra Make Up

Acest fișier ghidează orice sesiune Claude Code (sau alt agent AI) care lucrează în acest
repository. Citește-l înainte de a face modificări.

## Obiectivul proiectului

Site premium, editorial, pentru brandul de beauty **Alexandra Make Up** (studio de machiaj și
cursuri de make-up, Râmnicu Vâlcea). Obiectivul comercial principal: programări la machiaj și
cereri de înscriere la cursuri. Publicul: femei din Râmnicu Vâlcea și împrejurimi.

Nu este un „site de salon" generic — direcția vizuală este luxury beauty / editorial fashion,
caldă și sofisticată, niciodată kitsch sau de tip „dashboard".

## Stack tehnic

- Next.js 16 (App Router, React 19, Turbopack implicit), TypeScript strict
- Tailwind CSS v4 (config CSS-first, în `app/globals.css`, fără `tailwind.config.js`)
- Sanity CMS (`sanity` v6 + `next-sanity` v13), Studio la `/studio`, Presentation Tool +
  Visual Editing
- React Hook Form + Zod (validare formulare)
- Resend (email), opțional — proiectul trebuie să funcționeze fără cheie
- Framer Motion (animații subtile), Vercel Analytics + Speed Insights (după consimțământ cookie)

## Reguli de design — NU schimba direcția vizuală fără un motiv clar

- Paletă: ivory (`#F7F3EE`), pearl (`#FCFAF7`), taupe (`#B7A89A`), champagne (`#C6AD8F`),
  espresso (`#211C19`), nude (`#D8C4BD`) — definite ca token-uri Tailwind în `app/globals.css`.
- Font serif editorial (Fraunces) pentru titluri, sans-serif (Manrope) pentru text — încărcate
  prin `next/font` în `lib/fonts.ts`. Nu adăuga o a treia familie de fonturi.
- Spațiu alb generos, grile editoriale, colțuri drepte sau ușor rotunjite, umbre foarte discrete.
- Animații: doar `Reveal` (fade/slide subtil la scroll) din `components/motion/Reveal.tsx`.
  Respectă întotdeauna `prefers-reduced-motion` (deja gestionat global în CSS + în `Reveal`).
- Fără carusele automate, fără scroll hijacking, fără animații pe fiecare element.

## Reguli TypeScript

- `strict: true` — nu-l dezactiva.
- Nu folosi `any`. Tipurile Sanity brute sunt în `types/sanity.ts`; tipurile de afișare
  (folosite de componente) sunt în `types/content.ts`. Maparea între ele se face în
  `lib/mappers.ts` — nu amesteca cele două straturi în componente.
- Rulează `npm run typecheck` după orice modificare de substanță.

## Structura CMS (Sanity)

Meniul Studio (vezi `sanity/structure.ts`) este în română, organizat pe secțiuni de business,
nu pe nume tehnice de schemă. Singletons (un singur document): `homepage`, `aboutPage`,
`contactInfo`, `siteSettings`, `navigation`, `footer`, `seoDefaults`. Documente multiple:
`service`, `course`, `portfolioCategory`, `portfolioItem`, `testimonial`, `faq`, `legalPage`,
`formSubmission` (doar în citire din site — completat de acțiunile din `lib/actions/`).

Fiecare query din `lib/queries/*.ts` are un fallback la conținut demonstrativ din
`lib/demo-data.ts` atunci când Sanity nu este configurat sau documentul cerut lipsește — asta
face ca site-ul să ruleze și să se construiască (`npm run build`) chiar și fără un proiect
Sanity real. Păstrează acest comportament când adaugi query-uri noi.

## Reguli de conținut — obligatorii

- **Nu introduce text lorem ipsum.** Orice text nou trebuie scris în limba română, cu un ton
  elegant, cald, profesionist — vezi exemplele din `lib/demo-data.ts`.
- **Nu inventa date de contact reale** (adresă, telefon, email). Foloseşte valori placeholder
  clar marcate (vezi `contactInfo` din `lib/demo-data.ts` şi schema `sanity/schemaTypes/singletons/contactInfo.ts`).
- **Toate textele comerciale, prețurile, fotografiile și informațiile afișate pe site trebuie
  să rămână editabile din Sanity** — nu hardcoda un preț, o descriere de serviciu/curs sau o
  informație de contact direct într-o componentă. Dacă adaugi un câmp nou de conținut,
  adaugă-l în schema Sanity corespunzătoare, în tipul din `types/sanity.ts`/`types/content.ts`,
  în mapper și în `lib/demo-data.ts`.
- Testimonialele demonstrative au `isDemoContent: true` şi sunt marcate vizual ca atare
  (`DemoNotice`). Nu le prezenta ca fiind reale.

## Comenzi obligatorii înainte de a considera o modificare „gata"

```bash
npm run lint
npm run typecheck
npm run build
```

Repară toate erorile înainte de a preda lucrul. Nu declara o sarcină finalizată dacă există
erori TypeScript, erori de build sau linkuri moarte.

## Documentarea deciziilor tehnice importante

Dacă iei o decizie tehnică cu impact arhitectural (schimbare de schemă Sanity, schimbare de
strategie de caching/preview, schimbare de structură de rute), documenteaz-o pe scurt într-un
comentariu în fișierul relevant şi, dacă schimbă un flux descris aici, actualizează acest
CLAUDE.md.
