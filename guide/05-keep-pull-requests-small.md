<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/05-keep-pull-requests-small.md) · [Español](../translations/es/guide/05-keep-pull-requests-small.md) · [日本語](../translations/ja/guide/05-keep-pull-requests-small.md) · [简体中文](../translations/zh-CN/guide/05-keep-pull-requests-small.md)

<!-- nav:end -->

# How big should a pull request be?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-05-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-05-light.svg">
  <img src="../assets/art/chapter-05-light.svg" alt="A large block split into small pieces, one of them moving forward" width="100%">
</picture>

<!-- art:end -->

A pull request should contain one change that a reviewer can understand in one sitting. For the 268 merged pull requests counted here, the median size is 21 changed lines in 2 files, tests included, and 214 of them changed 50 lines or fewer.

Small is not a rule about numbers. It means one idea.

## One pull request, one reason

Try to describe the change in a single sentence without the word "and".

- "Sort decimal breakpoints as numbers." Good.
- "Sort decimal breakpoints as numbers and rename the helpers and update the linter." Three pull requests.

When you find a second problem on the way, write it down and leave it alone. Mention it in the description if it matters. The author of [a docs fix in papers-we-love](../case-studies.md#papers-links) listed two dead links that were left out, and the reviewer agreed they could go in a separate change.

## Remove what does not belong

Read your own diff before anyone else does:

```bash
git diff upstream/main --stat
git diff upstream/main
```

Look for:

- files your editor reformatted
- a lock file that changed without a new dependency
- debug prints and commented code
- renamed variables that were fine before

To take a file back to the original:

```bash
git restore --source upstream/main -- package-lock.json
```

**Before:** 14 files, 380 lines, and the fix is somewhere in `utils.ts`.

**After:** 2 files, 21 lines. One line of fix, the rest is the test.

## When the change has to be big

Some features need hundreds of lines. Two merged features in `vscode-languageserver-node` added [564](../case-studies.md#lsp-async-options) and [675](../case-studies.md#lsp-message-hooks) lines, mostly tests. What made them reviewable:

- an open issue where the idea had already been discussed
- existing behavior left exactly as it was when the feature is not used
- a description with a design section, not only a list of files
- tests for each promise made in that section

If you can split it, do it: first the refactor that changes nothing, then the behavior. Say in the first one that a second is coming.

## Commits: tidy, but do not suffer

Check how the project merges. If it squashes, your commit history does not survive and only the title and description matter. If it keeps commits, give each one a clear message.

After review starts, prefer adding commits to rewriting history. The reviewer can then see what changed since the last look. Squash only if the project asks.

Next: [write the description](06-write-a-pull-request-description.md).

> Every line you do not change is a line nobody has to review.

<!-- next:start -->

Previous: [A test that fails first](04-write-a-failing-test-first.md) · Next: [Writing the pull request](06-write-a-pull-request-description.md)

<!-- next:end -->
