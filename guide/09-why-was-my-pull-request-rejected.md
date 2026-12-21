<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/09-why-was-my-pull-request-rejected.md) · [Español](../translations/es/guide/09-why-was-my-pull-request-rejected.md) · [日本語](../translations/ja/guide/09-why-was-my-pull-request-rejected.md) · [简体中文](../translations/zh-CN/guide/09-why-was-my-pull-request-rejected.md)

<!-- nav:end -->

# Why was my pull request rejected?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-09-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-09-light.svg">
  <img src="../assets/art/chapter-09-light.svg" alt="A branch that stops, and a second one that goes around and joins the main line" width="100%">
</picture>

<!-- art:end -->

Most pull requests are closed for reasons that are not the quality of the code: somebody else fixed it first, the project wanted an issue before the code, or the behavior was intended. Read the closing comment, find your case in the table, and decide if the work can be saved.

## Common causes and what to do

| Cause | How it looks | What to do |
| --- | --- | --- |
| Already fixed | "Superseded by #123" | Check that fix covers your case, say thanks, move on |
| No issue first | "Please open an issue before a pull request" | Open it with your reproduction, link your branch |
| Intended behavior | "This is not a valid use case" | Ask if the docs could say so |
| Wrong level | "This should be fixed in the parser" | Offer to redo it there |
| Too narrow | "One place out of many" | Open an issue that maps all the places |
| Too big or mixed | "Can you split this?" | Send the smallest useful part |
| Generated or vendored file | "This file is overwritten" | Find the source of the file |
| Out of scope | "We do not want to maintain this" | Publish it as a plugin or keep your fork |
| No answer | Closed by a stale bot | See below |

## It happens to everyone

On 2026-12-21 the author of this guide had 268 merged pull requests in public projects and 37 that were closed without a merge. In at least 12 of those 37, another change had fixed the same problem. In 5 more, a maintainer moved the work into their own change and kept the credit.

So "closed" does not always mean "refused". Read the last comment before you feel bad.

## What to do when nobody answers

Silence is normal. Maintainers have jobs, holidays and a long queue.

1. **First two weeks:** wait. Keep the branch free of conflicts and the checks green.
2. **After two or three weeks:** one short and polite comment. Say that it is ready and ask if something is missing.
3. **A month later:** one more, with new information if you have it, such as "rebased, still reproducible on 4.2".
4. **After that:** leave it open and work on something else. Close it if you no longer want to maintain it.

Never open a second copy to get attention, and do not write to people in private. A text to copy is in the [templates](../templates.md#a-polite-follow-up).

## How to close it well

If your pull request became unnecessary, close it yourself and say why:

```text
Closing this, since #940 fixed the same problem. I ran the tests from
this branch on main and they pass. Thanks!
```

That comment saves a maintainer from checking it, and they will remember it.

## Can you try again?

Yes, if something changed: new evidence, a smaller version, an accepted issue. Link the old pull request and say what is different. If the answer was a clear no, respect it. Reopening the same discussion does not change the answer, it only changes how your next one is read.

To avoid most of this table, read [what not to do](../what-not-to-do.md) and choose [issues you can prove](02-find-issues-to-work-on.md).

> Closed is an answer about a change, not about you.

<!-- next:start -->

Previous: [Dealing with CI](08-fix-failing-ci-checks.md) · Next: [Building a reputation](10-build-an-open-source-reputation.md)

<!-- next:end -->
