<!-- nav:start -->

**English** · [Português](translations/pt-BR/using-ai.md) · [Español](translations/es/using-ai.md) · [日本語](translations/ja/using-ai.md) · [简体中文](translations/zh-CN/using-ai.md)

<!-- nav:end -->

# Can I use AI to contribute to open source?

It depends on the project: some accept AI assisted work, some ask you to disclose it, and some do not accept it at all. Where it is allowed, the rule is the same as for any code: you understand it, you tested it, and you are the one responsible.

## Check the policy first

Look in `CONTRIBUTING.md`, in the pull request template and in the code of conduct:

```bash
grep -rniE "\bAI\b|LLM|copilot|generated" CONTRIBUTING.md .github docs | head
```

- **Not accepted:** respect it. Write the change yourself or choose another project.
- **Accepted with disclosure:** disclose it in the place and format they ask for.
- **Nothing written:** if a relevant part was generated, saying so is the safe choice. If someone asks, answer with the truth.

## Before you send it

1. **Understand every line.** You should be able to explain each one without opening the tool again.
2. **Run it.** Reproduce the bug yourself, watch the test fail, apply the change, watch it pass.
3. **Check every claim.** Tools invent function names, options, issue numbers and links. Open each one.
4. **Cut it down.** Generated changes tend to be bigger than necessary. Remove what the fix does not need.
5. **Check where it came from.** If a block looks copied from another project, find the license.

## Never paste output you have not reviewed

This applies to code, and also to descriptions, issue reports and replies. A long, confident and wrong comment takes minutes to generate and an hour to refute. That hour belongs to someone else.

When a reviewer asks you a question, answer in your own words. They want to know what you think, not what a tool thinks.

## Where it can help

- explaining an unfamiliar part of the code, which you then confirm by reading it
- suggesting edge cases for a test
- translating or correcting your English in a description
- finding which files to look at

## A disclosure you can copy

```text
I used an AI tool for the first draft of the test. I reviewed and
edited all of it, reproduced the bug on main at abc123, and ran the
full suite locally.
```

Write only what is true. If you did not run the suite, do not say that you did.

## Speed is the real risk

A tool can produce ten pull requests in an hour. Nobody can review ten pull requests in an hour, you included. Read [what not to do](what-not-to-do.md) before you scale anything, and [how to write a failing test first](guide/04-write-a-failing-test-first.md) to know that a change works.

> The tool can write the line. Only you can answer for it.

<!-- next:start -->

Previous: [What not to do](what-not-to-do.md)

<!-- next:end -->
