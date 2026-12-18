---
title: "OneThree arXiv-Vorlage"
description: "Eine wiederverwendbare LaTeX-Vorlage für Paper im arXiv-Stil, technische Berichte und Projektmanuskripte – mit eigenem Titelblock, Autorenformatierung, Ressourcenlinks, Teaser-Abbildung, Literaturverzeichnis und Anhang."
pubDate: 2026-06-30
platform: "GitHub"
tags: ["LaTeX-Vorlage", "arXiv", "Forschungspapier", "Technischer Bericht", "Wissenschaftliches Schreiben", "Open Source"]
image: /assets/collections/arxiv_template/arXiv.jpeg
githubUrl: "https://github.com/choucisan/arXiv-Template"
---

# OneThree arXiv-Vorlage: Eine aufgeräumte LaTeX-Vorlage für Forschungspapiere

**OneThree arXiv Template** ist eine wiederverwendbare LaTeX-Vorlage für **Paper im arXiv-Stil, technische Berichte, Projektmanuskripte und Forschungsentwürfe**. Sie bietet ein ausgefeiltes Seitenlayout mit eigenem Titelblock, Autoren- und Institutionsformatierung, Ressourcenlinks, Teaser-Abbildung auf der ersten Seite, Abschnittsplatzhaltern, Literaturverzeichnis und Anhang.

Die Vorlage richtet sich an Forschende, Studierende und Projektteams, die schnell ein klares, modernes Manuskript erstellen möchten, ohne die LaTeX-Struktur von Grund auf neu aufzubauen. Der eigentliche Schreibablauf bleibt schlank: `paper.tex` bearbeiten, Platzhalterbilder austauschen, Abschnittsdateien aktualisieren und kompilieren.

## Warum es diese Vorlage gibt

Forschungsprojekte brauchen oft mehr als ein schlichtes Manuskript. Ein moderner Preprint oder technischer Bericht enthält in der Regel Links zu Projektseite, Code und Datensätzen, eine aussagekräftige Titelabbildung, eine gut lesbare Abschnittsstruktur sowie einen Anhang für zusätzliche Experimente oder Implementierungsdetails.

OneThree arXiv Template bündelt diese Bausteine in einer kompakten, wiederverwendbaren Form:

- **Publikationsreife LaTeX-Struktur** für Manuskripte und Berichte im arXiv-Stil;
- **Eigene Dokumentklasse** mit Gestaltung für Titel, Kopfzeile, Schriften, Bildunterschriften, Farben und Abstract;
- **Autoren- und Institutionsformatierung** für Paper mit mehreren Autorinnen und Autoren;
- **Ressourcenlink-Block** für Projektseite, GitHub, Hugging Face oder weitere Materialien;
- **Teaser-Abbildung auf der ersten Seite** für visuelle Projektzusammenfassungen;
- **Abschnittsweise Bearbeitung** für einfachere Zusammenarbeit und Versionskontrolle;
- **Literaturverzeichnis und Anhang** für vollständige Forschungsberichte.

Die Vorlage ist bewusst schlicht gehalten: Ersetzen Sie die Platzhalter durch Ihre eigenen Inhalte, behalten Sie die Dateistruktur bei und kompilieren Sie das Dokument.

## Funktionen

### Seitenlayout

| Funktion | Beschreibung |
|---|---|
| **Eigener Titelblock** | Ausgefeilter Titelbereich auf der ersten Seite für projektorientierte Forschungspapiere |
| **Autorenformatierung** | Unterstützt mehrere Autorinnen und Autoren sowie Zugehörigkeitsindizes |
| **Institutionsblock** | Aufgeräumte Darstellung von Institutionen für wissenschaftliche Manuskripte |
| **Abstract-Box** | Eigener Abstract-Bereich, definiert über die benutzerdefinierte Dokumentklasse |
| **Ressourcenlinks** | Kompakter Block für Projekt-, GitHub-, Hugging-Face- oder sonstige Links |
| **Kopfzeilen-Logo** | Unterstützung für ein Logo oben links über `onethree.cls` |

### Schreibstruktur

| Funktion | Beschreibung |
|---|---|
| **Abschnittsdateien** | Die einzelnen Abschnitte liegen zur leichteren Bearbeitung unter `sections/` |
| **Teaser-Bild** | Platzhalter für die Titelabbildung unter `pngs/image.png` |
| **Platzhalterabbildungen** | Bildplatzhalter in den Abschnitten für Methode, Daten, Training, Inferenz und Experimente |
| **Literaturverzeichnis** | Nutzt `main.bib` mit regulären BibTeX-Befehlen |
| **Anhang** | Enthält eine eigene Anhangsdatei für ergänzendes Material |

### Build-Workflow

| Funktion | Beschreibung |
|---|---|
| **Build mit `latexmk`** | Kompiliert mit einem einzigen `latexmk`-Befehl |
| **PDF-Ausgabe** | Erzeugt `paper.pdf` |
| **Schlanke Abhängigkeiten** | Klassischer LaTeX-Workflow ohne Web-Build-System |
| **Freundlich zur Versionskontrolle** | Inhalte sind auf übersichtliche `.tex`-Dateien aufgeteilt |

## Projektstruktur

```text
arXiv-Template/
├── paper.tex                 # Main entry point
├── onethree.cls              # Custom document class
├── main.bib                  # Bibliography entries
├── sections/
│   ├── introduction.tex
│   ├── modeldesign.tex
│   ├── data.tex
│   ├── modeltraining.tex
│   ├── inference.tex
│   ├── experiments.tex
│   ├── application.tex
│   ├── conclusion.tex
│   └── appendix.tex
├── assets/
│   ├── onethree_logo.jpeg
│   ├── arXiv.jpeg
│   └── ...                   # Fonts, icons, bibliography style, and assets
└── pngs/
    ├── image.png             # First-page teaser image
    ├── image1.png
    ├── image2.png
    ├── image3.png
    └── image4.png
```

## Erste Schritte

### Voraussetzungen

- Eine funktionierende LaTeX-Distribution
- `latexmk`

### Das Paper kompilieren

Kompilieren Sie das Manuskript mit:

```bash
latexmk -pdf -interaction=nonstopmode -halt-on-error paper.tex
```

Die erzeugte PDF-Datei lautet:

```text
paper.pdf
```

## Das Paper bearbeiten

Die meisten projektspezifischen Metadaten werden in `paper.tex` gepflegt.

### Titel, Autoren und Institutionen

```tex
\title{Paper Title: Concise Subtitle Describing the Main Contribution}

\author[1]{First Author}
\author[1,2]{Second Author}
\author[2]{Third Author}

\affiliation[1]{Institution One}
\affiliation[2]{Institution Two}
```

### Abstract

Aktualisieren Sie den Abstract-Block in `paper.tex`:

```tex
\abstract{
...
}
```

### Ressourcenlinks

Die voreingestellten Ressourcenlinks dienen als Platzhalter:

| Ressource | Platzhalter |
|---|---|
| Projekt | `https://choucisan.github.io` |
| GitHub | `https://github.com/choucisan` |
| Hugging Face | `https://huggingface.co/choucsan` |

Ersetzen Sie diese innerhalb des Blocks `\checkdata[Resources]` in `paper.tex`.

## Bilder und Abbildungen

Die Teaser-Abbildung auf der ersten Seite liegt unter:

```text
pngs/image.png
```

Die voreingestellten Platzhalterbilder der Abschnitte lauten:

```text
pngs/image1.png
pngs/image2.png
pngs/image3.png
pngs/image4.png
```

Sie können diese Dateien unter Beibehaltung der Dateinamen austauschen oder die entsprechenden `\includegraphics`-Pfade in `paper.tex` und den Dateien unter `sections/` anpassen.

Standardmäßig werden Bilder über ihre Breite eingebunden:

```tex
\includegraphics[width=0.98\linewidth]{pngs/image.png}
```

Dadurch bleibt das ursprüngliche Seitenverhältnis erhalten und der Austausch von Abbildungen gelingt mühelos.

## Anpassung

### Das Logo austauschen

Das Logo oben links in der Kopfzeile liegt unter:

```text
assets/onethree_logo.jpeg
```

Um es zu ersetzen, legen Sie Ihr Logo unter `assets/` ab und passen die Kopfzeile `firststyle` in `onethree.cls` an:

```tex
\includegraphics[width=40mm]{assets/your-logo.pdf}
```

Passen Sie die Breite an, falls Ihr Logo ein anderes Seitenverhältnis besitzt.

### Abschnitte bearbeiten

Die Vorlage enthält die folgenden Abschnittsdateien:

| Datei | Zweck |
|---|---|
| `sections/introduction.tex` | Einleitung und Motivation |
| `sections/modeldesign.tex` | Methoden- oder Systementwurf |
| `sections/data.tex` | Datensatz oder Datenkonstruktion |
| `sections/modeltraining.tex` | Trainingsaufbau |
| `sections/inference.tex` | Inferenz- oder Deployment-Details |
| `sections/experiments.tex` | Experimente und Evaluation |
| `sections/application.tex` | Anwendungen und Einsatzszenarien |
| `sections/conclusion.tex` | Fazit |
| `sections/appendix.tex` | Ergänzendes Material |

Sie können diese Dateien direkt über `paper.tex` nach Bedarf bearbeiten, umbenennen, entfernen oder neu anordnen.

### Literaturverzeichnis

Tragen Sie Quellen in `main.bib` ein und zitieren Sie sie mit gewöhnlichen BibTeX-Befehlen:

```tex
\cite{sample_reference}
```

Die Vorlage verwendet:

```tex
\bibliographystyle{plainnat}
\bibliography{main}
```

## Highlights

- **Wiederverwendbare LaTeX-Vorlage:** Geeignet für arXiv-Paper, technische Berichte, Projektmanuskripte und Forschungsentwürfe.
- **Ausgefeilte erste Seite:** Umfasst eigenen Titelblock, Autorenbereich, Abstract-Styling, Ressourcenlinks und Teaser-Abbildung.
- **Abschnittsweises Schreiben:** Hält umfangreiche Paper übersichtlich und erleichtert Bearbeitung, Review und Pflege.
- **Eigene Dokumentklasse:** `onethree.cls` bündelt Layout, Schriften, Farben, Bildunterschriften, Titelblock, Kopfzeilen und Anhangsgestaltung.
- **Abbildungsplatzhalter:** Voreingestellte Teaser- und Abschnittsbilder erleichtern das schnelle Aufsetzen eines vollständigen Manuskript-Prototyps.
- **Startklares Literaturverzeichnis:** `main.bib` und `plainnat` sind bereits vollständig eingebunden.
- **Open Source:** Als praxisnaher Ausgangspunkt für Forschungsteams und einzelne Autorinnen und Autoren konzipiert.

## Hinweise

Diese Vorlage hält Platzhaltertexte und -bilder bewusst leichtgewichtig. Ersetzen Sie vor einer Einreichung oder Veröffentlichung sämtliche Platzhalterinhalte.

LaTeX gibt unter Umständen eine `headheight`-Warnung von `fancyhdr` aus, da die Kopfzeile das ursprüngliche Logo- und Titelseiten-Abstandsschema beibehält. Diese Warnung beeinträchtigt die PDF-Erzeugung nicht.

## Links

- **GitHub:** [github.com/choucisan/arXiv-Template](https://github.com/choucisan/arXiv-Template)
- **arXiv:** [arxiv.org](https://arxiv.org)
- **Vorlagenreferenz:** ByteDance Seed

## Danksagung

Vorlagenreferenz: ByteDance Seed.

Bilder von [Unsplash](https://unsplash.com).
