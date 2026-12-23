# Robin Mahlstädt – Portfolio

Statische Portfolio-Website mit [Astro](https://docs.astro.build) 7. Die Seite wird beim Build vollständig als HTML erzeugt; JavaScript ergänzt nur Komfortfunktionen (Farbschema, Projektansicht, Tool-Filter, Demo-Dialog, E-Mail kopieren). Ohne JavaScript bleiben alle Inhalte und Links nutzbar.

## Befehle

| Befehl            | Wirkung                                                       |
| ----------------- | ------------------------------------------------------------- |
| `npm install`     | Abhängigkeiten installieren (Node 22.23.4 oder neuer)         |
| `npm run dev`     | Entwicklungsserver auf http://localhost:4321                  |
| `npm run build`   | Typprüfung (`astro check`) und Build nach `dist/`             |
| `npm run preview` | Den Build lokal ausliefern, inklusive Content Security Policy |
| `npm run format`  | Code mit Prettier formatieren                                 |

Vor dem Veröffentlichen `.env.example` nach `.env` kopieren und `SITE_URL` setzen. Erst dann entstehen Canonical-Links, Sitemap und die absolute URL für das Vorschaubild beim Teilen.

## Inhalte bearbeiten

| Was                                   | Wo                               |
| ------------------------------------- | -------------------------------- |
| Name, E-Mail, Rolle, Intro, Über mich | `src/data/profile.ts`            |
| Porträt                               | `src/assets/images/portrait.jpg` |
| Projekte (eine Datei pro Projekt)     | `src/content/projects/*.md`      |
| Notizen (eine Datei pro Notiz)        | `src/content/journal/*.md`       |
| Tools und Filtergruppen               | `src/content/tools.yaml`         |
| Lernthemen                            | `src/content/learning.yaml`      |
| Projektdemos                          | `public/demos/`                  |

Die Felder sind in `src/content.config.ts` mit Zod beschrieben. Ein fehlendes Pflichtfeld oder ein falscher Bildpfad bricht den Build mit einer verständlichen Meldung ab.

- **Projekte:** `demo` und `source` sind entweder ein Pfad unter `public/` (z. B. `/demos/orbit.html`) oder eine `https://`-Adresse. Lokale Demos öffnen sich im Dialog, externe in einem neuen Tab. Vorschaubilder sind auf 1370 × 945 Pixel ausgelegt und werden beim Build als AVIF, WebP und JPEG in mehreren Breiten erzeugt.
- **Beispielinhalte:** Orbit, Forma und die drei Notizen tragen `sample: true` und werden als „Beispielprojekt“ bzw. „Beispielnotiz“ gekennzeichnet. Nach dem Austausch das Feld entfernen.
- **Porträt:** Der Rahmen hat das Seitenverhältnis 0,86. Schneide neue Fotos passend zu (z. B. 1080 × 1256 Pixel) und passe `portraitAlt` an.
- **Reihenfolge:** Projekte, Notizen, Tools und Lernthemen werden nach `order` sortiert.

## Aufbau

```
src/
  assets/         Bilder, Logos und Schriften (WOFF2, Latin-Subset), von Astro optimiert
  components/     Ein Abschnitt pro Komponente, Styles und Skripte jeweils in der Datei
  content/        Projekte, Notizen, Tools und Lernthemen
  data/           Persönliche Angaben
  layouts/        HTML-Grundgerüst mit Meta-Tags, Schriften und Farbschema
  pages/          Startseite, 404-Seite und robots.txt
  scripts/        Gemeinsame Client-Skripte
  styles/         Design-Tokens und gemeinsame Bausteine
public/demos/     Eigenständige Demo-Seiten (Orbit, Forma)
licenses/         Lizenzen der Schriften und Logos
```

## Technische Entscheidungen

- **Farbschema:** Folgt der Systemeinstellung. Der Umschalter speichert nur eine Abweichung davon (`localStorage`, Schlüssel `color-scheme`) und setzt `<meta name="color-scheme">`. Alle Farben laufen über `light-dark()` in `src/styles/global.css`.
- **Schriften:** Anton, DM Sans und IBM Plex Mono über die Fonts-API von Astro. Astro erzeugt `@font-face`, Preloads für Überschrift und Fließtext sowie metrisch angepasste Fallbacks gegen Layout-Verschiebungen.
- **Bilder:** `<Picture>` aus `astro:assets`. Das Porträt lädt mit hoher Priorität, die Projektbilder lazy.
- **Interaktion ohne Bibliotheken:** Natives `<dialog>` für die Demos (schließt per Escape, Klick daneben und Schließen-Button), `popover` für das mobile Menü, `<details>` für die Notizen, View Transitions für Projektansicht und Tool-Filter, Scroll-Driven Animations für die Grafik im Lernbereich. Bei reduzierter Bewegung bleibt die Seite statisch.
- **Sicherheit:** Astro erzeugt eine Content Security Policy mit Hashes für alle Skripte und Styles. Das kleine Inline-Skript gegen das Aufblitzen des falschen Farbschemas liegt in `src/scripts/color-scheme-inline.mjs`; sein Hash wird in `astro.config.mjs` berechnet. Die CSP greift nur im Build (`npm run preview`), nicht im Dev-Server.

## Veröffentlichen

`npm run build` erzeugt eine rein statische Seite in `dist/`. Sie läuft auf jedem Static Host (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Für das Kopieren der E-Mail-Adresse braucht die Seite HTTPS.

## Lizenzen

Anton, DM Sans und IBM Plex Mono stehen unter der SIL Open Font License, die Logos stammen von [Devicon](https://devicon.dev/) (MIT) und [Simple Icons](https://simpleicons.org/). Die Lizenztexte liegen in `licenses/`. Alle Marken gehören ihren jeweiligen Inhabern.
# astroportfolio
