<!-- nav:start -->

[English](../../../guide/02-find-issues-to-work-on.md) · [Português](../../pt-BR/guide/02-find-issues-to-work-on.md) · [Español](../../es/guide/02-find-issues-to-work-on.md) · [日本語](../../ja/guide/02-find-issues-to-work-on.md) · **简体中文**

<!-- nav:end -->

# 如何找到可以参与的开源 issue

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-02-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-02-light.svg">
  <img src="../../../assets/art/chapter-02-light.svg" alt="雷达扫描，在许多点中找到一个亮点" width="100%">
</picture>

<!-- art:end -->

最值得参与的 issue，是你今天就能复现的那些：你自己遇到的 bug、已经确认却没有 pull request 的报告，或者一页写错的文档。`good first issue` 这类标签有帮助，但其他人也都在盯着那里。

## 用过滤器搜索，而不是一直往下翻

```text
is:issue is:open label:"good first issue" no:assignee -linked:pr
is:issue is:open label:bug -linked:pr sort:updated-desc
is:issue is:open "documentation" in:title -linked:pr
```

`-linked:pr` 会排除已经关联 pull request 的 issue。即便如此，也要点开 issue 读到最后：有时最后一条评论写着“我正在处理”。

## 每一种贡献都算数

本指南背后的已合并 pull request 大多是修复，但项目需要的不只是修复。下面列出每一类该去哪里找。

| 类型 | 去哪里找 | 什么让它容易被接受 |
| --- | --- | --- |
| fix | 与文档、规范或同类函数不一致的行为 | 一个修改前失败、修改后通过的测试 |
| feat | 维护者已经认可想法、仍然开着的 issue | 默认关闭，有文档，有测试 |
| docs | 失效链接、表格中的错误类型、缺少的安装步骤 | 能证明正确内容的出处 |
| test | 没有覆盖到的代码路径、从未运行过的测试 | 这个测试本可以发现的 bug |
| perf | 做了两遍的工作、重复的读写 | 修改前后的数字 |
| refactor | 只在 issue 中有人要求时 | 行为不变，并且能证明 |
| types | 拒绝合法代码或放过非法代码的声明 | 一个类型测试 |
| i18n | 缺少的键、未翻译的界面、错误的复数形式 | 母语者的检查 |

refactor 需要特别提醒。没人要求的清理会耗费审查时间，又没有给维护者任何可以验证的东西。请先询问。

## 真正的 bug 常藏身的四个地方

1. **兄弟实现。** 如果一个库同时有 Python 和 JavaScript 版本，或者同时支持 pandas 和 Polars，就把它们对照着看。[google/budoux 中合并的一个功能](../case-studies.md#budoux-separators)，就是把 JavaScript 版本已有的行为带到了 Python 版本。
2. **复制粘贴的代码。** 在 `vscode-languageserver-node` 中，有一处检查把 `startLine` 判断了两次，却从未判断 `endLine`。[这个修复](https://github.com/microsoft/vscode-languageserver-node/pull/1866)改了一个词，并加了一个测试。
3. **边界。** 零、空值、负数、恰好等于上限的值、在期望整数的地方出现的小数。
4. **文档与代码不符。** 写在文档里却从未被读取的选项就是 bug。在 `patroni/patroni` 中，[文档里的一个环境变量被代码忽略了](https://github.com/patroni/patroni/pull/3831)。

## 确认没有人已经做过

```bash
gh pr list -R owner/repo --state all --search "parseInt breakpoint"
gh issue list -R owner/repo --state all --search "breakpoint order"
```

按函数名、错误信息和文件名搜索，然后看看主分支：bug 可能已经修好，只是还没发布。在 pull request 被关闭的各种原因中，重复劳动是最容易避免的一种。

## 动手之前要先问吗？

- **小而明显的 bug：** 直接提交 pull request，除非规则要求先开 issue。
- **新功能或行为变更：** 在 issue 中写下你的计划，等待对方同意。
- **一年前就分配给了别人：** 礼貌地问一下对方是否还在做。

可以直接复制的消息在[模板](../templates.md#请求处理某个-issue)里。有了候选目标之后，就去[复现它](03-reproduce-a-bug.md)。

> 好的 issue 不是最简单的那个，而是你能证明的那个。

<!-- next:start -->

上一篇: [选择项目](01-choose-an-open-source-project.md) · 下一篇: [复现问题](03-reproduce-a-bug.md)

<!-- next:end -->
