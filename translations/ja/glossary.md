<!-- nav:start -->

[English](../../glossary.md) · [Português](../pt-BR/glossary.md) · [Español](../es/glossary.md) · **日本語** · [简体中文](../zh-CN/glossary.md)

<!-- nav:end -->

# OSS 用語集: LGTM、nit、rebase とは

LGTM は「looks good to me」の略で、「良いと思います」という意味です。レビュアーが変更を承認するときに使います。nit は、マージを止めるほどではない細かい指摘のことです。このページでは、プルリクエストで出会う言葉を説明します。

## レビューの言葉

| 言葉 | 意味 |
| --- | --- |
| LGTM | Looks good to me。良いと思います、という承認 |
| nit | 細かい指摘。たいてい対応は任意 |
| PTAL | Please take another look。もう一度見てください |
| WIP | Work in progress。作業中で、まだレビューの準備ができていない |
| blocking | マージの前に必ず解決すべきこと |
| follow up | 後で出す別のプルリクエスト |
| out of scope | 良し悪しに関係なく、この変更の範囲ではない |
| bikeshedding | 重要でないことについての長い議論 |
| superseded | ほかの変更によって不要になった |
| drive by | その場限りの人による貢献 |

## git と GitHub の言葉

| 言葉 | 意味 |
| --- | --- |
| fork | リポジトリの自分用のコピー |
| upstream | フォークのもとになったリポジトリ |
| branch | 独立した作業の流れ |
| draft | 開いてはいるが、まだ準備中のプルリクエスト |
| rebase | 自分のコミットを最新の main の上に載せ直すこと |
| squash | マージのときに、すべてのコミットを 1 つにまとめること |
| force push | リモートにあるブランチの履歴を置き換えること |
| conflict | 2 つの変更が同じ行に触れている状態 |
| merge queue | 承認された変更を 1 つずつテストする順番待ち |

## プロジェクトの言葉

| 言葉 | 意味 |
| --- | --- |
| maintainer | 何をマージするかを決める人 |
| triage | 新しい issue の仕分け。本物、重複、情報不足など |
| good first issue | 新しい貢献者に向いていると印が付いた課題 |
| CI | 継続的インテグレーション。自動で動くチェック |
| flaky test | 変更と関係なく、ときどき失敗するテスト |
| regression | 以前は動いていたものが動かなくなること |
| changelog | 版ごとの変更の一覧 |
| changeset | changelog のために変更を説明する小さなファイル |
| CLA | 貢献者ライセンス契約。署名は 1 回 |
| DCO | 開発者による原作証明。各コミットの `Signed-off-by` の行 |
| semver | 更新で壊れる可能性があるかを示す版番号の付け方 |
| backport | 修正を古い版にも取り込むこと |

実際の使われ方は[事例集](case-studies.md)で見られます。[レビューへの返信の仕方](guide/07-respond-to-code-review.md)も参考にしてください。

> PTAL の意味を生まれつき知っている人はいません。聞きましょう。

<!-- next:start -->

前へ: [テンプレート](templates.md) · 次へ: [やってはいけないこと](what-not-to-do.md)

<!-- next:end -->
