<!-- nav:start -->

[English](../../../guide/08-fix-failing-ci-checks.md) · [Português](../../pt-BR/guide/08-fix-failing-ci-checks.md) · [Español](../../es/guide/08-fix-failing-ci-checks.md) · **日本語** · [简体中文](../../zh-CN/guide/08-fix-failing-ci-checks.md)

<!-- nav:end -->

# CI が失敗する原因と直し方

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-08-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-08-light.svg">
  <img src="../../../assets/art/chapter-08-light.svg" alt="4 つの工程が並び、その 1 つが点滅しているパイプライン" width="100%">
</picture>

<!-- art:end -->

CI が失敗する原因は 4 つに分けられます。自分の変更が何かを壊した、プロジェクトが求める書式やファイルが足りない、main ですでにテストが壊れていた、フォークにはない権限が必要、のどれかです。もう一度プッシュする前に、ログを開いてどれなのかを突き止めましょう。

## ログは最初のエラーから読む

```bash
gh pr checks                       # どのチェックが失敗したか
gh run view RUN_ID --log-failed    # 失敗したステップだけ
```

最後の行にはたいてい「exit code 1」とあるだけで、何もわかりません。最初のエラーまでさかのぼりましょう。

## 4 つの原因と対処

| 見えるもの | 考えられる原因 | 対処 |
| --- | --- | --- |
| 変更した部分のテスト | 自分の変更 | そのテストだけを手元で実行して直す |
| lint、書式、型、変更履歴、コミットのタイトル | プロジェクトのルール | プロジェクトのコマンドを実行し、結果をコミットする |
| 触っていないテスト | main で壊れているか、不安定 | main を確かめ、リンクを添えて伝える |
| 「Waiting for approval」と出る、または何も動かない | 初めての貢献だから | 待つ。メンテナーの承認が必要 |
| シークレットやトークンがない | フォークからの実行だから | こちらでできることはない。1 回だけ伝える |

## 同じコマンドを手元で実行する

CI が実際に何を実行しているかを調べます。リポジトリの中に書かれています。

```bash
ls .github/workflows
grep -n "run:" .github/workflows/*.yml
```

推測したコマンドではなく、そこにあるコマンドを実行しましょう。

```bash
npm run lint && npm run typecheck && npm test
```

## main でも壊れているか

言う前に確かめましょう。

```bash
git switch --detach upstream/main
npm test -- path/to/failing.test.ts
git switch -
```

main でも失敗するなら、1 行で伝えます。「このテストは main の `abc123` でも失敗します。実行結果はこちらです」。頼まれない限り、同じプルリクエストでは直しません。

## 手元では通るのに、CI では失敗する

よくある違いは次のとおりです。

- **OS。** `\` を使うパス、改行コード、大文字と小文字だけが違うファイル名。
- **バージョン。** CI は、手元の版ではなく、対応している最も古い版で試しているかもしれません。
- **タイムゾーンと言語。** `TZ=UTC` と `LANG=C` で試しましょう。
- **順番。** 状態を共有するテストは、単独では通り、まとめると失敗します。

## 様子見のためにプッシュしない

1 回のプッシュで何十ものジョブが動き、人に通知が届くこともあります。先に再現し、プッシュは 1 回にしましょう。試行錯誤が必要なら、自分のフォークで Actions を有効にして試します。

## 何も起きなくても、問題ないことがある

多くのプロジェクトでは、新しい貢献者のワークフローは、メンテナーが承認するまで始まりません。[事例](../case-studies.md#nmos-logging)の 1 つでは、まさにこの理由でチェックが一度も動いていないことにレビュアーが気づきました。これは安全のための仕組みで、あなたへの評価ではありません。

チェックが緑なのに誰も来ないときは、[停滞したプルリクエストへの対処](09-why-was-my-pull-request-rejected.md#誰も返事をくれないとき)を読んでください。

> 最後の行ではなく、最初のエラーを読みましょう。

<!-- next:start -->

前へ: [レビューに答える](07-respond-to-code-review.md) · 次へ: [停滞と却下](09-why-was-my-pull-request-rejected.md)

<!-- next:end -->
