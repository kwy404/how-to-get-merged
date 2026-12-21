<!-- nav:start -->

**English** · [Português](translations/pt-BR/CONTRIBUTING.md) · [Español](translations/es/CONTRIBUTING.md) · [日本語](translations/ja/CONTRIBUTING.md) · [简体中文](translations/zh-CN/CONTRIBUTING.md)

<!-- nav:end -->

# How to contribute to this guide

Contributions are welcome: corrections, better examples, translations and your line in the [first merges list](first-merges.md). Keep the change small, explain it in two sentences, and link a source for any fact.

## What helps most

- a mistake in a command, a link or a translation
- an example that is clearer than the one we have
- a question that the FAQ does not answer
- a new language

## Ground rules

- **Facts need a source.** Every statement about a pull request must be visible in that pull request.
- **Be kind to people.** No names in negative examples.
- **Plain words.** Short paragraphs, no filler, no emoji, and no long dashes. The check script looks for this.
- **One change per pull request.** We follow [our own advice](guide/05-keep-pull-requests-small.md).

## Where things are

| What | Where |
| --- | --- |
| Chapters | `guide/` and `translations/<language>/guide/` |
| README, case studies, menus and FAQ text | `_data/i18n/<language>.json` |
| Numbers | `_data/stats.json` |
| Pictures | `assets/art/` |
| Website layout | `_layouts/`, `_includes/`, `assets/site/` |

`README.md`, `case-studies.md`, `_config.yml` and the blocks between `<!-- nav:start -->` style comments are generated. Edit the data file and run the script:

```bash
python3 scripts/sync.py     # writes the generated parts
python3 scripts/check.py    # links, headings, languages, style
```

Both use only the Python standard library.

## Translations

All five languages have the same files. If you change the meaning of a text in one language, change it in the others when you can. If you cannot, say so in the pull request and someone else will do it.

Translate the idea, not the words. Read it aloud. If nobody would say it like that, rewrite it.

## License

Text is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). By contributing, you agree to publish your work under the same license.
