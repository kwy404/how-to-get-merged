<!-- nav:start -->

[English](../../../guide/01-choose-an-open-source-project.md) · [Português](../../pt-BR/guide/01-choose-an-open-source-project.md) · [Español](../../es/guide/01-choose-an-open-source-project.md) · **日本語** · [简体中文](../../zh-CN/guide/01-choose-an-open-source-project.md)

<!-- nav:end -->

# 貢献する OSS プロジェクトの選び方

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-01-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-01-light.svg">
  <img src="../../../assets/art/chapter-01-light.svg" alt="小さなリポジトリが並ぶ中で、光る 1 つを捉える虫めがね" width="100%">
</picture>

<!-- art:end -->

すでに使っていて、直近 1 か月に外部の人のプルリクエストをマージしていて、自分のマシンでビルドとテストができるプロジェクトを選びましょう。この 3 つのどれかが欠けていると、最初のプルリクエストは、コードとは関係のない理由で待たされたり失敗したりしがちです。

## 使っているものから始める

仕事で触っているプロジェクトのロックファイルを開いてください。そこに並ぶ名前はどれも、あなたが利用者であるプロジェクトです。本来どう動くべきかも、もう知っています。

```bash
npm ls --depth=0        # JavaScript
pip list                # Python
cargo tree --depth 1    # Rust
```

コードの周りにある道具も見てみましょう。リンター、テストランナー、今朝開いていたドキュメントのサイトなどです。使っている人は、通りがかりの人が気づかない問題に気づきます。

## プロジェクトが動いているか確かめる

静かなリポジトリは、完成しているのかもしれないし、放置されているのかもしれません。2 分でできる確認が 3 つあります。

1. **最近のマージ。** 閉じられたプルリクエストを開き、`is:pr is:merged sort:updated-desc` で絞り込んで日付を見ます。
2. **外部の人のマージ。** マージされたプルリクエストを 5 件開きます。5 件とも同じ 2 人のものなら、外部の変更は歓迎されていないか、見てもらえていない可能性があります。
3. **返信。** 新しい貢献者の最近のプルリクエストを 3 件開きます。人が返事をしていますか?

GitHub CLI なら次のとおりです。

```bash
gh pr list -R owner/repo --state merged --limit 20 \
  --json number,title,author,mergedAt
```

## コードより先にルールを読む

`CONTRIBUTING.md`、プルリクエストのテンプレート、テストに関する節を探しましょう。推測ではわからないことが書かれています。

- プルリクエストの前に issue が必要かどうか
- コミットとタイトルの書式
- CLA への署名や sign off の行が必要かどうか
- AI を使った作業が認められているか、どう開示するか

issue に結び付いていないプルリクエストは、内容が正しくても閉じるプロジェクトがあります。ルールに書いてある以上、知っておくのはこちらの責任です。詳しくは[プルリクエストが却下される理由](09-why-was-my-pull-request-rejected.md)を見てください。

## 動かせることを確かめる

変更するものを探す前に、何も変えずにプロジェクトを動かしましょう。

```bash
git clone https://github.com/you/repo && cd repo
git remote add upstream https://github.com/owner/repo
# 続けて CONTRIBUTING.md にあるインストールとテストのコマンド
```

まっさらな状態でテストが通れば、それが基準になります。失敗したら、どれが失敗したかを書き留めてください。自分の変更が壊したのではないと示すときに必要になります。セットアップの説明が間違っていたら、それが最初の貢献です。

## 大きなプロジェクトか、小さなプロジェクトか

| | 大きなプロジェクト | 小さなプロジェクト |
| --- | --- | --- |
| レビュー | 人もルールも待ち時間も多い | 1 人。早いか、来ないか |
| セットアップ | 重いことが多い | たいてい軽い |
| テスト | 厳しい。そのぶん守ってくれる | ないこともある |
| 向いていること | 小さく正確な修正 | 一連の流れを学ぶこと |

どちらが正解ということはありません。このガイドのもとになったプルリクエストは、非常に大きなものから 1 人で維持されているものまで、121 のリポジトリにあります。

> まず自分が利用者である場所に貢献しましょう。正しい姿をもう知っているのですから。

<!-- next:start -->

前へ: [ホーム](../README.md) · 次へ: [本物の仕事を見つける](02-find-issues-to-work-on.md)

<!-- next:end -->
