<!-- nav:start -->

[English](../../../guide/09-why-was-my-pull-request-rejected.md) · [Português](../../pt-BR/guide/09-why-was-my-pull-request-rejected.md) · [Español](../../es/guide/09-why-was-my-pull-request-rejected.md) · **日本語** · [简体中文](../../zh-CN/guide/09-why-was-my-pull-request-rejected.md)

<!-- nav:end -->

# プルリクエストが却下される理由と対処

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-09-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-09-light.svg">
  <img src="../../../assets/art/chapter-09-light.svg" alt="途中で止まる枝と、回り道をしてメインの線に合流する枝" width="100%">
</picture>

<!-- art:end -->

プルリクエストが閉じられる理由の多くは、コードの質ではありません。ほかの人が先に直した、コードの前に issue が必要だった、その動きは意図したものだった、といった理由です。閉じたときのコメントを読み、表から当てはまるものを探して、作業を生かせるかどうかを判断しましょう。

## よくある原因と対処

| 原因 | どう見えるか | 対処 |
| --- | --- | --- |
| すでに直っている | "Superseded by #123" | その修正が自分の場合にも効くか確かめ、お礼を言って次へ進む |
| 先に issue がない | "Please open an issue before a pull request" | 再現例を付けて issue を開き、ブランチへリンクする |
| 意図した動き | "This is not a valid use case" | ドキュメントに書けないか尋ねる |
| 直す場所が違う | "This should be fixed in the parser" | その場所でやり直すと申し出る |
| 範囲が狭すぎる | "One place out of many" | すべての場所をまとめた issue を開く |
| 大きすぎる、混ざっている | "Can you split this?" | 役に立つ最小の部分だけを送る |
| 生成されたファイルや外部のファイル | "This file is overwritten" | ファイルの生成元を探す |
| 範囲外 | "We do not want to maintain this" | プラグインとして公開するか、フォークで使う |
| 返事がない | 自動で閉じるボットに閉じられた | 下を参照 |

## 誰にでも起きる

2026-12-21 の時点で、このガイドの作者のプルリクエストは、公開プロジェクトで 268 件がマージされ、37 件がマージされずに閉じられていました。37 件のうち少なくとも 12 件は、別の変更が同じ問題を直していました。さらに 5 件は、メンテナーが自分の変更に取り込み、作者の名前を残してくれました。

つまり、「閉じられた」は必ずしも「断られた」ではありません。落ち込む前に、最後のコメントを読みましょう。

## 誰も返事をくれないとき

返事がないのは普通のことです。メンテナーには仕事も休暇もあり、順番待ちも長いのです。

1. **最初の 2 週間:** 待ちます。コンフリクトをなくし、チェックを緑に保ちます。
2. **2、3 週間後:** 短く丁寧なコメントを 1 つ。準備ができていることを伝え、足りないものがないか尋ねます。
3. **さらに 1 か月後:** もう 1 つだけ。「rebase しました。4.2 でも再現します」のように、新しい情報があれば添えます。
4. **その後:** 開いたままにして、別のことに取り組みます。維持する気がなくなったら閉じましょう。

注意を引くために同じものをもう 1 つ開いたり、個人的に連絡したりしてはいけません。そのまま使える文面が[テンプレート](../templates.md#丁寧な催促)にあります。

## 上手な閉じ方

プルリクエストが不要になったら、自分で閉じて理由を書きます。

```text
Closing this, since #940 fixed the same problem. I ran the tests from
this branch on main and they pass. Thanks!
```

日本語にすると、「#940 が同じ問題を直したので閉じます。このブランチのテストを main で実行し、通ることを確かめました。ありがとうございました」です。このコメントがあれば、メンテナーは確認の手間が省け、そのことを覚えていてくれます。

## もう一度挑戦してもよいか

何かが変わったのなら、かまいません。新しい証拠、より小さな変更、承認された issue などです。以前のプルリクエストへリンクし、何が違うかを書きましょう。はっきり断られた場合は尊重してください。同じ議論を蒸し返しても答えは変わらず、次の変更の読まれ方が変わるだけです。

この表の大半を避けるには、[やってはいけないこと](../what-not-to-do.md)を読み、[証明できる issue](02-find-issues-to-work-on.md)を選びましょう。

> 閉じられたのは変更に対する答えです。あなたに対する答えではありません。

<!-- next:start -->

前へ: [CI に対応する](08-fix-failing-ci-checks.md) · 次へ: [信頼を築く](10-build-an-open-source-reputation.md)

<!-- next:end -->
