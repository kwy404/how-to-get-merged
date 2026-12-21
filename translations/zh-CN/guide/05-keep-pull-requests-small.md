<!-- nav:start -->

[English](../../../guide/05-keep-pull-requests-small.md) · [Português](../../pt-BR/guide/05-keep-pull-requests-small.md) · [Español](../../es/guide/05-keep-pull-requests-small.md) · [日本語](../../ja/guide/05-keep-pull-requests-small.md) · **简体中文**

<!-- nav:end -->

# Pull request 应该多大？

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-05-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-05-light.svg">
  <img src="../../../assets/art/chapter-05-light.svg" alt="一个大方块被分成小块，其中一块正向前移动" width="100%">
</picture>

<!-- art:end -->

一个 pull request 应该只包含一项改动，让审查者一次就能看懂。在这里统计的 268 个已合并 pull request 中，规模的中位数是 2 个文件、21 行改动，包含测试，其中 214 个改动不超过 50 行。

小不是一条关于数字的规则，它的意思是只有一个想法。

## 一个 pull request，一个理由

试着用一句话描述改动，不要用“并且”。

- “把小数断点按数值排序。”很好。
- “把小数断点按数值排序，并且重命名辅助函数，并且更新 linter。”这是三个 pull request。

途中发现第二个问题时，把它记下来，先不要动。如果重要，就在描述里提一句。[papers-we-love 中一个文档修复](../case-studies.md#papers-links)的作者列出了两个没有处理的失效链接，审查者也同意放到另一个改动里。

## 去掉不属于这里的东西

在别人看之前，先读一遍自己的 diff：

```bash
git diff upstream/main --stat
git diff upstream/main
```

留意这些：

- 编辑器自动重新格式化的文件
- 没有新增依赖却发生变化的锁文件
- 调试输出和注释掉的代码
- 本来就没问题却被改名的变量

要把某个文件恢复原状：

```bash
git restore --source upstream/main -- package-lock.json
```

**修改前：** 14 个文件、380 行，修复藏在 `utils.ts` 的某个地方。

**修改后：** 2 个文件、21 行。修复只有一行，其余都是测试。

## 当改动不得不很大时

有些功能需要几百行。`vscode-languageserver-node` 中两个已合并的功能分别新增了 [564 行](../case-studies.md#lsp-async-options)和 [675 行](../case-studies.md#lsp-message-hooks)，大部分是测试。它们之所以能被审查，是因为：

- 有一个开着的 issue，想法已经讨论过
- 不使用该功能时，原有行为完全不变
- 描述中有设计说明，而不只是文件列表
- 设计说明里的每一项承诺都有测试

能拆就拆：先提交不改变任何行为的 refactor，再提交行为改动。在第一个里说明后面还有第二个。

## 提交记录：整洁即可，不必折磨自己

看看项目用什么方式合并。如果用 squash，你的提交历史不会保留，只有标题和描述重要。如果保留提交，就给每个提交写清楚的信息。

审查开始之后，最好追加提交，而不是改写历史，这样审查者能看到上次之后改了什么。只有项目要求时才 squash。

下一步：[撰写描述](06-write-a-pull-request-description.md)。

> 你没有改的每一行，都是没有人需要审查的一行。

<!-- next:start -->

上一篇: [先失败的测试](04-write-a-failing-test-first.md) · 下一篇: [撰写 pull request](06-write-a-pull-request-description.md)

<!-- next:end -->
