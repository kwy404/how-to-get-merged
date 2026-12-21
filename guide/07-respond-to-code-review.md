<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/07-respond-to-code-review.md) · [Español](../translations/es/guide/07-respond-to-code-review.md) · [日本語](../translations/ja/guide/07-respond-to-code-review.md) · [简体中文](../translations/zh-CN/guide/07-respond-to-code-review.md)

<!-- nav:end -->

# How to respond to code review comments

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-07-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-07-light.svg">
  <img src="../assets/art/chapter-07-light.svg" alt="Two speech bubbles connected by a line that passes between them" width="100%">
</picture>

<!-- art:end -->

Answer every comment, either with a change and the commit that contains it or with a reason why not. Do it calmly, do it in one round, and push the fix before you reply that it is fixed.

## The reply that works

Say what you did, where, and how you checked it.

```text
Done in df52345: components inside <script setup> are now ignored,
with a test for the case you mentioned. The test fails without the change.
```

This is close to a real reply in [a feature merged in eslint-plugin-vue](../case-studies.md#vue-script-setup). The reviewer can check it in seconds.

Replies that make a reviewer work more:

- "Done." Done where?
- "It works for me." What did you run?
- silence, and a push with ten new commits

## When the reviewer is right

Say thanks once, fix it, and look for the same problem in the rest of your change. If the comment was "add a test for X", ask yourself what else is like X.

A review can also ask for more than you planned. In [a fix in uber/h3-js](https://github.com/uber/h3-js/pull/239), the reviewer approved and asked whether five other functions needed the same protection. They did, and the same pull request covered them.

## When you do not agree

Bring evidence, not volume: a test, a link to the spec, the output of the program. Then offer a choice.

```text
I kept it as an option because the default would start reporting
errors in existing projects. If you prefer it on by default I can
change it. Which one do you want?
```

The project belongs to the people who will maintain your code after you leave. If they still prefer the other way after hearing you, do it their way.

## When two reviewers disagree

Do not pick a side in silence. Summarize both options in two lines, say that you can do either one, and ask. In [a change in sony/nmos-cpp](../case-studies.md#nmos-logging), two reviewers had different views on the log level. The author offered both versions and implemented the one they settled on.

## When the design itself is questioned

It hurts, and it is often the most useful comment you will get. In [a feature in vscode-languageserver-node](../case-studies.md#lsp-message-hooks), the maintainer asked late in the review whether the hook could be synchronous. The author changed it, and a whole set of code that handled ordering was no longer needed.

## Working with the review on git

```bash
git fetch upstream
git merge upstream/main     # or rebase, if the project asks for it
git push                    # small commits, easy to follow
```

- Accept suggestions that are exactly right with the button, then pull.
- Do not force push in the middle of a review unless asked.
- Mark a thread as resolved only if the project leaves that to authors.
- Update the description when the behavior changes. It may become the commit message.

## Automated reviewers

Many projects run review bots. Treat a bot like a careful stranger: sometimes right, sometimes not. Check the claim by running the code. If it is right, fix it. If it is wrong, say why in one line, because a person will read it later.

When the checks turn red, see [why CI fails](08-fix-failing-ci-checks.md).

> A review is not a grade. It is the second half of the work.

<!-- next:start -->

Previous: [Writing the pull request](06-write-a-pull-request-description.md) · Next: [Dealing with CI](08-fix-failing-ci-checks.md)

<!-- next:end -->
