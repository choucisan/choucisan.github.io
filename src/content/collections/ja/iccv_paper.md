---
title: "ICCV Papers"
description: "2013年から現在までの ICCV 論文を網羅した包括的なデータセット。コンピュータビジョン研究向けにメタデータ、アブストラクト、BibTeX レコード、ダウンロードリンク、論文 PDF を収録しています。"
pubDate: 2026-05-17
platform: "Hugging Face"
tags: ["データセット", "コンピュータビジョン", "研究論文", "ICCV", "OCR"]
image: /assets/collections/iccv_paper/iccv.jpeg
githubUrl: "https://github.com/choucisan/CVpaper"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/ICCV_Papers"
---

# ICCV Papers：コンピュータビジョン文献のための包括的データセット

**ICCV Papers** は、**ICCV 2013 から現在まで**の IEEE/CVF International Conference on Computer Vision（ICCV）の論文を収集したオープンソースデータセットです。論文のメタデータ、アブストラクト、BibTeX エントリ、オリジナルの PDF ダウンロードリンク、および整理されたフルペーパー PDF ファイルを収録しています。

ICCV はコンピュータビジョン分野で最も権威ある国際会議の一つです。CVPR および ECCV と並び、物体検出、画像セグメンテーション、3D 再構築、動画理解、視覚認識、マルチモーダル学習、生成ビジョンシステムの進展を追うための中核的な場となっています。

## ICCV Papers を作成した理由

コンピュータビジョン文献は急速に増加しており、ICCV には現代の深層学習研究の 10 年以上にわたる影響力ある論文が数多く蓄積されています。これらの文献を大規模に扱うには、スクレイピング、メタデータのクレンジング、引用情報のパース、PDF の整理を何度も繰り返す必要がありました。

ICCV Papers は、ICCV 文献をプログラムから体系的に扱いたい研究者、学生、開発者のために構造化されたリソースを提供します。以下のような用途に活用できます。

- 文献レビューや論文検索ツールの構築；
- ICCV 開催年ごとのトピック動向分析；
- 引用・著者・所属機関ネットワークの構築；
- PDF からのテキスト、図、表、数式の抽出；
- 検索・要約・質問応答システムの学習；
- CVPR・ICCV・ECCV 間での研究方向性の比較。

## データセット概要

本データセットは **ICCV 2013 から現在まで**の **9,145 本の論文**を収録しており、新たな ICCV 論文集が公開されるたびに継続的に更新されます。データは年ごとに整理されており、各年にメタデータと PDF ファイルが含まれています。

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
  "title": "3D Scene Understanding by Voxel-CRF",
  "authors": "Byung-Soo Kim, Pushmeet Kohli, Silvio Savarese",
  "abstract": "Scene understanding is an important yet very challenging problem in computer vision...",
  "pdf_path": "2013/pdf/Kim_3D_Scene_Understanding_2013_ICCV_paper.pdf",
  "download_url": "https://openaccess.thecvf.com/content_iccv_2013/papers/Kim_3D_Scene_Understanding_2013_ICCV_paper.pdf",
  "bibtex": "@InProceedings{Kim_2013_ICCV,author = {Kim, Byung-Soo and Kohli, Pushmeet and Savarese, Silvio},title = {3D Scene Understanding by Voxel-CRF},booktitle = {Proceedings of the IEEE International Conference on Computer Vision (ICCV)},month = {December},year = {2013}}"
}
```

## データセット構成

ICCV の各開催年は独立したフォルダとして格納されています。メタデータは JSONL 形式で提供され、PDF は対応する年の配下に保存されます。

```text
ICCV_Papers/
├── 2013/
│   ├── pdf/
│   │   ├── paper1.pdf
│   │   ├── paper2.pdf
│   │   └── ...
│   └── meta.jsonl
├── 2015/
│   ├── pdf/
│   └── meta.jsonl
├── 2017/
│   ├── pdf/
│   └── meta.jsonl
└── ...
```

## 構築パイプライン

本データセットは、CVF Open Access の論文集を構造化メタデータとダウンロード可能な論文ファイルへ変換する体系的なパイプラインによって構築されています。

### 1. Web スクレイピング

[CVF Open Access](https://openaccess.thecvf.com) リポジトリから論文一覧を収集します。この工程で、ICCV 各年の論文詳細ページとオリジナルの PDF リンクを特定します。

### 2. メタデータ抽出

論文ページをパースし、タイトル、著者リスト、PDF リンク、BibTeX 引用レコードを抽出します。抽出した情報は年単位の JSONL ファイルに正規化されます。

### 3. アブストラクト取得

各論文の詳細ページからアブストラクトを取得し、対応するメタデータエントリに紐づけます。これにより、まず PDF 全文をパースしなくても、セマンティック検索、要約、トピック分析にデータセットを活用できます。

### 4. URL 生成と PDF アクセス

元の CVF Open Access ページから直接 PDF ダウンロード URL を生成します。各メタデータレコードにはローカルの `pdf_path` と元の `download_url` の両方が保持されており、ソース PDF の取得や検証が容易です。

### 5. データ検証

最終工程でデータ整合性、フィールドの一貫性、ファイル構成を検証し、ICCV のすべての年が同一の構造に従ってプログラムから読み込めることを保証します。

## クイックスタート

基本的な依存パッケージをインストールします。

```bash
pip install huggingface_hub requests
```

Hugging Face から特定の ICCV 開催年のメタデータをダウンロードします。

```python
from huggingface_hub import hf_hub_download
import json

year = "2013"
meta_path = hf_hub_download(
    repo_id="choucsan/ICCV_Papers",
    filename=f"{year}/meta.jsonl",
    repo_type="dataset",
)

papers = []
with open(meta_path, "r", encoding="utf-8") as f:
    for line in f:
        papers.append(json.loads(line))

print(f"Loaded {len(papers)} ICCV {year} papers")
```

元の CVF Open Access URL を使って論文 PDF をダウンロードします。

```python
import os
import requests

os.makedirs(f"iccv_{year}_pdfs", exist_ok=True)

paper = papers[0]
response = requests.get(paper["download_url"])
response.raise_for_status()

filename = os.path.basename(paper["pdf_path"])
with open(f"iccv_{year}_pdfs/{filename}", "wb") as f:
    f.write(response.content)

print(f"Downloaded: {filename}")
```

## 応用例

ICCV Papers は学術研究のワークフローだけでなく、応用的な機械学習システムの開発にも役立ちます。

| 応用分野 | ICCV Papers の活用方法 |
| --- | --- |
| 文献レビュー | ICCV 論文全体を対象とした大規模な探索とフィルタリングを実現 |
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

- **GitHub:** [github.com/choucisan/CVpaper](https://github.com/choucisan/CVpaper)
- **Hugging Face:** [huggingface.co/datasets/choucsan/ICCV_Papers](https://huggingface.co/datasets/choucsan/ICCV_Papers)
- **CVF Open Access:** [openaccess.thecvf.com](https://openaccess.thecvf.com)

## 引用と連絡先

ICCV Papers が研究や開発のお役に立ちましたら、リポジトリまたはデータセットページへのリンクをご検討ください。ご質問、ご提案、共同研究については [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
