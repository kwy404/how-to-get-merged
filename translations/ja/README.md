<!-- nav:start -->

[English](../../README.md) · [Português](../pt-BR/README.md) · [Español](../es/README.md) · **日本語** · [简体中文](../zh-CN/README.md)

<!-- nav:end -->

# プルリクエストをマージしてもらう方法

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/banner-light.svg">
  <img src="../../assets/art/banner-light.svg" alt="メインの線から分かれた枝が 4 つのチェックを通り、光とともに合流する様子" width="100%">
</picture>

**OSS でプルリクエストをマージしてもらう方法をまとめた実践ガイドです。公開リポジトリ 121 件でマージされた 268 件のプルリクエストをもとにしています。理論ではなく、コマンド、変更前後の例、レビューで実際に求められたことを紹介します。**

2026-12-21 に GitHub の検索 API で集計しました。[すべて見る](https://github.com/search?q=author%3Akwy404+is%3Apr+is%3Amerged+is%3Apublic+-user%3Akwy404+-user%3Apedrogbraz+-user%3AZeromeia22+-user%3Ahadouken-gamecenter&type=pullrequests)。

## 最初のマージまでの 7 ステップ

1. **[すでに使っているプロジェクトを選ぶ](guide/01-choose-an-open-source-project.md).** 本来の動きを知っているので、おかしいときに気づけます。
2. **[証明できる問題を 1 つ見つける](guide/02-find-issues-to-work-on.md).** 間違った結果、切れたリンク、説明はあるのに無視されるオプション。
3. **[メインブランチで再現する](guide/03-reproduce-a-bug.md).** 最小の入力、正確な出力、期待していた結果。
4. **[失敗するテストを書く](guide/04-write-a-failing-test-first.md).** 修正の前は赤、修正の後は緑。
5. **[変更はできるだけ少なくする](guide/05-keep-pull-requests-small.md).** 考えは 1 つだけ。ここでの中央値はテスト込みで 21 行です。
6. **[5 分しかない人に説明する](guide/06-write-a-pull-request-description.md).** 問題、原因、変更、証拠。
7. **[レビューに答え、マージまで付き合う](guide/07-respond-to-code-review.md).** すべてのコメントに返信し、完了と言う前にプッシュします。

役に立ったら、ほかの人にも届くように[リポジトリにスターを付けてください](https://github.com/kwy404/how-to-get-merged)。

## アイデアからマージまでの道のり

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/map-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/map-light.svg">
  <img src="../../assets/art/map-light.svg" alt="見つける、再現する、テストする、変更する、説明する、レビュー、マージという 7 つの停留所を 1 本の線で描いた道のりの地図" width="100%">
</picture>

## 目次

|  | 章 | 答える疑問 |
| --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-01-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-01-light.svg"><img src="../../assets/art/icon-01-light.svg" alt="" width="28" height="28"></picture> | [プロジェクトを選ぶ](guide/01-choose-an-open-source-project.md) | 貢献する OSS プロジェクトの選び方 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-02-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-02-light.svg"><img src="../../assets/art/icon-02-light.svg" alt="" width="28" height="28"></picture> | [本物の仕事を見つける](guide/02-find-issues-to-work-on.md) | OSS で取り組む issue の見つけ方 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-03-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-03-light.svg"><img src="../../assets/art/icon-03-light.svg" alt="" width="28" height="28"></picture> | [再現する](guide/03-reproduce-a-bug.md) | バグの再現方法: 手順を追って解説 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-04-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-04-light.svg"><img src="../../assets/art/icon-04-light.svg" alt="" width="28" height="28"></picture> | [先に失敗するテスト](guide/04-write-a-failing-test-first.md) | 失敗するテストを先に書く方法 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-05-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-05-light.svg"><img src="../../assets/art/icon-05-light.svg" alt="" width="28" height="28"></picture> | [小さく保つ](guide/05-keep-pull-requests-small.md) | プルリクエストの適切なサイズとは |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-06-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-06-light.svg"><img src="../../assets/art/icon-06-light.svg" alt="" width="28" height="28"></picture> | [プルリクエストを書く](guide/06-write-a-pull-request-description.md) | プルリクエストの説明の書き方 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-07-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-07-light.svg"><img src="../../assets/art/icon-07-light.svg" alt="" width="28" height="28"></picture> | [レビューに答える](guide/07-respond-to-code-review.md) | コードレビューへの返信の仕方 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-08-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-08-light.svg"><img src="../../assets/art/icon-08-light.svg" alt="" width="28" height="28"></picture> | [CI に対応する](guide/08-fix-failing-ci-checks.md) | CI が失敗する原因と直し方 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-09-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-09-light.svg"><img src="../../assets/art/icon-09-light.svg" alt="" width="28" height="28"></picture> | [停滞と却下](guide/09-why-was-my-pull-request-rejected.md) | プルリクエストが却下される理由と対処 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-10-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-10-light.svg"><img src="../../assets/art/icon-10-light.svg" alt="" width="28" height="28"></picture> | [信頼を築く](guide/10-build-an-open-source-reputation.md) | OSS で信頼を築く方法 |

### 手元に置く資料

- [事例集](case-studies.md): マージされたプルリクエストの実例 18 件。修正、機能、ドキュメント、テスト、型、性能について、証拠とレビューと教訓をまとめました。
- [チェックリスト](checklist.md): 1 ページで使えるプルリクエストのチェックリスト。コードを書く前、変更、証拠、説明、送った後にすることを確認できます。
- [テンプレート](templates.md): プルリクエストの説明、ドキュメントの変更、新機能、issue への立候補、催促、レビューへの返信のテンプレート集です。
- [用語集](glossary.md): LGTM、nit、PTAL、squash、rebase、CLA など、プルリクエストとコードレビューで使う言葉の意味を 1 行ずつ説明します。
- [やってはいけないこと](what-not-to-do.md): 一度に大量のプルリクエスト、ノイズ、誤字だけの量産、催促、重複。OSS 貢献でやってはいけないことと、代わりにすることを紹介します。
- [AI を使う](using-ai.md): AI を使ったプルリクエストが受け入れられる場合、開示の方法、生成されたコードを送る前に確認することをまとめました。
- [最初のマージ](first-merges.md): 7 つのステップで初めての OSS 貢献に挑戦し、最初のマージをコミュニティの一覧に追加しましょう。
- [貢献する](CONTRIBUTING.md): プルリクエストのガイドを修正、翻訳、拡張する方法。ファイルの場所、基本のルール、実行するスクリプトを説明します。

## 種類別のマージ済みプルリクエスト

| 種類 | マージ数 | 例 |
| --- | --- | --- |
| `fix` | 254 | [Tailwind CSS で小数を含むブレークポイントを並べ替える](case-studies.md#tailwind-decimals) |
| `feat` | 7 | [Vue の lint ルールに新しいオプションを追加する](case-studies.md#vue-script-setup) |
| `docs` | 4 | [papers-we-love の切れたリンク 7 件](case-studies.md#papers-links) |
| `types` | 2 | [NVIDIA stdexec に欠けていた型の宣言](case-studies.md#stdexec-deduction) |
| `test` | 1 | [Valve でビルドを壊していたテスト](case-studies.md#fossilize-tests) |

種類はタイトルの接頭辞で分けました。接頭辞がないものは変更内容を読んで分類しています。集計には perf、refactor、i18n という接頭辞が出てこないため、これらについては実例があるとは言わずに、やり方だけを説明しています。

## プロジェクト別のマージ済みプルリクエスト

| 組織 | マージ数 | リポジトリ |
| --- | --- | --- |
| [google](https://github.com/google) | 40 | [budoux](https://github.com/google/budoux/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [bumble](https://github.com/google/bumble/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [comprehensive-rust](https://github.com/google/comprehensive-rust/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [mobly](https://github.com/google/mobly/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [model-viewer](https://github.com/google/model-viewer/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [sentencepiece](https://github.com/google/sentencepiece/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [wireit](https://github.com/google/wireit/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [web-infra-dev](https://github.com/web-infra-dev) | 25 | [midscene](https://github.com/web-infra-dev/midscene/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [modern.js](https://github.com/web-infra-dev/modern.js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rsbuild](https://github.com/web-infra-dev/rsbuild/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rsdoctor](https://github.com/web-infra-dev/rsdoctor/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rslib](https://github.com/web-infra-dev/rslib/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rspress](https://github.com/web-infra-dev/rspress/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rstest](https://github.com/web-infra-dev/rstest/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [microsoft](https://github.com/microsoft) | 18 | [debugpy](https://github.com/microsoft/debugpy/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [playwright-python](https://github.com/microsoft/playwright-python/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rushstack](https://github.com/microsoft/rushstack/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [typespec](https://github.com/microsoft/typespec/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-eslint](https://github.com/microsoft/vscode-eslint/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-js-debug](https://github.com/microsoft/vscode-js-debug/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-json-languageservice](https://github.com/microsoft/vscode-json-languageservice/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-languageserver-node](https://github.com/microsoft/vscode-languageserver-node/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-python-environments](https://github.com/microsoft/vscode-python-environments/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [apple](https://github.com/apple) | 11 | [embedding-atlas](https://github.com/apple/embedding-atlas/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [pkl](https://github.com/apple/pkl/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [swift-collections](https://github.com/apple/swift-collections/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [mozilla](https://github.com/mozilla) | 11 | [pdf.js](https://github.com/mozilla/pdf.js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [pontoon](https://github.com/mozilla/pontoon/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rhino](https://github.com/mozilla/rhino/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [react](https://github.com/react) | 8 | [metro](https://github.com/react/metro/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [yoga](https://github.com/react/yoga/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [uber](https://github.com/uber) | 8 | [h3](https://github.com/uber/h3/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [h3-js](https://github.com/uber/h3-js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [h3-py](https://github.com/uber/h3-py/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [capitalone](https://github.com/capitalone) | 6 | [datacompy](https://github.com/capitalone/datacompy/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [dgadelha](https://github.com/dgadelha) | 6 | [Portugol-Webstudio](https://github.com/dgadelha/Portugol-Webstudio/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [github](https://github.com/github) | 6 | [gitignore](https://github.com/github/gitignore/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [markdown-toolbar-element](https://github.com/github/markdown-toolbar-element/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [relative-time-element](https://github.com/github/relative-time-element/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [meta](https://github.com/meta) | 6 | [hyperion](https://github.com/meta/hyperion/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [lexical](https://github.com/meta/lexical/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [prophet](https://github.com/meta/prophet/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [zstd](https://github.com/meta/zstd/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [aws](https://github.com/aws) | 5 | [aws-sdk-pandas](https://github.com/aws/aws-sdk-pandas/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [cloudflare](https://github.com/cloudflare) | 5 | [chanfana](https://github.com/cloudflare/chanfana/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [Netflix](https://github.com/Netflix) | 4 | [spectator-py](https://github.com/Netflix/spectator-py/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [nextlevelbuilder](https://github.com/nextlevelbuilder) | 4 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [vuejs](https://github.com/vuejs) | 4 | [core](https://github.com/vuejs/core/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [eslint-plugin-vue](https://github.com/vuejs/eslint-plugin-vue/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [router](https://github.com/vuejs/router/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vitepress](https://github.com/vuejs/vitepress/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |

4 件以上の組織だけを載せています。残りの 64 組織は上のリンクから確認できます。

## よくある質問

### 最初のプルリクエストをマージしてもらうには?

使っているプロジェクトを選び、再現できる小さな問題を 1 つ見つけます。変更がないと失敗するテストを加え、問題と原因を説明に書きます。あとはレビューに答えるだけです。上の 7 つのステップが道のりのすべてです。

### プルリクエストがマージされるまで、どのくらいかかりますか?

かなり幅があります。ここで数えた 268 件のうち、100 件は 1 日以内、186 件は 1 週間以内にマージされ、26 件は 30 日以上かかりました。2 週間返事がないのは普通です。

### OSS に貢献するには専門家でないといけませんか?

いいえ。一度に 1 つのことを証明できれば十分です。事例の多くは 30 行未満の変更で、そのうち 3 件はドキュメントだけの変更です。

### なぜ誰もプルリクエストをレビューしてくれないのですか?

多くの場合、理由はコードではなく、メンテナーが抱える順番待ちの長さです。チェックを緑に保ち、コンフリクトを解消し、2、3 週間たったら丁寧なコメントを 1 つ送りましょう。

### バグを直さなくても貢献できますか?

できます。ドキュメント、テスト、型、翻訳、すでに議論された機能、古い報告の再現も立派な貢献です。事例集にはそのいくつかの例があります。

### このガイドを読めば必ずマージされますか?

いいえ。決めるのはメンテナーです。作者のプルリクエストも 37 件はマージされずに閉じられました。このガイドは、自分の側にある原因を取り除くためのものです。

## 貢献する

間違いを見つけた方、最初のマージができた方は、[貢献の方法](CONTRIBUTING.md)を読んで[最初のマージの一覧](first-merges.md)に 1 行追加してください。安心して送れる最初のプルリクエストになります。

## ライセンス

文章は [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja) です。使う、翻訳する、教材にするのは自由です。元のページへのリンクを付けてください。

<!-- next:start -->

次へ: [プロジェクトを選ぶ](guide/01-choose-an-open-source-project.md)

<!-- next:end -->
