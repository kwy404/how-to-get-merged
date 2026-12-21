<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/03-reproduce-a-bug.md) · [Español](../translations/es/guide/03-reproduce-a-bug.md) · [日本語](../translations/ja/guide/03-reproduce-a-bug.md) · [简体中文](../translations/zh-CN/guide/03-reproduce-a-bug.md)

<!-- nav:end -->

# How to reproduce a bug

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-03-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-03-light.svg">
  <img src="../assets/art/chapter-03-light.svg" alt="A large tangle that gets smaller until only one broken line is left" width="100%">
</picture>

<!-- art:end -->

To reproduce a bug, run the smallest input that shows the wrong result on the current main branch, and write down the exact command, the exact output and what you expected. If you cannot make it fail, you cannot know that you fixed it.

## Use the main branch, not the release

The version you installed may be months old. Test the code you are going to change:

```bash
git fetch upstream
git switch -c fix/decimal-breakpoints upstream/main
```

If the bug is gone on main, say so in the issue. That comment is a useful contribution too.

## Make it small

Start from the report and remove things until the bug disappears. Then put the last thing back.

**Before:** "My dashboard writes wrong ids to the database."

**After:**

```python
df = pd.DataFrame({"id": [9007199254740993, 2], "price": [1.5, 2.5]})
list(generate_placeholder_parameter_pairs(df, "%s, %s", 10))
# [('(%s, %s), (%s, %s)', [9007199254740992.0, 1.5, 2.0, 2.5])]
```

That is the real reproduction from [a merged fix in aws/aws-sdk-pandas](../case-studies.md#pandas-int64). No database, no dashboard. Two rows, and anybody can see that the id changed from 993 to 992.

## Find the cause, not only the symptom

Ask why until the answer is a line of code.

1. The id is wrong in the database. Why?
2. It was sent as a float. Why?
3. The whole table was converted to one number type before being split into rows.

Stop at 3. A patch at level 1 or 2 hides the problem in one place and leaves it in the others. In this case five different writers shared the same function, so one fix at the cause repaired all of them.

Two commands that find causes quickly:

```bash
git log -S "parseInt" --oneline -- src/compare.ts   # when did this line appear?
git bisect start && git bisect bad && git bisect good v2.1.0
```

## Check that it is really a bug

Before you call it a bug, look for a source that says what the right behavior is:

- the documentation of the project
- a specification, such as ECMAScript, CSS or an RFC
- a sibling function that does it right
- a comment, a type or a test that states the intent

If the only source is your opinion, open an issue and ask. "This surprised me, is it intended?" is a perfectly good issue.

## Write the report as you go

Keep a note with four lines. It becomes the first half of your [pull request description](06-write-a-pull-request-description.md).

```text
Input:     cellToChildren('8029fffffffffff', 11)
Actual:    hangs, or later unrelated calls fail
Expected:  a clear memory error, like gridDisk
Cause:     output allocated without the size check
```

Now turn the reproduction into [a test that fails](04-write-a-failing-test-first.md).

> If you cannot make it fail, you cannot prove you fixed it.

<!-- next:start -->

Previous: [Finding real work](02-find-issues-to-work-on.md) · Next: [A test that fails first](04-write-a-failing-test-first.md)

<!-- next:end -->
