<!-- nav:start -->

[English](../../../guide/01-choose-an-open-source-project.md) · [Português](../../pt-BR/guide/01-choose-an-open-source-project.md) · [Español](../../es/guide/01-choose-an-open-source-project.md) · [日本語](../../ja/guide/01-choose-an-open-source-project.md) · **简体中文**

<!-- nav:end -->

# 如何选择适合贡献的开源项目

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-01-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-01-light.svg">
  <img src="../../../assets/art/chapter-01-light.svg" alt="放大镜扫过一片小仓库，其中一个正在发光" width="100%">
</picture>

<!-- art:end -->

选择一个你已经在用、最近一个月合并过外部贡献者的 pull request、并且能在自己电脑上构建和测试的项目。这三点缺了任何一点，你的第一个 pull request 就很可能因为与代码无关的原因而搁置或失败。

## 从你已经在用的东西开始

打开你手头某个项目的锁文件。里面的每个名字都是一个你正在使用的项目，你也早就知道它应该怎样工作。

```bash
npm ls --depth=0        # JavaScript
pip list                # Python
cargo tree --depth 1    # Rust
```

再看看代码周围的工具：linter、测试运行器、你今天早上打开的文档网站。使用者会发现路过的人永远注意不到的问题。

## 确认项目还活跃

一个安静的仓库可能是已经完成，也可能是被放弃了。花两分钟做三项检查：

1. **最近的合并。** 打开已关闭的 pull request，用 `is:pr is:merged sort:updated-desc` 过滤，看看日期。
2. **外部贡献者的合并。** 打开五个已合并的 pull request。如果五个都来自同样的两个人，说明外部贡献可能不受欢迎，或者没人看到。
3. **回复。** 打开三个新贡献者最近提交的 pull request，看看有没有真人回复。

使用 GitHub CLI：

```bash
gh pr list -R owner/repo --state merged --limit 20 \
  --json number,title,author,mergedAt
```

## 先读规则，再读代码

找到 `CONTRIBUTING.md`、pull request 模板和关于测试的部分。它们会告诉你一些猜不到的事：

- 提交 pull request 之前是否必须先有 issue
- 提交信息和标题应该采用什么格式
- 是否需要签署 CLA 或添加 sign off 行
- 是否接受借助 AI 完成的工作，以及如何说明

有些项目会关闭任何没有关联 issue 的 pull request，哪怕内容是对的。规则里写着，所以了解它是你的责任。更多内容见[为什么 pull request 会被拒绝](09-why-was-my-pull-request-rejected.md)。

## 证明你能把它跑起来

在寻找可改的地方之前，先让项目在没有任何改动的情况下跑起来。

```bash
git clone https://github.com/you/repo && cd repo
git remote add upstream https://github.com/owner/repo
# 然后运行 CONTRIBUTING.md 中的安装和测试命令
```

如果在干净的代码上测试全部通过，你就有了基准。如果有失败的，记下是哪些。之后你需要这份清单来说明不是你的改动弄坏了它们。如果安装文档有误，那你刚好找到了第一个贡献。

## 大项目还是小项目？

| | 大项目 | 小项目 |
| --- | --- | --- |
| 审查 | 人更多，规则更多，等待更久 | 一个人，要么很快，要么没有 |
| 环境搭建 | 往往很重 | 通常很轻 |
| 测试 | 严格，这也保护了你 | 有时完全没有 |
| 适合 | 小而精确的修复 | 学习完整流程 |

没有标准答案。本指南背后的已合并 pull request 分布在 121 个仓库中，从规模很大的项目到一个人维护的项目都有。

> 先在你自己就是用户的地方做贡献。你已经知道正确的样子了。

<!-- next:start -->

上一篇: [首页](../README.md) · 下一篇: [找到真正的工作](02-find-issues-to-work-on.md)

<!-- next:end -->
