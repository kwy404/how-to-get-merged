<!-- nav:start -->

**English** · [Português](translations/pt-BR/checklist.md) · [Español](translations/es/checklist.md) · [日本語](translations/ja/checklist.md) · [简体中文](translations/zh-CN/checklist.md)

<!-- nav:end -->

# Pull request checklist

Use this one page checklist before you open a pull request. If you can check every line, the reviewer has what they need to say yes. On the [website version](https://kwy404.github.io/how-to-get-merged/checklist/) your progress is saved in your browser.

## Before writing code

- [ ] I read `CONTRIBUTING.md` and the pull request template
- [ ] I searched open and closed pull requests and issues for the same change
- [ ] The problem still exists on the current main branch
- [ ] There is an issue or a yes from a maintainer, if the project asks for one
- [ ] The tests pass on a clean checkout, or I know which ones do not

## The change

- [ ] It does one thing, and I can say it in one sentence
- [ ] It fixes the cause and not only the symptom
- [ ] The diff has no unrelated formatting, lock file or debug lines
- [ ] I can explain every line

## The proof

- [ ] There is a test that fails without the change and passes with it
- [ ] I ran the test suite, the linter and the type check of the project
- [ ] For docs, I linked the source that proves the new text

## The description

- [ ] The title says what changes, in the format the project uses
- [ ] It explains the problem, the cause, the change and the proof
- [ ] The issue is linked with `Fixes` or `Related to`
- [ ] It says what I did not test or did not change
- [ ] I followed the AI policy of the project, if it has one

## After opening

- [ ] I watched the checks finish and read the first error if one failed
- [ ] I have time to answer the review this week

Each block has a chapter behind it: [finding work](guide/02-find-issues-to-work-on.md), [small changes](guide/05-keep-pull-requests-small.md), [failing tests](guide/04-write-a-failing-test-first.md), [descriptions](guide/06-write-a-pull-request-description.md) and [CI](guide/08-fix-failing-ci-checks.md).

> If you have to skip a line, say which one in the description.

<!-- next:start -->

Previous: [Case studies](case-studies.md) · Next: [Templates](templates.md)

<!-- next:end -->
