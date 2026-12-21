<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/02-find-issues-to-work-on.md) · [Español](../translations/es/guide/02-find-issues-to-work-on.md) · [日本語](../translations/ja/guide/02-find-issues-to-work-on.md) · [简体中文](../translations/zh-CN/guide/02-find-issues-to-work-on.md)

<!-- nav:end -->

# How to find open source issues to work on

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-02-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-02-light.svg">
  <img src="../assets/art/chapter-02-light.svg" alt="A radar sweep that finds one lit point among many" width="100%">
</picture>

<!-- art:end -->

The best issues to work on are the ones you can reproduce today: a bug you hit yourself, a confirmed report with no pull request attached, or a page of documentation that is wrong. Labels such as `good first issue` help, but they are also where everybody else is looking.

## Search with filters, not by scrolling

```text
is:issue is:open label:"good first issue" no:assignee -linked:pr
is:issue is:open label:bug -linked:pr sort:updated-desc
is:issue is:open "documentation" in:title -linked:pr
```

`-linked:pr` removes issues that already have a pull request connected. Always open the issue anyway and read to the end: sometimes the last comment says "I am on it".

## Every kind of contribution counts

Most of the merged pull requests behind this guide are fixes, but a project needs more than fixes. Here is where to look for each kind.

| Type | Where to find it | What makes it easy to accept |
| --- | --- | --- |
| fix | Behavior that differs from the docs, the spec or a sibling function | A test that fails before and passes after |
| feat | An open issue where a maintainer already said yes to the idea | Off by default, documented, tested |
| docs | Dead links, wrong types in tables, missing setup steps | The source that proves the right version |
| test | Code paths with no coverage, tests that never run | The bug the test would have caught |
| perf | Work done twice, repeated reads or writes | Numbers from before and after |
| refactor | Only when asked for in an issue | No behavior change, and proof of it |
| types | Declarations that reject valid code or accept invalid code | A type test |
| i18n | Missing keys, untranslated screens, wrong plurals | A native reader checking it |

Refactor deserves a warning. A cleanup nobody asked for costs review time and gives the maintainer nothing to verify. Ask first.

## Four places where real bugs hide

1. **Siblings.** If a library has a Python and a JavaScript version, or a pandas and a Polars version, compare them. [A feature merged in google/budoux](../case-studies.md#budoux-separators) brought to Python what the JavaScript version already did.
2. **Copied lines.** In `vscode-languageserver-node`, one check tested `startLine` twice and never tested `endLine`. [The fix](https://github.com/microsoft/vscode-languageserver-node/pull/1866) changed one word and added a test.
3. **Edges.** Zero, empty, negative, exactly at the limit, a decimal where the code expects an integer.
4. **Docs against code.** An option that is documented but never read is a bug. In `patroni/patroni`, [an environment variable was in the docs and was ignored by the code](https://github.com/patroni/patroni/pull/3831).

## Check that nobody did it already

```bash
gh pr list -R owner/repo --state all --search "parseInt breakpoint"
gh issue list -R owner/repo --state all --search "breakpoint order"
```

Search by the function name, by the error message and by the file name. Then check the main branch: the bug may be fixed and just not released. Duplicate work is the most avoidable reason for a closed pull request.

## Should you ask before starting?

- **Small and obvious bug:** open the pull request, unless the rules ask for an issue first.
- **Feature or behavior change:** comment on the issue with your plan and wait for a yes.
- **Someone was assigned a year ago:** ask politely if they are still on it.

A copy ready message is in the [templates](../templates.md#asking-to-work-on-an-issue). When you have a candidate, go and [reproduce it](03-reproduce-a-bug.md).

> A good issue is not the easiest one. It is the one you can prove.

<!-- next:start -->

Previous: [Choosing a project](01-choose-an-open-source-project.md) · Next: [Reproducing it](03-reproduce-a-bug.md)

<!-- next:end -->
