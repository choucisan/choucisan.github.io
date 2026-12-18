---
title: "Air Minecraft"
description: "Ein 6-DOF-Freiflug-Drohnensimulator auf Basis der Voxel-Engine Luanti, der Welten im Minecraft-Stil für Forschung in Luftrobotik, räumlicher Intelligenz und Reinforcement Learning neu erschließt."
pubDate: 2026-05-25
platform: "GitHub"
tags: ["Simulation", "Räumliche Intelligenz", "Minecraft", "Drohne", "Reinforcement Learning", "UAV"]
image: /assets/collections/airminecraft/Minecraft.jpeg
githubUrl: "https://github.com/choucisan/AirMinecraft"
bilibiliUrl: "https://www.bilibili.com/video/BV1Z6Gs6NEyH/?vd_source=5d23cf5cb25f82b0c4c15e1666a63f46"
---

# Air Minecraft: Drohnenflug in einer Voxel-Welt

**Air Minecraft** ist ein quelloffener 6-DOF-Freiflug-Drohnensimulator auf Basis der Voxel-Spielengine **[Luanti](https://www.luanti.org/)** (ehemals Minetest). Das Projekt überträgt die blockbasierte Welt im Minecraft-Stil auf die Luftrobotik-Forschung und bietet vollständige Gier-, Nick- und Rollsteuerung, Mehransichtskameras, ein Navigationssystem sowie eine Grundlage für visuelles Reinforcement Learning.

Anstatt auf große, vorgefertigte Simulationsumgebungen wie AirSim angewiesen zu sein, nutzt Air Minecraft die unbegrenzte gestalterische Freiheit einer blockbasierten Voxel-Welt – Nutzerinnen und Nutzer können beliebige Umgebungen bauen, anpassen und teilen und sie anschließend mit einem realistischen Drohnenmodell durchfliegen.

![Flugbeispiel](/assets/collections/airminecraft/flight_example.png)

## Warum es Air Minecraft gibt

Mit den rasanten Fortschritten in der **räumlichen Intelligenz** (*Spatial Intelligence*) und der **verkörperten KI** (*Embodied AI*) gewinnen Ansätze wie World-Action-Modelle (WAM) und Vision-Language-Action-Modelle (VLA) stark an Bedeutung. Im UAV-Bereich greifen Forschende für Simulationen häufig auf **AirSim** zurück, doch dessen großskalige vorgefertigte Umgebungen bieten nur begrenzte kreative Flexibilität und erfordern erhebliche Rechenressourcen.

Die blockbasierte Welt im Minecraft-Stil bietet eine überzeugende Alternative:

- **Unbegrenzte kreative Möglichkeiten** – Nutzerinnen und Nutzer können jede beliebige Umgebung bauen, verändern und teilen;
- **Leichtgewichtig und zugänglich** – läuft effizient auf handelsüblicher Consumer-Hardware;
- **Reichhaltige Community-Inhalte** – Tausende vorgefertigte Welten und Bauwerke über ContentDB;
- **Programmierbare Interaktionen** – Lua-Skripting und eine flexible Mod-API.

Air Minecraft schlägt eine Brücke zwischen der Minecraft-KI-Forschungsgemeinschaft und dem Luanti-Ökosystem, lenkt mehr Aufmerksamkeit und Beiträge auf quelloffene Voxel-Plattformen und stellt zugleich ein praxistaugliches Werkzeug für die Luftrobotik-Forschung bereit.

## Funktionen

### Drohnenmodus

Ein eigenständiges 6-DOF-Freiflug-Erlebnis für Drohnen:

| Funktion | Beschreibung |
|---|---|
| **6-DOF-Flug** | Vollständige Gier- / Nick- / Rollsteuerung (*Yaw / Pitch / Roll*) mit sanfter Interpolation |
| **5 Kameraansichten** | Vorne, Hinten, Links, Rechts, Unten – alle in der Ich-Perspektive |
| **Ich- / Verfolgerperspektive** | Umschalten zwischen immersiver Ich-Perspektive und Verfolgerperspektive mit sichtbarem Modell |
| **3D-Drohnenmodell** | Realistisches OBJ-Drohnenmodell mit Textur-Rendering |
| **Navigationssystem** | Wegpunktziele auf einer Minikarte setzen; Entfernung und Richtung im HUD anzeigen |
| **Große Kartenüberlagerung** | Per Klick in einer erweiterten Kartenansicht navigieren |
| **HUD-Panel** | Echtzeit-Telemetrie: Flughöhe, Geschwindigkeit, Position, Gier/Nick/Roll, Navigationsdistanz |

### Normalmodus

Das ursprüngliche Luanti-Gameplay bleibt vollständig erhalten. Spielende können mit der gewohnten menschlichen Spielfigur Welten erschaffen, bauen, abbauen, herstellen und erkunden. Welten und Bauwerke aus dem Normalmodus lassen sich teilen und im Drohnenmodus als Flugumgebungen nutzen.

### ContentDB-Integration

Air Minecraft ist kompatibel mit [ContentDB](https://content.luanti.org) und ermöglicht den Zugriff auf Tausende von der Community erstellte Spiele, Mods, Texturpakete und vorgefertigte Welten.

## Steuerung

### Drohnenmodus

| Taste | Aktion |
|---|---|
| **W A S D** | Vorwärts / links / rückwärts / rechts bewegen |
| **Leertaste** | Steigen |
| **Umschalttaste (Shift)** | Sinken |
| **Maus** | Umsehen / Gieren & Nicken |
| **C** | Zwischen 5 Kameraansichten wechseln (Vorne → Hinten → Links → Rechts → Unten) |
| **T** | Zwischen Ich- und Verfolgerperspektive umschalten |
| **R / F** | Nach links / rechts rollen |
| **H** | HUD-Panel ein-/ausblenden |
| **+ / -** | Karte vergrößern / verkleinern |
| **Esc** | Pausenmenü (Navigationsziel setzen, Einstellungen usw.) |

### Normalmodus

| Taste | Aktion |
|---|---|
| **W A S D** | Bewegen |
| **Leertaste** | Springen |
| **Umschalttaste (Shift)** | Schleichen |
| **Maus** | Umsehen |
| **Linksklick** | Graben / Schlagen |
| **Rechtsklick** | Platzieren / Benutzen |
| **I** | Inventar |
| **C** | Kamera durchschalten (Ich / Verfolger / Front-Verfolger) |
| **Esc** | Pausenmenü |

## Projektstruktur

```text
AirMinecraft/
├── bin/                   # Compiled binary
├── build/                 # Build directory and macOS app bundle
│   └── macos/luanti.app/  # macOS application
├── src/                   # C++ source code
│   ├── client/            # Client-side: rendering, camera, HUD, CAO
│   │   ├── drone_hud.cpp  # Drone HUD overlay (telemetry, minimap, navigation)
│   │   ├── camera.cpp     # Camera modes, drone views, third-person offset
│   │   └── content_cao.cpp # Player model, 6DOF rotation, visual override
│   └── server/            # Server-side logic
├── games/devtest/         # Development Test game with drone mod
│   └── mods/g_drone_model/ # Drone 3D model and 6DOF rotation mod
├── builtin/mainmenu/      # Main menu UI (Lua)
│   └── tab_drone.lua      # Drone Mode tab
├── doc/                   # Documentation
├── script/                # Utility scripts
└── textures/              # Game textures and drone assets
```

## Erste Schritte

### macOS

```bash
# Clone the repository
git clone https://github.com/choucisan/AirMinecraft.git
cd AirMinecraft

# Install dependencies via Homebrew
brew install cmake freetype gettext gmp hiredis jpeg-turbo jsoncpp leveldb libogg libpng libvorbis luajit zstd sdl2 curl

# Build
mkdir build && cd build
cmake .. -DCMAKE_BUILD_TYPE=Release
make -j$(sysctl -n hw.ncpu)
```

Die kompilierte Binärdatei liegt unter `bin/luanti`. Starten lässt sie sich mit:

```bash
./bin/luanti
# Or open the macOS app bundle
open ./build/macos/luanti.app
```

### Docker (alle Plattformen)

```bash
# Build the development image
docker buildx build --target dev -t airminecraft-dev:0 .

# Run with source mounted
docker run -it \
  --mount type=bind,source="$(pwd)",target=/AirMinecraft \
  airminecraft-dev:0
```

### Einen Drohnenflug starten

1. Starten Sie die Anwendung
2. Wählen Sie im Hauptmenü den Reiter **Drone Mode**
3. Wählen Sie eine Welt aus der Liste (oder erstellen Sie eine neue)
4. Klicken Sie auf **Start Drone Flight**
5. Sie befinden sich nun im 6-DOF-Drohnenmodus – drücken Sie **T** für die Verfolgerperspektive, **H** für das HUD und **N** für die Navigationskarte

## Roadmap

### Phase 1 (aktuell)
- [x] 6-DOF-Freiflug-Drohnenmodus
- [x] 5 gerichtete Kameras + Umschaltung zwischen Ich- und Verfolgerperspektive
- [x] Rendering eines 3D-Drohnenmodells
- [x] HUD mit Telemetrie, Minikarte und Navigation
- [x] ContentDB-Kompatibilität

### Phase 2 – Closed-Loop-Training & Evaluation

**Visuelle RL-Umgebung**
- [ ] Visuelle Reinforcement-Learning-Schnittstelle im GPRO-Stil mit Kamerabeobachtungen aus der Ich-Perspektive
- [ ] Multi-Agenten-Drohnentraining mit gemeinsamen und konkurrierenden Zielen
- [ ] Konfigurierbarer Beobachtungsraum (Mehransichtskameras, Tiefe, Telemetrie, Raycasting)
- [ ] Flexible Reward-Function-API mit kompositorischen Aufgabendefinitionen
- [ ] Beschleunigter Headless-Simulationsmodus für großskaliges Training
- [ ] Integration mit modernen RL-Frameworks (Stable-Baselines3, RLlib usw.)

**VLA- / WAM-Closed-Loop-Training & Evaluation**
- [ ] VLA-Closed-Loop-Training (Vision-Language-Action) mit visueller Beobachtung, Sprachanweisung und Umgebungsrückmeldung
- [ ] WAM-Integration (World-Action Model) für erlernbare Weltdynamiken und modellbasierte Planung
- [ ] Standardisierte Benchmark-Aufgaben und Evaluationsmetriken (Navigation, Exploration, Objektverfolgung, Befolgen von Anweisungen)
- [ ] Online-Rollout-Erfassung mit Umgebungsinteraktion in Echtzeit
- [ ] Multi-Agenten-Koordinations- und Kommunikationsszenarien
- [ ] Prozedurale Umgebungsgenerierung für vielfältige Trainingsszenarien
- [ ] Verteiltes Multi-Instanz-Training über GPU-Cluster
- [ ] Vortrainierter Model Zoo und Benchmark-Rangliste auf Hugging Face

## Highlights

- **6-DOF-Freiflug:** Vollständige Gier-, Nick- und Rollsteuerung mit sanfter Interpolation für realistisches Flugverhalten
- **Mehransichts-Kamerasystem:** Fünf gerichtete Kameras plus Umschaltung zwischen Ich- und Verfolgerperspektive für umfassende visuelle Wahrnehmung
- **Integrierte Navigation:** Minikartenbasierte Wegpunktsetzung mit Echtzeit-Entfernungs- und Richtungstelemetrie
- **Flexibilität einer Voxel-Welt:** Unbegrenzte prozedural erzeugte und selbst gebaute Umgebungen für vielfältige Trainingsszenarien
- **Leichtgewichtig und zugänglich:** Läuft effizient auf Consumer-Hardware – anders als ressourcenintensive Simulationsplattformen
- **Open-Source-Fundament:** Auf Basis von Luanti (LGPL v2.1+) mit vollem Quellcodezugang und einer freizügigen Modding-API
- **ContentDB-Ökosystem:** Kompatibel mit Tausenden Community-Spielen, Mods und Welten
- **RL-bereite Architektur:** Entworfen mit einem klaren Pfad hin zu visuellem Reinforcement Learning und Multi-Agenten-Training

## Links

- **GitHub:** [github.com/choucisan/AirMinecraft](https://github.com/choucisan/AirMinecraft)
- **Luanti-Engine:** [github.com/luanti-org/luanti](https://github.com/luanti-org/luanti)
- **ContentDB:** [content.luanti.org](https://content.luanti.org)

## Lizenz und Kontakt

Air Minecraft steht unter der **GNU LGPL v2.1 oder neuer** – derselben Lizenz wie die zugrunde liegende Luanti-Engine.

Für Fragen, Kooperationen oder Beiträge schreiben Sie an [choucisan@gmail.com](mailto:choucisan@gmail.com).
