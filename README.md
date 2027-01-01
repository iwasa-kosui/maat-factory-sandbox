# maat-factory-sandbox

[maat](https://github.com/iwasa-kosui/maat) の Software Factory の動作を確認するためのリポジトリです。

Software Factory は、計画のタスクを自動で実行します。実行者のエージェントが変更を作成し、別の検収者のエージェントが変更を検収します。検収に合格した PR は、監督プロセスが `main` に自動で merge します。

題材は、架空の市立図書館の予約サービスです。タスクの成果物は `docs/` に置きます。

## テスト

```sh
node --test
```

テストは、`docs/` の全ての Markdown のファイルに見出しと本文があることを確認します。
