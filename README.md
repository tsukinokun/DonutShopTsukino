# DonutShopTsukino

React + TypeScript + Vite で作った静的サイトです。GitHub Pages で公開しています。

公開URL: https://tsukinokun.github.io/DonutShopTsukino/

## 開発

Node.js のバージョンは `.nvmrc` に書いてあります（22）。

```bash
npm ci        # 依存関係をインストール
npm run dev   # 開発サーバー（http://localhost:5173）
npm run lint  # ESLint
npm run build # 型チェックと本番ビルド（dist/）
```

Windows では `open.bat` で VS Code と開発サーバーをまとめて起動できます。

## CI / デプロイ

`.github/workflows/deploy.yml` で GitHub Actions を動かしています。

| きっかけ | 実行される処理 |
| --- | --- |
| main 向けの Pull Request | lint とビルドのチェックのみ |
| main への push | lint、ビルド、GitHub Pages へのデプロイ |
| Actions 画面からの手動実行 | main への push と同じ |

手動のデプロイ作業は不要です。main にマージすれば自動で公開されます。
GitHub の Settings → Pages → Source は「GitHub Actions」にしておいてください。

依存パッケージと Actions の更新は Dependabot が毎週 PR を作ります。
