<!-- nav:start -->

[English](../../../guide/10-build-an-open-source-reputation.md) · [Português](../../pt-BR/guide/10-build-an-open-source-reputation.md) · [Español](../../es/guide/10-build-an-open-source-reputation.md) · [日本語](../../ja/guide/10-build-an-open-source-reputation.md) · **简体中文**

<!-- nav:end -->

# 如何在开源社区建立声誉

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-10-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-10-light.svg">
  <img src="../../../assets/art/chapter-10-light.svg" alt="由提交组成的星座，从一个点向外生长" width="100%">
</picture>

<!-- art:end -->

在开源社区建立声誉，靠的是在大家看得见的地方，一次又一次地让人觉得与你合作很轻松：小而正确的改动、清楚的描述、及时的回复。没有捷径，个人主页上的数字只是附带的结果。

## 专注于少数几个地方

向同一个项目提交第二个 pull request，对所有人来说成本都更低。你熟悉环境、风格和人，他们也知道你会回复。

- 选两三个项目，不断回去。
- 关注其他人 pull request 的审查过程。这是一门免费课程，教你项目想要什么。
- 几次合并之后，开始帮忙：复现报告、回答问题、审查小改动。

在本指南背后的统计中，少数几个项目占了很多次合并：见[按项目统计的表格](../README.md#按项目统计已合并的-pull-request)。

## 公开去做没人要求的工作

复现一份旧的 bug 报告，并写上“在 main 上仍然存在，这里有十行代码可以证明”，比许多补丁更有帮助。当自己的 pull request 不再需要时主动关闭它，也是如此。

## 把开的头收好尾

每个开着的 pull request 都是一个会回复的承诺。在开新的之前，先看看手上已有的：

```bash
gh search prs --author @me --state open --sort updated
```

如果有审查在等你，那就先处理它。

## 展示工作，而不是数字

在个人主页或简历上，一行关于真实改动的描述，比一个总数更有说服力。

**修改前：** “开源贡献者，50 多个 pull request。”

**修改后：** “修复了 aws/aws-sdk-pandas 将大整数写入 SQL 时悄悄丢失精度的问题（已合并，附链接）。”

选三个。对每一个，都准备好解释问题、原因，以及审查者要求你修改了什么。这是很好的面试回答，因为它是真的，而且链接可以证明。

## 数字也可能伤害你

短时间内开出大量 pull request，即使每个改动都正确，看起来也像垃圾信息。本指南的作者亲身体会过，经过写在[不该做的事](../what-not-to-do.md#不要在一天内开几十个-pull-request)里。维护者会先看你最近的活动，再看你的 diff。

## 道谢，一次就好

Pull request 被合并后，简短的一句谢谢就够了。如果有人改进了你的改动，告诉对方你看到了。如果在审查中学到了东西，记下来，用在下一个项目里。

## 传递下去

有了首次合并之后：

- 把它加到[首次合并列表](../first-merges.md)，那里也是可以放心练习的地方
- 帮助另一个人开出他们的第一个
- 修好那个让你浪费一小时的安装步骤

以上内容的真实例子都在[案例研究](../case-studies.md)中。

> 做那个名字一出现，就让维护者松一口气的贡献者。

<!-- next:start -->

上一篇: [停滞或被拒](09-why-was-my-pull-request-rejected.md) · 下一篇: [案例研究](../case-studies.md)

<!-- next:end -->
