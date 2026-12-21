<!-- nav:start -->

[English](../../../guide/04-write-a-failing-test-first.md) · [Português](../../pt-BR/guide/04-write-a-failing-test-first.md) · [Español](../../es/guide/04-write-a-failing-test-first.md) · [日本語](../../ja/guide/04-write-a-failing-test-first.md) · **简体中文**

<!-- nav:end -->

# 如何先写一个失败的测试

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-04-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-04-light.svg">
  <img src="../../../assets/art/chapter-04-light.svg" alt="两盏信号灯，一盏是叉，一盏是勾，由一条线相连" width="100%">
</picture>

<!-- art:end -->

在修复之前先写测试，运行它，确认它因为你预期的原因而失败。然后修改代码，看着同一个测试通过。先红后绿，这一对结果是 pull request 能拿出的最有力的论据。

在本指南统计的 268 个已合并 pull request 中，有 253 个至少修改了一个测试文件。

## 基本循环

```bash
# 1. 添加测试，不改源码
npx vitest run src/variants.test.ts -t "decimal values"   # 必须失败

# 2. 修复源码
npx vitest run src/variants.test.ts -t "decimal values"   # 必须通过

# 3. 运行全部测试
npx vitest run
```

已经写好修复了？仍然可以诚实地检验测试。把旧代码放回去，再运行一次：

```bash
git stash push -- src/variants.ts   # 只隐藏修复部分
npx vitest run src/variants.test.ts # 必须失败
git stash pop
```

一个有没有你的改动都会通过的测试，什么也证明不了。

## 放在项目会放的地方

找到你所改函数的测试文件，模仿周围测试的风格：同样的命名、同样的辅助函数、同样的断言。不要引入新的测试库，也不要新建文件夹。

**修改前：** 一个带有自己那套准备代码的新文件 `my-fix.test.js`。

**修改后：** 在已有的表格里多加一行。[playwright-python 中一个已合并修复](https://github.com/microsoft/playwright-python/pull/3209)的整个测试只有一行：

```python
        ("", ""),
        (1.5, "1.5"),
```

## 测试边界，而不只是示例

第一个用例展示 bug，第二个用例保护不该改变的行为。

- 之前失败的输入
- 最接近它、原本就正常的输入
- 如果有同类函数，测试其中相同的路径

在 [Tailwind CSS 中一个已合并的修复](../case-studies.md#tailwind-decimals)里，自动审查指出容器查询走的是另一条代码路径。几分钟后就推送了针对该路径的第二个测试。

## 如果项目没有测试怎么办？

那就用别的方式展示证据，并说明你是这样做的。

- **Shell 脚本：** 在 `PATH` 中放入小型的假命令来运行，并贴出前后的输出。[disney/meteor-base 的一个修复](../case-studies.md#meteor-exit)就是这样证明有效的。
- **文档：** 链接到能证明新内容的出处。
- **构建文件：** 列出你构建过的配置。
- **视觉改动：** 两张同样大小的截图，修改前和修改后各一张。

## 只声称你真正运行过的

写下准确的命令和准确的结果。如果有一部分测试无法运行，说明是哪一部分以及原因。一句“我这里无法运行 Spark 测试”，会让审查者更信任其余内容。假的“所有测试通过”十分钟后就会被 CI 拆穿，代价要大得多。

下一步：[保持改动小巧](05-keep-pull-requests-small.md)。

> 先红，后绿。Pull request 里的其他内容都只是注解。

<!-- next:start -->

上一篇: [复现问题](03-reproduce-a-bug.md) · 下一篇: [保持小巧](05-keep-pull-requests-small.md)

<!-- next:end -->
