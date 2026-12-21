<!-- nav:start -->

[English](../../../guide/02-find-issues-to-work-on.md) · [Português](../../pt-BR/guide/02-find-issues-to-work-on.md) · [Español](../../es/guide/02-find-issues-to-work-on.md) · **日本語** · [简体中文](../../zh-CN/guide/02-find-issues-to-work-on.md)

<!-- nav:end -->

# OSS で取り組む issue の見つけ方

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-02-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-02-light.svg">
  <img src="../../../assets/art/chapter-02-light.svg" alt="多くの点の中から光る 1 点を見つけるレーダー" width="100%">
</picture>

<!-- art:end -->

取り組む issue として最も良いのは、今日再現できるものです。自分で出会ったバグ、確認済みなのにプルリクエストがない報告、間違っているドキュメントのページなどです。`good first issue` のようなラベルも役に立ちますが、そこはほかの人も見ています。

## スクロールではなくフィルターで探す

```text
is:issue is:open label:"good first issue" no:assignee -linked:pr
is:issue is:open label:bug -linked:pr sort:updated-desc
is:issue is:open "documentation" in:title -linked:pr
```

`-linked:pr` は、すでにプルリクエストが結び付いている issue を除きます。それでも issue は必ず開いて最後まで読みましょう。最後のコメントに「対応中です」と書かれていることがあります。

## どんな種類の貢献にも価値がある

このガイドのもとになったプルリクエストの多くは修正ですが、プロジェクトに必要なのは修正だけではありません。種類ごとの探し場所をまとめました。

| 種類 | 探す場所 | 受け入れられやすくするもの |
| --- | --- | --- |
| fix | ドキュメント、仕様、似た関数と違う動き | 変更前に失敗し、変更後に通るテスト |
| feat | メンテナーがすでに賛成している、開いたままの issue | 初期状態は無効、説明とテスト付き |
| docs | 切れたリンク、表の誤った型、抜けている手順 | 正しいことを示す出典 |
| test | カバーされていない経路、一度も実行されないテスト | そのテストが見つけたはずのバグ |
| perf | 二重の処理、繰り返される読み書き | 変更前と変更後の数字 |
| refactor | issue で求められているときだけ | 動きが変わらないことと、その証拠 |
| types | 正しいコードを拒む宣言、誤ったコードを通す宣言 | 型のテスト |
| i18n | 足りないキー、未翻訳の画面、誤った複数形 | その言語を母語とする人の確認 |

refactor には注意が必要です。誰も頼んでいない整理は、レビューの時間を使わせるうえに、メンテナーが確かめられるものを何も残しません。先に聞きましょう。

## 本物のバグが隠れている 4 つの場所

1. **きょうだい。** ライブラリに Python 版と JavaScript 版、あるいは pandas 版と Polars 版があるなら、比べてみましょう。[google/budoux でマージされた機能](../case-studies.md#budoux-separators)は、JavaScript 版にすでにあった動きを Python 版にも加えたものです。
2. **コピーされた行。** `vscode-languageserver-node` では、ある確認が `startLine` を 2 回調べ、`endLine` を一度も調べていませんでした。[修正](https://github.com/microsoft/vscode-languageserver-node/pull/1866)は 1 語の変更とテスト 1 件です。
3. **境界。** ゼロ、空、負の数、ちょうど上限の値、整数を想定した場所に来る小数。
4. **ドキュメントとコードの食い違い。** 説明があるのに読まれないオプションはバグです。`patroni/patroni` では、[ドキュメントにある環境変数をコードが無視していました](https://github.com/patroni/patroni/pull/3831)。

## すでに誰かがやっていないか確かめる

```bash
gh pr list -R owner/repo --state all --search "parseInt breakpoint"
gh issue list -R owner/repo --state all --search "breakpoint order"
```

関数名、エラーメッセージ、ファイル名で検索します。次にメインブランチを見ましょう。バグはもう直っていて、まだリリースされていないだけかもしれません。重複した作業は、プルリクエストが閉じられる理由の中で最も避けやすいものです。

## 始める前に聞くべきか

- **小さくて明らかなバグ:** 先に issue を求めるルールがなければ、プルリクエストを送りましょう。
- **機能の追加や動きの変更:** issue に計画を書き、賛成の返事を待ちましょう。
- **1 年前に誰かが担当になっている:** まだ取り組んでいるかを丁寧に聞きましょう。

そのまま使える文面が[テンプレート](../templates.md#issue-に取り組みたいと伝える)にあります。候補が決まったら、[再現](03-reproduce-a-bug.md)に進みましょう。

> 良い issue とは、一番簡単なものではありません。証明できるものです。

<!-- next:start -->

前へ: [プロジェクトを選ぶ](01-choose-an-open-source-project.md) · 次へ: [再現する](03-reproduce-a-bug.md)

<!-- next:end -->
