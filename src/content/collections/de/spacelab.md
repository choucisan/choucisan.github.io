---
title: "Space Lab"
description: "Eine moderne, ausgefeilte Website-Vorlage für Forschungsgruppen, Labore und einzelne Forschende – mit interaktivem 3D-Globus, Publikationsübersicht und einem immersiven Weltraum-Design."
pubDate: 2026-05-26
platform: "GitHub"
tags: ["Website-Vorlage", "Forschungslabor", "Astro", "3D-Globus", "Mapbox", "Open Source"]
image: /assets/collections/spacelab/spacelab.png
githubUrl: "https://github.com/choucisan/SpaceLab"
exampleUrl: "https://intellisensing.github.io"
---

# Space Lab: Eine Website-Vorlage für Forschungsgruppen

**Space Lab** ist eine moderne, ausgefeilte Website-Vorlage für **Forschungsgruppen, Labore, Organisationen und einzelne Forschende**. Sie bietet eine umfassende Präsentation von Publikationen, Projekten, Blogbeiträgen, Neuigkeiten und Teamprofilen – eingebettet in ein immersives Weltraum-Design mit einem interaktiven 3D-Globus auf Basis von Mapbox.

Ganz gleich, ob Sie als Laborleitung künftige Studierende gewinnen, als Forscherin oder Forscher Ihre akademische Präsenz aufbauen oder als Team Open-Source-Projekte teilen möchten: Space Lab hilft Ihnen, Ihre Arbeit klar und stilvoll zu präsentieren. Auf Basis von Astro erzeugt die Vorlage eine vollständig statische Website, die sich überall bereitstellen lässt.

## Warum es Space Lab gibt

Mit dem rasanten Fortschritt der KI entsteht jeden Tag mehr Forschung. Die eigene Arbeit wirkungsvoll an Fachkolleginnen und -kollegen, Studierende, Kooperationspartner und die Öffentlichkeit zu vermitteln, war noch nie so wichtig – doch der Aufbau und die Pflege einer Labor-Website von Grund auf binden Zeit, die sich die meisten Forschenden kaum leisten können.

Space Lab löst dieses Problem mit einer sofort einsatzbereiten, hochgradig anpassbaren Vorlage, die die zentralen Anforderungen einer modernen Forschungsgruppe abdeckt:

- **Publikationen präsentieren** mit Metadaten, Erscheinungsorten und Links;
- **Neuigkeiten veröffentlichen** und über Meilensteine des Labors informieren;
- **Open-Source-Projekte, Datensätze und Ressourcen teilen;**
- **Teammitglieder vorstellen** mit Kurzbiografien, Social-Links und Auszeichnungen;
- **Besucherinnen und Besucher einbinden** über einen interaktiven 3D-Globus mit georeferenzierten Fotos;
- **Internationale Zielgruppen erreichen** dank integrierter Mehrsprachigkeit.

Sämtliche Inhalte werden in Markdown mit typsicheren Zod-Schemata gepflegt – ohne Datenbank, ohne Backend und ohne Wartungsaufwand.

## Funktionen

### Kernseiten

| Funktion | Beschreibung |
|---|---|
| **Startseite** | Interaktiver 3D-Globus mit georeferenzierten Fotomarkern, Suchfunktion und Zoom-Steuerung |
| **Publikationen** | Präsentation angenommener Paper, Preprints und Zeitschriftenartikel mit Filterfunktion |
| **Neuigkeiten** | Labor-Updates, Ankündigungen und Erfolge |
| **Sammlungen** | Open-Source-Projekte, Datensätze und Ressourcen |
| **Blog** | Forschungsnotizen, Tutorials und Deep-Dives |
| **Unser Team** | Individuelle Mitgliederprofile mit Biografie, Social-Links, Publikationen und Auszeichnungen |
| **FAQ** | Häufig gestellte Fragen rund um das Labor |
| **Kontakt** | Kontaktinformationen und weiterführende Links |

### Interaktiver 3D-Globus

| Funktion | Beschreibung |
|---|---|
| **Georeferenzierte Fotomarker** | Fotos an beliebigen Orten weltweit platzieren |
| **Mehrbild-Karussell** | Durch mehrere Bilder pro Standort blättern |
| **Fotosuche** | Marker nach Stichwörtern durchsuchen und den Globus direkt zum Treffer fliegen lassen |
| **Ortssuche** | Beliebige Ortsnamen oder GPS-Koordinaten suchen; der Globus fliegt direkt dorthin |
| **Zoom-Voreinstellungen** | Zoomstufen für 10 km / 5 km / 1 km / 100 m / 10 m |
| **Powered by Mapbox** | Hochwertige Satellitenaufnahmen und Geländedarstellung |

### Design

| Funktion | Beschreibung |
|---|---|
| **Weltraum-Theme** | Animiertes Sternenfeld-Canvas mit funkelnden Sternen, Nebeln und Sternschnuppen |
| **Glassmorphism-Navigation** | Milchglas-Kopfzeile mit Backdrop-Blur |
| **Responsives Layout** | Optimiert für Desktop, Tablet und Mobilgeräte |
| **Dunkelmodus** | Angenehmes Lesen auf sämtlichen Seiten |

### Internationalisierung

Integrierte Zweisprachigkeit (Englisch / Chinesisch) über die Attribute `data-en` / `data-zh`. Lässt sich mühelos auf weitere Sprachen ausbauen, ohne die Struktur der Website umzubauen.

### Inhaltsverwaltung

| Funktion | Beschreibung |
|---|---|
| **Markdown-basiert** | Alle Inhalte werden in Markdown mit YAML-Frontmatter verfasst |
| **Astro Content Collections** | Typsichere Inhaltsschemata mit Zod-Validierung |
| **Keine Datenbank nötig** | Vollständig statische Website, überall deploybar |

## Projektstruktur

```text
SpaceLab/
├── public/
│   ├── assets/
│   │   ├── cards/          # Publication/project thumbnail images
│   │   ├── fonts/          # Custom fonts (Faire Octave)
│   │   ├── icons/          # SVG icons for social links
│   │   ├── logo/           # Space Lab logo
│   │   ├── space/          # Starfield cubemap textures
│   │   └── team/           # Team member photos
│   └── paper-sites/        # Individual paper/project pages
│       └── humanoid-vstar/ # Paper site template
├── src/
│   ├── components/         # Astro components (GlobeMap, StarsCanvas, Cards...)
│   ├── content/            # Markdown content collections
│   │   ├── blogs/          # Blog posts
│   │   ├── collections/    # Open projects/resources
│   │   ├── markers/        # Globe photo markers
│   │   ├── news/           # News articles
│   │   └── publications/   # Research publications
│   ├── data/               # Static data (team members)
│   ├── layouts/            # Base layout with header/footer
│   ├── pages/              # Route pages
│   └── styles/             # Global CSS
├── astro.config.mjs        # Astro configuration
├── package.json
└── tsconfig.json
```

## Erste Schritte

### Voraussetzungen

- **Node.js** 18+
- **npm** 9+

### Schnellstart

```bash
# Clone the repository
git clone https://github.com/choucisan/SpaceLab.git
cd SpaceLab

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Öffnen Sie [http://localhost:4321](http://localhost:4321) in Ihrem Browser.

### Mapbox-API-Token (für den 3D-Globus)

Der 3D-Globus auf der Startseite nutzt Mapbox GL JS. So aktivieren Sie ihn:

1. Erstellen Sie ein kostenloses Konto auf [mapbox.com](https://www.mapbox.com)
2. Kopieren Sie Ihr Access Token
3. Ersetzen Sie `MAPBOX_TOKEN` in `src/components/GlobeMap.astro`

Wenn Sie keinen 3D-Globus benötigen, können Sie diesen Schritt überspringen und den Hero-Bereich der Startseite einfach durch Ihr eigenes Design ersetzen.

### Build für die Produktion

```bash
npm run build
```

Das Ergebnis liegt in `dist/` und lässt sich auf jedem statischen Hosting-Dienst bereitstellen (Netlify, Vercel, GitHub Pages, Cloudflare Pages usw.).

## Anpassung

Space Lab ist darauf ausgelegt, vollständig auf Ihre Bedürfnisse zugeschnitten zu werden.

### Grundlegende Anpassungen

1. **Assets austauschen** – ersetzen Sie `public/assets/logo/spacelab.svg` durch Ihr eigenes Labor-Logo, aktualisieren Sie Teamfotos und tauschen Sie Karten-Vorschaubilder aus
2. **Inhalte bearbeiten** – passen Sie die Markdown-Dateien in `src/content/` mit Publikationen, Neuigkeiten und Projekten Ihres Labors an
3. **Team aktualisieren** – bearbeiten Sie `src/data/team.ts` mit Angaben und Social-Links Ihrer Mitglieder
4. **Farbschema ändern** – passen Sie die Variablen des Weltraum-Themes in `src/styles/global.css` an

### Erweiterte Anpassungen

- **Seiten hinzufügen** – legen Sie neue `.astro`-Dateien in `src/pages/` für eigene Routen an
- **Eigener Globus-Stil** – tauschen Sie die Mapbox-Style-URL in `src/components/GlobeMap.astro` für eine andere Kartenästhetik aus
- **Sprachen ergänzen** – erweitern Sie das `data-XX`-Attributsystem in `public/assets/js/i18n.js`
- **Eigene Domain** – konfigurieren Sie die Custom-Domain-Einstellungen Ihres Hosting-Anbieters

### Vorlage für Paper-Projektseiten

Unter `public/paper-sites/humanoid-vstar/` ist eine eigenständige Vorlage für einzelne Paper-Projektseiten enthalten. Dabei handelt es sich um eine in sich geschlossene HTML-Seite zur Präsentation eines einzelnen Forschungsprojekts mit Abbildungen, Bibliografie und Links. Kopieren Sie diesen Ordner und passen Sie `index.html` für Ihr eigenes Paper an.

## Highlights

- **Interaktiver 3D-Globus:** Mapbox-basierter Globus mit georeferenzierten Fotomarkern, Mehrbild-Karussells und Fly-to-Suche
- **Weltraum-Design:** Animiertes Sternenfeld-Canvas mit funkelnden Sternen, Nebeln und Sternschnuppen
- **Glassmorphism-UI:** Milchglas-Navigationsleiste mit Backdrop-Blur für ein modernes, hochwertiges Erscheinungsbild
- **Vollständig statisch:** Keine Datenbank, kein Backend – einmal bauen und auf jedem statischen Host ausliefern
- **Markdown-gestützt:** Alle Inhalte werden in Markdown mit YAML-Frontmatter verfasst und durch Zod-Schemata typgeprüft
- **Mehrsprachig vorbereitet:** Integrierte Englisch/Chinesisch-Internationalisierung, leicht auf weitere Sprachen erweiterbar
- **Responsiv:** Optimiertes Layout für Desktop, Tablet und Mobilgeräte
- **Paper-Site inklusive:** Eigenständige HTML-Vorlage zur Präsentation einzelner Forschungsprojekte

## Links

- **GitHub:** [github.com/choucisan/SpaceLab](https://github.com/choucisan/SpaceLab)
- **Live-Demo:** [choucisan.github.io/collections/spacelab](https://choucisan.github.io/collections/spacelab/)
- **Gebaut mit Astro:** [astro.build](https://astro.build)
- **Mapbox:** [mapbox.com](https://www.mapbox.com)

## Kontakt

Für Fragen, Anregungen oder Beiträge schreiben Sie an [choucisan@gmail.com](mailto:choucisan@gmail.com).
