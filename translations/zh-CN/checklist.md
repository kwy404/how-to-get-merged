<!-- nav:start -->

[English](../../checklist.md) · [Português](../pt-BR/checklist.md) · [Español](../es/checklist.md) · [日本語](../ja/checklist.md) · **简体中文**

<!-- nav:end -->

# Pull request 检查清单

在提交 pull request 之前，用这份一页纸的检查清单过一遍。如果每一行都能勾选，审查者就有了点头所需的一切。在[网站版本](https://kwy404.github.io/how-to-get-merged/zh-cn/checklist/)上，你的进度会保存在浏览器里。

## 写代码之前

- [ ] 我读过 `CONTRIBUTING.md` 和 pull request 模板
- [ ] 我在开着和已关闭的 pull request 与 issue 中搜索过同样的改动
- [ ] 问题在最新的主分支上仍然存在
- [ ] 如果项目要求，已有 issue 或维护者的同意
- [ ] 在干净的代码上测试全部通过，或者我知道哪些不通过

## 改动

- [ ] 只做一件事，而且我能用一句话说清楚
- [ ] 修复的是原因，而不只是症状
- [ ] diff 中没有无关的格式变化、锁文件或调试代码
- [ ] 每一行我都能解释

## 证据

- [ ] 有一个没有改动就失败、有改动就通过的测试
- [ ] 我运行了项目的测试、linter 和类型检查
- [ ] 如果是文档，我链接了能证明新内容的出处

## 描述

- [ ] 标题说明了改变了什么，并采用项目使用的格式
- [ ] 解释了问题、原因、改动和证据
- [ ] 用 `Fixes` 或 `Related to` 关联了 issue
- [ ] 说明了我没有测试或没有改动的部分
- [ ] 如果项目有 AI 政策，我已遵守

## 提交之后

- [ ] 我等到检查运行结束，如果有失败，读了第一个错误
- [ ] 这一周我有时间回应审查

每一部分背后都有一个章节：[寻找工作](guide/02-find-issues-to-work-on.md)、[小改动](guide/05-keep-pull-requests-small.md)、[失败的测试](guide/04-write-a-failing-test-first.md)、[描述](guide/06-write-a-pull-request-description.md)和 [CI](guide/08-fix-failing-ci-checks.md)。

> 如果必须跳过某一行，就在描述里说明是哪一行。

<!-- next:start -->

上一篇: [案例研究](case-studies.md) · 下一篇: [模板](templates.md)

<!-- next:end -->
