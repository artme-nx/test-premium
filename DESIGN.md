# Design System — "NOIR FRAME"

Premium cinematic portfolio za filmskog stvaraoca. Dark, editorial, high variance, high motion.

## 1. Koncept

Site se ponaša kao **title sequence filma**: crni ekran je platno, tipografija je
glavni glumac, boja se koristi kao rez — rijetko i namjerno. Editorial raster
(12-col grid, oštri rubovi, mono kickeri) drži strukturu; ogromna serifna
display slova i scroll-choreografija daju varijancu.

## 2. Boje (tokeni)

| Token            | Hex       | Uloga                                        |
|------------------|-----------|----------------------------------------------|
| `--color-void`   | `#0A0908` | Pozadina — topla near-black "kino dvorana"   |
| `--color-tar`    | `#141210` | Povišene površine, kartice                   |
| `--color-smoke`  | `#26221E` | Rubovi, linije, separatori                   |
| `--color-bone`   | `#EDE6DA` | Primarni tekst — ivory, ne čisto bijela      |
| `--color-ash`    | `#8D857A` | Sekundarni tekst, potpisi, meta               |
| `--color-ember`  | `#E8490F` | JEDINI akcent — signal, hover, kursori, rezovi |
| `--color-ember-dim` | `#7A2708` | Ember u miru (podloge, glow)              |

Pravila: nikad čisti `#000`/`#fff`. Ember zauzima < 5 % ekrana — to je "rez", ne tema.
Gradijenti samo kao svjetlo: radijalni ember-glow na void pozadini, vertikalni
fade u crno na dnu sekcija (vignette), nikad šareni linear-gradienti.

## 3. Tipografija

| Uloga     | Font                | Karakter                                        |
|-----------|---------------------|-------------------------------------------------|
| Display   | **Fraunces** (var.) | Visok kontrast, editorial serif; optical size max, italic za naglaske |
| Body / UI | **Geist Sans**      | Neutralan, tih — ne natječe se s displayom      |
| Label     | **Geist Mono**      | Kickeri, meta, brojevi scena — UPPERCASE, tracking `0.2em` |

Skala (high variance — namjerno velik raspon):

- `--text-display`: `clamp(3.5rem, 12vw, 11rem)` / leading `0.9` / tracking `-0.03em`
- `--text-headline`: `clamp(2rem, 5vw, 4.5rem)` / leading `1.0`
- `--text-body`: `1rem–1.125rem` / leading `1.6`
- `--text-label`: `0.75rem` mono uppercase / tracking `0.2em`

Display uvijek `text-wrap: balance`, često razbijen u više linija s pomacima
(staggered indent) i jednom *italic* riječi u ember boji.

## 4. Oblik i prostor

- Radius: `0` (editorial oštrina). Iznimka: `9999px` samo za pill-buttone.
- Bordure: `1px` `--color-smoke`, koriste se kao mizanscena (linije kadra).
- Spacing: sekcije `min-h-screen` ili `py-32+`; hero je uvijek `100svh`.
- Grid: 12 kolona, sadržaj često asimetričan (2–8, 7–12).

## 5. Motion

- Smooth scroll: **Lenis** (`lerp: 0.1`), globalno.
- Choreografija: **GSAP + ScrollTrigger**. Framer Motion samo za mikro-interakcije
  ako već postoji u komponenti — ne uvoditi novo.
- Potpis kuće — **reveal iz reza**: linija teksta u `overflow-hidden` maski,
  ulazi s `yPercent: 110 → 0`, stagger `0.08s` po liniji.
- Easing tokeni: `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)` (ulasci),
  `--ease-cine: cubic-bezier(0.65, 0, 0.35, 1)` (scrub/kamera).
- Trajanja: mikro `150–250ms`, reveal `0.9–1.2s`, kamera (scrub) vezana uz scroll.
- `prefers-reduced-motion`: sve animacije se gase, sadržaj odmah vidljiv.

## 6. Implementacija (tri sloja tokena)

- `design/tokens.json` — izvor istine: **primitive → semantic → component** sloj
  (design-system skill format; reference tipa `{primitive.color.ember.500}`).
- `app/tokens.css` — auto-generirano
  (`node .../generate-tokens.cjs --config design/tokens.json -o app/tokens.css`). Ne uređivati ručno.
- `app/globals.css` — mapira semantic tokene u Tailwind `@theme` (utilityji
  `bg-background`, `text-ember`, `font-display`, `text-label`…).
- Fontovi: `next/font` u `app/layout.tsx` (`--font-fraunces`, `--font-geist-sans`, `--font-geist-mono`).
- Motion: `components/smooth-scroll.tsx` (Lenis + GSAP ticker),
  reveal/parallax u `components/ui/hero-section.tsx`.

## 7. Ton sadržaja

Kickeri kao slate/klapa: `SCENE 01 — SHOWREEL`. Brojevi, godine, formati
(`35MM`, `2.39:1`) kao mono meta. Malo riječi, velika slova.
