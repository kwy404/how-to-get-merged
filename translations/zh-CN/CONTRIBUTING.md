<!-- nav:start -->

[English](../../CONTRIBUTING.md) · [Português](../pt-BR/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · **简体中文**

<!-- nav:end -->

# 如何为本指南做贡献

欢迎各种贡献：修正、更好的例子、翻译，以及在[首次合并列表](first-merges.md)中加上你的一行。请保持改动小巧，用两句话说明，并为任何事实附上出处链接。

## 最有帮助的贡献

- 命令、链接或翻译中的错误
- 比现有例子更清楚的例子
- 常见问题里没有回答的问题
- 一种新的语言

## 基本规则

- **事实需要出处。** 关于某个 pull request 的每一条陈述，都必须能在那个 pull request 中看到。
- **善待他人。** 反面例子中不出现人名。
- **用词平实。** 段落简短，不说废话，不用表情符号，也不用长破折号。检查脚本会查找这些。
- **一个 pull request 只做一项改动。** 我们遵循[自己的建议](guide/05-keep-pull-requests-small.md)。

## 各种内容在哪里

| 内容 | 位置 |
| --- | --- |
| 章节 | `guide/` 和 `translations/<语言>/guide/` |
| README、案例研究、菜单和常见问题 | `_data/i18n/<语言>.json` |
| 数字 | `_data/stats.json` |
| 图片 | `assets/art/` |
| 网站布局 | `_layouts/`、`_includes/`、`assets/site/` |

`README.md`、`case-studies.md`、`_config.yml`，以及 `<!-- nav:start -->` 这类注释之间的内容都是自动生成的。请编辑数据文件，然后运行脚本：

```bash
python3 scripts/sync.py     # writes the generated parts
python3 scripts/check.py    # links, headings, languages, style
```

两个脚本都只使用 Python 标准库。

## 翻译

五种语言拥有相同的文件。如果你改变了某种语言中一段文字的含义，请尽量同步修改其他语言。如果做不到，请在 pull request 中说明，会有其他人来完成。

翻译的是意思，不是字词。读出声来，如果没有人会这样说话，就重写。

## 许可

文字采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans) 许可。参与贡献即表示你同意以相同的许可发布你的作品。
