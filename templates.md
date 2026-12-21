<!-- nav:start -->

**English** · [Português](translations/pt-BR/templates.md) · [Español](translations/es/templates.md) · [日本語](translations/ja/templates.md) · [简体中文](translations/zh-CN/templates.md)

<!-- nav:end -->

# Pull request description template and messages to copy

Copy the template below into your pull request and replace each line. If the project has its own template, use theirs and take only the ideas from here.

## Pull request description template

```markdown
## Problem

<What happens, in one sentence.>

<Smallest input, actual output, expected output.>

## Cause

`<function>` in `<file>` does <X>, so <Y>.

## Change

<What you changed, in two or three sentences.>
<What you left out on purpose, and why.>

## How I checked it

- Added `<test name>`. It fails without the change and passes with it.
- Ran `<command>`: <result>.
- Not tested: <what, and why>.

Fixes #<issue>
```

The thinking behind each part is in [how to write a pull request description](guide/06-write-a-pull-request-description.md).

## Description for a documentation change

```markdown
<Page> says <old statement>, but <source> shows <right statement>.

Source: <link to the code, the spec or the API schema>

I checked <what you opened or ran>. No other text was changed.
```

## Description for a new feature

```markdown
Closes #<issue>

## What users can do now

<One sentence and a short example.>

## Design

- Default behavior: unchanged, because <reason>.
- <Decision>, because <reason>.
- Not included: <what>, because <reason>.

## Tests and docs

<What is covered, and where it is documented.>
```

## Asking to work on an issue

```text
I can reproduce this on main at <commit>. The cause seems to be
<function> in <file>. My plan is to <change> and add a test for
<case>. Does that direction work for you?
```

## A polite follow up

```text
This is rebased on main and the checks are green. Is there anything
else you need from me before it can be reviewed?
```

Send it once, after two or three weeks.

## Replying to a review comment

```text
Done in <commit>: <what changed>. Added a test for <case>, it fails
without the change.
```

```text
I kept <X> because <evidence or link>. If you prefer <Y> I can change
it. Which one do you want?
```

## Closing your own pull request

```text
Closing this, since #<number> fixed the same problem. I checked that
my test passes on main. Thanks!
```

Before you press the button, run through the [checklist](checklist.md).

> A template saves typing. It does not save thinking.

<!-- next:start -->

Previous: [Checklist](checklist.md) · Next: [Glossary](glossary.md)

<!-- next:end -->
