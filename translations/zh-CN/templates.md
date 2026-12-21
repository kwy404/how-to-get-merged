<!-- nav:start -->

[English](../../templates.md) · [Português](../pt-BR/templates.md) · [Español](../es/templates.md) · [日本語](../ja/templates.md) · **简体中文**

<!-- nav:end -->

# 可直接复制的 pull request 模板和消息

把下面的模板复制到你的 pull request 中，替换每一行。如果项目有自己的模板，就用它的，只从这里借鉴思路。大多数项目使用英文，所以文字保留英文，并用中文说明含义。

## Pull request 描述模板

```markdown
## Problem

<用一句话说明发生了什么>

<最小输入、实际输出、期望输出>

## Cause

`<function>` in `<file>` does <X>, so <Y>.

## Change

<用两三句话说明你改了什么>
<你有意没有包含什么，以及原因>

## How I checked it

- Added `<测试名称>`. It fails without the change and passes with it.
- Ran `<命令>`: <结果>.
- Not tested: <什么，以及原因>.

Fixes #<issue>
```

每一部分背后的思路见[如何写 pull request 描述](guide/06-write-a-pull-request-description.md)。

## 文档改动的描述

```markdown
<页面> says <旧的说法>, but <出处> shows <正确的说法>.

Source: <指向代码、规范或 API schema 的链接>

I checked <你打开或运行了什么>. No other text was changed.
```

## 新功能的描述

```markdown
Closes #<issue>

## What users can do now

<一句话和一个简短的例子>

## Design

- Default behavior: unchanged, because <原因>.
- <决定>, because <原因>.
- Not included: <什么>, because <原因>.

## Tests and docs

<覆盖了什么，文档写在哪里>
```

## 请求处理某个 issue

```text
I can reproduce this on main at <commit>. The cause seems to be
<function> in <file>. My plan is to <change> and add a test for
<case>. Does that direction work for you?
```

说明你能在 main 上复现、原因大概在哪里、包含测试的计划是什么，并询问这个方向是否合适。

## 礼貌的跟进

```text
This is rebased on main and the checks are green. Is there anything
else you need from me before it can be reviewed?
```

说明已经 rebase、检查全绿，并询问审查之前是否还需要你做什么。两三周之后发一次即可。

## 回复审查意见

```text
Done in <commit>: <what changed>. Added a test for <case>, it fails
without the change.
```

说明在哪个提交中改了什么，并加了一个没有改动就会失败的测试。

```text
I kept <X> because <evidence or link>. If you prefer <Y> I can change
it. Which one do you want?
```

意思是：基于这个证据，我保留了 X。如果你更倾向 Y，我可以改。你想要哪一种？

## 关闭自己的 pull request

```text
Closing this, since #<number> fixed the same problem. I checked that
my test passes on main. Thanks!
```

说明因为另一个 pull request 已经修好同样的问题而关闭，并且你确认了自己的测试在 main 上能通过。

点击按钮之前，先过一遍[检查清单](checklist.md)。

> 模板省的是打字，不是思考。

<!-- next:start -->

上一篇: [检查清单](checklist.md) · 下一篇: [术语表](glossary.md)

<!-- next:end -->
