---
title: "Space Lab"
description: "Un modèle de site web moderne et soigné pour les groupes de recherche, laboratoires et chercheurs individuels — intégrant un globe 3D interactif, une vitrine de publications et un design immersif sur le thème de l'espace."
pubDate: 2026-05-26
platform: "GitHub"
tags: ["Modèle de site web", "Laboratoire de recherche", "Astro", "Globe 3D", "Mapbox", "Open Source"]
image: /assets/collections/spacelab/spacelab.png
githubUrl: "https://github.com/choucisan/SpaceLab"
exampleUrl: "https://intellisensing.github.io"
---

# Space Lab : un modèle de site web pour les groupes de recherche

**Space Lab** est un modèle de site web moderne et soigné conçu pour les **groupes de recherche, laboratoires, organisations et chercheurs individuels**. Il offre une vitrine complète pour vos publications, projets, articles de blog, actualités et profils d'équipe — le tout enveloppé dans un design immersif à thématique spatiale doté d'un globe 3D interactif propulsé par Mapbox.

Que vous soyez directeur de laboratoire souhaitant attirer de futurs étudiants, chercheur désireux de soigner votre présence académique ou équipe partageant des projets open source, Space Lab vous permet de présenter vos travaux avec clarté et élégance. Construit avec Astro, il génère un site entièrement statique déployable n'importe où.

## Pourquoi Space Lab existe

Avec l'essor rapide de l'IA, de nouveaux travaux de recherche paraissent chaque jour. Communiquer efficacement vos résultats auprès de vos pairs, des étudiants, des collaborateurs et du grand public n'a jamais été aussi crucial — mais construire et maintenir un site de laboratoire de zéro constitue une charge annexe que la plupart des chercheurs ne peuvent pas se permettre.

Space Lab répond à ce besoin en proposant un modèle prêt à l'emploi et hautement personnalisable qui couvre les attentes essentielles d'un groupe de recherche moderne :

- **Mettre en valeur les publications** avec métadonnées, conférences/revues et liens ;
- **Annoncer les actualités** et la vie du laboratoire ;
- **Partager des projets open source, jeux de données et ressources ;**
- **Présenter les membres de l'équipe** avec biographies, liens sociaux et distinctions ;
- **Captiver les visiteurs** grâce à un globe 3D interactif garni de photos géolocalisées ;
- **S'adresser à un public international** grâce à la prise en charge bilingue intégrée.

Tout est rédigé en Markdown avec des schémas Zod fortement typés — sans base de données, sans backend et sans surcharge de maintenance.

## Fonctionnalités

### Pages principales

| Fonctionnalité | Description |
|---|---|
| **Accueil** | Globe 3D interactif avec marqueurs photo géolocalisés, recherche et commandes de zoom |
| **Publications** | Vitrine des articles acceptés, prépublications et articles de revue avec filtrage |
| **Actualités** | Mises à jour du laboratoire, annonces et distinctions |
| **Collections** | Projets open source, jeux de données et ressources |
| **Blogs** | Notes de recherche, tutoriels et analyses approfondies |
| **Notre équipe** | Profils individuels avec biographies, liens sociaux, publications et distinctions |
| **FAQ** | Foire aux questions concernant le laboratoire |
| **Contact** | Coordonnées et liens utiles |

### Globe 3D interactif

| Fonctionnalité | Description |
|---|---|
| **Marqueurs photo géolocalisés** | Placez des photos sur des lieux partout dans le monde |
| **Carrousel multi-images** | Faites défiler plusieurs images par emplacement |
| **Recherche de photos** | Recherchez des marqueurs par mot-clé et faites voler le globe vers les résultats |
| **Recherche de lieux** | Recherchez un nom de lieu ou des coordonnées GPS ; le globe s'y déplace automatiquement |
| **Préréglages de zoom** | Niveaux de zoom 10 km / 5 km / 1 km / 100 m / 10 m |
| **Propulsé par Mapbox** | Imagerie satellite et relief de haute qualité |

### Design

| Fonctionnalité | Description |
|---|---|
| **Thème spatial** | Canevas de champ d'étoiles animé avec étoiles scintillantes, nébuleuses et étoiles filantes |
| **Navigation glassmorphique** | En-tête en verre dépoli avec flou d'arrière-plan |
| **Mise en page responsive** | Optimisée pour ordinateur, tablette et mobile |
| **Mode sombre** | Confort de lecture sur toutes les pages |

### Internationalisation

Prise en charge bilingue intégrée (anglais / chinois) via les attributs `data-en` / `data-zh`. Facilement extensible à d'autres langues sans restructurer le site.

### Gestion de contenu

| Fonctionnalité | Description |
|---|---|
| **Basé sur Markdown** | Tout le contenu est rédigé en Markdown avec frontmatter YAML |
| **Astro Content Collections** | Schémas de contenu typés avec validation Zod |
| **Aucune base de données requise** | Site entièrement statique, déployable partout |

## Structure du projet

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

## Démarrage rapide

### Prérequis

- **Node.js** 18+
- **npm** 9+

### Lancement rapide

```bash
# Clone the repository
git clone https://github.com/choucisan/SpaceLab.git
cd SpaceLab

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Ouvrez [http://localhost:4321](http://localhost:4321) dans votre navigateur.

### Jeton API Mapbox (pour le globe 3D)

Le globe 3D de la page d'accueil utilise Mapbox GL JS. Pour l'activer :

1. Créez un compte gratuit sur [mapbox.com](https://www.mapbox.com)
2. Récupérez votre jeton d'accès
3. Remplacez `MAPBOX_TOKEN` dans `src/components/GlobeMap.astro`

Si vous n'avez pas besoin du globe 3D, vous pouvez ignorer cette étape et remplacer simplement la section d'accueil par votre propre design.

### Compilation pour la production

```bash
npm run build
```

Le résultat est généré dans `dist/` — déployez-le sur n'importe quel hébergeur statique (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.).

## Personnalisation

Space Lab est pensé pour être facilement adapté à votre identité.

### Personnalisation de base

1. **Remplacez les ressources** — remplacez `public/assets/logo/spacelab.svg` par le logo de votre laboratoire, mettez à jour les photos d'équipe et les vignettes de cartes
2. **Modifiez le contenu** — mettez à jour les fichiers Markdown dans `src/content/` avec les publications, actualités et projets de votre laboratoire
3. **Mettez à jour l'équipe** — modifiez `src/data/team.ts` avec les informations et liens sociaux de vos membres
4. **Changez la palette de couleurs** — ajustez les variables du thème spatial dans `src/styles/global.css`

### Personnalisation avancée

- **Ajouter des pages** — créez de nouveaux fichiers `.astro` dans `src/pages/` pour définir des routes personnalisées
- **Style de globe personnalisé** — remplacez l'URL de style Mapbox dans `src/components/GlobeMap.astro` pour obtenir une autre esthétique cartographique
- **Ajouter des langues** — étendez le système d'attributs `data-XX` dans `public/assets/js/i18n.js`
- **Nom de domaine personnalisé** — configurez les paramètres de domaine personnalisé chez votre hébergeur

### Modèle de page d'article

Un modèle autonome de page projet d'article est inclus dans `public/paper-sites/humanoid-vstar/`. Il s'agit d'une page HTML indépendante conçue pour présenter un travail de recherche unique avec figures, bibliographie et liens. Copiez ce dossier et personnalisez `index.html` pour votre propre article.

## Points forts

- **Globe 3D interactif :** globe propulsé par Mapbox avec marqueurs photo géolocalisés, carrousels multi-images et recherche avec survol animé
- **Design à thématique spatiale :** canevas de champ d'étoiles animé avec étoiles scintillantes, nébuleuses et étoiles filantes
- **Interface glassmorphique :** barre de navigation en verre dépoli avec flou d'arrière-plan pour un rendu moderne et soigné
- **Entièrement statique :** sans base de données ni backend — compilez une fois, déployez sur n'importe quel hébergement statique
- **Piloté par Markdown :** tout le contenu est écrit en Markdown avec frontmatter YAML, validé statiquement par des schémas Zod
- **Prêt pour le bilinguisme :** internationalisation anglais/chinois intégrée, aisément extensible à d'autres langues
- **Responsive :** mise en page optimisée sur ordinateur, tablette et mobile
- **Page d'article incluse :** modèle HTML autonome pour mettre en valeur chaque projet de recherche individuellement

## Liens

- **GitHub :** [github.com/choucisan/SpaceLab](https://github.com/choucisan/SpaceLab)
- **Démo en ligne :** [choucisan.github.io/collections/spacelab](https://choucisan.github.io/collections/spacelab/)
- **Construit avec Astro :** [astro.build](https://astro.build)
- **Mapbox :** [mapbox.com](https://www.mapbox.com)

## Contact

Pour toute question, suggestion ou contribution, contactez [choucisan@gmail.com](mailto:choucisan@gmail.com).
