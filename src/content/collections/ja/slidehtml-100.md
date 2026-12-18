---
title: "SlideHTML-100"
description: "自己完結型の HTML プレゼンテーションテンプレート 100 種と、ピクセル精度でレンダリングされた 1080p PNG スライド 934 枚を収録したマルチモーダルデータセット。モデル事後学習、AI エージェント、コードからのスライド生成に向けて構築されています。"
pubDate: 2026-12-14
platform: "Hugging Face"
tags: ["データセット", "HTML", "マルチモーダル", "AI エージェント", "事後学習", "Design-to-Code"]
image: /assets/collections/slidehtml-100/cover.png
githubUrl: "https://github.com/choucisan/SlideHTML-100"
huggingfaceUrl: "https://huggingface.co/datasets/choucsan/SlideHTML-100"
modelscopeUrl: "https://modelscope.cn/datasets/choucisan/SlideHTML-100"
---

# SlideHTML-100：100 種の自己完結型 HTML スライドテンプレートと 934 枚のレンダリング済みスライド

**SlideHTML-100** は、**スタンドアロンかつオフラインで動作する HTML プレゼンテーションテンプレート 100 種**と、**ピクセル精度でレンダリングされた 934 枚のスライド画像**（16:9 デッキは `1920×1080`、3:4 ソーシャルカードは `810×1080`）をペアにしたオープンソースのマルチモーダルデータセットです。**MIT ライセンス**のもとで公開されており、実行可能なフロントエンドコードと完成度の高いプレゼンテーションデザインを結びつけることで、**モデルの事後学習（post-training）**、**AI エージェント**、そして **Design-to-Code** 研究を支援します。

![SlideHTML-100 ショーケースプレビュー](/assets/collections/slidehtml-100/preview.gif)

## SlideHTML-100 を作成した理由

プレゼンテーション生成は、壊れやすいバイナリ `.pptx` XML から、**実行可能な HTML/CSS/SVG** へと急速に移行しています。HTML ベースであれば、視覚レイアウトの表現力が高く、人間にとって可読でバージョン管理もしやすく、ブラウザ内で直接検証できます。しかし、レンダリング済みの正解スライド画像を伴うクリーンで多様な自己完結型 HTML プレゼンテーションコーパスは依然として希少でした。

**SlideHTML-100** は、**6 つの異なるビジュアルカテゴリ**にわたる **100 種の厳選スライドテンプレート**を、独立してオフラインで開けるフォルダ構成（`templates/<template_id>/`）に整理することでこの空白を埋めます。すべてのテンプレートは、独自のスタイルシート、スクリプト、ローカルアセット、オープンソースのメトリック互換フォント（必要に応じて SIL-OFL Carlito）、標準化された `template.json` メタデータ、およびページごとのレンダリング済み PNG スクリーンショット（`slides/slide_01.png`, ...）を同梱しています。

## 代表的な収録例

### [Kaiming He · NeurIPS 2024](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-neurips)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-1.jpg" alt="Kaiming He NeurIPS 2024 — スライド 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-5.jpg" alt="Kaiming He NeurIPS 2024 — スライド 5" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-neurips-7.jpg" alt="Kaiming He NeurIPS 2024 — スライド 7" loading="lazy" />
</div>

> Kaiming He 氏の NeurIPS 2024 ワークショップ講演を HTML で忠実に再現 — 端正な学術タイポグラフィ、3D ResNet の損失曲面ビジュアル、カスタム研究タイムライン図を備えています。

### [Kaiming He · CVPR 2025](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-cvpr)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-1.jpg" alt="Kaiming He CVPR 2025 — スライド 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-4.jpg" alt="Kaiming He CVPR 2025 — スライド 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-cvpr-5.jpg" alt="Kaiming He CVPR 2025 — スライド 5" loading="lazy" />
</div>

> 認識 vs 生成のエンドツーエンドパイプラインとインラインベクターの等角投影埋め込みキューブを備えた、ミニマルな MIT / CVPR 2025 プレゼンテーション。

### [Mean Flows · One-step Generative Modeling](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__kaiming-flow)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-1.jpg" alt="Mean Flows — スライド 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-2.jpg" alt="Mean Flows — スライド 2" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/kaiming-flow-3.jpg" alt="Mean Flows — スライド 3" loading="lazy" />
</div>

> CMU / MIT 調の表紙タイポグラフィ、注釈付き速度場方程式、1-NFE 定性生成グリッドを組み合わせたキレのある 5 枚構成の論文発表スライド。

### [InternVideo3 · Paper Presentation](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__internvideo3)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-1.jpg" alt="InternVideo3 — スライド 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-9.jpg" alt="InternVideo3 — スライド 9" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/internvideo3-21.jpg" alt="InternVideo3 — スライド 21" loading="lazy" />
</div>

> KV キャッシュによる次トークン予測メカニズム、M²LA アテンション変換、長文コンテキストのスループットベンチマークを図解する全 25 枚のマルチモーダル動画エージェント発表スライド。

### [WebGym · Paper Presentation](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__webgym)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/webgym-1.jpg" alt="WebGym — スライド 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-10.jpg" alt="WebGym — スライド 10" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/webgym-20.jpg" alt="WebGym — スライド 20" loading="lazy" />
</div>

> ベンチマーク網羅率のサンバーストチャート、オンライン強化学習の学習曲線、明快なアブレーション表を組み合わせた全 24 枚の視覚 Web エージェント発表スライド。

### [OneThree · Long-Context Agents Lecture](https://huggingface.co/datasets/choucsan/SlideHTML-100/tree/main/templates/academic__onethree-lecture)

<div class="slide-strip">
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-1.jpg" alt="OneThree Lecture — スライド 1" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-4.jpg" alt="OneThree Lecture — スライド 4" loading="lazy" />
  <img src="/assets/collections/slidehtml-100/examples/onethree-lecture-38.jpg" alt="OneThree Lecture — スライド 38" loading="lazy" />
</div>

> OneThree ブルーの章アクセント、編集可能なベクタートークン構成バー、ステップごとの KV キャッシュ図を備えた全 54 枚の大学講義スライドデッキ。

## データセット概要

| カテゴリ | スタイル系統 | テンプレート数 | レンダリング枚数 | 主な収録内容 |
| --- | --- | ---: | ---: | --- |
| `bht` | エディトリアル＆デザイン | 34 | 351 | エディトリアル、ブルータリスト、レトロ、ミニマル、エージェンシー向けスライドデッキ |
| `full-decks` | シナリオ別デッキ | 15 | 119 | ピッチ資料、技術共有、製品発表、週次レポート、ソーシャルカード |
| `academic` | 学術・研究 | 13 | 231 | 学会発表、研究室ミーティング、論文紹介、全 54 枚の講義資料 |
| `gen` | クリエイティブテーマ | 10 | 106 | ビジネス、ライフスタイル、アーケード、フェスティバル、旅行、ストーリーテリング系テーマ |
| `presentation` | ステージ＆スピーチ | 5 | 104 | 水墨画調、ギリシャ学園調、国有企業スタイル、サニーカード、TED トーク風 |
| `single-page` | シングルページレイアウト | 23 | 23 | アーキテクチャ図、各種チャート（棒・折れ線・円・レーダー）、コード、差分、ガントチャート、KPI、マインドマップ |
| **合計** | **6 カテゴリ** | **100** | **934** | **英語 52 ・ 中国語 21 ・ バイリンガル 27** |

### 主な特長

- **100% 自己完結・オフライン対応：** すべてのテンプレートが全アセットをローカル解決するため、`index.html` をダブルクリックしてもヘッドレス Chrome で決定論的に描画してもリンク切れがゼロです。
- **厳密なコードと視覚の対応：** 全 934 枚のスライドを本来のネイティブ設計比率でレンダリングしており、登場アニメーションやデータチャートも最終表示状態で静止させています。
- **多粒度な構成：** 単一ページのチャート・図表プリミティブから全 54 枚の学術講義デッキまで幅広く網羅し、英語（`52`）・中国語（`21`）・バイリンガル（`27`）の組版をカバーしています。
- **Dataset Viewer 即対応：** ルート直下に `metadata.jsonl`（Hugging Face `imagefolder` 互換のスライド単位 934 行）と `templates.jsonl`（テンプレート単位 100 レコード）を同梱しています。

## 研究・エンジニアリングにおける活用シナリオ

### 1. モデルの事後学習（SFT・RLVR・選好最適化）
- **Visual-to-Code SFT：** 1080p のスライド画像とクリーンで自己完結型の HTML/CSS/SVG コードのペアを用いて、視覚言語モデル（VLM）やマルチモーダルコードモデルを学習。
- **検証可能な視覚強化学習（RLVR / GRPO）：** すべてのデッキがヘッドレス Chrome で決定論的に描画できるため、知覚類似度、バウンディングボックスのはみ出し検出、テキスト重なり／見切れ監査、コントラスト評価といった自動の視覚・DOM 検証器に対してモデルを最適化可能。
- **美的報酬モデリングと DPO：** 共通テーマに対する複数スタイルの表現（`presentation/*` の 5 つの視覚解釈や `bht/*` の 34 の厳選デザインシステムなど）を比較し、選好ペアや美的評価モデルを構築。

### 2. AI エージェントとブラウザ協調スライド合成
- **スタイル検索・スキルバンク：** 100 種のテンプレート群と構造化 `template.json` メタデータをプレゼン生成エージェントへ直接組み込み、スタイル検索、レイアウト計画、Few-shot グラウンディングに活用。
- **編集—描画—検査—修復ループ：** HTML デッキの修正、ブラウザスクリーンショットの検査、はみ出しや整列崩れの診断、CSS のパッチ修正というクローズドループの視覚デバッグでコーディング／コンピュータ操作エージェントを評価。
- **長尺デッキの一貫性評価：** 単発スライドではなく 10〜54 枚に及ぶフルデッキ全体で、物語の流れとスタイルの一貫性をベンチマーク。

### 3. コード生成と Design-to-Code
- **スライドからの HTML 再構築：** CSS Grid / Flexbox、絶対配置の研究レイアウト、インライン SVG チャート（棒・折れ線・円・レーダー・ガント・マインドマップ）、宣言的スライドエンジン（`<deck-stage>`）など実務的なフロントエンド要素を網羅。
- **クロススタイル変換とリファクタリング：** 情報階層と 16:9 キャンバスの境界を維持したまま、構造化コンテンツを別のビジュアルデザインシステムへ移行。
- **バイリンガル組版のグラウンディング：** 英語・中国語・バイリンガルデッキにまたがり、CJK／ラテン文字の改行処理、フォントメトリクスの忠実度、混植バランスを検証。

## クイックスタート

### Hugging Face `datasets` で読み込む

```python
from datasets import load_dataset

# Load slide-level view (934 rendered PNGs + metadata + html_path)
slides = load_dataset("choucsan/SlideHTML-100", name="slides", split="train")
print(slides[0]["template_id"], slides[0]["slide_index"], slides[0]["html_path"])
slides[0]["image"].show()

# Load template-level manifest (100 templates)
templates = load_dataset("choucsan/SlideHTML-100", name="templates", split="train")
print(len(templates), templates[0]["name"])
```

### データセット全体をダウンロードする

```python
# Hugging Face
from huggingface_hub import snapshot_download
local_dir = snapshot_download(repo_id="choucsan/SlideHTML-100", repo_type="dataset")

# ModelScope
from modelscope.hub.snapshot_download import snapshot_download
local_dir = snapshot_download("choucisan/SlideHTML-100", repo_type="dataset")
```

## リンク

- **GitHub:** [github.com/choucisan/SlideHTML-100](https://github.com/choucisan/SlideHTML-100)
- **Hugging Face:** [huggingface.co/datasets/choucsan/SlideHTML-100](https://huggingface.co/datasets/choucsan/SlideHTML-100)
- **ModelScope:** [modelscope.cn/datasets/choucisan/SlideHTML-100](https://modelscope.cn/datasets/choucisan/SlideHTML-100)
- **1080p フルショーケース動画:** [`media/promo.mp4`](https://github.com/choucisan/SlideHTML-100/blob/main/media/promo.mp4)

## クレジットとライセンス

**MIT ライセンス**のもとで公開されています。**SlideHTML-100** に含まれるテンプレート、ビジュアルシステム、デザイン基盤の多くは、[beautiful-html-templates](https://github.com/zarazhangrui/beautiful-html-templates)、[html-ppt-skill](https://github.com/lewislulu/html-ppt-skill)、Google の SIL-OFL Carlito フォント、および公開学術講演の再現など、オープンソースコミュニティの成果に由来または着想を得ています。このコレクションを実現可能にしてくださったすべてのオープンソース作者、デザイナー、研究者、開発者の皆様に心より感謝いたします。

## 連絡先

ご質問、修正のご連絡、コラボレーションのご相談はこちらまで：
[choucisan@gmail.com](mailto:choucisan@gmail.com)
