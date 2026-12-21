<!-- nav:start -->

[English](../../../guide/03-reproduce-a-bug.md) · [Português](../../pt-BR/guide/03-reproduce-a-bug.md) · [Español](../../es/guide/03-reproduce-a-bug.md) · [日本語](../../ja/guide/03-reproduce-a-bug.md) · **简体中文**

<!-- nav:end -->

# 如何复现 bug：分步讲解

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-03-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-03-light.svg">
  <img src="../../../assets/art/chapter-03-light.svg" alt="一大团乱线逐渐变小，最后只剩一条断开的线" width="100%">
</picture>

<!-- art:end -->

要复现一个 bug，请在最新的主分支上运行能显示错误结果的最小输入，并记下准确的命令、准确的输出，以及你期望的结果。如果你无法让它失败，就无法知道自己是否修好了它。

## 使用主分支，而不是发布版

你安装的版本可能是几个月前的。要测试的是你即将修改的代码：

```bash
git fetch upstream
git switch -c fix/decimal-breakpoints upstream/main
```

如果 bug 在 main 上已经消失，就在 issue 里说明。这样的评论同样是有用的贡献。

## 把它缩小

从报告中的情况开始，不断去掉东西，直到 bug 消失，然后把最后去掉的那一样放回来。

**修改前：** “我的仪表盘把错误的 ID 写进了数据库。”

**修改后：**

```python
df = pd.DataFrame({"id": [9007199254740993, 2], "price": [1.5, 2.5]})
list(generate_placeholder_parameter_pairs(df, "%s, %s", 10))
# [('(%s, %s), (%s, %s)', [9007199254740992.0, 1.5, 2.0, 2.5])]
```

这是[aws/aws-sdk-pandas 中一个已合并修复](../case-studies.md#pandas-int64)的真实复现示例。没有数据库，也没有仪表盘。只有两行数据，任何人都能看出 ID 的末尾从 993 变成了 992。

## 找到原因，而不只是症状

不断追问为什么，直到答案是一行代码。

1. 数据库里的 ID 是错的。为什么？
2. 它是以浮点数形式发送的。为什么？
3. 整张表在拆分成行之前，被转换成了同一种数值类型。

停在第 3 步。在第 1 或第 2 层打补丁，只会遮住一个地方的问题，其他地方依然存在。在这个例子里，五个写入器共用同一个函数，所以在根源处修一次就全部修好了。

两个能快速找到原因的命令：

```bash
git log -S "parseInt" --oneline -- src/compare.ts   # 这一行是什么时候出现的？
git bisect start && git bisect bad && git bisect good v2.1.0
```

## 确认它真的是 bug

在称它为 bug 之前，先找到能说明正确行为的依据：

- 项目的文档
- 规范，例如 ECMAScript、CSS 或某个 RFC
- 行为正确的同类函数
- 能表明意图的注释、类型或测试

如果唯一的依据是你自己的看法，就开一个 issue 询问。“这个行为让我很意外，是有意这样设计的吗？”就是一个很好的 issue。

## 边做边写报告

准备一份四行的笔记，它会成为 [pull request 描述](06-write-a-pull-request-description.md)的前半部分。

```text
输入:     cellToChildren('8029fffffffffff', 11)
实际:     卡住，或者之后无关的调用失败
期望:     像 gridDisk 那样给出明确的内存错误
原因:     分配输出时没有检查大小
```

接下来，把复现示例变成[一个会失败的测试](04-write-a-failing-test-first.md)。

> 如果你无法让它失败，就无法证明你修好了它。

<!-- next:start -->

上一篇: [找到真正的工作](02-find-issues-to-work-on.md) · 下一篇: [先失败的测试](04-write-a-failing-test-first.md)

<!-- next:end -->
