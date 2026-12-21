<!-- nav:start -->

[English](../../../guide/06-write-a-pull-request-description.md) · [Português](../../pt-BR/guide/06-write-a-pull-request-description.md) · [Español](../../es/guide/06-write-a-pull-request-description.md) · **日本語** · [简体中文](../../zh-CN/guide/06-write-a-pull-request-description.md)

<!-- nav:end -->

# プルリクエストの説明の書き方

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-06-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-06-light.svg">
  <img src="../../../assets/art/chapter-06-light.svg" alt="4 つの項目が光る文書と、文字を書くカーソル" width="100%">
</picture>

<!-- art:end -->

良いプルリクエストの説明は、何が間違っていたか、なぜ起きたか、何を変えたか、どう証明したかを、この順番で伝えます。レビュアーが差分を開く前に、問題を理解できるようにしましょう。

コピーして使える[テンプレート](../templates.md#プルリクエストの説明のテンプレート)もあります。

## タイトル

タイトルは一覧や変更履歴で読まれ、何年も後に `git log` でも読まれます。どのファイルを編集したかではなく、利用者にとって何が変わるかを書きましょう。

| 変更前 | 変更後 |
| --- | --- |
| Fix bug | Fix FoldingRange.is checking startLine twice instead of endLine |
| Update fetch.py | fix(fetch): accept float values for data |
| Improve sorting | Sort breakpoint variants with decimal values numerically |

最近マージされた 10 件のタイトルの書式をまねましょう。`fix(core):` と書かれていれば、自分も `fix(core):` と書きます。

```bash
gh pr list -R owner/repo --state merged --limit 10 --json title -q '.[].title'
```

## 本文は短い 4 つの部分で

**1. 何が起きるか。** 1 文と、実際の入力と出力の例を 1 つ。

**2. なぜ起きるか。** 関数名を挙げて原因を書きます。症状を隠しただけではないと伝わり、ここから信頼が始まります。

**3. 何を変えたか。** 2、3 文で書きます。変えなかったことと、その理由も添えます。

**4. どう確かめたか。** 追加したテスト、変更がないと失敗すること、実行したコマンド。

## 変更前と変更後

**変更前:**

```text
Fixed the sorting issue. Tests pass.
```

**変更後** は、[Tailwind CSS でマージされたプルリクエスト](https://github.com/tailwindlabs/tailwindcss/pull/20512)を短くしたものです(原文は英語)。

```text
compareBreakpoints compared values in the same unit with parseInt,
which drops the fractional part, so 40.25rem and 40.5rem were treated
as equal. As a result min-[40.5rem] could be emitted before
min-[40.25rem], and the smaller breakpoint wins in the cascade.

This switches the comparison to parseFloat. Values that were already
sorted correctly are unaffected.

Added a test that fails without the change and passes with it.
```

2 つ目なら、そのファイルを知らない人でもレビューできます。

## issue と結び付ける

`Fixes #123` と書くと、プルリクエストが既定のブランチにマージされたときに issue が閉じます。一部だけを解決する場合は `Related to #123` を使い、誤って閉じられないようにしましょう。

## プロジェクトのテンプレートを埋める

テンプレートが表示されたら、すべての項目に答えます。消したり、していないことにチェックを付けたりしてはいけません。空欄のまま、理由を 1 行で書きましょう。

## わからないことは、わからないと書く

「今回は `stalemate` だけに絞りました。ほかの状態にも同じ問題があるかもしれません。ご希望なら、ここに加えるか、別のプルリクエストにします」。[lichess-bot でマージされた修正](https://github.com/lichess-bot-devs/lichess-bot/pull/1271)の説明は、これに近いものでした。変更の範囲がわかり、決定はメンテナーに委ねられています。

次は[レビューに答える](07-respond-to-code-review.md)に進みましょう。

> 5 分しかなく、事情を何も知らない人に向けて書きましょう。

<!-- next:start -->

前へ: [小さく保つ](05-keep-pull-requests-small.md) · 次へ: [レビューに答える](07-respond-to-code-review.md)

<!-- next:end -->
