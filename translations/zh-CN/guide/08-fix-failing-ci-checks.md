<!-- nav:start -->

[English](../../../guide/08-fix-failing-ci-checks.md) · [Português](../../pt-BR/guide/08-fix-failing-ci-checks.md) · [Español](../../es/guide/08-fix-failing-ci-checks.md) · [日本語](../../ja/guide/08-fix-failing-ci-checks.md) · **简体中文**

<!-- nav:end -->

# CI 检查失败怎么办？

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-08-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-08-light.svg">
  <img src="../../../assets/art/chapter-08-light.svg" alt="一条有四个站点的流水线，其中一个在闪烁" width="100%">
</picture>

<!-- art:end -->

CI 检查失败有四种原因：你的改动弄坏了什么，项目要求某种格式或文件而你没有提供，测试在 main 上本来就是坏的，或者检查需要 fork 所没有的权限。再次推送之前，先打开日志，弄清楚是哪一种。

## 从第一个错误开始读日志

```bash
gh pr checks                       # 哪些检查失败了
gh run view RUN_ID --log-failed    # 只看失败的步骤
```

最后一行通常只写着“exit code 1”，什么也说明不了。往上翻到第一个错误。

## 四种原因与应对方法

| 你看到的 | 可能的原因 | 怎么做 |
| --- | --- | --- |
| 你改动区域内的测试失败 | 你的改动 | 在本地单独运行这个测试并修好 |
| Lint、格式、类型、更新日志、提交标题 | 项目规则 | 运行项目自己的命令并提交结果 |
| 你从未碰过的测试失败 | 在 main 上已损坏或不稳定 | 检查 main，然后附上链接说明 |
| 显示“Waiting for approval”或什么都不运行 | 你是首次贡献者 | 等待，需要维护者批准运行 |
| 缺少密钥或令牌 | 运行来自 fork | 你这边无需处理，提一次即可 |

## 在本地运行相同的命令

弄清楚 CI 实际运行了什么，答案就在仓库里：

```bash
ls .github/workflows
grep -n "run:" .github/workflows/*.yml
```

然后运行这些命令，而不是你以为的那些：

```bash
npm run lint && npm run typecheck && npm test
```

## 在 main 上也是坏的吗？

说出来之前先检查。

```bash
git switch --detach upstream/main
npm test -- path/to/failing.test.ts
git switch -
```

如果在那里也失败，就写一行：“这个测试在 main 的 `abc123` 上也会失败，运行记录在这里。”除非对方要求，不要在同一个 pull request 里修它。

## 我这里通过，那里却失败

常见的差异：

- **操作系统。** 带 `\` 的路径、换行符、仅大小写不同的文件名。
- **版本。** CI 测试的可能是所支持的最旧版本，而不是你用的版本。
- **时区和语言。** 试试 `TZ=UTC` 和 `LANG=C`。
- **顺序。** 共享状态的测试单独运行会通过，一起运行就失败。

## 不要靠推送来试试看

每次推送都可能启动几十个任务，并给别人发送通知。先复现，再推送一次。如果需要试验，可以在自己的 fork 上启用 Actions，在那里测试。

## 有时什么都没发生，也没关系

在许多项目中，新贡献者的工作流要等维护者批准后才会启动。在其中一个[案例](../case-studies.md#nmos-logging)里，审查者注意到没有任何检查运行过，正是这个原因。这是一项安全措施，不是对你的评价。

如果检查全绿却没有人来，请看[如何处理停滞的 pull request](09-why-was-my-pull-request-rejected.md#没有人回应时怎么办)。

> 去读第一个错误，而不是最后一行。

<!-- next:start -->

上一篇: [回应审查](07-respond-to-code-review.md) · 下一篇: [停滞或被拒](09-why-was-my-pull-request-rejected.md)

<!-- next:end -->
