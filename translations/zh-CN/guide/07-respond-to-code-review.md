<!-- nav:start -->

[English](../../../guide/07-respond-to-code-review.md) · [Português](../../pt-BR/guide/07-respond-to-code-review.md) · [Español](../../es/guide/07-respond-to-code-review.md) · [日本語](../../ja/guide/07-respond-to-code-review.md) · **简体中文**

<!-- nav:end -->

# 如何回复代码审查意见

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-07-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-07-light.svg">
  <img src="../../../assets/art/chapter-07-light.svg" alt="两个对话气泡，由一条从中间穿过的线相连" width="100%">
</picture>

<!-- art:end -->

回复每一条意见：要么给出改动和对应的提交，要么说明不改的理由。保持冷静，一轮处理完，并且先推送修复，再回复说已经修好。

## 有效的回复

说明你做了什么、在哪里做的、如何验证的。

```text
Done in df52345: components inside <script setup> are now ignored,
with a test for the case you mentioned. The test fails without the change.
```

这与 [eslint-plugin-vue 中一个已合并功能](../case-studies.md#vue-script-setup)里的真实回复很接近。意思是：已在 df52345 中完成，`<script setup>` 内部的组件现在会被忽略，并为你提到的情况加了测试，没有这个改动测试就会失败。审查者几秒钟就能核实。

会给审查者增加负担的回复：

- “已改。”改在哪里？
- “我这里没问题。”你运行了什么？
- 一声不吭，然后推送十个新提交

## 当审查者说得对时

道一次谢，改好，然后在其余改动中找找有没有同样的问题。如果意见是“为 X 加一个测试”，就想想还有什么与 X 类似。

审查提出的要求也可能超出你的计划。在 [uber/h3-js 的一个修复](https://github.com/uber/h3-js/pull/239)中，审查者批准的同时，询问另外五个函数是否需要同样的保护。确实需要，于是同一个 pull request 把它们都覆盖了。

## 当你不同意时

拿出证据，而不是长篇大论：一个测试、一个规范链接、程序的输出。然后给出选择。

```text
I kept it as an option because the default would start reporting
errors in existing projects. If you prefer it on by default I can
change it. Which one do you want?
```

意思是：我把它做成了选项，因为如果默认开启，现有项目会开始报错。如果你更希望默认开启，我可以改。你想要哪一种？

项目属于那些在你离开之后继续维护你代码的人。如果他们听完你的理由仍然倾向另一种做法，就按他们的来。

## 当两位审查者意见不一致时

不要默默选边。用两行总结两种方案，说明你都可以做，然后询问。在 [sony/nmos-cpp 的一个改动](../case-studies.md#nmos-logging)中，两位审查者对日志级别看法不同。作者给出了两种方案，并实现了他们最终选定的那一种。

## 当设计本身受到质疑时

这让人难受，却往往是你能收到的最有用的意见。在 [vscode-languageserver-node 的一个功能](../case-studies.md#lsp-message-hooks)中，维护者在审查后期询问钩子能否改成同步。作者改了之后，一整套处理顺序的代码都不再需要了。

## 在 git 中配合审查

```bash
git fetch upstream
git merge upstream/main     # 如果项目要求，则用 rebase
git push                    # 小提交，便于跟进
```

- 完全正确的建议可以直接用按钮接受，然后再 pull。
- 除非对方要求，不要在审查过程中 force push。
- 只有当项目允许作者这样做时，才把讨论标记为已解决。
- 行为变化时更新描述，它可能会成为提交信息。

## 自动审查

许多项目会运行审查机器人。把机器人当成一个细心的陌生人：有时对，有时不对。通过运行代码来核实它的说法。对的就改，不对的就用一行说明原因，因为之后会有人读到。

检查变红时，请看[CI 为什么会失败](08-fix-failing-ci-checks.md)。

> 审查不是打分，它是这项工作的后半段。

<!-- next:start -->

上一篇: [撰写 pull request](06-write-a-pull-request-description.md) · 下一篇: [处理 CI](08-fix-failing-ci-checks.md)

<!-- next:end -->
