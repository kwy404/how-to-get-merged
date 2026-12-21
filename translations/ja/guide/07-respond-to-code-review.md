<!-- nav:start -->

[English](../../../guide/07-respond-to-code-review.md) · [Português](../../pt-BR/guide/07-respond-to-code-review.md) · [Español](../../es/guide/07-respond-to-code-review.md) · **日本語** · [简体中文](../../zh-CN/guide/07-respond-to-code-review.md)

<!-- nav:end -->

# コードレビューへの返信の仕方

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-07-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-07-light.svg">
  <img src="../../../assets/art/chapter-07-light.svg" alt="間を通る線でつながった 2 つの吹き出し" width="100%">
</picture>

<!-- art:end -->

すべてのコメントに返信しましょう。変更したならそのコミットを示し、変更しないなら理由を書きます。落ち着いて、一度にまとめて対応し、直したと返信する前に修正をプッシュしてください。

## うまくいく返信

何を、どこで変え、どう確かめたかを書きます。

```text
Done in df52345: components inside <script setup> are now ignored,
with a test for the case you mentioned. The test fails without the change.
```

これは [eslint-plugin-vue でマージされた機能](../case-studies.md#vue-script-setup)での実際の返信に近いものです。日本語にすると、「df52345 で対応しました。`<script setup>` の中のコンポーネントは無視されます。指摘いただいた場合のテストも加え、変更がないと失敗します」。レビュアーは数秒で確かめられます。

レビュアーの手間を増やす返信もあります。

- 「対応しました」。どこで?
- 「手元では動きます」。何を実行した?
- 返事のないまま、新しいコミットが 10 個プッシュされる

## 指摘が正しいとき

お礼は 1 回、直して、変更のほかの部分にも同じ問題がないか探します。「X のテストを追加してください」と言われたら、X に似たものがほかにないかを考えましょう。

レビューで、予定より多くのことを求められる場合もあります。[uber/h3-js の修正](https://github.com/uber/h3-js/pull/239)では、レビュアーが承認したうえで、ほかの 5 つの関数にも同じ保護が必要ではないかと尋ねました。実際に必要で、同じプルリクエストですべて対応しました。

## 同意できないとき

量ではなく証拠を示しましょう。テスト、仕様へのリンク、プログラムの出力などです。そのうえで選択肢を出します。

```text
I kept it as an option because the default would start reporting
errors in existing projects. If you prefer it on by default I can
change it. Which one do you want?
```

日本語にすると、「既定にすると既存のプロジェクトでエラーが出始めるため、オプションのままにしました。既定で有効にするほうがよければ変更します。どちらにしますか?」です。

プロジェクトは、あなたが去った後にそのコードを維持する人たちのものです。話を聞いたうえで別の方法を選ぶなら、その方法に従いましょう。

## レビュアー同士の意見が違うとき

黙って片方を選んではいけません。両方の案を 2 行でまとめ、どちらでも対応できると伝えて尋ねましょう。[sony/nmos-cpp の変更](../case-studies.md#nmos-logging)では、ログのレベルについて 2 人の意見が分かれました。作者は両方の案を示し、2 人が決めたほうを実装しました。

## 設計そのものを問われたとき

つらいものですが、最も役に立つコメントであることが多いです。[vscode-languageserver-node の機能](../case-studies.md#lsp-message-hooks)では、レビューの終盤に、フックを同期にできないかとメンテナーが尋ねました。作者が変更すると、順番を管理していた一連のコードが不要になりました。

## git でレビューを進める

```bash
git fetch upstream
git merge upstream/main     # プロジェクトが求めるなら rebase
git push                    # 追いやすい小さなコミットで
```

- そのままで正しい提案はボタンで取り込み、その後 pull します。
- 求められない限り、レビューの途中で force push をしません。
- スレッドを解決済みにするのは、プロジェクトが作者に任せている場合だけです。
- 動きが変わったら説明も更新します。コミットメッセージになることがあります。

## 自動レビュー

レビュー用のボットを動かしているプロジェクトは多くあります。ボットは、注意深い初対面の人だと考えましょう。正しいことも、間違っていることもあります。コードを動かして確かめ、正しければ直します。間違っていれば理由を 1 行で書きます。後で人が読むからです。

チェックが赤くなったら、[CI が失敗する原因](08-fix-failing-ci-checks.md)を見てください。

> レビューは採点ではありません。仕事の後半です。

<!-- next:start -->

前へ: [プルリクエストを書く](06-write-a-pull-request-description.md) · 次へ: [CI に対応する](08-fix-failing-ci-checks.md)

<!-- next:end -->
