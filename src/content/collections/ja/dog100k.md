---
title: "Dog100K"
description: "103,508 組の犬の画像・テキストペアを収録した大規模・高品質なアライメントデータセット。マルチモーダル学習、検索、キャプション生成、条件付き画像生成に活用できます。"
pubDate: 2026-05-10
platform: "Hugging Face"
tags: ["データセット", "マルチモーダル", "視覚言語", "Text-to-Image", "画像・テキスト検索"]
image: /assets/collections/dog100k/dog100k.jpeg
githubUrl: "https://github.com/choucisan/Dog100K"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/Dog100K"
---

# Dog100K：大規模な犬の画像・テキストアライメントデータセット

**Dog100K** は、犬に特化したオープンソースの画像・テキストアライメントデータセットです。**103,508 組の画像・テキストペア**を収録しており、画像・テキスト検索、マルチモーダル表現学習、画像キャプション生成、および条件付き画像生成向けに設計されています。

視覚言語モデルが犬種、ポーズ、シーン、照明条件、視点、そして人との関わりといった多様な文脈のもとで犬をどのように理解しているかを研究するため、焦点が明確で大容量かつ意味的に豊かなリソースを目指して構築されました。

## Dog100K を作成した理由

汎用の画像・テキストデータセットは強力ですが、単一の視覚ドメインを深く掘り下げて検証するのは難しい場合があります。Dog100K は、視認性が高く視覚的多様性にも富む一つのカテゴリ——「犬」——に焦点を絞っています。

犬の画像には自然なバリエーションが豊富に含まれるため、このドメイン特化の設定は極めて有用です。

- さまざまな犬種、毛色、体格、被毛の質感；
- 屋内・屋外の多様なシーン；
- 1 頭の犬および複数頭の犬が写るケース；
- 人物が写り込んでいる画像と写っていない画像；
- クローズアップのポートレート、動きのあるショット、周囲の環境を含めた構図；
- 細かな意味的ディテールを備えた自然言語による説明文。

単一カテゴリに集中することで、Dog100K はマルチモーダルアライメント、検索、キャプション品質、条件付き生成における統制された実験を可能にします。

## データセット概要

Dog100K は画像ファイルと JSONL 形式のアノテーションで構成されています。アノテーションファイルの各行が 1 枚の画像とその構造化メタデータに対応します。

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `filename` | string | 画像ファイル名（例：`00000001.jpg`） |
| `has_human` | boolean | 画像内に人物が写っているかどうか |
| `multiple_dogs` | boolean | 画像内に複数の犬が写っているかどうか |
| `scene` | string | 簡潔なシーン説明 |
| `description` | string | 詳細な自然言語の説明文 |

代表的なアノテーション例は以下の通りです。

```json
{
  "filename": "00000001.jpg",
  "has_human": false,
  "multiple_dogs": false,
  "scene": "bed with colorful blanket",
  "description": "A small dog with light-colored fur is sitting on a colorful blanket, wearing a light blue shirt. The dog has its mouth open and ears perked up, appearing alert and happy."
}
```

## 構築パイプライン

本データセットは、規模・品質・意味的一貫性を重視した多段階プロセスによって構築されています。

![Dog100K 構築パイプライン](/assets/collections/dog100k/dog100k-pipeline.png)

### 1. データ収集

犬種、シーン、ポーズ、画風、環境条件のカバレッジを高めるため、多様なソースから犬の画像を収集しています。視覚分布の偏りを避け、堅牢なモデル学習と評価に役立つデータセットにすることが狙いです。

### 2. 品質フィルタリング

関連性、解像度、視覚品質、多様性の観点から画像をフィルタリングしています。低品質または無関係なサンプルを除外し、視覚言語モデリングや生成学習に適した品質を維持しています。

### 3. 精細なアノテーション

各画像に対し、可能な範囲での犬種に関する視覚的手がかり、動作、シーン、犬の頭数、人物の有無を含む自然言語情報を付与しています。単一のクラスラベルよりもはるかに豊かな教師信号を提供します。

### 4. 検証

アノテーションは一貫性の観点からレビューおよび検証を行っています。画像・テキストアライメントデータセットはノイズの多いキャプションや不一致な説明に敏感であるため、この検証工程が重要になります。

## ハイライト

- **大規模：** 103,508 組の画像・テキストペアを収録。
- **ドメイン特化：** 犬を中心としたマルチモーダル研究のための集中型データセット。
- **細粒度な説明：** シーン、動作、外見、文脈情報を含む自然言語アノテーション。
- **幅広い多様性：** さまざまな照明、背景、視点、視覚構図をカバー。
- **オープンアクセス：** 研究およびコミュニティ利用のため GitHub と Hugging Face で公開。

## クイックスタート

Hugging Face から直接データセットを読み込みます。

```python
from huggingface_hub import hf_hub_download
import zipfile

# Download zip file
zip_path = hf_hub_download(
    repo_id="choucsan/Dog100K",
    filename="Dog100K_data.zip",
    repo_type="dataset",
)

# Extract
with zipfile.ZipFile(zip_path, 'r') as z:
    z.extractall("Dog100K")
```

JSONL アノテーションファイルも以下のように読み込めます。

```python
import json
from PIL import Image

# Load annotations
with open("Dog100K/Dog100K.jsonl", "r") as f:
    samples = [json.loads(line) for line in f]

# Load an image
sample = samples[0]
img = Image.open(f"Dog100K/data/{sample['filename']}")
print(sample["description"])
img.show()
```

## 応用例

Dog100K はさまざまな研究・開発シーンで活用できます。

| 応用分野 | Dog100K の活用方法 |
| --- | --- |
| 画像・テキスト検索 | 犬の画像とテキスト説明間のクロスモーダル検索を支援 |
| 画像キャプション生成 | キャプション生成システムの学習・評価向けに細粒度な説明文を提供 |
| 条件付き画像生成 | Text-to-Image モデル向けにテキストプロンプトと犬画像のペアを供給 |
| マルチモーダル対照学習 | CLIP 型の視覚言語アライメントに関する集中的な実験を実現 |
| データセット分析 | 犬種、シーン、人物の有無、複数頭ケースの分布分析が可能 |

## リンク

- **GitHub:** [github.com/choucisan/Dog100K](https://github.com/choucisan/Dog100K)
- **Hugging Face:** [huggingface.co/datasets/choucsan/Dog100K](https://huggingface.co/datasets/choucsan/Dog100K)
- **Quark Netdisk:** [ダウンロードリンク](https://pan.quark.cn/s/847c986bb883)

## 引用と連絡先

Dog100K が研究や開発のお役に立ちましたら、リポジトリまたはデータセットページへのリンクをご検討ください。ご質問、ご提案、共同研究については [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
