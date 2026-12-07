# OpenReel Video

**[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md)**

> **オープンソースの CapCut 代替。ブラウザーでプロ品質の動画編集。アップロード不要、インストール不要、100% オープンソース。**

OpenReel Video は、すべての処理をクライアント側で行う、ブラウザーベースの多機能な動画エディターです。React、TypeScript、WebCodecs、WebGPU で構築されており、高価なソフトウェアやクラウド処理なしでプロ品質の動画編集ができます。

**[エディターを開く](https://openreel-3pq.pages.dev/)** | **[デスクトップ版のダウンロード](https://github.com/Augani/openreel-video/releases/latest)** | **[Android APK](https://github.com/Augani/openreel-video/releases/tag/android-v1.0.19)** | **[ドキュメント](CONTRIBUTING.md)** | **[ディスカッション](https://github.com/Augani/openreel-video/discussions)** | **[Twitter](https://x.com/python_xi)**

OpenReel のドメインを整備している間は、[Cloudflare 上のエディター](https://openreel-3pq.pages.dev/)、[Cloudflare 上の OpenReel ウェブサイト](https://open-reel.niiyeboah1996.workers.dev/)、[macOS・Windows・Linux 版をダウンロードできる GitHub Releases](https://github.com/Augani/openreel-video/releases/latest) をご利用ください。

エディターの言語は **プロジェクト設定 → エディター → 言語** で選択できます。英語、簡体字中国語、日本語、チェコ語、フランス語、トルコ語、ベトナム語で、Video、Image、Studio、デスクトップ版エディターのすべての UI メッセージが翻訳されています。翻訳や編集用語の見直しに協力していただける場合は、[翻訳ガイド](CONTRIBUTING.md#-translation) (英語) を参照してください。

![OpenReel Editor](https://img.shields.io/badge/Lines%20of%20Code-130k+-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![Status](https://img.shields.io/badge/Status-Beta-orange) ![Open Source](https://img.shields.io/badge/Open%20Source-100%25-brightgreen) [![Sponsor Augani](https://img.shields.io/github/sponsors/Augani?logo=githubsponsors&label=Sponsor&color=EA4AAA)](https://github.com/sponsors/Augani)

---

## OpenReel を選ぶ理由

- **100% クライアント側で処理** - 動画がデバイスの外に出ることはありません。アップロードもクラウド処理もなく、プライバシーは完全に守られます。
- **インストール不要** - Chrome / Edge で動作します。開くだけですぐに編集を始められます。
- **プロ向けの機能** - マルチトラックタイムライン、キーフレームアニメーション、カラーグレーディング、オーディオエフェクトなど。
- **GPU アクセラレーション** - WebGPU と WebCodecs により、4K でも滑らかに編集でき、書き出しも高速です。
- **ずっと無料** - MIT ライセンス。サブスクリプションも透かしもありません。

---

## 機能

### 動画編集
- **マルチトラックタイムライン** - ビデオ、オーディオ、画像、テキスト、グラフィックスのトラックを無制限に使用可能
- **リアルタイムプレビュー** - GPU アクセラレーションによる滑らかな再生
- **精密な編集** - フレーム単位のスクラブ、カット、トリム、分割、リップル削除
- **トランジション** - クロスフェード、黒/白へのディップ、ワイプ、スライド
- **ビデオエフェクト** - 明るさ、コントラスト、彩度、ぼかし、シャープ、グロー、周辺減光、クロマキー
- **描画モード** - 乗算、スクリーン、オーバーレイ、加算、減算など
- **速度調整** - 0.25 倍〜4 倍、オーディオのピッチを維持
- **切り抜きとトランスフォーム** - 位置、スケール、回転、3D 遠近法

### グラフィックスとテキスト
- **本格的なテキストエディター** - 豊富なスタイル、シャドウ、アウトライン、グラデーション
- **20 種類以上のテキストアニメーション** - タイプライター、フェード、スライド、バウンス、ポップ、弾性、グリッチ
- **カラオケ風字幕** - 音声に同期した単語ごとのハイライト
- **シェイプツール** - 長方形、円、矢印、多角形、星 (塗りと線に対応)
- **SVG 対応** - SVG を読み込み、色付けやアニメーションが可能
- **ステッカーと絵文字** - 内蔵ライブラリ
- **背景ジェネレーター** - 単色、グラデーション、メッシュグラデーション、パターン
- **キーフレームアニメーション** - 20 種類以上のイージングカーブで任意のプロパティをアニメート

### オーディオ
- **マルチトラックミキシング** - オーディオトラック無制限、リアルタイムミキシング
- **波形表示** - 視覚的なオーディオ編集
- **オーディオエフェクト** - EQ、コンプレッサー、リバーブ、ディレイ、コーラス、フランジャー、ディストーション
- **音量とパン** - クリップごとの調整とフェードイン/アウト
- **ビート検出** - 音楽に同期したマーカーを自動生成
- **オーディオダッキング** - セリフの再生中に音楽の音量を自動的に下げる
- **ノイズリダクション** - 3 段階のノイズ除去 (トーン、広帯域、ランブル)

### カラーグレーディング
- **カラーホイール** - リフト、ガンマ、ゲイン
- **HSL 調整** - 色相、彩度、明度の微調整
- **カーブエディター** - RGB および各チャンネルのカーブ
- **LUT 対応** - 3D LUT の読み込みと適用
- **内蔵プリセット** - ワンクリックでカラーグレーディング

### 書き出し
- **MP4 (H.264/H.265)** - 幅広い互換性
- **WebM (VP8/VP9/AV1)** - Web 向けに最適化された形式
- **ProRes** - プロ向け中間コーデック (Proxy、LT、Standard、HQ、4444)
- **品質プリセット** - 4K @ 60fps、1080p、720p、480p
- **カスタム設定** - ビットレート、フレームレート、コーデックのオプション、色深度
- **ハードウェアエンコード** - WebCodecs による高速な書き出し
- **AI アップスケール** - WebGPU シェーダーによる解像度の向上
- **オーディオの書き出し** - MP3、WAV、AAC、FLAC、OGG
- **連番画像** - JPG、PNG、WebP でのフレーム書き出し
- **進行状況の表示** - キャンセル可能なリアルタイムの進行状況

### プロ向けツール
- **無制限の取り消し/やり直し** - 復元機能付きの完全な履歴
- **自動保存** - 作業が失われません (IndexedDB に保存)
- **キーボードショートカット** - プロ向けのワークフロー
- **グリッドへのスナップ** - 磁石のような整列
- **トラック管理** - 表示/非表示、ロック/ロック解除、並べ替え
- **字幕対応** - スタイルをカスタマイズできる SRT 読み込み
- **画面録画** - 画面、カメラ、またはその両方を録画
- **プロジェクトの共有** - プロジェクトファイルの書き出し/読み込み

### パフォーマンス
- **WebGPU レンダリング** - GPU による合成処理
- **WebCodecs API** - ハードウェアによる動画のデコード/エンコード
- **フレームキャッシュ** - LRU キャッシュによる滑らかな再生
- **Web Workers** - バックグラウンド処理
- **4K 対応** - 4K 解像度での編集と書き出し

---

## クイックスタート

### オンラインで試す
**[ブラウザー版エディター](https://openreel-3pq.pages.dev/)** を開けば、すぐに編集を始められます。

OpenAI、Anthropic、または OpenAI 互換のエンドポイントとのチャットで編集するには、
**[AI エディターのセットアップガイド](docs/AGENT-GUIDE.md#bring-your-own-key-web--desktop-chat)** (英語) に従ってください。

### ローカルで実行する

```bash
# リポジトリをクローン
git clone https://github.com/Augani/openreel-video.git
cd openreel-video

# 依存関係をインストール (Node.js 18 以上が必要)
pnpm install

# 開発サーバーを起動
pnpm dev

# http://localhost:5173 を開く
```

### 本番用にビルドする

```bash
pnpm build
pnpm preview
```

---

## 対応ブラウザー

| ブラウザー | バージョン | 対応状況 |
|---------|---------|--------|
| Chrome | 94+ | 完全対応 |
| Edge | 94+ | 完全対応 |
| Firefox | 130+ | 完全対応 |
| Safari | 16.4+ | 完全対応 |

現在、主要なブラウザーはすべて、ハードウェアアクセラレーションによる動画のエンコード/デコードに使う WebCodecs に対応しています。

**推奨環境:**
- 8GB 以上の RAM (4K では 16GB 以上を推奨。[docs/known-limitations.md](docs/known-limitations.md) を参照)
- 4K 編集にはディスクリート GPU
- 最新のマルチコア CPU

---

## アーキテクチャ

### モノレポの構成

```
openreel/
├── apps/web/              # React フロントエンド (約 6.6 万行)
│   └── src/
│       ├── components/    # UI コンポーネント
│       │   └── editor/    # エディターのパネル (タイムライン、プレビュー、インスペクター)
│       ├── stores/        # Zustand による状態管理
│       ├── services/      # 自動保存、ショートカット、画面録画
│       └── bridges/       # エンジン間の連携
│
└── packages/core/         # コアエンジン (約 5.9 万行)
    └── src/
        ├── video/         # 動画処理、WebGPU レンダリング
        ├── audio/         # Web Audio API、エフェクト、ビート検出
        ├── graphics/      # Canvas/THREE.js、シェイプ、SVG
        ├── text/          # テキストレンダリング、アニメーション
        ├── export/        # MP4/WebM エンコード
        └── storage/       # IndexedDB、シリアライズ
```

### 主な技術

- **React 18** + **TypeScript** - 型安全な UI
- **Zustand** - 軽量な状態管理
- **MediaBunny** - 動画/オーディオ処理
- **WebCodecs** - ハードウェアによるエンコード/デコード
- **WebGPU** - GPU によるレンダリング
- **Web Audio API** - 本格的なオーディオ処理
- **THREE.js** - 3D トランスフォームとエフェクト
- **IndexedDB** - ローカルでのプロジェクト保存

### 設計方針

- **アクションベースの編集** - すべての編集は取り消し可能なアクション
- **イミュータブルな状態** - Zustand による予測可能な更新
- **エンジンの分離** - ビデオ、オーディオ、グラフィックスの各エンジンは独立
- **プログレッシブエンハンスメント** - 段階的なフォールバック (WebGPU → Canvas2D)

---

## AI による開発運営

OpenReel は、AI を活用したオープンソース開発の実験でもあります。Claude AI は次の作業を支援しています:

- **Issue のトリアージ** - Issue の確認と返信
- **コードの実装** - 機能の追加とバグ修正
- **コードレビュー** - 品質基準の維持
- **ドキュメント** - ドキュメントを最新に保つ

戦略的な方向性と主要な変更の最終承認は、Augustus が人間の立場から監督しています。すべてのコードは公開され、テストされ、ベストプラクティスに従っています。

**コントリビューターにとっての意味:**
- Issue はすぐに確認されます (通常 24 時間以内)
- バグ修正が素早くリリースされます
- 質問には明確で詳しい回答が返ってきます
- 高いコード品質基準が保たれます

---

## コントリビュート

コントリビューションを歓迎します。ガイドラインは [CONTRIBUTING.md](CONTRIBUTING.md) (英語) を参照してください。

**貢献の方法:**
- 再現手順を添えてバグを報告する
- ディスカッションで機能を提案する
- バグ修正や機能の PR を送る
- ドキュメントを改善する
- テストを書く
- エフェクトのプリセットを共有する

**開発の流れ:**
```bash
# フォークしてクローン
git clone https://github.com/Augani/openreel-video.git

# 機能ブランチを作成
git checkout -b feat/your-feature

# 変更を加えたらテスト
pnpm typecheck
pnpm test
pnpm lint

# Conventional Commits 形式でコミット
git commit -m "feat: add your feature"

# プッシュして PR を作成
git push origin feat/your-feature
```

---

## ロードマップ

### 完了
- ドラッグ＆ドロップ対応のマルチトラックタイムライン
- GPU アクセラレーションによるリアルタイムの動画プレビュー
- 一通りの編集機能 (カット、トリム、分割、トランジション)
- 20 種類以上のアニメーションを備えたテキストエディター
- グラフィックス (シェイプ、SVG、ステッカー、背景)
- エフェクトとビート検出を備えたオーディオミキシング
- LUT 対応のカラーグレーディング
- キーフレームアニメーションシステム
- MP4/WebM への書き出し (4K 対応)
- 画面録画
- AI アップスケール
- 自動保存付きの取り消し/やり直し

### 進行中
- ネストされたシーケンス (タイムライン内のタイムライン)
- モーショントラッキング
- 書き出し形式の追加 (ProRes、GIF)
- プラグインシステム

### 予定
- 調整レイヤー
- 高度なマスク
- オーディオのスペクトル編集
- 共同編集
- モバイル向けの最適化

---

## ライセンス

MIT License - 個人・商用を問わず自由に利用できます。

詳細は [LICENSE](LICENSE) を参照してください。

---

## 謝辞

**使用している技術:**
- [MediaBunny](https://mediabunny.dev) - メディア処理
- [React](https://react.dev) - UI フレームワーク
- [Zustand](https://zustand-demo.pmnd.rs/) - 状態管理
- [THREE.js](https://threejs.org) - 3D レンダリング
- [TailwindCSS](https://tailwindcss.com) - スタイリング

**影響を受けたソフトウェア:**
- DaVinci Resolve - プロ向けツールのあるべき姿
- CapCut - 誰でも使える編集
- Figma - ブラウザーで動くプロ向けソフトウェア

---

## サポート

- **GitHub Issues** - バグ報告と機能リクエスト
- **GitHub Discussions** - 質問とコミュニティでの交流
- **Twitter/X** - [@python_xi](https://x.com/python_xi)

---

## $OPENREEL トークン

CA: `B7wDnfrdtvdG7SCkRjSMJ6LkVwGWvdWrQ75iV8G9pump`

---

**[@python_xi](https://x.com/python_xi) と AI が協力して、心を込めて作りました。**

*プロ品質の動画編集を、すべての人に。ずっと無料、ずっとオープンソース。*
