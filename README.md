# maat-factory-sandbox

[maat](https://github.com/iwasa-kosui/maat) の Software Factory の動作を確認するためのリポジトリです。

Software Factory は、計画のタスクを自動で実行します。実行者のエージェントが変更を作成し、別の検収者のエージェントが変更を検収します。検収に合格した PR は、監督プロセスが `main` に自動で merge します。

題材は、架空の市立図書館の予約サービスです。タスクの成果物は `docs/` に置きます。

## 文書の一覧

- [予約の受け取り](docs/reservation.md): 予約した本の受け取りについて、取り置きの期間と分館への運搬の決まりを説明します。
- [分館で受け取る手順](docs/branch-pickup.md): 予約した本を分館で受け取る利用者向けの案内です。
- [予約と受け取りの用語集](docs/glossary.md): 予約と受け取りに関する用語を説明し、既存の文書の関係する記述を示します。

## テスト

```sh
node --test
```

テストは、`docs/` の全ての Markdown のファイルに見出しと本文があることを確認します。
