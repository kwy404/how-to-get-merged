<!-- nav:start -->

[English](../../glossary.md) · [Português](../pt-BR/glossary.md) · [Español](../es/glossary.md) · [日本語](../ja/glossary.md) · **简体中文**

<!-- nav:end -->

# 开源术语表：LGTM、nit 和 rebase 是什么意思？

LGTM 是“looks good to me”的缩写，意思是“我觉得没问题”，审查者用它来表示批准改动。nit 指不应该阻碍合并的小细节。本页解释你在 pull request 中会遇到的词。

## 审查中的词

| 词 | 含义 |
| --- | --- |
| LGTM | Looks good to me，我觉得没问题，表示批准 |
| nit | 小细节，通常可改可不改 |
| PTAL | Please take another look，请再看一眼 |
| WIP | Work in progress，进行中，还不能审查 |
| blocking | 合并之前必须解决 |
| follow up | 之后另开的一个 pull request |
| out of scope | 无论好坏，都不属于这次改动 |
| bikeshedding | 围绕无足轻重的事情进行的漫长争论 |
| superseded | 另一个改动使它不再必要 |
| drive by | 路过的人留下的一次性贡献 |

## git 和 GitHub 中的词

| 词 | 含义 |
| --- | --- |
| fork | 仓库的一份属于你自己的副本 |
| upstream | 你 fork 来源的原始仓库 |
| branch | 分支，一条独立的工作线 |
| draft | 已经打开但还没准备好的 pull request |
| rebase | 把你的提交移到最新的 main 之上 |
| squash | 合并时把所有提交压成一个 |
| force push | 覆盖分支在远程的历史 |
| conflict | 两个改动碰到了相同的行 |
| merge queue | 逐个测试已批准改动的队列 |

## 项目中的词

| 词 | 含义 |
| --- | --- |
| maintainer | 维护者，决定合并什么的人 |
| triage | 给新 issue 分类：真实、重复、缺少信息 |
| good first issue | 标记为适合新贡献者的任务 |
| CI | 持续集成，即自动检查 |
| flaky test | 与你的改动无关、时而失败的测试 |
| regression | 以前正常、现在不正常的行为 |
| changelog | 每个版本的变更列表 |
| changeset | 为更新日志描述你改动的小文件 |
| CLA | 贡献者许可协议，只需签一次 |
| DCO | 开发者原创证明，即每个提交中的 `Signed-off-by` 行 |
| semver | 能说明更新是否可能造成破坏的版本号规则 |
| backport | 把修复带到更旧的版本 |

可以在[案例研究](case-studies.md)中看到这些词的实际用法，或者学习[如何回复审查意见](guide/07-respond-to-code-review.md)。

> 没有人天生就知道 PTAL 是什么意思。尽管问。

<!-- next:start -->

上一篇: [模板](templates.md) · 下一篇: [不该做的事](what-not-to-do.md)

<!-- next:end -->
