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

## 記事の追加

- 記事は1記事1ファイルで `src/content/articles/` に置きます（例：`ch5-01-five-patterns.ts`）。
- `src/content/tree.ts` で記事を import し、章の `children` に並べます。並べた順番が学習順になり、前後の記事ナビや「続きから」に使われます。
- 記事の中身は5つの区切り（導入・概念説明・例文・確認テスト・総括）です。どの区切りにも、先生と生徒の会話（`passage`）、用語ボックス（`term`）、まとめ（`summary`）などのブロックを置けます。
- 確認テストのご褒美は `src/content/rewards.ts` に、記事の `rewardId` と同じ id で追加します。ドーナツの色は学習順で自動的に決まります。
- 記事がまだない章は、`upcomingTopics` に書いたトピックが「準備中」として表示されます。
