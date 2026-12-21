<!-- nav:start -->

**English** · [Português](translations/pt-BR/case-studies.md) · [Español](translations/es/case-studies.md) · [日本語](translations/ja/case-studies.md) · [简体中文](translations/zh-CN/case-studies.md)

<!-- nav:end -->

# Pull request examples: 18 real case studies

These pull request examples were all merged, and each one links to the original so you can read the diff and the whole conversation. They cover fixes, features, documentation, tests, types and performance.

Every statement comes from the pull request itself. When there was no review discussion, it says so. The type names the effect of the change: the one marked perf used the prefix fix in its title.

## All the cases

| Case | Type | Project | Size |
| --- | --- | --- | --- |
| [Sorting breakpoints with decimals in Tailwind CSS](#tailwind-decimals) | `fix` | tailwindcss | +76 / -1 |
| [Async start options for language clients](#lsp-async-options) | `feat` | vscode-languageserver-node | +564 / -15 |
| [Seven dead links in papers-we-love](#papers-links) | `docs` | papers-we-love | +7 / -7 |
| [Large integers changed on the way to the database](#pandas-int64) | `fix` | aws-sdk-pandas | +24 / -1 |
| [A new option for a Vue lint rule](#vue-script-setup) | `feat` | eslint-plugin-vue | +136 / -4 |
| [Files written to disk twice in Rsbuild](#rsbuild-double-write) | `perf` | rsbuild | +24 / -1 |
| [Removing a listener added with once() in Puppeteer](#puppeteer-off-once) | `fix` | puppeteer | +166 / -9 |
| [Debugging only the right process in VS Code](#debugger-smart-attach) | `feat` | vscode-js-debug | +58 / -5 |
| [A test script that hid its own failures](#meteor-exit) | `test` | meteor-base | +1 / -1 |
| [A missing type declaration in NVIDIA stdexec](#stdexec-deduction) | `types` | stdexec | +10 / -0 |
| [Message hooks for a JSON RPC library](#lsp-message-hooks) | `feat` | vscode-languageserver-node | +675 / -12 |
| [One missing sentence in Google's Rust course](#rust-course-path) | `docs` | comprehensive-rust | +4 / -1 |
| [Formatting big numbers in Mozilla Rhino](#rhino-bigint-locale) | `fix` | rhino | +144 / -6 |
| [Listing tests with a pattern in Google Mobly](#mobly-regex) | `feat` | mobly | +47 / -2 |
| [Tests that broke the build at Valve](#fossilize-tests) | `test` | Fossilize | +10 / -8 |
| [A wrong type in the Discord API docs](#discord-team-user) | `docs` | discord-api-docs | +6 / -6 |
| [Bringing Python up to date with JavaScript in BudouX](#budoux-separators) | `feat` | budoux | +11 / -0 |
| [A silent 404 in Sony's nmos-cpp](#nmos-logging) | `fix` | nmos-cpp | +7 / -0 |

<a id="tailwind-decimals"></a>

## Sorting breakpoints with decimals in Tailwind CSS

[tailwindlabs/tailwindcss #20512](https://github.com/tailwindlabs/tailwindcss/pull/20512) · `fix` · +76 / -1

- **Problem:** Breakpoints such as `40.25rem` and `40.5rem` were compared with `parseInt`, so they counted as equal. The smaller one could be written later in the stylesheet and win.
- **Change:** The comparison uses `parseFloat`. One line of source.
- **Proof:** A test that sorts four decimal breakpoints. It fails without the change. The full package suite was run and its result written in the description.
- **Review:** An automated review noted that container queries were mentioned in the changelog but not tested. A second test was pushed a few minutes later. A maintainer approved the same day.
- **Lesson:** When you say that a change covers two cases, test both.

<a id="lsp-async-options"></a>

## Async start options for language clients

[microsoft/vscode-languageserver-node #1958](https://github.com/microsoft/vscode-languageserver-node/pull/1958) · `feat` · +564 / -15

- **Problem:** An extension could compute its start options with a function, but if the function returned a promise the server received `{}` without any error. The issue had been open since 2023 with the label help wanted.
- **Change:** The client now waits for the promise, both for the options and for each feature that fills the start parameters. When nothing is async, it works exactly as before.
- **Proof:** 441 of the 564 added lines are integration tests, including a server that closes while the options are still pending.
- **Review:** An automated review found a real race: an old start could stop the restarted server. It was fixed with tests. Later the maintainer asked why the change was necessary, and the answer listed concrete APIs that only exist as async.
- **Lesson:** Be ready to answer "why do we need this?" with real uses, even late in the review.

<a id="papers-links"></a>

## Seven dead links in papers-we-love

[papers-we-love/papers-we-love #905](https://github.com/papers-we-love/papers-we-love/pull/905) · `docs` · +7 / -7

- **Problem:** Seven links to papers returned 404.
- **Change:** Each link was replaced by a copy of the same work. Two more dead links had no good replacement and were left out, and the description said so.
- **Proof:** The title and authors of the papers were checked on the first page. For two books, the description said that only the opening of the file had been confirmed.
- **Review:** The reviewer asked for live copies from authors and universities instead of archived ones, and suggested them. All were applied, and it was merged on the day it was opened, less than 19 hours later.
- **Lesson:** In documentation, the source is the test. Say what you checked and what you did not.

<a id="pandas-int64"></a>

## Large integers changed on the way to the database

[aws/aws-sdk-pandas #3547](https://github.com/aws/aws-sdk-pandas/pull/3547) · `fix` · +24 / -1

- **Problem:** When a table had only numeric columns, whole numbers were sent as decimals. Ids above 2 to the power of 53 were stored with a different value and no error.
- **Change:** The rows are now converted without forcing all columns into one number type. Three added lines in a helper shared by five database writers.
- **Proof:** Two tests that fail before and pass after, plus a reproduction with two rows in the description.
- **Review:** One of the CI runs reported by the maintainer failed during the review, and the next one passed. Another commit then handled time differences, and it was approved. It took 50 days.
- **Lesson:** Look for the shared function. One fix at the cause repaired five writers.

<a id="vue-script-setup"></a>

## A new option for a Vue lint rule

[vuejs/eslint-plugin-vue #3149](https://github.com/vuejs/eslint-plugin-vue/pull/3149) · `feat` · +136 / -4

- **Problem:** The rule that requires a component name ignored components written with `<script setup>`.
- **Change:** A new option, `checkScriptSetup`, off by default, as proposed in the issue.
- **Proof:** Valid and invalid cases for each form, documentation and a changeset for the release notes.
- **Review:** The reviewer found a case that gave a false result, a component defined inside the script, and asked for a good example in the docs. Both were added in one commit, with a test that fails without the change. In a second round, a helper had been renamed on the main branch and the code was updated.
- **Lesson:** A new option that is off by default is easy to accept. Nobody's project breaks.

<a id="rsbuild-double-write"></a>

## Files written to disk twice in Rsbuild

[web-infra-dev/rsbuild #8556](https://github.com/web-infra-dev/rsbuild/pull/8556) · `perf` · +24 / -1

- **Problem:** With `writeToDisk: true` the compiler wrote each file, and then a second step wrote the same content again.
- **Change:** The second write is skipped when the compiler already uses the real file system. The title used the prefix fix, but the effect is less work on each build.
- **Proof:** A new test that fails before the change, and a run of the dev server: three files written twice before, once after.
- **Review:** No discussion. It was approved and merged about four hours after it was opened.
- **Lesson:** Performance is not only about benchmarks. Counting how many times something happens is also proof.

<a id="puppeteer-off-once"></a>

## Removing a listener added with once() in Puppeteer

[puppeteer/puppeteer #15806](https://github.com/puppeteer/puppeteer/pull/15806) · `fix` · +166 / -9

- **Problem:** `page.once('load', handler)` followed by `page.off('load', handler)` did not remove the listener.
- **Change:** `once()` now remembers which wrapper belongs to which handler, and `off()` accepts either one.
- **Proof:** Unit tests in two files, including the order in which listeners are removed.
- **Review:** The reviewer asked for changes twice. First, a sequence that still failed for request listeners. Then, an outdated paragraph in the description, because the description becomes the commit message. Each point was answered by number, with the commit.
- **Lesson:** Keep the description up to date during the review. It may be what stays in the history.

<a id="debugger-smart-attach"></a>

## Debugging only the right process in VS Code

[microsoft/vscode-js-debug #2443](https://github.com/microsoft/vscode-js-debug/pull/2443) · `feat` · +58 / -5

- **Problem:** When a program was started through `yarn` or `npm`, the debugger attached to every process in the chain. A setting to filter them existed, but only for the integrated terminal.
- **Change:** The same filter can be used in launch configurations. An empty list keeps the old behavior.
- **Proof:** Two integration tests: a process that matches is debugged and one that does not match is left alone. Option docs and changelog were updated too.
- **Review:** The implementation followed the hints that were already in the issue. The first approval came on the day it was opened, and it was merged three days later without change requests.
- **Lesson:** Read the whole issue. The maintainer may have already told you how they want it done.

<a id="meteor-exit"></a>

## A test script that hid its own failures

[disney/meteor-base #211](https://github.com/disney/meteor-base/pull/211) · `test` · +1 / -1

- **Problem:** In a shell script, a function used `exit` when a test failed. That ended the whole script, so the failure summary was never printed and the other versions were not tested.
- **Change:** `exit` became `return`. One word.
- **Proof:** The script had no tests, so it was run with small fake versions of `docker`, `curl`, `npm` and `node`. The output before and after is in the description.
- **Review:** No discussion. It was merged about a month later.
- **Lesson:** No test suite is not an excuse. Fake the tools around the code and show both outputs.

<a id="stdexec-deduction"></a>

## A missing type declaration in NVIDIA stdexec

[NVIDIA/stdexec #2289](https://github.com/NVIDIA/stdexec/pull/2289) · `types` · +10 / -0

- **Problem:** The C++ standard declares a deduction guide for `inplace_stop_callback`. The library did not have it, so valid code did not compile.
- **Change:** The missing guide, copied from the standard, right after the class.
- **Proof:** A compile time test that checks the deduced type. The description also says which file could not be built locally because of a compiler error that also happens on main.
- **Review:** A maintainer had to start the CI by hand for a new contributor. Then it was approved and merged.
- **Lesson:** For types, the specification is the best argument. Link the exact section.

<a id="lsp-message-hooks"></a>

## Message hooks for a JSON RPC library

[microsoft/vscode-languageserver-node #1925](https://github.com/microsoft/vscode-languageserver-node/pull/1925) · `feat` · +675 / -12

- **Problem:** Users of `vscode-jsonrpc` could look at the messages they received but not change the ones they sent. The issue needed it for tracing.
- **Change:** Two new hooks, one for outgoing and one for incoming messages. Existing strategies behave as before.
- **Proof:** 522 added lines of tests, about order, cancellation and errors.
- **Review:** The maintainer left detailed comments, and all of them were answered in one round. Weeks later they questioned the design itself: did the outgoing hook need to be async? It was changed to synchronous, and the code that kept the order of pending messages was removed.
- **Lesson:** The best review comment may be the one that asks you to delete your cleverest part.

<a id="rust-course-path"></a>

## One missing sentence in Google's Rust course

[google/comprehensive-rust #3286](https://github.com/google/comprehensive-rust/pull/3286) · `docs` · +4 / -1

- **Problem:** The slides said to run `cargo embed`, but not in which folder.
- **Change:** Three more lines in the speaker notes, with the path.
- **Proof:** The path was checked in the repository: the needed configuration files are there.
- **Review:** No discussion. It waited more than two months and was approved and merged on the same day.
- **Lesson:** A missing path is a real problem. Small documentation changes can wait a long time, and that is not a no.

<a id="rhino-bigint-locale"></a>

## Formatting big numbers in Mozilla Rhino

[mozilla/rhino #2534](https://github.com/mozilla/rhino/pull/2534) · `fix` · +144 / -6

- **Problem:** `(1234n).toLocaleString('en-US')` failed, because the language was read as a number base.
- **Change:** The method got its own implementation, following the specification.
- **Proof:** Tests modeled on the ones that already existed for normal numbers, and a test from the official JavaScript suite that started to pass.
- **Review:** A reviewer liked the fix and suggested supporting language names too, as normal numbers did. The author moved the shared part into a helper, so both use the same code.
- **Lesson:** If the project solved the same problem next door, follow that solution.

<a id="mobly-regex"></a>

## Listing tests with a pattern in Google Mobly

[google/mobly #1076](https://github.com/google/mobly/pull/1076) · `feat` · +47 / -2

- **Problem:** Selectors such as `re:test_.*` worked when running tests and failed when listing them. The two features had been added separately.
- **Change:** The listing now expands the pattern with the same matching rule used when running.
- **Proof:** Two tests that fail before, and a third that passes before and after and protects the error message.
- **Review:** The approval noted that it matches the existing behavior. It was merged four weeks after it was opened.
- **Lesson:** Two features that never met are a good place to look for work.

<a id="fossilize-tests"></a>

## Tests that broke the build at Valve

[ValveSoftware/Fossilize #315](https://github.com/ValveSoftware/Fossilize/pull/315) · `test` · +10 / -8

- **Problem:** Two tests needed a library that only exists when an option is on. With the option off, the project did not build.
- **Change:** The two tests are now inside a condition for that option.
- **Proof:** The project was built in both configurations and the tests passed in each.
- **Review:** No discussion. It was merged five minutes after it was opened.
- **Lesson:** Try the build options that nobody uses. Then say exactly which ones you tried.

<a id="discord-team-user"></a>

## A wrong type in the Discord API docs

[discord/discord-api-docs #8626](https://github.com/discord/discord-api-docs/pull/8626) · `docs` · +6 / -6

- **Problem:** The documentation said that a team member has a partial user object. The API returns a complete one.
- **Change:** One row of the table. The rest of the diff is the table being realigned, and the description explains that.
- **Proof:** The official API schema, which already described the complete object.
- **Review:** Approved with a thank you and merged five days after it was opened.
- **Lesson:** If the diff looks bigger than the change, explain why before somebody asks.

<a id="budoux-separators"></a>

## Bringing Python up to date with JavaScript in BudouX

[google/budoux #1457](https://github.com/google/budoux/pull/1457) · `feat` · +11 / -0

- **Problem:** BudouX decides where Japanese text can break. The JavaScript version respected breaks that were already in the text. The Python version added them again.
- **Change:** The Python version now skips those positions. Four lines of source and one test.
- **Proof:** A test that fails before and passes after, and an example with both outputs in the description.
- **Review:** No discussion. It was approved and merged within an hour.
- **Lesson:** Two versions of the same library are a map of missing work.

<a id="nmos-logging"></a>

## A silent 404 in Sony's nmos-cpp

[sony/nmos-cpp #524](https://github.com/sony/nmos-cpp/pull/524) · `fix` · +7 / -0

- **Problem:** When one item of a bulk request was not found, the answer said so but the log did not. It was hard to know what had failed.
- **Change:** A log line for items that are not found or are in conflict.
- **Proof:** The change follows how the neighboring cases are logged. There is no new test, only seven added lines.
- **Review:** Two reviewers had different views on where to log and at which level. The author changed the place twice, offered both options and waited for a decision. One reviewer noticed that the checks had never run, because a first contribution needs approval.
- **Lesson:** When reviewers disagree, offer both versions and let them choose.

Want to do the same? Start with [how to find issues to work on](guide/02-find-issues-to-work-on.md) and keep the [checklist](checklist.md) open.

> Read ten merged pull requests in a project before you write your first one there.

<!-- next:start -->

Previous: [Building a reputation](guide/10-build-an-open-source-reputation.md) · Next: [Checklist](checklist.md)

<!-- next:end -->
