---
title: "Air Minecraft"
description: "Luanti ボクセルエンジン上に構築された 6-DOF フリー飛行ドローンシミュレータ。Minecraft 風の世界を再構築し、航空ロボティクス研究、空間知能、強化学習の基盤を提供します。"
pubDate: 2026-05-25
platform: "GitHub"
tags: ["シミュレーション", "空間知能", "Minecraft", "ドローン", "強化学習", "UAV"]
image: /assets/collections/airminecraft/Minecraft.jpeg
githubUrl: "https://github.com/choucisan/AirMinecraft"
bilibiliUrl: "https://www.bilibili.com/video/BV1Z6Gs6NEyH/?vd_source=5d23cf5cb25f82b0c4c15e1666a63f46"
---

# Air Minecraft：ボクセル世界でのドローン飛行

**Air Minecraft** は、ボクセルゲームエンジン **[Luanti](https://www.luanti.org/)**（旧 Minetest）上に構築されたオープンソースの 6-DOF フリー飛行ドローンシミュレータです。Minecraft 風のブロック世界を航空ロボティクス研究向けに再構築し、フル ヨー／ピッチ／ロール制御、マルチビューカメラ、ナビゲーションシステム、そして視覚強化学習のための基盤を提供します。

AirSim のような大規模な事前構築済みシミュレーション環境に頼る代わりに、Air Minecraft はブロックベースのボクセル世界が持つ無限の創造的柔軟性を活かします。ユーザーは任意の環境を自由に構築・改変・共有し、リアルなドローンモデルでその空間を飛行させることができます。

![飛行例](/assets/collections/airminecraft/flight_example.png)

## Air Minecraft を開発した理由

**空間知能（Spatial Intelligence）**や**身体性 AI（Embodied AI）**の急速な進展に伴い、World-Action Model（WAM）や Vision-Language-Action（VLA）モデルなどが大きな注目を集めています。UAV 分野では研究者がシミュレーションに **AirSim** を用いることが一般的ですが、AirSim の大規模な事前構築環境は創造的な自由度が限られ、相応の計算リソースを必要とします。

Minecraft のブロックベースの世界は、これに対する魅力的な選択肢となります。

- **無限の創造性** — ユーザーがあらゆる環境を自在に構築・編集・共有可能；
- **軽量かつ手軽** — 一般的なコンシューマー向けハードウェア上で軽快に動作；
- **豊富なコミュニティコンテンツ** — ContentDB を通じて数千もの既存ワールドや建築物を利用可能；
- **プログラマブルなインタラクション** — Lua スクリプティングと柔軟な Mod API を搭載。

Air Minecraft は Minecraft AI 研究コミュニティと Luanti エコシステムの架け橋となり、オープンソースのボクセルプラットフォームへより多くの関心と貢献を呼び込むとともに、航空ロボティクス研究のための実用的なツールを提供します。

## 主な機能

### ドローンモード

専用の 6-DOF フリー飛行ドローン体験を提供します。

| 機能 | 説明 |
|---|---|
| **6-DOF 飛行** | 滑らかな補間を備えたフル ヨー／ピッチ／ロール制御 |
| **5 視点カメラ** | 前・後・左・右・下の 5 方向（すべて一人称視点） |
| **一人称／三人称切替** | 没入感のある一人称視点と、機体モデルが見える三人称視点を切り替え |
| **3D ドローンモデル** | テクスチャレンダリング付きのリアルな OBJ ドローンモデル |
| **ナビゲーションシステム** | ミニマップ上でウェイポイントを設定し、HUD に距離と方向を表示 |
| **大型マップオーバーレイ** | 拡大マップ上でクリックしてナビゲーション先を指定 |
| **HUD パネル** | 高度、速度、位置、ヨー／ピッチ／ロール、目標までの距離をリアルタイム表示 |

### 通常モード

元の Luanti のゲームプレイも完全に保持されています。プレイヤーは標準の人間キャラクターモデルを使って、ワールドの作成、建築、採掘、クラフト、探索を行えます。通常モードで作成したワールドや構造物は、そのまま共有してドローンモードの飛行環境として活用できます。

### ContentDB 連携

Air Minecraft は [ContentDB](https://content.luanti.org) に対応しており、コミュニティが作成した数千ものゲーム、Mod、テクスチャパック、構築済みワールドにアクセスできます。

## 操作方法

### ドローンモード

| キー | 操作 |
|---|---|
| **W A S D** | 前進／左移動／後退／右移動 |
| **Space** | 上昇 |
| **Shift** | 下降 |
| **マウス** | 視点移動／ヨー＆ピッチ |
| **C** | 5 視点カメラの切替（前 → 後 → 左 → 右 → 下） |
| **T** | 一人称／三人称の切替 |
| **R / F** | 左ロール／右ロール |
| **H** | HUD パネルの表示切替 |
| **+ / -** | マップの拡大／縮小 |
| **Esc** | ポーズメニュー（ナビ目標設定、各種設定など） |

### 通常モード

| キー | 操作 |
|---|---|
| **W A S D** | 移動 |
| **Space** | ジャンプ |
| **Shift** | スニーク |
| **マウス** | 周囲を見回す |
| **左クリック** | 掘る／叩く |
| **右クリック** | 設置／使用 |
| **I** | インベントリ |
| **C** | カメラ切替（一人称／三人称／三人称正面） |
| **Esc** | ポーズメニュー |

## プロジェクト構成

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

## はじめ方

### macOS

```bash
# リポジトリをクローン
git clone https://github.com/choucisan/AirMinecraft.git
cd AirMinecraft

# Homebrew で依存ライブラリをインストール
brew install cmake freetype gettext gmp hiredis jpeg-turbo jsoncpp leveldb libogg libpng libvorbis luajit zstd sdl2 curl

# ビルド
mkdir build && cd build
cmake .. -DCMAKE_BUILD_TYPE=Release
make -j$(sysctl -n hw.ncpu)
```

ビルドされたバイナリは `bin/luanti` に生成されます。以下のコマンドで起動します。

```bash
./bin/luanti
# または macOS アプリバンドルを開く
open ./build/macos/luanti.app
```

### Docker（全プラットフォーム対応）

```bash
# 開発用イメージをビルド
docker buildx build --target dev -t airminecraft-dev:0 .

# ソースをマウントして起動
docker run -it \
  --mount type=bind,source="$(pwd)",target=/AirMinecraft \
  airminecraft-dev:0
```

### ドローン飛行を開始する

1. アプリケーションを起動します。
2. メインメニューで **Drone Mode** タブを選択します。
3. 一覧からワールドを選ぶ（または新規作成する）。
4. **Start Drone Flight** をクリックします。
5. 6-DOF ドローンモードで開始されます — **T** で三人称視点、**H** で HUD、**N** でナビゲーションマップを切り替えられます。

## ロードマップ

### フェーズ 1（現在）
- [x] 6-DOF フリー飛行ドローンモード
- [x] 5 方向カメラ + 一人称／三人称切替
- [x] 3D ドローンモデル描画
- [x] テレメトリ・ミニマップ・ナビゲーション付き HUD
- [x] ContentDB 互換性

### フェーズ 2 — クローズドループ学習・評価

**視覚強化学習（Visual RL）環境**
- [ ] 一人称カメラ観測を備えた GPRO スタイルの視覚強化学習インターフェース
- [ ] 協調・競合タスクに対応したマルチエージェント・ドローン学習
- [ ] 設定可能な観測空間（マルチビューカメラ、深度、テレメトリ、レイキャスティング）
- [ ] 合成的なタスク定義が可能な柔軟な報酬関数 API
- [ ] 大規模学習向けのヘッドレス高速シミュレーションモード
- [ ] モダンな強化学習フレームワーク（Stable-Baselines3、RLlib 等）との統合

**VLA / WAM クローズドループ学習・評価**
- [ ] 視覚観測・言語指示・環境フィードバックによる VLA（Vision-Language-Action）クローズドループ学習
- [ ] 学習可能な世界ダイナミクスとモデルベース計画のための WAM（World-Action Model）統合
- [ ] 標準化されたベンチマークタスクおよび評価指標（ナビゲーション、探索、物体追跡、指示追従）
- [ ] リアルタイム環境インタラクションによるオンラインロールアウト収集
- [ ] マルチエージェント協調および通信シナリオ
- [ ] 多様な学習シナリオを生み出すプロシージャル環境生成
- [ ] GPU クラスタ上での分散マルチインスタンス学習
- [ ] Hugging Face 上での事前学習済みモデルズーおよびベンチマーク・リーダーボード公開

## ハイライト

- **6-DOF フリー飛行：** リアルなドローン挙動を実現する、滑らかな補間付きのフル ヨー／ピッチ／ロール制御
- **マルチビューカメラシステム：** 包括的な視覚観測を可能にする 5 方向カメラと一人称／三人称切替
- **組み込みナビゲーション：** リアルタイムの距離・方向テレメトリを備えたミニマップベースのウェイポイント指定
- **ボクセル世界の柔軟性：** 多様な学習シナリオに対応する無限のプロシージャル生成・ユーザー作成環境
- **軽量かつ手軽：** リソース消費の大きいシミュレーション基盤とは異なり、一般的なハードウェアで快適に動作
- **オープンソース基盤：** Luanti（LGPL v2.1+）をベースとし、完全なソースアクセスと柔軟な Mod API を提供
- **ContentDB エコシステム：** コミュニティ製の数千ものゲーム、Mod、ワールドと互換
- **RL 対応アーキテクチャ：** 視覚強化学習やマルチエージェント学習への明確な拡張パスを見据えた設計

## リンク

- **GitHub:** [github.com/choucisan/AirMinecraft](https://github.com/choucisan/AirMinecraft)
- **Luanti エンジン:** [github.com/luanti-org/luanti](https://github.com/luanti-org/luanti)
- **ContentDB:** [content.luanti.org](https://content.luanti.org)

## ライセンスと連絡先

Air Minecraft は、基盤となる Luanti エンジンと同じ **GNU LGPL v2.1 以降** のライセンスのもとで公開されています。

ご質問、共同研究、コントリビューションについては [choucisan@gmail.com](mailto:choucisan@gmail.com) までご連絡ください。
