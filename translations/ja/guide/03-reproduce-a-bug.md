<!-- nav:start -->

[English](../../../guide/03-reproduce-a-bug.md) · [Português](../../pt-BR/guide/03-reproduce-a-bug.md) · [Español](../../es/guide/03-reproduce-a-bug.md) · **日本語** · [简体中文](../../zh-CN/guide/03-reproduce-a-bug.md)

<!-- nav:end -->

# バグの再現方法: 手順を追って解説

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-03-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-03-light.svg">
  <img src="../../../assets/art/chapter-03-light.svg" alt="大きなもつれが小さくなり、最後に切れた線が 1 本だけ残る様子" width="100%">
</picture>

<!-- art:end -->

バグを再現するには、最新のメインブランチで、間違った結果が出る最小の入力を実行します。そして、正確なコマンド、正確な出力、期待していた結果を書き留めます。失敗させられないなら、直ったことも確かめられません。

## リリース版ではなくメインブランチを使う

インストールした版は何か月も前のものかもしれません。これから変更するコードそのものを試しましょう。

```bash
git fetch upstream
git switch -c fix/decimal-breakpoints upstream/main
```

main でバグが消えていたら、issue にそう書きましょう。そのコメントも役に立つ貢献です。

## 小さくする

報告された状態から始めて、バグが消えるまで要素を取り除きます。最後に取り除いたものだけを戻します。

**変更前:** 「ダッシュボードがデータベースに間違った ID を書き込む」

**変更後:**

```python
df = pd.DataFrame({"id": [9007199254740993, 2], "price": [1.5, 2.5]})
list(generate_placeholder_parameter_pairs(df, "%s, %s", 10))
# [('(%s, %s), (%s, %s)', [9007199254740992.0, 1.5, 2.0, 2.5])]
```

これは[aws/aws-sdk-pandas でマージされた修正](../case-studies.md#pandas-int64)で実際に使われた再現例です。データベースもダッシュボードもありません。2 行のデータだけで、ID の末尾が 993 から 992 に変わったことが誰にでもわかります。

## 症状ではなく原因を見つける

答えがコードの 1 行になるまで、「なぜ」と問い続けます。

1. データベースの ID が間違っている。なぜ?
2. 小数として送られたから。なぜ?
3. 行に分ける前に、表全体が 1 つの数値型に変換されていたから。

3 で止まります。1 や 2 の段階で手当てをすると、1 か所の問題が隠れるだけで、ほかの場所には残ります。この例では 5 つの書き込み処理が同じ関数を使っていたので、原因を 1 か所直すとすべてが直りました。

原因を早く見つける 2 つのコマンドです。

```bash
git log -S "parseInt" --oneline -- src/compare.ts   # この行はいつ現れた?
git bisect start && git bisect bad && git bisect good v2.1.0
```

## 本当にバグかどうかを確かめる

バグと呼ぶ前に、正しい動きを示す根拠を探しましょう。

- プロジェクトのドキュメント
- ECMAScript、CSS、RFC などの仕様
- 正しく動いている似た関数
- 意図を示すコメント、型、テスト

根拠が自分の意見だけなら、issue を開いて聞きましょう。「この動きに驚きました。意図したものですか?」は、とても良い issue です。

## 進めながら報告を書く

4 行のメモを付けておきます。これが[プルリクエストの説明](06-write-a-pull-request-description.md)の前半になります。

```text
入力:     cellToChildren('8029fffffffffff', 11)
実際:     固まる、または後の無関係な呼び出しが失敗する
期待:     gridDisk のような明確なメモリエラー
原因:     サイズを確認せずに出力を確保している
```

次は、この再現例を[失敗するテスト](04-write-a-failing-test-first.md)に変えます。

> 失敗させられないなら、直したことも証明できません。

<!-- next:start -->

前へ: [本物の仕事を見つける](02-find-issues-to-work-on.md) · 次へ: [先に失敗するテスト](04-write-a-failing-test-first.md)

<!-- next:end -->
