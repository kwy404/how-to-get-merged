<!-- nav:start -->

[English](../../templates.md) · [Português](../pt-BR/templates.md) · [Español](../es/templates.md) · **日本語** · [简体中文](../zh-CN/templates.md)

<!-- nav:end -->

# プルリクエストのテンプレートと、コピーして使える文例

下のテンプレートをプルリクエストに貼り付け、各行を書き換えてください。プロジェクトに独自のテンプレートがあるときはそちらを使い、ここからは考え方だけを取り入れましょう。多くのプロジェクトは英語を使うため、文例は英語のままにして、意味を日本語で添えています。

## プルリクエストの説明のテンプレート

```markdown
## Problem

<何が起きるかを 1 文で>

<最小の入力、実際の出力、期待する出力>

## Cause

`<function>` in `<file>` does <X>, so <Y>.

## Change

<何を変えたかを 2、3 文で>
<あえて含めなかったことと、その理由>

## How I checked it

- Added `<テスト名>`. It fails without the change and passes with it.
- Ran `<コマンド>`: <結果>.
- Not tested: <何を、なぜ>.

Fixes #<issue>
```

それぞれの部分の考え方は[プルリクエストの説明の書き方](guide/06-write-a-pull-request-description.md)にあります。

## ドキュメントの変更の説明

```markdown
<ページ> says <以前の記述>, but <出典> shows <正しい記述>.

Source: <コード、仕様、API スキーマへのリンク>

I checked <開いたもの、実行したもの>. No other text was changed.
```

## 新機能の説明

```markdown
Closes #<issue>

## What users can do now

<1 文と短い例>

## Design

- Default behavior: unchanged, because <理由>.
- <決めたこと>, because <理由>.
- Not included: <何を>, because <理由>.

## Tests and docs

<何をテストし、どこに説明を書いたか>
```

## issue に取り組みたいと伝える

```text
I can reproduce this on main at <commit>. The cause seems to be
<function> in <file>. My plan is to <change> and add a test for
<case>. Does that direction work for you?
```

main で再現できたこと、原因と思われる場所、テストを含む計画を伝え、その方向でよいかを尋ねています。

## 丁寧な催促

```text
This is rebased on main and the checks are green. Is there anything
else you need from me before it can be reviewed?
```

rebase が済み、チェックが緑であることを伝え、レビューの前に必要なものがないかを尋ねています。2、3 週間たってから、1 回だけ送りましょう。

## レビューのコメントに返信する

```text
Done in <commit>: <what changed>. Added a test for <case>, it fails
without the change.
```

どのコミットで何を変えたかと、変更がないと失敗するテストを加えたことを伝えます。

```text
I kept <X> because <evidence or link>. If you prefer <Y> I can change
it. Which one do you want?
```

この根拠から X のままにしました。Y のほうがよければ変更します。どちらにしますか、という意味です。

## 自分のプルリクエストを閉じる

```text
Closing this, since #<number> fixed the same problem. I checked that
my test passes on main. Thanks!
```

別のプルリクエストが同じ問題を直したので閉じること、自分のテストが main で通るのを確かめたことを伝えます。

ボタンを押す前に、[チェックリスト](checklist.md)を確認しましょう。

> テンプレートは入力の手間を省きます。考える手間は省けません。

<!-- next:start -->

前へ: [チェックリスト](checklist.md) · 次へ: [用語集](glossary.md)

<!-- next:end -->
