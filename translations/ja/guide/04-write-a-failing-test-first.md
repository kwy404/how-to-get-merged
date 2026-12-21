<!-- nav:start -->

[English](../../../guide/04-write-a-failing-test-first.md) · [Português](../../pt-BR/guide/04-write-a-failing-test-first.md) · [Español](../../es/guide/04-write-a-failing-test-first.md) · **日本語** · [简体中文](../../zh-CN/guide/04-write-a-failing-test-first.md)

<!-- nav:end -->

# 失敗するテストを先に書く方法

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-04-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-04-light.svg">
  <img src="../../../assets/art/chapter-04-light.svg" alt="バツ印とチェック印の 2 つの信号が 1 本の線でつながっている絵" width="100%">
</picture>

<!-- art:end -->

修正の前にテストを書き、実行して、予想どおりの理由で失敗することを確かめます。それからコードを変え、同じテストが通ることを確かめます。赤から緑へ。この 2 つの結果が、プルリクエストに載せられる最も強い根拠です。

このガイドのために数えた 268 件のマージ済みプルリクエストのうち、253 件は少なくとも 1 つのテストファイルを変更しています。

## 基本の流れ

```bash
# 1. テストを追加する。ソースには触らない
npx vitest run src/variants.test.ts -t "decimal values"   # 失敗するはず

# 2. ソースを直す
npx vitest run src/variants.test.ts -t "decimal values"   # 通るはず

# 3. すべて実行する
npx vitest run
```

もう修正を書いてしまった場合も、テストは正直に確かめられます。古いソースに戻して、もう一度実行しましょう。

```bash
git stash push -- src/variants.ts   # 修正だけを隠す
npx vitest run src/variants.test.ts # 失敗するはず
git stash pop
```

変更があってもなくても通るテストは、何も証明しません。

## プロジェクトが置く場所に置く

変更した関数のテストファイルを探し、周りのテストの書き方にならいます。同じ名前の付け方、同じ補助関数、同じアサーションを使いましょう。新しいテストライブラリは持ち込まず、新しいフォルダーも作りません。

**変更前:** 独自の準備処理を持つ新しい `my-fix.test.js`。

**変更後:** すでにある表に 1 行追加するだけ。[playwright-python でマージされた修正](https://github.com/microsoft/playwright-python/pull/3209)のテストは、たった 1 行です。

```python
        ("", ""),
        (1.5, "1.5"),
```

## 例だけでなく境界もテストする

1 つ目のテストはバグを示します。2 つ目のテストは、変わってはいけない動きを守ります。

- 失敗していた入力
- すでに動いていた、最も近い入力
- 似た関数があれば、その同じ経路

[Tailwind CSS でマージされた修正](../case-studies.md#tailwind-decimals)では、コンテナクエリが別の経路を通ることを自動レビューが指摘しました。その経路のテストは数分後に追加されました。

## プロジェクトにテストがない場合

別の方法で証拠を示し、そうしたことを書きましょう。

- **シェルスクリプト:** `PATH` に小さな偽のコマンドを置いて実行し、前後の出力を貼ります。[disney/meteor-base の修正](../case-studies.md#meteor-exit)は、この方法で動作を示しました。
- **ドキュメント:** 新しい文章の根拠となる出典へリンクします。
- **ビルドファイル:** ビルドした構成を列挙します。
- **見た目の変更:** 同じ大きさのスクリーンショットを、前後で 1 枚ずつ載せます。

## 実行したことだけを書く

正確なコマンドと正確な結果を書きましょう。実行できなかったテストがあれば、どれがなぜ実行できなかったかを書きます。「この環境では Spark のテストを実行できませんでした」と書いてあれば、レビュアーは残りを信頼できます。うその「すべてのテストが通りました」は 10 分後に CI が見抜き、はるかに高くつきます。

次は[変更を小さく保つ](05-keep-pull-requests-small.md)に進みましょう。

> 赤、そして緑。プルリクエストのほかの部分は、すべてその注釈です。

<!-- next:start -->

前へ: [再現する](03-reproduce-a-bug.md) · 次へ: [小さく保つ](05-keep-pull-requests-small.md)

<!-- next:end -->
