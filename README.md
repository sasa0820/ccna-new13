# CCNA Ping-t風 完全学習プラットフォーム (新問題集版・全13冊)

Cisco CCNA (200-301) の新問題集 全13冊・全613問（選択問題・ドラッグ＆ドロップ577問 + 実機シミュレーション36問、公式図版105枚収録）を収録した、Ping-t風の学習システムです。

`questions_fixed.json` と `diagrams_bundle.json` を読み込み、**GitHub + Vercel** へ簡単に公開・デプロイできるように設計されています。

---

## 🚀 主な機能・特徴

1. **直接データソース (`questions_fixed.json` + `diagrams_bundle.json`) 採用**:
   - 全13冊から抽出・検証した613問を `src/data/questions_fixed.json` から直接バンドル読み込み。
   - PDF内のネットワーク構成図・コマンド画面スクリーンショット105枚を `public/diagrams_bundle.json` として遅延読み込み（クリック拡大対応）。
2. **Ping-t風 3段階メダル学習システム**:
   - **未出題**: グレー
   - **銅メダル (Bronze)**: 誤答 / 要復習
   - **銀メダル (Silver)**: 1回正解
   - **金メダル (Gold)**: 2回連続正解（完全習得）
   - 間違えると銅メダルに戻る厳格な定着メカニズム。
3. **Cisco IOS CLIシミュレーション実機演習 (11シナリオ・36問)**:
   - ルータ・スイッチのプロンプト (`Router>`, `Router#`, `Router(config)#`, `Switch(config-if)#`) を忠実に再現。
   - 公式トポロジ図とインタラクティブCLIの両方を見ながら演習可能。
4. **CCNA 6大ドメイン & 収録PDF別ドリル (全13冊)**:
   - ネットワーク基礎、ネットワークアクセス、IP接続性、IPサービス、セキュリティ基礎、自動化とプログラマビリティの分野別演習。
   - PDF別（1.1〜1.3、2.1〜2.3、3.1〜3.3、4、5、6、シミュレーション）の集中ドリル。
5. **本番形式 模擬試験モード (Mock Exam)**:
   - 制限時間90分・全60問のランダム出題。
   - 得点率（合格基準 825/1000点相当・82.5%以上）判定と詳細な解説レビュー。
6. **検索・ブックマーク・ミス問題復習・ノート機能**:
   - コマンド出力や解説文も含めたインクリメンタル全文検索。
   - 苦手な問題へのオリジナル学習メモ保存。
7. **JSONエクスポート/インポート**:
   - `questions_fixed.json` のダウンロード。
   - 学習履歴（メダル、正答数、ブックマーク、メモ）を含む完全バックアップ・リストア。

---

## 🛠 GitHub へのプッシュ手順

```bash
# 1. ローカルリポジトリの初期化
git init

# 2. ファイルをステージング
git add .

# 3. コミットを作成
git commit -m "feat: complete CCNA learning platform with questions_fixed.json"

# 4. メインブランチに切り替え
git branch -M main

# 5. GitHub リポジトリをリモートに追加（URLをご自身のリポジトリに変更してください）
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPOSITORY_NAME>.git

# 6. GitHub へプッシュ
git push -u origin main
```

---

## ☁️ Vercel での公開・デプロイ手順

本プロジェクトは **Vercel** へのデプロイに最適化されています（`vercel.json` 付属）。

### 手順（約1分で完了）:

1. [Vercel](https://vercel.com) にログインします。
2. **「Add New...」** > **「Project」** を選択します。
3. 先ほどプッシュした GitHub リポジトリを選択（Import）します。
4. プロジェクト設定が表示されます（自動検出されます）:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. 環境変数の設定は**不要**です（すべてフロントエンドで完結して動作します）。
6. **「Deploy」** ボタンをクリックします。

数秒〜十数秒でビルドが完了し、公開URL（`https://<project-name>.vercel.app`）が発行されます！

---

## 📁 プロジェクト構成

```
├── public/
│   ├── questions_fixed.json     # 静的ダウンロード用JSONファイル (613問)
│   └── diagrams_bundle.json     # 公式PDF抽出図版バンドル (105枚)
├── src/
│   ├── data/
│   │   ├── questions_fixed.json # アプリが直接インポートする全613問データ
│   │   ├── database_manifest.json
│   │   └── index.ts             # データ読み込み・カテゴリ/パート集計定義
│   ├── types/
│   │   └── question.ts          # QuestionItem, UserProgressRecord 等の型定義
│   ├── hooks/
│   │   └── useStudyState.ts     # 学習進捗、LocalStorage、エクスポート/インポート
│   ├── components/
│   │   ├── Dashboard.tsx        # メインダッシュボード & メダル進捗画面
│   │   ├── Header.tsx           # ナビゲーションバー & JSONダウンロード
│   │   ├── QuestionCard.tsx     # 選択・D&D問題カード (Ping-t風)
│   │   ├── SimulationSandbox.tsx# Cisco IOS CLIシミュレータ
│   │   ├── MockExamView.tsx     # 模擬試験モード
│   │   ├── SearchModal.tsx      # 全文検索モーダル
│   │   └── DataManagementModal.tsx # データ管理・エクスポート/インポート
│   ├── App.tsx                  # メインアプリケーションコンポーネント
│   └── main.tsx
├── vercel.json                  # Vercel SPAルーティング・キャッシュヘッダー設定
├── package.json
└── vite.config.ts
```

---

## 💻 ローカル開発環境の起動

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動 (http://localhost:3000)
npm run dev

# プロダクションビルド検証
npm run build

# 型チェック
npm run lint
```
