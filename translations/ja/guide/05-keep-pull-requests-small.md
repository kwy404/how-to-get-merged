<!-- nav:start -->

[English](../../../guide/05-keep-pull-requests-small.md) · [Português](../../pt-BR/guide/05-keep-pull-requests-small.md) · [Español](../../es/guide/05-keep-pull-requests-small.md) · **日本語** · [简体中文](../../zh-CN/guide/05-keep-pull-requests-small.md)

<!-- nav:end -->

# プルリクエストの適切なサイズとは

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-05-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-05-light.svg">
  <img src="../../../assets/art/chapter-05-light.svg" alt="大きなかたまりが小さく分かれ、その 1 つが前へ進む様子" width="100%">
</picture>

<!-- art:end -->

プルリクエストには、レビュアーが一度に読んで理解できる変更を 1 つだけ入れます。ここで数えた 268 件のマージ済みプルリクエストでは、サイズの中央値はテスト込みで 2 ファイル、21 行でした。214 件は 50 行以下の変更です。

小さいというのは数字のルールではありません。考えが 1 つだけという意味です。

## 1 つのプルリクエストに 1 つの理由

変更を「と」でつながずに 1 文で説明してみましょう。

- 「小数のブレークポイントを数値として並べ替える」。良い例です。
- 「小数のブレークポイントを数値として並べ替え、補助関数の名前を変え、リンターも更新する」。これはプルリクエスト 3 つ分です。

途中で別の問題を見つけたら、書き留めて、そのままにしておきます。大事なことなら説明で触れましょう。[papers-we-love のドキュメント修正](../case-studies.md#papers-links)の作者は、対象から外した 2 件の切れたリンクを挙げ、レビュアーも別の変更でよいと同意しました。

## 関係のないものを取り除く

ほかの人より先に、自分の差分を読みましょう。

```bash
git diff upstream/main --stat
git diff upstream/main
```

次のものを探します。

- エディターが勝手に整形したファイル
- 依存関係が増えていないのに変わったロックファイル
- デバッグ用の出力とコメントアウトしたコード
- もとのままで問題なかった変数名の変更

ファイルをもとに戻すには次のようにします。

```bash
git restore --source upstream/main -- package-lock.json
```

**変更前:** 14 ファイル、380 行。修正は `utils.ts` のどこかにあります。

**変更後:** 2 ファイル、21 行。修正は 1 行で、残りはテストです。

## 変更が大きくならざるをえないとき

数百行が必要な機能もあります。`vscode-languageserver-node` でマージされた 2 つの機能は、[564 行](../case-studies.md#lsp-async-options)と [675 行](../case-studies.md#lsp-message-hooks)を追加し、その大半はテストでした。レビューできたのは、次の条件がそろっていたからです。

- アイデアがすでに議論されている、開いたままの issue があった
- 機能を使わなければ、既存の動きがまったく変わらなかった
- 説明にファイルの一覧だけでなく設計の節があった
- その節で約束したことに、それぞれテストがあった

分けられるなら分けましょう。まず動きを変えない refactor、次に動きの変更です。1 つ目に、2 つ目が続くと書いておきます。

## コミットは整える。ただし、こだわりすぎない

プロジェクトのマージ方法を確かめましょう。squash なら、コミットの履歴は残らず、大事なのはタイトルと説明だけです。コミットを残すなら、1 つずつにわかりやすいメッセージを付けます。

レビューが始まったら、履歴を書き換えるよりコミットを追加するほうが親切です。レビュアーは前回から何が変わったかを見られます。squash は求められたときだけにしましょう。

次は[説明を書く](06-write-a-pull-request-description.md)に進みましょう。

> 変更しなかった行は、誰もレビューしなくてよい行です。

<!-- next:start -->

前へ: [先に失敗するテスト](04-write-a-failing-test-first.md) · 次へ: [プルリクエストを書く](06-write-a-pull-request-description.md)

<!-- next:end -->
