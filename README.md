<!-- nav:start -->

**English** · [Português](translations/pt-BR/README.md) · [Español](translations/es/README.md) · [日本語](translations/ja/README.md) · [简体中文](translations/zh-CN/README.md)

<!-- nav:end -->

# How to get a pull request merged

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/art/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/art/banner-light.svg">
  <img src="assets/art/banner-light.svg" alt="A branch leaves the main line, passes four checks and merges back with a glow" width="100%">
</picture>

**A practical guide on how to get a pull request merged in open source, built from 268 merged pull requests in 121 public repositories. No theory: commands, before and after examples, and what reviewers really asked.**

Counted on 2026-12-21 through the GitHub search API. [See them all](https://github.com/search?q=author%3Akwy404+is%3Apr+is%3Amerged+is%3Apublic+-user%3Akwy404+-user%3Apedrogbraz+-user%3AZeromeia22+-user%3Ahadouken-gamecenter&type=pullrequests).

## Your first merge in 7 steps

1. **[Choose a project you already use](guide/01-choose-an-open-source-project.md).** You know what it should do, and you will notice when it does not.
2. **[Find one problem you can prove](guide/02-find-issues-to-work-on.md).** A wrong result, a dead link, an option that is documented and ignored.
3. **[Reproduce it on the main branch](guide/03-reproduce-a-bug.md).** The smallest input, the exact output, and what you expected.
4. **[Write a test that fails](guide/04-write-a-failing-test-first.md).** Red before the fix, green after it.
5. **[Change as little as possible](guide/05-keep-pull-requests-small.md).** One idea. The median here is 21 lines, tests included.
6. **[Explain it to someone with five minutes](guide/06-write-a-pull-request-description.md).** Problem, cause, change, proof.
7. **[Answer the review and stay until the merge](guide/07-respond-to-code-review.md).** Reply to every comment and push before you say it is done.

If this helps you, [star the repository](https://github.com/kwy404/how-to-get-merged) so other people find it.

## The path from idea to merge

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/art/map-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/art/map-light.svg">
  <img src="assets/art/map-light.svg" alt="Map of the path: find, reproduce, test, change, describe, review and merge, drawn as one line with seven stops" width="100%">
</picture>

## Table of contents

|  | Chapter | The question it answers |
| --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-01-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-01-light.svg"><img src="assets/art/icon-01-light.svg" alt="" width="28" height="28"></picture> | [Choosing a project](guide/01-choose-an-open-source-project.md) | How to choose an open source project to contribute to |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-02-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-02-light.svg"><img src="assets/art/icon-02-light.svg" alt="" width="28" height="28"></picture> | [Finding real work](guide/02-find-issues-to-work-on.md) | How to find open source issues to work on |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-03-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-03-light.svg"><img src="assets/art/icon-03-light.svg" alt="" width="28" height="28"></picture> | [Reproducing it](guide/03-reproduce-a-bug.md) | How to reproduce a bug, step by step |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-04-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-04-light.svg"><img src="assets/art/icon-04-light.svg" alt="" width="28" height="28"></picture> | [A test that fails first](guide/04-write-a-failing-test-first.md) | How to write a failing test first |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-05-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-05-light.svg"><img src="assets/art/icon-05-light.svg" alt="" width="28" height="28"></picture> | [Keeping it small](guide/05-keep-pull-requests-small.md) | How big should a pull request be? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-06-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-06-light.svg"><img src="assets/art/icon-06-light.svg" alt="" width="28" height="28"></picture> | [Writing the pull request](guide/06-write-a-pull-request-description.md) | How to write a pull request description |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-07-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-07-light.svg"><img src="assets/art/icon-07-light.svg" alt="" width="28" height="28"></picture> | [Answering review](guide/07-respond-to-code-review.md) | How to respond to code review comments |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-08-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-08-light.svg"><img src="assets/art/icon-08-light.svg" alt="" width="28" height="28"></picture> | [Dealing with CI](guide/08-fix-failing-ci-checks.md) | Why are my CI checks failing? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-09-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-09-light.svg"><img src="assets/art/icon-09-light.svg" alt="" width="28" height="28"></picture> | [Stalled or rejected](guide/09-why-was-my-pull-request-rejected.md) | Why was my pull request rejected? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="assets/art/icon-10-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/art/icon-10-light.svg"><img src="assets/art/icon-10-light.svg" alt="" width="28" height="28"></picture> | [Building a reputation](guide/10-build-an-open-source-reputation.md) | How to build an open source reputation |

### Take with you

- [Case studies](case-studies.md): 18 examples of merged pull requests: fixes, features, docs, tests, types and performance, with the proof, the review and the lesson.
- [Checklist](checklist.md): A one page pull request checklist: before the code, the change, the proof, the description and what to do after opening it.
- [Templates](templates.md): Copy ready templates: pull request description, docs change, new feature, asking for an issue, follow up and review replies.
- [Glossary](glossary.md): What LGTM, nit, PTAL, squash, rebase, CLA and other words in pull requests and code reviews mean, in one line each.
- [What not to do](what-not-to-do.md): What not to do in open source: too many pull requests at once, noise, typo farming, pings and duplicates, and what to do instead.
- [Using AI](using-ai.md): When AI assisted pull requests are accepted, how to disclose them, and what to check before you send any generated line.
- [First merges](first-merges.md): Make your first open source contribution with a seven step challenge, then add your first merge to the community list.
- [Contribute](CONTRIBUTING.md): How to fix, translate or extend this guide on pull requests: where the files are, the ground rules and the scripts to run.

## Merged pull requests by type

| Type | Merged | Example |
| --- | --- | --- |
| `fix` | 254 | [Sorting breakpoints with decimals in Tailwind CSS](case-studies.md#tailwind-decimals) |
| `feat` | 7 | [A new option for a Vue lint rule](case-studies.md#vue-script-setup) |
| `docs` | 4 | [Seven dead links in papers-we-love](case-studies.md#papers-links) |
| `types` | 2 | [A missing type declaration in NVIDIA stdexec](case-studies.md#stdexec-deduction) |
| `test` | 1 | [Tests that broke the build at Valve](case-studies.md#fossilize-tests) |

The type is the prefix used in the title. Titles without a prefix were classified by reading the change. No perf, refactor or i18n label appears in the count, so the guide explains how to do those without claiming an example.

## Merged pull requests by project

| Organization | Merged | Repositories |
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

Organizations with four or more. The other 64 are in the link above.

## Questions people ask

### How do I get my first pull request merged?

Choose a project you use, find one small problem you can reproduce, add a test that fails without your change, and explain the problem and the cause in the description. Then answer the review. The seven steps above are the whole path.

### How long does it take for a pull request to be merged?

It varies a lot. Of the 268 merged pull requests counted here, 100 were merged in less than a day, 186 in less than a week, and 26 took more than 30 days. Waiting two weeks without an answer is normal.

### Do I need to be an expert to contribute to open source?

No. You need to prove one thing at a time. Many merged changes in the case studies are under 30 lines, and three of them only touch documentation.

### Why is nobody reviewing my pull request?

Usually because maintainers have a long queue, not because of your code. Keep the checks green, resolve conflicts, and send one polite comment after two or three weeks.

### Can I contribute without fixing bugs?

Yes. Documentation, tests, types, translations, features that were already discussed and reproducing old reports all count. The case studies include examples of several of these.

### Does this guide guarantee that my pull request will be merged?

No. The decision belongs to the maintainers, and 37 pull requests by the author were closed without a merge. The guide removes the reasons that depend on you.

## Contribute

Found a mistake, or got your first merge? Read [how to contribute](CONTRIBUTING.md) and add your line to the [first merges list](first-merges.md). That is a safe first pull request.

## License

Text under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Use it, translate it, teach with it, and link back.

<!-- next:start -->

Next: [Choosing a project](guide/01-choose-an-open-source-project.md)

<!-- next:end -->
