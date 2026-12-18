---
title: "Air Minecraft"
description: "Un simulateur de drone en vol libre à 6 degrés de liberté basé sur le moteur voxel Luanti, réinventant les mondes de type Minecraft pour la recherche en robotique aérienne, l'intelligence spatiale et l'apprentissage par renforcement."
pubDate: 2026-05-25
platform: "GitHub"
tags: ["Simulation", "Intelligence spatiale", "Minecraft", "Drone", "Apprentissage par renforcement", "UAV"]
image: /assets/collections/airminecraft/Minecraft.jpeg
githubUrl: "https://github.com/choucisan/AirMinecraft"
bilibiliUrl: "https://www.bilibili.com/video/BV1Z6Gs6NEyH/?vd_source=5d23cf5cb25f82b0c4c15e1666a63f46"
---

# Air Minecraft : le vol de drone dans un monde voxel

**Air Minecraft** est un simulateur open source de drone en vol libre à 6 degrés de liberté (6-DOF) construit sur le moteur de jeu voxel **[Luanti](https://www.luanti.org/)** (anciennement Minetest). Il réinvente le monde de blocs façon Minecraft pour la recherche en robotique aérienne, en offrant un contrôle complet en lacet, tangage et roulis, des caméras multi-vues, un système de navigation et une base dédiée à l'apprentissage par renforcement visuel.

Plutôt que de s'appuyer sur des environnements de simulation préconstruits de grande taille comme AirSim, Air Minecraft exploite la flexibilité créative infinie d'un monde voxel à base de blocs : les utilisateurs peuvent construire, modifier et partager n'importe quel environnement, puis le survoler avec un modèle de drone réaliste.

![Exemple de vol](/assets/collections/airminecraft/flight_example.png)

## Pourquoi Air Minecraft existe

Avec les progrès rapides de l'**intelligence spatiale** et de l'**IA incarnée**, des modèles tels que les modèles Monde-Action (WAM) et les modèles Vision-Langage-Action (VLA) suscitent un intérêt considérable. Dans le domaine des drones (UAV), les chercheurs s'appuient souvent sur **AirSim** pour la simulation, mais les environnements préconstruits à grande échelle d'AirSim offrent une flexibilité créative limitée et nécessitent d'importantes ressources de calcul.

Le monde à base de blocs de Minecraft offre une alternative convaincante :

- **Des possibilités créatives infinies** — les utilisateurs peuvent construire, modifier et partager n'importe quel environnement ;
- **Léger et accessible** — fonctionne efficacement sur du matériel grand public ;
- **Un riche contenu communautaire** — des milliers de mondes et de structures préconstruits disponibles via ContentDB ;
- **Des interactions programmables** — scripts Lua et API de modding flexible.

Air Minecraft jette un pont entre la communauté de recherche en IA sur Minecraft et l'écosystème Luanti, attirant davantage d'attention et de contributions vers les plateformes voxel open source tout en offrant un outil pratique pour la recherche en robotique aérienne.

## Fonctionnalités

### Mode Drone

Une expérience dédiée de vol libre de drone à 6 degrés de liberté :

| Fonctionnalité | Description |
|---|---|
| **Vol 6-DOF** | Contrôle complet en lacet / tangage / roulis avec interpolation fluide |
| **5 vues caméra** | Avant, Arrière, Gauche, Droite, Dessous — toutes en vue à la première personne |
| **Première / Troisième personne** | Bascule entre une vue immersive à la première personne et une vue à la troisième personne affichant le modèle |
| **Modèle de drone 3D** | Modèle OBJ de drone réaliste avec rendu de textures |
| **Système de navigation** | Définition de points de passage sur une minicarte ; affichage de la distance et de la direction dans le HUD |
| **Grande carte superposée** | Navigation par clic sur une vue cartographique agrandie |
| **Panneau HUD** | Télémétrie en temps réel : altitude, vitesse, position, lacet/tangage/roulis, distance de navigation |

### Mode Normal

Le gameplay original de Luanti est intégralement préservé. Les joueurs peuvent créer, construire, miner, fabriquer et explorer des mondes avec le modèle standard de personnage humain. Les mondes et structures créés en mode normal peuvent être partagés et utilisés comme environnements de vol en mode drone.

### Intégration ContentDB

Air Minecraft est compatible avec [ContentDB](https://content.luanti.org), donnant accès à des milliers de jeux, mods, packs de textures et mondes préconstruits créés par la communauté.

## Commandes

### Mode Drone

| Touche | Action |
|---|---|
| **W A S D** | Avancer / aller à gauche / reculer / aller à droite |
| **Espace** | Monter |
| **Maj** | Descendre |
| **Souris** | Regarder / Lacet et tangage |
| **C** | Basculer entre les 5 vues caméra (Avant → Arrière → Gauche → Droite → Dessous) |
| **T** | Basculer entre la 1re et la 3e personne |
| **R / F** | Roulis gauche / droite |
| **H** | Afficher / masquer le panneau HUD |
| **+ / -** | Zoom avant / arrière sur la carte |
| **Échap** | Menu pause (définir une cible de navigation, paramètres, etc.) |

### Mode Normal

| Touche | Action |
|---|---|
| **W A S D** | Se déplacer |
| **Espace** | Sauter |
| **Maj** | S'accroupir |
| **Souris** | Regarder autour de soi |
| **Clic gauche** | Creuser / Frapper |
| **Clic droit** | Placer / Utiliser |
| **I** | Inventaire |
| **C** | Changer de caméra (1re / 3e / 3e personne de face) |
| **Échap** | Menu pause |

## Structure du projet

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

## Démarrage rapide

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

Le binaire compilé se trouve à l'emplacement `bin/luanti`. Lancez-le avec :

```bash
./bin/luanti
# Or open the macOS app bundle
open ./build/macos/luanti.app
```

### Docker (toutes plateformes)

```bash
# Build the development image
docker buildx build --target dev -t airminecraft-dev:0 .

# Run with source mounted
docker run -it \
  --mount type=bind,source="$(pwd)",target=/AirMinecraft \
  airminecraft-dev:0
```

### Lancer un vol de drone

1. Lancez l'application
2. Sélectionnez l'onglet **Drone Mode** dans le menu principal
3. Sélectionnez un monde dans la liste (ou créez-en un nouveau)
4. Cliquez sur **Start Drone Flight**
5. Vous êtes désormais en mode drone 6-DOF — appuyez sur **T** pour la vue à la troisième personne, **H** pour le HUD et **N** pour la carte de navigation

## Feuille de route

### Phase 1 (actuelle)
- [x] Mode drone en vol libre 6-DOF
- [x] 5 caméras directionnelles + bascule 1re/3e personne
- [x] Rendu du modèle de drone 3D
- [x] HUD avec télémétrie, minicarte et navigation
- [x] Compatibilité ContentDB

### Phase 2 — Entraînement et évaluation en boucle fermée

**Environnement de RL visuel**
- [ ] Interface d'apprentissage par renforcement visuel de style GPRO avec observations par caméra à la première personne
- [ ] Entraînement multi-agents de drones avec objectifs partagés et concurrents
- [ ] Espace d'observation configurable (caméras multi-vues, profondeur, télémétrie, lancer de rayons)
- [ ] API de fonction de récompense flexible avec définitions de tâches compositionnelles
- [ ] Mode de simulation accéléré sans interface graphique (headless) pour l'entraînement à grande échelle
- [ ] Intégration avec les frameworks de RL modernes (Stable-Baselines3, RLlib, etc.)

**Entraînement et évaluation VLA / WAM en boucle fermée**
- [ ] Entraînement VLA (Vision-Langage-Action) en boucle fermée combinant observation visuelle, instruction en langage naturel et retour de l'environnement
- [ ] Intégration WAM (World-Action Model) pour une dynamique du monde apprenable et une planification basée sur un modèle
- [ ] Tâches de référence standardisées et métriques d'évaluation (navigation, exploration, suivi d'objets, suivi d'instructions)
- [ ] Collecte de trajectoires en ligne avec interaction en temps réel avec l'environnement
- [ ] Scénarios de coordination et de communication multi-agents
- [ ] Génération procédurale d'environnements pour diversifier les scénarios d'entraînement
- [ ] Entraînement distribué multi-instances sur des clusters GPU
- [ ] Catalogue de modèles pré-entraînés et classement de benchmarks sur Hugging Face

## Points forts

- **Vol libre 6-DOF :** contrôle complet en lacet, tangage et roulis avec interpolation fluide pour un comportement de drone réaliste
- **Système de caméras multi-vues :** cinq caméras directionnelles et bascule première/troisième personne pour une observation visuelle complète
- **Navigation intégrée :** ciblage de points de passage sur minicarte avec télémétrie de distance et de direction en temps réel
- **Flexibilité du monde voxel :** environnements infinis générés de façon procédurale ou construits par les utilisateurs pour des scénarios d'entraînement variés
- **Léger et accessible :** s'exécute efficacement sur du matériel grand public, contrairement aux plateformes de simulation gourmandes en ressources
- **Fondation open source :** basé sur Luanti (LGPL v2.1+), avec accès complet au code source et API de modding permissive
- **Écosystème ContentDB :** compatible avec des milliers de jeux, mods et mondes créés par la communauté
- **Architecture prête pour le RL :** conçu avec une trajectoire claire vers l'apprentissage par renforcement visuel et l'entraînement multi-agents

## Liens

- **GitHub :** [github.com/choucisan/AirMinecraft](https://github.com/choucisan/AirMinecraft)
- **Moteur Luanti :** [github.com/luanti-org/luanti](https://github.com/luanti-org/luanti)
- **ContentDB :** [content.luanti.org](https://content.luanti.org)

## Licence et contact

Air Minecraft est distribué sous licence **GNU LGPL v2.1 ou ultérieure**, la même licence que le moteur Luanti sur lequel il repose.

Pour toute question, collaboration ou contribution, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
