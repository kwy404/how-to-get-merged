<!-- nav:start -->

**English** · [Português](translations/pt-BR/what-not-to-do.md) · [Español](translations/es/what-not-to-do.md) · [日本語](translations/ja/what-not-to-do.md) · [简体中文](translations/zh-CN/what-not-to-do.md)

<!-- nav:end -->

# Open source contribution mistakes: what not to do

The mistakes that get contributors ignored are mostly about volume and attention: too many pull requests at once, changes nobody needs, and pressure on people who work for free. Each one below has a better option.

## Do not open dozens of pull requests in a day

This one comes from the author of this guide. In December 2026 he opened pull requests in 51 repositories in 24 hours. A maintainer looked at the activity, objected in public, and asked him to focus on known problems, because that project already had a long backlog.

The objection was fair. From the other side, a burst like that looks the same as spam. The maintainer cannot see how much care went into each one. What they see is a stranger who may not be there to answer the review.

**The lesson:** even a correct change can cost more attention than it gives back.

**Do instead:** a few open pull requests at a time, in projects you follow, and answer those before opening more.

## Do not send drive by noise

A pull request that only changes a word you like more, a badge, or a `README` link to your own tool is work for the maintainer and gain for you.

**Do instead:** ask what the project needs. The issue list usually says.

## Do not farm whitespace and typos

Fixing one typo that confuses readers is fine. Opening ten pull requests with one comma each to grow a number is not. Events such as Hacktoberfest have rules against it, and maintainers remember the names.

**Do instead:** read the whole page, fix everything that is wrong in it, and send one pull request.

## Do not ping people

Mentioning five maintainers, asking "any update?" every two days, or writing to someone's private address does not make a review faster.

**Do instead:** one polite comment after two or three weeks. See [what to do when nobody answers](guide/09-why-was-my-pull-request-rejected.md#what-to-do-when-nobody-answers).

## Do not skip the search

Two people fixing the same bug means that one of them worked for nothing.

```bash
gh pr list -R owner/repo --state all --search "function name"
```

**Do instead:** search open and closed pull requests, then the main branch, then start.

## Do not ask to be assigned to everything

"Please assign me" on eight issues blocks eight issues.

**Do instead:** take one, post what you found, and open the pull request.

## Do not send code you cannot explain

If a reviewer asks "why this line?" and you do not know, the review is over. It does not matter where the line came from. See [using AI honestly](using-ai.md).

## Do not argue to win

You can be right and still not get merged. The people who maintain the project choose what to maintain.

**Do instead:** show evidence once, offer an alternative, accept the decision.

## Do not disappear

An open review with no answer blocks a fix that others may need.

**Do instead:** if you cannot continue, say it. "I have no time for this, feel free to take it over" is a good message.

Before you send anything, go through the [checklist](checklist.md).

> Attention is the scarcest resource in open source. Spend it like it is yours.

<!-- next:start -->

Previous: [Glossary](glossary.md) · Next: [Using AI](using-ai.md)

<!-- next:end -->
