<!-- nav:start -->

[English](../../../guide/09-why-was-my-pull-request-rejected.md) · [Português](../../pt-BR/guide/09-why-was-my-pull-request-rejected.md) · [Español](../../es/guide/09-why-was-my-pull-request-rejected.md) · [日本語](../../ja/guide/09-why-was-my-pull-request-rejected.md) · **简体中文**

<!-- nav:end -->

# 为什么我的 pull request 被拒绝？

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-09-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-09-light.svg">
  <img src="../../../assets/art/chapter-09-light.svg" alt="一条分支停了下来，另一条绕过去并汇入主线" width="100%">
</picture>

<!-- art:end -->

大多数 pull request 被关闭的原因并不是代码质量：别人先修好了，项目要求先有 issue 再写代码，或者那个行为是有意为之。阅读关闭时的评论，在表中找到你的情况，再判断这份工作能不能挽救。

## 常见原因与应对方法

| 原因 | 表现 | 怎么做 |
| --- | --- | --- |
| 已经修好 | "Superseded by #123" | 确认那个修复覆盖了你的情况，道谢，然后继续前进 |
| 没有先开 issue | "Please open an issue before a pull request" | 附上你的复现示例开一个 issue，并链接你的分支 |
| 有意为之的行为 | "This is not a valid use case" | 询问能否在文档中说明 |
| 位置不对 | "This should be fixed in the parser" | 主动提出在那里重做 |
| 范围太窄 | "One place out of many" | 开一个 issue，列出所有相关位置 |
| 太大或混杂 | "Can you split this?" | 先提交最小且有用的部分 |
| 生成的文件或第三方文件 | "This file is overwritten" | 找到该文件的来源 |
| 超出范围 | "We do not want to maintain this" | 发布成插件，或者保留自己的 fork |
| 没有回应 | 被处理陈旧内容的机器人关闭 | 见下文 |

## 每个人都会遇到

截至 2026-12-21，本指南作者在公开项目中有 268 个 pull request 被合并，37 个未合并就被关闭。这 37 个中，至少有 12 个是因为另一个改动已经修好了同样的问题。另有 5 个被维护者纳入了自己的改动，并保留了作者的署名。

所以，“关闭”并不总是等于“拒绝”。在难过之前，先读读最后一条评论。

## 没有人回应时怎么办

沉默是正常的。维护者有工作，有假期，还排着长长的队。

1. **前两周：** 等待。保持分支没有冲突，检查全绿。
2. **两三周后：** 发一条简短礼貌的评论，说明已经准备好，并询问是否还缺什么。
3. **再过一个月：** 再发一条，如果有新信息就附上，例如“已 rebase，在 4.2 上仍可复现”。
4. **在那之后：** 让它开着，去做别的事。如果你不想再维护它，就关掉。

不要为了引起注意再开一个相同的，也不要私下联系别人。可以复制的文字在[模板](../templates.md#礼貌的跟进)里。

## 如何好好地关闭它

如果你的 pull request 已经没有必要，就自己关闭并说明原因：

```text
Closing this, since #940 fixed the same problem. I ran the tests from
this branch on main and they pass. Thanks!
```

意思是：关闭这个 pull request，因为 #940 已经修好了同样的问题。我在 main 上运行了这个分支的测试，全部通过。谢谢！这样一条评论能省去维护者核实的时间，他们也会记住。

## 可以再试一次吗？

可以，前提是情况有了变化：新的证据、更小的版本、已被认可的 issue。链接旧的 pull request，并说明有什么不同。如果对方明确拒绝，就尊重它。重提同样的讨论不会改变答案，只会改变别人看待你下一个 pull request 的方式。

想避开表中的大部分情况，请阅读[不该做的事](../what-not-to-do.md)，并选择[你能证明的 issue](02-find-issues-to-work-on.md)。

> 关闭是对一项改动的答复，不是对你的答复。

<!-- next:start -->

上一篇: [处理 CI](08-fix-failing-ci-checks.md) · 下一篇: [建立声誉](10-build-an-open-source-reputation.md)

<!-- next:end -->
