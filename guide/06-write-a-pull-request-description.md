<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/06-write-a-pull-request-description.md) · [Español](../translations/es/guide/06-write-a-pull-request-description.md) · [日本語](../translations/ja/guide/06-write-a-pull-request-description.md) · [简体中文](../translations/zh-CN/guide/06-write-a-pull-request-description.md)

<!-- nav:end -->

# How to write a pull request description

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-06-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-06-light.svg">
  <img src="../assets/art/chapter-06-light.svg" alt="A document with four lit sections and a cursor writing" width="100%">
</picture>

<!-- art:end -->

A good pull request description says what was wrong, why it happened, what you changed and how you proved it, in that order. The reviewer should understand the problem before opening the diff.

A template ready to copy is in [templates](../templates.md#pull-request-description-template).

## The title

The title is read in lists, in changelogs and in `git log` years from now. Say what changes for the user, not which file you edited.

| Before | After |
| --- | --- |
| Fix bug | Fix FoldingRange.is checking startLine twice instead of endLine |
| Update fetch.py | fix(fetch): accept float values for data |
| Improve sorting | Sort breakpoint variants with decimal values numerically |

Copy the format of the last ten merged titles. If they say `fix(core):`, you say `fix(core):`.

```bash
gh pr list -R owner/repo --state merged --limit 10 --json title -q '.[].title'
```

## The body, in four short parts

**1. What happens.** One sentence and one example with real input and output.

**2. Why.** The root cause, with the function name. This is where trust begins, because it shows that you did not patch the symptom.

**3. What you changed.** Two or three sentences. Say also what you did not change, and why.

**4. How you checked it.** The test you added, that it fails without the change, and the commands you ran.

## Before and after

**Before:**

```text
Fixed the sorting issue. Tests pass.
```

**After**, shortened from [a pull request merged in Tailwind CSS](https://github.com/tailwindlabs/tailwindcss/pull/20512):

```text
compareBreakpoints compared values in the same unit with parseInt,
which drops the fractional part, so 40.25rem and 40.5rem were treated
as equal. As a result min-[40.5rem] could be emitted before
min-[40.25rem], and the smaller breakpoint wins in the cascade.

This switches the comparison to parseFloat. Values that were already
sorted correctly are unaffected.

Added a test that fails without the change and passes with it.
```

Anybody can review the second one, even without knowing the file.

## Link the issue

`Fixes #123` closes the issue when the pull request is merged into the default branch. Use `Related to #123` when you solve only part of it, so nobody closes it by accident.

## Fill in the template the project gives you

If a template appears, answer every section. Do not delete it, and do not check a box for something you did not do. Leave the box empty and explain in one line.

## Say what you do not know

"I kept this to `stalemate`. Other statuses may have the same problem. I can add them here or in a follow up if you prefer." That is close to what [a merged fix in lichess-bot](https://github.com/lichess-bot-devs/lichess-bot/pull/1271) said. It shows the limit of the change and leaves the decision with the maintainer.

Next: [answer the review](07-respond-to-code-review.md).

> Write the description for someone who has five minutes and no context.

<!-- next:start -->

Previous: [Keeping it small](05-keep-pull-requests-small.md) · Next: [Answering review](07-respond-to-code-review.md)

<!-- next:end -->
