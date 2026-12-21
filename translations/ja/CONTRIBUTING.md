<!-- nav:start -->

[English](../../CONTRIBUTING.md) · [Português](../pt-BR/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · **日本語** · [简体中文](../zh-CN/CONTRIBUTING.md)

<!-- nav:end -->

# このガイドに貢献する方法

修正、より良い例、翻訳、[最初のマージの一覧](first-merges.md)への 1 行など、貢献を歓迎します。変更は小さく保ち、2 文で説明し、事実には出典のリンクを付けてください。

## 特に助かるもの

- コマンド、リンク、翻訳の間違い
- 今あるものよりわかりやすい例
- よくある質問に載っていない疑問
- 新しい言語

## 基本のルール

- **事実には出典が必要です。** プルリクエストについて書くことは、そのプルリクエストで確認できなければなりません。
- **人に親切に。** 悪い例に名前を出しません。
- **やさしい言葉で。** 段落は短く、無駄を省き、絵文字と長いダッシュは使いません。チェック用のスクリプトが確認します。
- **1 つのプルリクエストに 1 つの変更。** [このガイド自身の助言](guide/05-keep-pull-requests-small.md)に従います。

## どこに何があるか

| 内容 | 場所 |
| --- | --- |
| 章 | `guide/` と `translations/<言語>/guide/` |
| README、事例集、メニュー、よくある質問 | `_data/i18n/<言語>.json` |
| 数字 | `_data/stats.json` |
| 絵 | `assets/art/` |
| ウェブサイトのレイアウト | `_layouts/`、`_includes/`、`assets/site/` |

`README.md`、`case-studies.md`、`_config.yml` と、`<!-- nav:start -->` のようなコメントに挟まれた部分は自動で生成されます。データのファイルを編集し、スクリプトを実行してください。

```bash
python3 scripts/sync.py     # writes the generated parts
python3 scripts/check.py    # links, headings, languages, style
```

どちらも Python の標準ライブラリだけで動きます。

## 翻訳

5 つの言語はすべて同じファイルを持っています。ある言語で文章の意味を変えたら、できればほかの言語も変えてください。難しければプルリクエストにそう書いてください。ほかの人が対応します。

言葉ではなく考えを訳しましょう。声に出して読み、そんな言い方は誰もしないと感じたら、書き直してください。

## ライセンス

文章は [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja) です。貢献すると、自分の成果を同じライセンスで公開することに同意したものとみなされます。
