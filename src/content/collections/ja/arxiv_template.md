---
title: "OneThree arXiv テンプレート"
description: "arXiv 形式の論文、テクニカルレポート、プロジェクト原稿向けの再利用可能な LaTeX テンプレート。カスタムタイトルブロック、著者表記、リソースリンク、ティーザー画像、参考文献、付録をサポートします。"
pubDate: 2026-06-30
platform: "GitHub"
tags: ["LaTeX テンプレート", "arXiv", "研究論文", "テクニカルレポート", "学術執筆", "オープンソース"]
image: /assets/collections/arxiv_template/arXiv.jpeg
githubUrl: "https://github.com/choucisan/arXiv-Template"
---

# OneThree arXiv テンプレート：研究論文向けのクリーンな LaTeX テンプレート

**OneThree arXiv Template** は、**arXiv 形式の論文、テクニカルレポート、プロジェクト原稿、研究草稿**のために設計された再利用可能な LaTeX テンプレートです。カスタムタイトルブロック、著者・所属フォーマット、リソースリンク、1 ページ目のティーザー画像、セクション用プレースホルダー、参考文献設定、付録サポートを備えた洗練された論文レイアウトを提供します。

LaTeX の構成をゼロから組み直すことなく、見やすくモダンな原稿を素早く整えたい研究者、学生、プロジェクトチームを対象としています。執筆ワークフローは軽量に保たれており、`paper.tex` を編集し、プレースホルダー画像を差し替え、各セクションファイルを更新してコンパイルするだけで完了します。

## このテンプレートを作った理由

研究プロジェクトには、単なるプレーンな原稿以上のものが求められることがよくあります。現代のプレプリントやテクニカルレポートには、プロジェクトページ・コード・データセットへのリンク、目を引く 1 ページ目の代表図、読みやすいセクション構成、さらには追加実験や実装詳細を収める付録が含まれるのが一般的です。

OneThree arXiv Template は、これらの要素をコンパクトかつ再利用可能な形で提供します。

- arXiv 形式の原稿・レポートに適した**すぐに使える LaTeX 構造**；
- タイトル、ヘッダー、フォント、キャプション、配色、アブストラクト装飾を整えた**カスタムドキュメントクラス**；
- 複数著者の論文に対応した**著者・所属フォーマット**；
- プロジェクトページ、GitHub、Hugging Face などの資産をまとめる**リソースリンクブロック**；
- プロジェクトを視覚的に要約する **1 ページ目のティーザー図**；
- 共同編集やバージョン管理を容易にする**セクション単位の分割構成**；
- 完成度の高い研究報告を支える**参考文献および付録サポート**。

設計は意図的にシンプルに保っています。プレースホルダーをご自身のコンテンツに置き換え、ファイル構造を保ったままコンパイルするだけです。

## 主な機能

### 論文レイアウト

| 機能 | 説明 |
|---|---|
| **カスタムタイトルブロック** | プロジェクト形式の研究論文に映える洗練された 1 ページ目のタイトル領域 |
| **著者フォーマット** | 複数著者および所属インデックスに対応 |
| **所属ブロック** | 学術原稿に適した端正な機関表記 |
| **アブストラクトボックス** | カスタムクラスで定義された専用のアブストラクト領域 |
| **リソースリンク** | プロジェクト、GitHub、Hugging Face などのリンクをコンパクトに表示 |
| **ヘッダーロゴ** | `onethree.cls` による左上のロゴ表示をサポート |

### 執筆構造

| 機能 | 説明 |
|---|---|
| **セクションファイル** | 編集しやすいよう論文の各章を `sections/` 配下に分割 |
| **ティーザー画像** | `pngs/image.png` に 1 ページ目用の図プレースホルダーを配置 |
| **プレースホルダー図** | 手法・データ・学習・推論・実験の各章向けに画像プレースホルダーを用意 |
| **参考文献設定** | 標準の BibTeX コマンドで `main.bib` を利用 |
| **付録サポート** | 補足資料用の付録ファイルを標準搭載 |

### ビルドワークフロー

| 機能 | 説明 |
|---|---|
| **latexmk ビルド** | 単一の `latexmk` コマンドでコンパイル完了 |
| **PDF 出力** | `paper.pdf` を生成 |
| **軽量な依存関係** | 標準的な LaTeX ワークフローのみで動作し、Web ビルドシステムは不要 |
| **バージョン管理に好適** | 原稿内容を小さな `.tex` ファイルに分割管理 |

## プロジェクト構成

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

## はじめ方

### 前提条件

- 動作する LaTeX ディストリビューション
- `latexmk`

### 論文をビルドする

次のコマンドで原稿をコンパイルします。

```bash
latexmk -pdf -interaction=nonstopmode -halt-on-error paper.tex
```

生成される PDF は以下の通りです。

```text
paper.pdf
```

## 論文の編集方法

プロジェクト固有のメタデータの多くは `paper.tex` で編集します。

### タイトル・著者・所属

```tex
\title{Paper Title: Concise Subtitle Describing the Main Contribution}

\author[1]{First Author}
\author[1,2]{Second Author}
\author[2]{Third Author}

\affiliation[1]{Institution One}
\affiliation[2]{Institution Two}
```

### アブストラクト

`paper.tex` 内のアブストラクトブロックを更新します。

```tex
\abstract{
...
}
```

### リソースリンク

デフォルトのリソースリンクにはプレースホルダーが設定されています。

| リソース | プレースホルダー |
|---|---|
| Project | `https://choucisan.github.io` |
| GitHub | `https://github.com/choucisan` |
| Hugging Face | `https://huggingface.co/choucsan` |

`paper.tex` の `\checkdata[Resources]` ブロック内を実際の URL に差し替えてください。

## 画像と図表

1 ページ目のティーザー画像は以下です。

```text
pngs/image.png
```

デフォルトのセクション用プレースホルダー画像は以下です。

```text
pngs/image1.png
pngs/image2.png
pngs/image3.png
pngs/image4.png
```

同じファイル名のまま画像を差し替えるか、`paper.tex` および `sections/` 配下の対応する `\includegraphics` パスを更新してください。

デフォルトでは画像は幅基準で挿入されます。

```tex
\includegraphics[width=0.98\linewidth]{pngs/image.png}
```

これにより元のアスペクト比が維持され、図の差し替えも簡単に行えます。

## カスタマイズ

### ロゴを差し替える

左上のヘッダーロゴは以下です。

```text
assets/onethree_logo.jpeg
```

差し替える場合は、ロゴファイルを `assets/` に配置し、`onethree.cls` の `firststyle` ヘッダーを更新します。

```tex
\includegraphics[width=40mm]{assets/your-logo.pdf}
```

ロゴのアスペクト比が異なる場合は幅を調整してください。

### セクションを編集する

テンプレートには以下のセクションファイルが含まれています。

| ファイル | 用途 |
|---|---|
| `sections/introduction.tex` | 導入と研究動機 |
| `sections/modeldesign.tex` | 手法またはシステム設計 |
| `sections/data.tex` | データセットまたはデータ構築 |
| `sections/modeltraining.tex` | 学習設定 |
| `sections/inference.tex` | 推論またはデプロイ詳細 |
| `sections/experiments.tex` | 実験と評価 |
| `sections/application.tex` | 応用とユースケース |
| `sections/conclusion.tex` | 結論 |
| `sections/appendix.tex` | 補足資料 |

必要に応じて `paper.tex` からこれらのファイルの編集・改名・削除・並べ替えを行えます。

### 参考文献

`main.bib` に文献エントリを追加し、標準の BibTeX コマンドで引用します。

```tex
\cite{sample_reference}
```

テンプレートでは以下を使用しています。

```tex
\bibliographystyle{plainnat}
\bibliography{main}
```

## ハイライト

- **再利用可能な LaTeX テンプレート：** arXiv 論文、テクニカルレポート、プロジェクト原稿、研究草稿に好適。
- **洗練された 1 ページ目：** カスタムタイトル、著者ブロック、アブストラクト装飾、リソースリンク、ティーザー図を標準装備。
- **セクション分割執筆：** 長い論文の編集・レビュー・保守を効率化。
- **カスタムクラスファイル：** `onethree.cls` にレイアウト、フォント、配色、キャプション、タイトルブロック、ヘッダー、付録スタイルを集約。
- **図のプレースホルダー：** デフォルトのティーザー画像と各章の画像により、完成イメージの試作が容易。
- **参考文献対応済み：** `main.bib` と `plainnat` をあらかじめ組み込み済み。
- **オープンソース：** 研究チームや個人著者のための実用的な出発点として設計。

## 注意事項

本テンプレートは、プレースホルダーのテキストと画像を意図的に軽量にしています。投稿や一般公開の前には、すべてのプレースホルダー内容を差し替えてください。

元のロゴとタイトルページの余白スタイルを保持しているため、LaTeX から `fancyhdr` の `headheight` 警告が出ることがありますが、PDF の生成には支障ありません。

## リンク

- **GitHub:** [github.com/choucisan/arXiv-Template](https://github.com/choucisan/arXiv-Template)
- **arXiv:** [arxiv.org](https://arxiv.org)
- **テンプレート参照元:** ByteDance Seed

## 謝辞

テンプレート参照元：ByteDance Seed

画像提供：[Unsplash](https://unsplash.com)
