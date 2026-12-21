<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/08-fix-failing-ci-checks.md) · [Español](../translations/es/guide/08-fix-failing-ci-checks.md) · [日本語](../translations/ja/guide/08-fix-failing-ci-checks.md) · [简体中文](../translations/zh-CN/guide/08-fix-failing-ci-checks.md)

<!-- nav:end -->

# Why are my CI checks failing?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-08-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-08-light.svg">
  <img src="../assets/art/chapter-08-light.svg" alt="A pipeline with four stations, one of them blinking" width="100%">
</picture>

<!-- art:end -->

CI checks fail for one of four reasons: your change broke something, the project wants a format or file you did not add, the test was already broken on main, or the check needs a permission that a fork does not have. Open the log and find out which one before you push again.

## Read the log from the first error

```bash
gh pr checks                       # which checks failed
gh run view RUN_ID --log-failed    # only the failed steps
```

The last line usually says "exit code 1", which tells you nothing. Go up to the first error.

## The four reasons and what to do

| What you see | Likely cause | What to do |
| --- | --- | --- |
| A test in the area you changed | Your change | Run that single test locally and fix it |
| Lint, format, types, changelog, commit title | A project rule | Run the project's own command and commit the result |
| A test you never touched | Broken or unstable on main | Check main, then say it with a link |
| "Waiting for approval" or nothing runs | You are a first time contributor | Wait, a maintainer has to approve the run |
| Missing secret or token | The run comes from a fork | Nothing on your side, mention it once |

## Run the same commands locally

Find what CI really runs. It is in the repository:

```bash
ls .github/workflows
grep -n "run:" .github/workflows/*.yml
```

Then run those commands, not the ones you suppose:

```bash
npm run lint && npm run typecheck && npm test
```

## Is it broken on main too?

Check before you say it.

```bash
git switch --detach upstream/main
npm test -- path/to/failing.test.ts
git switch -
```

If it also fails there, write one line: "This test also fails on main at `abc123`, the run is here." Do not fix it in the same pull request, unless they ask.

## It passes for me and fails there

Usual differences:

- **Operating system.** Paths with `\`, line endings, file names that differ only by case.
- **Version.** CI may test the oldest supported version, not yours.
- **Time zone and language.** Try `TZ=UTC` and `LANG=C`.
- **Order.** Tests that share state pass alone and fail together.

## Do not push to see what happens

Each push can start dozens of jobs and send notifications to people. Reproduce first, push once. If you need to experiment, enable Actions on your own fork and test there.

## Sometimes nothing happens, and that is fine

On many projects the workflows of a new contributor only start after a maintainer approves them. In one of the [case studies](../case-studies.md#nmos-logging) a reviewer noticed that no check had run for exactly this reason. It is a safety measure and not a judgment about you.

If the checks are green and nobody comes, read [what to do with a stalled pull request](09-why-was-my-pull-request-rejected.md#what-to-do-when-nobody-answers).

> Read the first error, not the last line.

<!-- next:start -->

Previous: [Answering review](07-respond-to-code-review.md) · Next: [Stalled or rejected](09-why-was-my-pull-request-rejected.md)

<!-- next:end -->
