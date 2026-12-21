<!-- nav:start -->

**English** · [Português](translations/pt-BR/glossary.md) · [Español](translations/es/glossary.md) · [日本語](translations/ja/glossary.md) · [简体中文](translations/zh-CN/glossary.md)

<!-- nav:end -->

# Open source glossary: what do LGTM, nit and rebase mean?

LGTM means "looks good to me" and is how a reviewer says that they approve a change. A nit is a small detail that should not block the merge. This page explains the words you will meet in a pull request.

## Words in reviews

| Word | Meaning |
| --- | --- |
| LGTM | Looks good to me. An approval |
| nit | A small detail, usually optional |
| PTAL | Please take another look |
| WIP | Work in progress, not ready for review |
| blocking | Must be solved before the merge |
| follow up | A separate, later pull request |
| out of scope | Good or bad, it does not belong in this change |
| bikeshedding | A long debate about something of little weight |
| superseded | Another change made this one unnecessary |
| drive by | A contribution from someone who does not stay |

## Words in git and GitHub

| Word | Meaning |
| --- | --- |
| fork | Your own copy of the repository |
| upstream | The original repository you forked from |
| branch | A separate line of work |
| draft | A pull request that is open but not ready |
| rebase | Move your commits on top of the latest main |
| squash | Join all commits into one when merging |
| force push | Replace the remote history of your branch |
| conflict | Two changes touched the same lines |
| merge queue | A line where approved changes are tested one by one |

## Words in projects

| Word | Meaning |
| --- | --- |
| maintainer | A person who decides what is merged |
| triage | Sorting new issues: real, duplicate, needs information |
| good first issue | A task marked as suitable for a new contributor |
| CI | Continuous integration, the automatic checks |
| flaky test | A test that fails sometimes without a reason in your change |
| regression | Something that worked before and stopped working |
| changelog | The list of changes in each version |
| changeset | A small file that describes your change for the changelog |
| CLA | Contributor license agreement, signed once |
| DCO | Developer certificate of origin, a `Signed-off-by` line in each commit |
| semver | Version numbers that say if an update can break you |
| backport | Bringing a fix to an older version |

See the words in use in the [case studies](case-studies.md), or learn [how to respond to a review](guide/07-respond-to-code-review.md).

> Nobody was born knowing what PTAL means. Ask.

<!-- next:start -->

Previous: [Templates](templates.md) · Next: [What not to do](what-not-to-do.md)

<!-- next:end -->
