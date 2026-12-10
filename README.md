<img width="1280" height="720" alt="Frame 97" src="https://github.com/user-attachments/assets/af49bddd-0549-4de5-be9e-478ae2caa4ec" />

# Nature Remo Web Controller

Nature Remo を使って家電をブラウザから操作する Web アプリ  
(Nature Remo mini / Nature Remo Lapis で動作検証済み)

## 機能

- 🏠 **家電一覧表示** - 登録されている全ての家電を表示
- 💡 **照明操作** - ON/OFF、明るさ調整
- ❄️ **エアコン操作** - 温度、モード、風量、風向の設定
- 📺 **TV 操作** - 電源、音量、チャンネル操作 (動作未確認)
- 📡 **IR リモコン** - カスタム赤外線信号の送信 (動作未確認)
- 🔑 **API キー管理** - キーは使う人のブラウザにだけ保存し、Nature の API へ直接送ります（サーバーには送りません）

## ローカル開発

```bash
# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

[http://localhost:3000](http://localhost:3000) でアプリが起動します。

## デプロイ（Cloudflare Workers）

静的エクスポート（`./out`）を Cloudflare Workers の静的アセットとして配信します。

```bash
npm run deploy   # ビルドして wrangler でデプロイ
```

## 技術スタック

- [Next.js 16](https://nextjs.org/) - React フレームワーク
- [shadcn/ui](https://ui.shadcn.com/) - UI コンポーネント
- [Tailwind CSS v4](https://tailwindcss.com/) - スタイリング
- [Jotai](https://jotai.org/) - 状態管理
- [Lucide React](https://lucide.dev/) - アイコン

## API キーの取得

1. [Nature Home](https://home.nature.global/) にアクセス
2. ログイン後、設定 → API を選択
3. アクセストークンを生成

## 使用について

好きに使ってもらってOKです  
※これを使用したことによって何らかの損害が起こったとしても、責任は負いません

## ライセンス

Claude と片手間にサッと書いただけなので The Unlicense とします
