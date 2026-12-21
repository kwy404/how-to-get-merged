<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/01-choose-an-open-source-project.md) · [Español](../translations/es/guide/01-choose-an-open-source-project.md) · [日本語](../translations/ja/guide/01-choose-an-open-source-project.md) · [简体中文](../translations/zh-CN/guide/01-choose-an-open-source-project.md)

<!-- nav:end -->

# How to choose an open source project to contribute to

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-01-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-01-light.svg">
  <img src="../assets/art/chapter-01-light.svg" alt="A magnifying glass over a field of small repositories, one of them glowing" width="100%">
</picture>

<!-- art:end -->

Choose a project you already use, that merged pull requests from outsiders in the last month, and that you can build and test on your own machine. If one of these three is missing, your first pull request will probably wait or fail for reasons that have nothing to do with your code.

## Start from what you already use

Open the lock file of something you work on. Every name in it is a project whose users include you, and you already know what it should do.

```bash
npm ls --depth=0        # JavaScript
pip list                # Python
cargo tree --depth 1    # Rust
```

Look also at the tools around your code: the linter, the test runner, the docs site you had open this morning. A user notices problems that a visitor never will.

## Check that the project is alive

A quiet repository can be finished, or it can be abandoned. Three checks take two minutes:

1. **Recent merges.** Open the closed pull requests and filter by `is:pr is:merged sort:updated-desc`. Look at the dates.
2. **Merges from outsiders.** Open five merged pull requests. If all five are from the same two people, outside work may not be welcome or may not be seen.
3. **Replies.** Open three recent pull requests from new contributors. Did a person answer?

With the GitHub CLI:

```bash
gh pr list -R owner/repo --state merged --limit 20 \
  --json number,title,author,mergedAt
```

## Read the rules before the code

Find `CONTRIBUTING.md`, the pull request template, and the section about tests. They tell you things you cannot guess:

- whether an issue must exist before a pull request
- how commits and titles should look
- whether you must sign a CLA or add a sign off line
- whether AI assisted work is accepted and how to disclose it

Some projects close any pull request without a linked issue, even a correct one. It is in the rules, so it is on you to know. More on this in [why pull requests get rejected](09-why-was-my-pull-request-rejected.md).

## Prove you can run it

Before looking for something to change, make the project work without changes.

```bash
git clone https://github.com/you/repo && cd repo
git remote add upstream https://github.com/owner/repo
# then the install and test commands from CONTRIBUTING.md
```

If the tests pass on a clean checkout, you have a baseline. If they fail, write down which ones. You will need that list to show that your change did not break them. And if the setup docs are wrong, you just found your first contribution.

## Big project or small project?

| | Big project | Small project |
| --- | --- | --- |
| Review | More people, more rules, more waiting | One person, fast or never |
| Setup | Often heavy | Usually light |
| Tests | Strict, which protects you | Sometimes none |
| Good for | A small, precise fix | Learning the full cycle |

There is no wrong answer. The merged pull requests behind this guide are in 121 repositories, from very large ones to projects kept by one person.

> Contribute where you are a user first. You already know what right looks like.

<!-- next:start -->

Previous: [Home](../README.md) · Next: [Finding real work](02-find-issues-to-work-on.md)

<!-- next:end -->
