<!-- nav:start -->

**English** · [Português](../translations/pt-BR/guide/04-write-a-failing-test-first.md) · [Español](../translations/es/guide/04-write-a-failing-test-first.md) · [日本語](../translations/ja/guide/04-write-a-failing-test-first.md) · [简体中文](../translations/zh-CN/guide/04-write-a-failing-test-first.md)

<!-- nav:end -->

# How to write a failing test first

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/art/chapter-04-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/art/chapter-04-light.svg">
  <img src="../assets/art/chapter-04-light.svg" alt="Two traffic style lights, one with a cross and one with a check, joined by a line" width="100%">
</picture>

<!-- art:end -->

Write the test before the fix, run it, and watch it fail for the reason you expect. Then change the code and watch the same test pass. That pair of results, red then green, is the strongest argument a pull request can carry.

Of the 268 merged pull requests counted for this guide, 253 changed at least one test file.

## The loop

```bash
# 1. add the test, do not touch the source
npx vitest run src/variants.test.ts -t "decimal values"   # must FAIL

# 2. fix the source
npx vitest run src/variants.test.ts -t "decimal values"   # must PASS

# 3. run everything
npx vitest run
```

Already wrote the fix? You can still check the test honestly. Put the old source back and run it again:

```bash
git stash push -- src/variants.ts   # hide only the fix
npx vitest run src/variants.test.ts # must FAIL
git stash pop
```

A test that passes with and without your change proves nothing.

## Put it where the project would put it

Find the test file for the function you changed, then copy the style of its neighbors: same names, same helpers, same assertions. Do not bring a new test library. Do not create a new folder.

**Before:** a new `my-fix.test.js` with its own setup.

**After:** one more row in the table that already exists. The whole test of [a merged fix in playwright-python](https://github.com/microsoft/playwright-python/pull/3209) is one line:

```python
        ("", ""),
        (1.5, "1.5"),
```

## Test the edge, not only the example

One case shows the bug. A second case protects the behavior that must not change.

- the input that failed
- the closest input that already worked
- the same path in its sibling, if there is one

In [a merged fix in Tailwind CSS](../case-studies.md#tailwind-decimals), an automated review noted that container queries had their own code path. A second test for that path was pushed a few minutes later.

## What if the project has no tests?

Then show the evidence in another way, and say that you did.

- **Shell scripts:** run them with small fake commands on the `PATH` and paste the output before and after. That is how [a fix in disney/meteor-base](../case-studies.md#meteor-exit) was shown to work.
- **Documentation:** link the source that proves the new text.
- **Build files:** list the configurations you built.
- **Visual changes:** two screenshots, same size, before and after.

## Only claim what you ran

Write the exact command and the exact result. If you could not run part of the suite, say which part and why. "I could not run the Spark tests here" makes a reviewer trust the rest. A false "all tests pass" is found by CI in ten minutes and costs you much more.

Next: [keep the change small](05-keep-pull-requests-small.md).

> Red, then green. Everything else in a pull request is commentary.

<!-- next:start -->

Previous: [Reproducing it](03-reproduce-a-bug.md) · Next: [Keeping it small](05-keep-pull-requests-small.md)

<!-- next:end -->
