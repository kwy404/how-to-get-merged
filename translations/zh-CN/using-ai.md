<!-- nav:start -->

[English](../../using-ai.md) · [Português](../pt-BR/using-ai.md) · [Español](../es/using-ai.md) · [日本語](../ja/using-ai.md) · **简体中文**

<!-- nav:end -->

# 可以用 AI 参与开源贡献吗？

这取决于项目：有的接受借助 AI 完成的工作，有的要求你说明，有的完全不接受。在允许的地方，规则与其他代码一样：你理解它，你测试过它，责任由你承担。

## 先查看政策

查看 `CONTRIBUTING.md`、pull request 模板和行为准则：

```bash
grep -rniE "\bAI\b|LLM|copilot|generated" CONTRIBUTING.md .github docs | head
```

- **不接受：** 尊重它。自己写这个改动，或者选择另一个项目。
- **说明后可接受：** 按照要求的位置和格式说明。
- **没有写明：** 如果有相当一部分是生成的，主动说明是稳妥的选择。如果有人问起，如实回答。

## 提交之前

1. **理解每一行。** 你应该不用重新打开工具，就能解释每一行。
2. **运行它。** 自己复现 bug，看着测试失败，应用改动，再看着它通过。
3. **核实每一个说法。** 工具会编造函数名、选项、issue 编号和链接。逐个打开确认。
4. **精简它。** 生成的改动往往比需要的更大。去掉修复用不到的部分。
5. **确认来源。** 如果某段代码看起来是从别的项目复制来的，找到它的许可证。

## 永远不要粘贴没有审查过的输出

这不仅适用于代码，也适用于描述、问题报告和回复。一条冗长、自信却错误的评论，几分钟就能生成，却要花一小时去反驳。那一小时是别人的。

审查者向你提问时，用你自己的话回答。他们想知道你怎么想，而不是工具怎么想。

## 它能帮上忙的地方

- 解释一段陌生的代码，然后由你通过阅读来确认
- 为测试建议边界情况
- 翻译或修改描述中的英文
- 找出应该看哪些文件

## 可以直接复制的说明

```text
I used an AI tool for the first draft of the test. I reviewed and
edited all of it, reproduced the bug on main at abc123, and ran the
full suite locally.
```

意思是：我用 AI 工具写了测试的第一稿，审查并修改了全部内容，在 main 上复现了 bug，并在本地运行了完整的测试。只写真实的内容。如果没有运行完整测试，就不要说运行过。

## 真正的风险是速度

工具一小时能产出十个 pull request。没有人能在一小时内审查十个 pull request，包括你自己。在扩大数量之前，请先读[不该做的事](what-not-to-do.md)，并通过[如何先写一个失败的测试](guide/04-write-a-failing-test-first.md)来确认改动真的有效。

> 工具可以写出这一行，但只有你能为它负责。

<!-- next:start -->

上一篇: [不该做的事](what-not-to-do.md)

<!-- next:end -->
