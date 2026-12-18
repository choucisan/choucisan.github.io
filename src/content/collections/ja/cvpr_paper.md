---
title: "CVPR Papers"
description: "2013年から現在までの CVPR 論文を網羅した包括的なデータセット。コンピュータビジョン研究向けにメタデータ、アブストラクト、BibTeX レコード、ダウンロードリンク、論文 PDF を収録しています。"
pubDate: 2026-05-06
platform: "Hugging Face"
tags: ["データセット", "コンピュータビジョン", "研究論文", "CVPR", "OCR"]
image: /assets/collections/cvpr_paper/cvpr.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/CVPR_Papers"
---

# CVPR Papers：コンピュータビジョン文献のための包括的データセット

**CVPR Papers** は、**CVPR 2013 から現在まで**の IEEE/CVF Conference on Computer Vision and Pattern Recognition（CVPR）の論文を収集したオープンソースデータセットです。論文のメタデータ、アブストラクト、BibTeX エントリ、オリジナルの PDF ダウンロードリンク、および整理されたフルペーパー PDF ファイルを収録しています。

CVPR は、AlexNet 以降の深層学習時代から大規模表現学習、Vision Transformer、マルチモーダルモデル、生成システムの台頭に至るまで、現代のコンピュータビジョンにおける数々の重要な転換点を記録してきました。本データセットは、その研究史の検索・分析・再利用をより容易にすることを目的としています。

## CVPR Papers を作成した理由

コンピュータビジョン研究は急速に進展しており、CVPR はその歩みを追跡するうえで最も重要な国際会議の一つです。しかし、複数年にわたる数千本もの論文を扱う場合、スクレイピング、PDF のダウンロード、メタデータのクレンジング、引用情報のパースを何度も繰り返す手間がかかります。

CVPR Papers は、CVPR 文献を大規模に扱う必要がある研究者、学生、開発者のために構造化されたリソースを提供します。以下のような用途に活用できます。

- 文献レビューや論文検索ツールの構築；
- 複数年にまたがる研究トレンドの分析；
- 引用ネットワークおよび著者ネットワークの構築；
- PDF からのテキスト、図、表、数式の抽出；
- 検索・要約・質問応答システムの学習；
- コンピュータビジョン分野のトピック変遷の長期研究。

## データセット概要

本データセットは **CVPR 2013 から現在まで**の **18,452 本の論文**を収録しており、新たな CVPR 論文集が公開されるたびに継続的に更新されます。データは年ごとに整理されており、各年にメタデータと PDF ファイルが含まれています。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `title` | string | 論文タイトル |
| `authors` | string | カンマ区切りの著者リスト |
| `abstract` | string | 論文アブストラクト |
| `pdf_path` | string | ダウンロード済み PDF ファイルへの相対パス |
| `download_url` | string | CVF Open Access の直接 PDF URL |
| `bibtex` | string | BibTeX 引用文字列 |

代表的なメタデータエントリの例は以下の通りです。

```json
{
  "title": "Deformable Spatial Pyramid Matching for Fast Dense Correspondences",
  "authors": "Jaechul Kim, Ce Liu, Fei Sha, Kristen Grauman",
  "abstract": "We introduce a fast deformable spatial pyramid (DSP) matching algorithm for computing dense pixel correspondences...",
  "pdf_path": "2013/pdf/Kim_Deformable_Spatial_Pyramid_2013_CVPR_paper.pdf",
  "download_url": "https://openaccess.thecvf.com/content_cvpr_2013/papers/Kim_Deformable_Spatial_Pyramid_2013_CVPR_paper.pdf",
  "bibtex": "@InProceedings{Kim_2013_CVPR,author = {Kim, Jaechul and Liu, Ce and Sha, Fei and Grauman, Kristen},title = {Deformable Spatial Pyramid Matching for Fast Dense Correspondences},booktitle = {Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR)},month = {June},year = {2013}}"
}
```

## データセット構成

CVPR の各開催年は独立したフォルダとして格納されています。メタデータは JSONL 形式で提供され、PDF は対応する年の配下に保存されます。

```text
CVPR_Papers/
├── 2013/
│   ├── pdf/
│   │   ├── paper1.pdf
│   │   ├── paper2.pdf
│   │   └── ...
│   └── meta.jsonl
├── 2014/
│   ├── pdf/
│   └── meta.jsonl
└── ...
```

## 構築パイプライン

本データセットは、CVF Open Access の論文集を構造化メタデータとダウンロード可能な論文ファイルへ変換する体系的なパイプラインによって構築されています。

### 1. Web スクレイピング

[CVF Open Access](https://openaccess.thecvf.com) リポジトリから論文一覧を収集します。この工程で、CVPR 各年の論文詳細ページとオリジナルの PDF リンクを特定します。

### 2. メタデータ抽出

論文ページをパースし、タイトル、著者リスト、PDF リンク、BibTeX 引用レコードを抽出します。抽出した情報は年単位の JSONL ファイルに正規化されます。

### 3. アブストラクト取得

各論文の詳細ページからアブストラクトを取得し、対応するメタデータエントリに紐づけます。これにより、まず PDF 全文をパースしなくても、セマンティック検索、要約、トピック分析にデータセットを活用できます。

### 4. PDF ダウンロード

フルペーパー PDF をオリジナルの CVF Open Access URL から並列ダウンロードし、年別に保存します。各メタデータレコードにはローカルの `pdf_path` と元の `download_url` の両方を保持しています。

### 5. データ検証

最終工程でデータ整合性、フィールドの一貫性、ファイル構成を検証し、すべての年が同一の構造に従ってプログラムから読み込めることを保証します。

## クイックスタート

基本的な依存パッケージをインストールします。

```bash
pip install huggingface_hub requests
```

Hugging Face から特定の CVPR 開催年のメタデータをダウンロードします。

```python
from huggingface_hub import hf_hub_download
import json

year = "2013"
meta_path = hf_hub_download(
    repo_id="choucsan/CVPR_Papers",
    filename=f"{year}/meta.jsonl",
    repo_type="dataset",
)

papers = []
with open(meta_path, "r", encoding="utf-8") as f:
    for line in f:
        papers.append(json.loads(line))

print(f"Loaded {len(papers)} CVPR {year} papers")
```

元の CVF Open Access URL を使って論文 PDF をダウンロードします。

```python
import os
import requests

os.makedirs(f"cvpr_{year}_pdfs", exist_ok=True)

paper = papers[0]
response = requests.get(paper["download_url"])
response.raise_for_status()

filename = os.path.basename(paper["pdf_path"])
with open(f"cvpr_{year}_pdfs/{filename}", "wb") as f:
    f.write(response.content)

print(f"Downloaded: {filename}")
```

## 応用例

CVPR Papers は学術研究のワークフローだけでなく、応用的な機械学習システムの開発にも役立ちます。

| 応用分野 | CVPR Papers の活用方法 |
| --- | --- |
| 文献レビュー | CVPR 論文全体を対象とした大規模な探索とフィルタリングを実現 |
| トレンド分析 | コンピュータビジョンのトピックや手法の年次推移を分析 |
| テキスト検索 | セマンティック検索システム向けにタイトル・アブストラクト・PDF を提供 |
| 要約 | 要約パイプライン向けに論文アブストラクトとフル PDF を供給 |
| 引用分析 | 引用グラフ構築のための BibTeX レコードを収録 |
| 知識グラフ | 論文、著者、トピック、会議、手法の関連付けを支援 |
| PDF 処理 | 全文抽出、OCR、図表抽出、レイアウト解析に対応 |
| 推薦システム | タイトル、アブストラクト、または PDF 本文に基づく論文推薦を実現 |

## データソース

本データセットは公式の [CVF Open Access](https://openaccess.thecvf.com) 論文集を由来としています。コレクションの整理に用いた元の論文ページ、アブストラクト、PDF リンク、引用情報は CVF Open Access によって提供されています。

## リンク

- **GitHub:** [github.com/paperAbstract/CVPR_Papers](https://github.com/paperAbstract/CVPR_Papers)
- **Hugging Face:** [huggingface.co/datasets/choucsan/CVPR_Papers](https://huggingface.co/datasets/choucsan/CVPR_Papers)
- **CVF Open Access:** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## 引用と連絡先

CVPR Papers が研究や開発のお役に立ちましたら、リポジトリまたはデータセットページへのリンクをご検討ください。ご質問、ご提案、共同研究については [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
