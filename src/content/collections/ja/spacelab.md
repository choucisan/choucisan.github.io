---
title: "Space Lab"
description: "研究グループ、研究室、個人研究者のためのモダンで洗練された Web サイトテンプレート。インタラクティブな 3D 地球儀、論文紹介、没入感あふれる宇宙テーマのデザインを備えています。"
pubDate: 2026-05-26
platform: "GitHub"
tags: ["Web サイトテンプレート", "研究室", "Astro", "3D 地球儀", "Mapbox", "オープンソース"]
image: /assets/collections/spacelab/spacelab.png
githubUrl: "https://github.com/choucisan/SpaceLab"
exampleUrl: "https://intellisensing.github.io"
---

# Space Lab：研究グループ向け Web サイトテンプレート

**Space Lab** は、**研究グループ、研究室、研究機関、および個人研究者**のために設計されたモダンで洗練された Web サイトテンプレートです。論文、プロジェクト、ブログ記事、ニュース、チームメンバー紹介を包括的に発信でき、Mapbox によるインタラクティブな 3D 地球儀を備えた没入感あふれる宇宙テーマのデザインで統一されています。

志望学生を惹きつけたい研究室の主宰者、自身の学術プレゼンスを築きたい研究者、オープンソースプロジェクトを共有したいチームのいずれにとっても、Space Lab は研究成果を明快かつスタイリッシュに伝える助けとなります。Astro で構築されているため完全な静的サイトとして生成され、あらゆるホスティング環境へ手軽にデプロイできます。

## Space Lab を作成した理由

AI の急速な発展とともに、日々生み出される研究成果は増え続けています。同業の研究者、学生、共同研究者、そして一般社会へ自分たちの仕事を効果的に伝える重要性はかつてなく高まっていますが、研究室サイトをゼロから構築・維持し続けることは、多くの研究者にとって本業の妨げになりがちです。

Space Lab は、現代の研究グループが必要とする中核機能を備えた、すぐ使えてカスタマイズ性の高いテンプレートを提供することでこの課題を解決します。

- メタデータ、発表先、リンク付きで**論文成果を紹介する**；
- 研究室の最新動向や**ニュースを発信する**；
- **オープンソースプロジェクト、データセット、リソースを共有する；**
- 略歴、SNS リンク、受賞歴とともに**チームメンバーを紹介する**；
- 位置情報付き写真を備えたインタラクティブな 3D 地球儀で**訪問者を惹きつける**；
- 組み込みの多言語対応機能によって**国際的な読者をサポートする**。

すべてのコンテンツは型安全な Zod スキーマ付きの Markdown で執筆できるため、データベースもバックエンドも不要で保守負担を最小限に抑えられます。

## 主な機能

### コアページ

| 機能 | 説明 |
|---|---|
| **Home** | 位置情報付き写真マーカー、検索、ズーム制御を備えたインタラクティブな 3D 地球儀 |
| **Publications** | 採択論文、プレプリント、ジャーナル論文をフィルタリング機能付きで紹介 |
| **News** | 研究室の最新情報、お知らせ、受賞・達成報告 |
| **Collections** | オープンソースプロジェクト、データセット、リソース集 |
| **Blogs** | 研究ノート、チュートリアル、技術解説記事 |
| **Our Team** | 略歴、SNS リンク、論文、受賞歴を含む個別メンバープロフィール |
| **FAQ** | 研究室に関するよくある質問 |
| **Contact** | 連絡先情報および各種リンク |

### インタラクティブ 3D 地球儀

| 機能 | 説明 |
|---|---|
| **位置情報付き写真マーカー** | 世界中の任意の地点に写真を配置 |
| **マルチ画像カルーセル** | 1 地点あたり複数枚の画像をスワイプ閲覧 |
| **写真検索** | キーワードでマーカーを検索し、該当位置へ地球儀がフライト移動 |
| **地名検索** | 地名や GPS 座標を検索すると、地球儀がその場所へスムーズに移動 |
| **ズームプリセット** | 10 km / 5 km / 1 km / 100 m / 10 m の各ズームレベル |
| **Mapbox 採用** | 高精細な衛星画像と地形表現 |

### デザイン

| 機能 | 説明 |
|---|---|
| **宇宙テーマ** | きらめく星々、星雲、流れ星を描くアニメーション星空キャンバス |
| **グラスモーフィズム・ナビゲーション** | 背景ブラーを備えたすりガラス調ヘッダー |
| **レスポンシブレイアウト** | デスクトップ、タブレット、モバイルに最適化 |
| **ダークモード** | 全ページで目に優しい快適な閲覧体験 |

### 国際化（i18n）

`data-en` / `data-zh` 属性によるバイリンガル対応（英語／中国語）を標準搭載しています。サイト構造を作り直すことなく、他の言語へも容易に拡張できます。

### コンテンツ管理

| 機能 | 説明 |
|---|---|
| **Markdown ベース** | すべてのコンテンツを YAML フロントマター付きの Markdown で記述 |
| **Astro Content Collections** | Zod バリデーションによる型安全なコンテンツスキーマ |
| **データベース不要** | 完全静的サイトとして生成され、どこにでもデプロイ可能 |

## プロジェクト構成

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

## はじめ方

### 前提条件

- **Node.js** 18 以上
- **npm** 9 以上

### クイックスタート

```bash
# リポジトリをクローン
git clone https://github.com/choucisan/SpaceLab.git
cd SpaceLab

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで [http://localhost:4321](http://localhost:4321) を開きます。

### Mapbox API トークン（3D 地球儀用）

トップページの 3D 地球儀には Mapbox GL JS を使用しています。有効にする手順は以下の通りです。

1. [mapbox.com](https://www.mapbox.com) で無料アカウントを作成します。
2. アクセストークンを取得します。
3. `src/components/GlobeMap.astro` 内の `MAPBOX_TOKEN` を置き換えます。

3D 地球儀が不要な場合はこの手順をスキップし、トップページのヒーローセクションをご自身のデザインに差し替えるだけで利用できます。

### 本番ビルド

```bash
npm run build
```

ビルド成果物は `dist/` に出力されます。Netlify、Vercel、GitHub Pages、Cloudflare Pages など任意の静的ホスティングサービスへそのままデプロイできます。

## カスタマイズ

Space Lab はご自身の研究室に合わせて柔軟にカスタマイズできるよう設計されています。

### 基本的なカスタマイズ

1. **アセットの差し替え** — `public/assets/logo/spacelab.svg` を研究室ロゴに差し替え、メンバー写真やカードサムネイルを更新します。
2. **コンテンツの編集** — `src/content/` 配下の Markdown ファイルを編集し、研究室の論文・ニュース・プロジェクトを記載します。
3. **チーム情報の更新** — `src/data/team.ts` を編集してメンバー情報や SNS リンクを更新します。
4. **配色の変更** — `src/styles/global.css` 内の宇宙テーマ CSS 変数を調整します。

### 高度なカスタマイズ

- **ページの追加** — `src/pages/` に新しい `.astro` ファイルを作成してカスタムルートを追加します。
- **地球儀スタイルの変更** — `src/components/GlobeMap.astro` の Mapbox スタイル URL を差し替えて地図の雰囲気を変更します。
- **言語の追加** — `public/assets/js/i18n.js` の `data-XX` 属性システムを拡張します。
- **独自ドメイン** — 利用するホスティングプロバイダーのカスタムドメイン設定を行います。

### 論文プロジェクトページ用テンプレート

`public/paper-sites/humanoid-vstar/` に単体動作する論文プロジェクトページ用テンプレートを同梱しています。図表、参考文献、各種リンクを備えて 1 本の研究プロジェクトを紹介できる自己完結型 HTML ページです。このフォルダをコピーして `index.html` をカスタマイズすれば、そのままご自身の論文サイトとして活用できます。

## ハイライト

- **インタラクティブ 3D 地球儀：** 位置情報付き写真マーカー、複数画像カルーセル、検索連動フライト移動を備えた Mapbox 製地球儀
- **宇宙テーマデザイン：** きらめく星々、星雲、流れ星を描くアニメーション星空キャンバス
- **グラスモーフィズム UI：** モダンで洗練された印象を与える背景ブラー付きすりガラス調ヘッダー
- **完全静的構成：** データベースやバックエンド不要 — 1 回ビルドすればあらゆる静的ホストへデプロイ可能
- **Markdown 駆動：** Zod スキーマで型検証される YAML フロントマター付き Markdown で全コンテンツを管理
- **バイリンガル対応済み：** 英語／中国語の国際化機能を標準装備し、さらなる多言語展開も容易
- **レスポンシブ対応：** デスクトップ・タブレット・モバイルすべてに最適化したレイアウト
- **論文サイト同梱：** 個別の研究プロジェクトを紹介するための自己完結型 HTML テンプレート付き

## リンク

- **GitHub:** [github.com/choucisan/SpaceLab](https://github.com/choucisan/SpaceLab)
- **ライブデモ:** [choucisan.github.io/collections/spacelab](https://choucisan.github.io/collections/spacelab/)
- **Astro で構築:** [astro.build](https://astro.build)
- **Mapbox:** [mapbox.com](https://www.mapbox.com)

## 連絡先

ご質問、ご提案、コントリビューションについては [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
