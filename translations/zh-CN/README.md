<!-- nav:start -->

[English](../../README.md) · [Português](../pt-BR/README.md) · [Español](../es/README.md) · [日本語](../ja/README.md) · **简体中文**

<!-- nav:end -->

# 如何让 pull request 被合并

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/banner-light.svg">
  <img src="../../assets/art/banner-light.svg" alt="一条分支离开主线，通过四项检查，带着光芒重新合并" width="100%">
</picture>

**一份关于如何让 pull request 在开源项目中被合并的实用指南，基于 121 个公开仓库中 268 个已合并的 pull request。不讲空话：只有命令、修改前后的示例，以及审查者真正提出的要求。**

数据于 2026-12-21 通过 GitHub 搜索 API 统计。[查看全部](https://github.com/search?q=author%3Akwy404+is%3Apr+is%3Amerged+is%3Apublic+-user%3Akwy404+-user%3Apedrogbraz+-user%3AZeromeia22+-user%3Ahadouken-gamecenter&type=pullrequests)。

## 七步完成你的首次合并

1. **[选择一个你已经在用的项目](guide/01-choose-an-open-source-project.md).** 你知道它应该怎样工作，出问题时你也会注意到。
2. **[找到一个你能证明的问题](guide/02-find-issues-to-work-on.md).** 错误的结果、失效的链接、写进文档却被忽略的选项。
3. **[在主分支上复现它](guide/03-reproduce-a-bug.md).** 最小的输入、准确的输出，以及你期望的结果。
4. **[写一个会失败的测试](guide/04-write-a-failing-test-first.md).** 修复前是红色，修复后是绿色。
5. **[改动尽可能少](guide/05-keep-pull-requests-small.md).** 只做一件事。这里的中位数是 21 行，包含测试。
6. **[向只有五分钟的人解释清楚](guide/06-write-a-pull-request-description.md).** 问题、原因、改动、证据。
7. **[回应审查，一直跟到合并](guide/07-respond-to-code-review.md).** 回复每一条意见，先推送，再说已经完成。

如果这份指南对你有帮助，请[给仓库点星](https://github.com/kwy404/how-to-get-merged)，让更多人看到它。

## 从想法到合并的路线

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/map-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/map-light.svg">
  <img src="../../assets/art/map-light.svg" alt="路线图：寻找、复现、测试、修改、描述、审查、合并，画成一条有七个站点的线" width="100%">
</picture>

## 目录

|  | 章节 | 它回答的问题 |
| --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-01-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-01-light.svg"><img src="../../assets/art/icon-01-light.svg" alt="" width="28" height="28"></picture> | [选择项目](guide/01-choose-an-open-source-project.md) | 如何选择适合贡献的开源项目 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-02-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-02-light.svg"><img src="../../assets/art/icon-02-light.svg" alt="" width="28" height="28"></picture> | [找到真正的工作](guide/02-find-issues-to-work-on.md) | 如何找到可以参与的开源 issue |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-03-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-03-light.svg"><img src="../../assets/art/icon-03-light.svg" alt="" width="28" height="28"></picture> | [复现问题](guide/03-reproduce-a-bug.md) | 如何复现 bug：分步讲解 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-04-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-04-light.svg"><img src="../../assets/art/icon-04-light.svg" alt="" width="28" height="28"></picture> | [先失败的测试](guide/04-write-a-failing-test-first.md) | 如何先写一个失败的测试 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-05-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-05-light.svg"><img src="../../assets/art/icon-05-light.svg" alt="" width="28" height="28"></picture> | [保持小巧](guide/05-keep-pull-requests-small.md) | Pull request 应该多大？ |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-06-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-06-light.svg"><img src="../../assets/art/icon-06-light.svg" alt="" width="28" height="28"></picture> | [撰写 pull request](guide/06-write-a-pull-request-description.md) | 如何写 pull request 描述 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-07-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-07-light.svg"><img src="../../assets/art/icon-07-light.svg" alt="" width="28" height="28"></picture> | [回应审查](guide/07-respond-to-code-review.md) | 如何回复代码审查意见 |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-08-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-08-light.svg"><img src="../../assets/art/icon-08-light.svg" alt="" width="28" height="28"></picture> | [处理 CI](guide/08-fix-failing-ci-checks.md) | CI 检查失败怎么办？ |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-09-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-09-light.svg"><img src="../../assets/art/icon-09-light.svg" alt="" width="28" height="28"></picture> | [停滞或被拒](guide/09-why-was-my-pull-request-rejected.md) | 为什么我的 pull request 被拒绝？ |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-10-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-10-light.svg"><img src="../../assets/art/icon-10-light.svg" alt="" width="28" height="28"></picture> | [建立声誉](guide/10-build-an-open-source-reputation.md) | 如何在开源社区建立声誉 |

### 随手可用

- [案例研究](case-studies.md): 18 个已合并的 pull request 示例，涵盖修复、功能、文档、测试、类型和性能，附证据、审查过程和经验。
- [检查清单](checklist.md): 一页纸的 pull request 检查清单：写代码之前、改动、证据、描述，以及提交之后要做的事。
- [模板](templates.md): 可直接复制的模板：pull request 描述、文档改动、新功能、认领 issue、礼貌跟进和回复审查意见。
- [术语表](glossary.md): LGTM、nit、PTAL、squash、rebase、CLA 等 pull request 和代码审查常用词的含义，每个词用一行讲清楚。
- [不该做的事](what-not-to-do.md): 开源贡献中不该做的事：一次提交太多 pull request、制造噪音、刷错别字、频繁催促和重复劳动，以及更好的做法。
- [使用 AI](using-ai.md): 哪些情况下项目接受借助 AI 完成的 pull request，如何说明，以及在提交任何生成的代码之前要检查什么。
- [首次合并](first-merges.md): 通过七步挑战完成你的第一次开源贡献，然后把你的首次合并添加到社区列表。
- [参与贡献](CONTRIBUTING.md): 如何修正、翻译或扩充这份关于 pull request 的指南：文件在哪里、基本规则，以及需要运行的脚本。

## 按类型统计已合并的 pull request

| 类型 | 已合并 | 示例 |
| --- | --- | --- |
| `fix` | 254 | [在 Tailwind CSS 中对带小数的断点排序](case-studies.md#tailwind-decimals) |
| `feat` | 7 | [为一条 Vue lint 规则增加新选项](case-studies.md#vue-script-setup) |
| `docs` | 4 | [papers-we-love 中的七个失效链接](case-studies.md#papers-links) |
| `types` | 2 | [NVIDIA stdexec 缺少的一个类型声明](case-studies.md#stdexec-deduction) |
| `test` | 1 | [在 Valve 的项目中导致构建失败的测试](case-studies.md#fossilize-tests) |

类型取自标题中使用的前缀，没有前缀的标题则根据改动内容归类。统计中没有出现 perf、refactor 或 i18n 前缀，因此本指南只讲解这几类贡献的做法，不声称有对应的实例。

## 按项目统计已合并的 pull request

| 组织 | 已合并 | 仓库 |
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

这里只列出有四个及以上的组织，其余 64 个可以在上面的链接中查看。

## 常见问题

### 怎样才能让我的第一个 pull request 被合并？

选择一个你在用的项目，找到一个能复现的小问题，添加一个没有你的改动就会失败的测试，并在描述中说明问题和原因，然后回应审查。上面的七个步骤就是完整的路线。

### Pull request 要多久才会被合并？

差别很大。在这里统计的 268 个已合并 pull request 中，100 个在一天之内合并，186 个在一周之内合并，26 个用了 30 天以上。两周没有回复是正常的。

### 参与开源贡献需要是专家吗？

不需要。你只需要一次证明一件事。案例中有许多改动不到 30 行，其中三个只涉及文档。

### 为什么没有人审查我的 pull request？

通常是因为维护者手上排着很长的队，而不是因为你的代码。保持检查通过，解决冲突，两三周后发一条礼貌的评论。

### 不修 bug 也能做贡献吗？

可以。文档、测试、类型、翻译、已经讨论过的功能，以及复现旧报告，都算贡献。案例研究中有其中几类的例子。

### 这份指南能保证我的 pull request 被合并吗？

不能。决定权在维护者手里，作者自己也有 37 个 pull request 未合并就被关闭。这份指南帮你排除的，是那些取决于你自己的原因。

## 参与贡献

发现了错误，或者完成了首次合并？请阅读[贡献指南](CONTRIBUTING.md)，并在[首次合并列表](first-merges.md)中加上你的一行。这是一个很稳妥的首个 pull request。

## 许可

文字采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans) 许可。你可以使用、翻译或用于教学，只需附上原文链接。

<!-- next:start -->

下一篇: [选择项目](guide/01-choose-an-open-source-project.md)

<!-- next:end -->
