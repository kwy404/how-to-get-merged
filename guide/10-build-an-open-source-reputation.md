<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/10-build-an-open-source-reputation.md) · [Español](../translations/es/guide/10-build-an-open-source-reputation.md) · [日本語](../translations/ja/guide/10-build-an-open-source-reputation.md) · [简体中文](../translations/zh-CN/guide/10-build-an-open-source-reputation.md)

<!-- nav:end -->

# How to build an open source reputation

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-10-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-10-light.svg">
  <img src="../assets/art/chapter-10-light.svg" alt="A constellation of commits that grows from a single point" width="100%">
</picture>

<!-- art:end -->

You build a reputation in open source by being easy to work with, many times, in places where people can see it: small correct changes, clear descriptions and replies that arrive. There is no shortcut, and the numbers on your profile are a side effect.

## Stay in a few places

A second pull request to the same project is cheaper for everyone. You know the setup, the style and the people. They know that you answer.

- Pick two or three projects and come back to them.
- Follow the review of other people's pull requests. It is a free course on what the project wants.
- After a few merges, start to help: reproduce reports, answer questions, review small changes.

In the count behind this guide, a small group of projects received many of the merges: see [the table by project](../README.md#merged-pull-requests-by-project).

## Do the work nobody asks for in public

Reproducing an old bug report and writing "still happens on main, here are ten lines that show it" helps more than many patches. So does closing your own pull request when it is no longer needed.

## Finish what you open

Every open pull request is a promise to answer. Before opening a new one, look at the ones you already have:

```bash
gh search prs --author @me --state open --sort updated
```

If a review is waiting for you, that comes first.

## Show the work, not the number

On your profile or your resume, one line about a real change says more than a total.

**Before:** "Open source contributor, 50+ pull requests."

**After:** "Fixed silent precision loss in SQL writes for large integers in aws/aws-sdk-pandas (merged, link)."

Choose three. For each one, be ready to explain the problem, the cause, and what the reviewer asked you to change. That is a good interview answer, because it is true and the link proves it.

## Numbers can hurt you

A high count opened in a short time looks like spam, even when each change is correct. The author of this guide learned it in practice, and the story is in [what not to do](../what-not-to-do.md#do-not-open-dozens-of-pull-requests-in-a-day). Maintainers look at your recent activity before they look at your diff.

## Say thanks, once

When a pull request is merged, a short thank you is enough. If somebody improved your change, say that you saw it. If you learned something in the review, write it down and use it in the next project.

## Pass it on

Once you have your first merge:

- add it to the [first merges list](../first-merges.md), which is also a safe place to practice
- help one other person to open theirs
- fix the setup step that made you lose an hour

You will find real examples of all this in the [case studies](../case-studies.md).

> Be the contributor whose name makes a maintainer relax.

<!-- next:start -->

Previous: [Stalled or rejected](09-why-was-my-pull-request-rejected.md) · Next: [Case studies](../case-studies.md)

<!-- next:end -->
