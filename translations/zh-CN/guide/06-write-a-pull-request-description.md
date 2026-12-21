<!-- nav:start -->

[English](../../../guide/06-write-a-pull-request-description.md) · [Português](../../pt-BR/guide/06-write-a-pull-request-description.md) · [Español](../../es/guide/06-write-a-pull-request-description.md) · [日本語](../../ja/guide/06-write-a-pull-request-description.md) · **简体中文**

<!-- nav:end -->

# 如何写 pull request 描述

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-06-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-06-light.svg">
  <img src="../../../assets/art/chapter-06-light.svg" alt="一份文档，四个部分被点亮，光标正在书写" width="100%">
</picture>

<!-- art:end -->

好的 pull request 描述会依次说明：哪里错了、为什么会错、你改了什么、你如何证明。审查者应该在打开 diff 之前就理解问题。

可以直接复制的模板在[模板](../templates.md#pull-request-描述模板)页。

## 标题

标题会出现在列表和更新日志里，多年以后还会在 `git log` 中被读到。写清楚对用户来说改变了什么，而不是你编辑了哪个文件。

| 修改前 | 修改后 |
| --- | --- |
| Fix bug | Fix FoldingRange.is checking startLine twice instead of endLine |
| Update fetch.py | fix(fetch): accept float values for data |
| Improve sorting | Sort breakpoint variants with decimal values numerically |

模仿最近十个已合并标题的格式。如果它们写的是 `fix(core):`，你也写 `fix(core):`。

```bash
gh pr list -R owner/repo --state merged --limit 10 --json title -q '.[].title'
```

## 正文分成四个简短的部分

**1. 发生了什么。** 一句话，加上一个带有真实输入和输出的例子。

**2. 为什么。** 根本原因，写出函数名。信任从这里开始，因为它说明你没有只处理症状。

**3. 你改了什么。** 两三句话。也写明你没有改什么，以及原因。

**4. 你如何验证。** 你添加的测试、没有改动时它会失败，以及你运行过的命令。

## 修改前与修改后

**修改前：**

```text
Fixed the sorting issue. Tests pass.
```

**修改后**，节选自 [Tailwind CSS 中一个已合并的 pull request](https://github.com/tailwindlabs/tailwindcss/pull/20512)，保留英文原文：

```text
compareBreakpoints compared values in the same unit with parseInt,
which drops the fractional part, so 40.25rem and 40.5rem were treated
as equal. As a result min-[40.5rem] could be emitted before
min-[40.25rem], and the smaller breakpoint wins in the cascade.

This switches the comparison to parseFloat. Values that were already
sorted correctly are unaffected.

Added a test that fails without the change and passes with it.
```

第二种写法任何人都能审查，哪怕不了解这个文件。

## 关联 issue

`Fixes #123` 会在 pull request 合并到默认分支时关闭 issue。如果你只解决了一部分，就用 `Related to #123`，以免有人误把它关闭。

## 填写项目提供的模板

如果出现了模板，就回答每一部分。不要删掉它，也不要勾选你没有做的事。把方框留空，用一行说明原因。

## 说出你不知道的事

“我把改动限制在 `stalemate`。其他状态可能有同样的问题。如果你们愿意，我可以加在这里，或者放到后续的 pull request。”[lichess-bot 中一个已合并的修复](https://github.com/lichess-bot-devs/lichess-bot/pull/1271)大致就是这样写的。它说明了改动的范围，并把决定权留给维护者。

下一步：[回应审查](07-respond-to-code-review.md)。

> 写描述时，想象读者只有五分钟，而且完全不了解背景。

<!-- next:start -->

上一篇: [保持小巧](05-keep-pull-requests-small.md) · 下一篇: [回应审查](07-respond-to-code-review.md)

<!-- next:end -->
