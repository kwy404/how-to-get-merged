<!-- nav:start -->

[English](../../case-studies.md) · [Português](../pt-BR/case-studies.md) · [Español](../es/case-studies.md) · [日本語](../ja/case-studies.md) · **简体中文**

<!-- nav:end -->

# Pull request 示例：18 个真实案例

这些 pull request 示例全部已被合并，每一个都附有原始链接，方便你阅读 diff 和完整的讨论。它们涵盖修复、功能、文档、测试、类型和性能。

每一条陈述都来自 pull request 本身。如果审查中没有讨论，文中会说明。类型表示改动的效果：标为 perf 的那一个，标题使用的前缀是 fix。

## 全部案例

| 案例 | 类型 | 项目 | 规模 |
| --- | --- | --- | --- |
| [在 Tailwind CSS 中对带小数的断点排序](#tailwind-decimals) | `fix` | tailwindcss | +76 / -1 |
| [让语言客户端支持异步启动选项](#lsp-async-options) | `feat` | vscode-languageserver-node | +564 / -15 |
| [papers-we-love 中的七个失效链接](#papers-links) | `docs` | papers-we-love | +7 / -7 |
| [写入数据库途中被改变的大整数](#pandas-int64) | `fix` | aws-sdk-pandas | +24 / -1 |
| [为一条 Vue lint 规则增加新选项](#vue-script-setup) | `feat` | eslint-plugin-vue | +136 / -4 |
| [Rsbuild 把文件写入磁盘两次](#rsbuild-double-write) | `perf` | rsbuild | +24 / -1 |
| [在 Puppeteer 中移除用 once() 添加的监听器](#puppeteer-off-once) | `fix` | puppeteer | +166 / -9 |
| [在 VS Code 中只调试正确的进程](#debugger-smart-attach) | `feat` | vscode-js-debug | +58 / -5 |
| [一个掩盖自身失败的测试脚本](#meteor-exit) | `test` | meteor-base | +1 / -1 |
| [NVIDIA stdexec 缺少的一个类型声明](#stdexec-deduction) | `types` | stdexec | +10 / -0 |
| [为一个 JSON RPC 库增加消息钩子](#lsp-message-hooks) | `feat` | vscode-languageserver-node | +675 / -12 |
| [Google 的 Rust 课程中缺少的一句话](#rust-course-path) | `docs` | comprehensive-rust | +4 / -1 |
| [在 Mozilla Rhino 中格式化大数](#rhino-bigint-locale) | `fix` | rhino | +144 / -6 |
| [在 Google Mobly 中按模式列出测试](#mobly-regex) | `feat` | mobly | +47 / -2 |
| [在 Valve 的项目中导致构建失败的测试](#fossilize-tests) | `test` | Fossilize | +10 / -8 |
| [Discord API 文档中的一个错误类型](#discord-team-user) | `docs` | discord-api-docs | +6 / -6 |
| [让 BudouX 的 Python 版本跟上 JavaScript 版本](#budoux-separators) | `feat` | budoux | +11 / -0 |
| [Sony 的 nmos-cpp 中一个无声的 404](#nmos-logging) | `fix` | nmos-cpp | +7 / -0 |

<a id="tailwind-decimals"></a>

## 在 Tailwind CSS 中对带小数的断点排序

[tailwindlabs/tailwindcss #20512](https://github.com/tailwindlabs/tailwindcss/pull/20512) · `fix` · +76 / -1

- **问题:** `40.25rem` 和 `40.5rem` 这样的断点用 `parseInt` 比较，因此被当成相等。较小的断点可能写在样式表更靠后的位置，从而覆盖较大的。
- **改动:** 比较改用 `parseFloat`。源码只改了一行。
- **证据:** 一个对四个小数断点排序的测试，没有这个改动就会失败。作者运行了整个包的测试，并把结果写进了描述。
- **审查:** 自动审查指出，更新日志提到了容器查询，却没有对应的测试。几分钟后推送了第二个测试。维护者当天就批准了。
- **经验:** 如果你说改动覆盖了两种情况，就把两种都测试一遍。

<a id="lsp-async-options"></a>

## 让语言客户端支持异步启动选项

[microsoft/vscode-languageserver-node #1958](https://github.com/microsoft/vscode-languageserver-node/pull/1958) · `feat` · +564 / -15

- **问题:** 扩展可以用函数计算启动选项，但如果函数返回 Promise，服务器收到的就是 `{}`，而且没有任何报错。这个 issue 从 2023 年起一直开着，带有 help wanted 标签。
- **改动:** 客户端现在会等待 Promise，无论是选项本身，还是每个补充启动参数的功能。如果没有异步内容，行为与之前完全一致。
- **证据:** 新增的 564 行中有 441 行是集成测试，其中包括选项尚未就绪时服务器就关闭的情况。
- **审查:** 自动审查发现了一个真实的竞态问题：旧的启动过程可能会停掉重启后的服务器。问题已修复并附上测试。后来维护者询问为什么需要这个改动，作者列出了只有异步形式的具体 API 作为回答。
- **经验:** 即使审查已接近尾声，也要准备好用真实的用途回答“为什么需要它”。

<a id="papers-links"></a>

## papers-we-love 中的七个失效链接

[papers-we-love/papers-we-love #905](https://github.com/papers-we-love/papers-we-love/pull/905) · `docs` · +7 / -7

- **问题:** 七个论文链接返回 404。
- **改动:** 每个链接都换成了同一作品的另一份副本。另有两个失效链接找不到合适的替代，没有纳入，描述中也说明了这一点。
- **证据:** 在论文首页核对了标题和作者。对于其中两本书，描述中说明只确认了文件的开头部分。
- **审查:** 审查者要求使用作者和大学提供的在线版本，而不是存档版本，并给出了建议。所有建议都被采纳，pull request 在提交当天、不到 19 小时内就合并了。
- **经验:** 对文档来说，出处就是测试。说清楚你核对了什么，没核对什么。

<a id="pandas-int64"></a>

## 写入数据库途中被改变的大整数

[aws/aws-sdk-pandas #3547](https://github.com/aws/aws-sdk-pandas/pull/3547) · `fix` · +24 / -1

- **问题:** 当一张表只有数值列时，整数会以小数形式发送。大于 2 的 53 次方的 ID 会被存成另一个值，而且没有任何报错。
- **改动:** 现在转换各行时，不再强制所有列使用同一种数值类型。只在五个数据库写入器共用的一个辅助函数里加了三行。
- **证据:** 两个修改前失败、修改后通过的测试，以及描述中一个只有两行数据的复现示例。
- **审查:** 维护者反馈的一次 CI 运行在审查期间失败，下一次通过了。之后又有一个提交处理了时间差的问题，随后获得批准。整个过程用了 50 天。
- **经验:** 去找共用的函数。在根源处修一次，就修好了五个写入器。

<a id="vue-script-setup"></a>

## 为一条 Vue lint 规则增加新选项

[vuejs/eslint-plugin-vue #3149](https://github.com/vuejs/eslint-plugin-vue/pull/3149) · `feat` · +136 / -4

- **问题:** 要求组件必须有名称的规则，会忽略用 `<script setup>` 编写的组件。
- **改动:** 按照 issue 的提议，新增一个默认关闭的选项 `checkScriptSetup`。
- **证据:** 针对每种写法的正确和错误用例、文档，以及用于发布说明的 changeset。
- **审查:** 审查者发现了一种会给出错误结果的情况，即在脚本内部定义的组件，并要求在文档中加入正确示例。两项都在一个提交中完成，还附带一个没有改动就会失败的测试。第二轮审查时，主分支上的一个辅助函数已经改名，代码也随之更新。
- **经验:** 默认关闭的新选项很容易被接受，因为不会破坏任何人的项目。

<a id="rsbuild-double-write"></a>

## Rsbuild 把文件写入磁盘两次

[web-infra-dev/rsbuild #8556](https://github.com/web-infra-dev/rsbuild/pull/8556) · `perf` · +24 / -1

- **问题:** 设置 `writeToDisk: true` 时，编译器会写入每个文件，随后另一个步骤又把相同的内容再写一遍。
- **改动:** 当编译器已经使用真实文件系统时，跳过第二次写入。标题用的前缀是 fix，但效果是每次构建的工作量变少了。
- **证据:** 一个修改前会失败的新测试，以及开发服务器的一次运行结果：三个文件之前各写两次，之后各写一次。
- **审查:** 没有讨论。提交后大约四小时就被批准并合并。
- **经验:** 性能不只是跑基准测试。数一数某件事发生了几次，同样是证据。

<a id="puppeteer-off-once"></a>

## 在 Puppeteer 中移除用 once() 添加的监听器

[puppeteer/puppeteer #15806](https://github.com/puppeteer/puppeteer/pull/15806) · `fix` · +166 / -9

- **问题:** 先调用 `page.once('load', handler)`，再调用 `page.off('load', handler)`，监听器并不会被移除。
- **改动:** `once()` 现在会记住哪个包装函数对应哪个处理函数，`off()` 传入两者中的任何一个都可以。
- **证据:** 分布在两个文件中的单元测试，包括监听器被移除的顺序。
- **审查:** 审查者两次要求修改。第一次是因为请求监听器在某种调用顺序下仍会失败。第二次是因为描述中有一段已经过时，而描述会成为提交信息。每一点都按编号回复，并附上对应的提交。
- **经验:** 审查期间要让描述保持最新，留在历史记录里的可能就是它。

<a id="debugger-smart-attach"></a>

## 在 VS Code 中只调试正确的进程

[microsoft/vscode-js-debug #2443](https://github.com/microsoft/vscode-js-debug/pull/2443) · `feat` · +58 / -5

- **问题:** 通过 `yarn` 或 `npm` 启动程序时，调试器会附加到整条链路上的每个进程。虽然有过滤设置，但只适用于集成终端。
- **改动:** 同样的过滤器现在可以用在启动配置中。列表为空时保持原有行为。
- **证据:** 两个集成测试：匹配的进程会被调试，不匹配的进程不受影响。选项文档和更新日志也一并更新。
- **审查:** 实现方式遵循了 issue 里已有的提示。第一个批准在提交当天就到了，三天后合并，没有要求任何修改。
- **经验:** 把 issue 从头读到尾。维护者可能早已写明希望怎么做。

<a id="meteor-exit"></a>

## 一个掩盖自身失败的测试脚本

[disney/meteor-base #211](https://github.com/disney/meteor-base/pull/211) · `test` · +1 / -1

- **问题:** 在一个 shell 脚本中，某个函数在测试失败时使用了 `exit`。这会结束整个脚本，因此失败汇总从未输出，其他版本也没有测试。
- **改动:** 把 `exit` 改成 `return`。只改了一个词。
- **证据:** 脚本没有测试，所以作者用 `docker`、`curl`、`npm` 和 `node` 的小型假命令来运行它。修改前后的输出都写在描述里。
- **审查:** 没有讨论。大约一个月后合并。
- **经验:** 没有测试套件不是借口。把代码周围的工具替换成假的，然后展示两份输出。

<a id="stdexec-deduction"></a>

## NVIDIA stdexec 缺少的一个类型声明

[NVIDIA/stdexec #2289](https://github.com/NVIDIA/stdexec/pull/2289) · `types` · +10 / -0

- **问题:** C++ 标准为 `inplace_stop_callback` 声明了推导指引，而这个库没有，因此合法的代码无法编译。
- **改动:** 按照标准补上缺少的推导指引，紧跟在类的后面。
- **证据:** 一个检查推导类型的编译期测试。描述中还说明了哪个文件无法在本地构建，原因是一个在 main 上同样会出现的编译器错误。
- **审查:** 因为是新的贡献者，维护者需要手动启动 CI。之后便获得批准并合并。
- **经验:** 对类型来说，规范是最有力的依据。直接链接到具体的章节。

<a id="lsp-message-hooks"></a>

## 为一个 JSON RPC 库增加消息钩子

[microsoft/vscode-languageserver-node #1925](https://github.com/microsoft/vscode-languageserver-node/pull/1925) · `feat` · +675 / -12

- **问题:** `vscode-jsonrpc` 的用户可以查看收到的消息，却无法修改发出的消息。issue 中需要用它来做链路追踪。
- **改动:** 两个新钩子，一个用于发出的消息，一个用于收到的消息。现有策略的行为不变。
- **证据:** 新增 522 行测试，涉及顺序、取消和错误。
- **审查:** 维护者留下了详细的意见，作者在一轮中全部作了回应。几周后，维护者质疑设计本身：发送钩子真的需要是异步的吗？于是它被改成同步，用来维持待发消息顺序的代码也随之删除。
- **经验:** 最好的审查意见，可能正是让你删掉最巧妙的那部分。

<a id="rust-course-path"></a>

## Google 的 Rust 课程中缺少的一句话

[google/comprehensive-rust #3286](https://github.com/google/comprehensive-rust/pull/3286) · `docs` · +4 / -1

- **问题:** 幻灯片上写着要运行 `cargo embed`，却没有说明在哪个文件夹里运行。
- **改动:** 在讲师备注中增加三行，写明路径。
- **证据:** 在仓库中核对了路径：所需的配置文件确实在那里。
- **审查:** 没有讨论。等待了两个多月，然后在同一天被批准并合并。
- **经验:** 缺少路径是真实的问题。小的文档改动可能要等很久，但这并不代表拒绝。

<a id="rhino-bigint-locale"></a>

## 在 Mozilla Rhino 中格式化大数

[mozilla/rhino #2534](https://github.com/mozilla/rhino/pull/2534) · `fix` · +144 / -6

- **问题:** `(1234n).toLocaleString('en-US')` 会失败，因为语言参数被当成了进制。
- **改动:** 按照规范，为这个方法提供了独立的实现。
- **证据:** 参照普通数字已有测试编写的测试，以及 JavaScript 官方测试集中一个由此开始通过的测试。
- **审查:** 一位审查者认可这个修复，并建议像普通数字那样也支持语言名称。作者把公共部分移到辅助函数中，让两者使用同一份代码。
- **经验:** 如果项目在旁边已经解决过同样的问题，就沿用那个方案。

<a id="mobly-regex"></a>

## 在 Google Mobly 中按模式列出测试

[google/mobly #1076](https://github.com/google/mobly/pull/1076) · `feat` · +47 / -2

- **问题:** `re:test_.*` 这样的选择器在运行测试时有效，在列出测试时却会失败。这两个功能是分别添加的。
- **改动:** 列出测试时，现在也用与运行时相同的匹配规则展开模式。
- **证据:** 两个修改前会失败的测试，以及第三个前后都通过、用来保护错误信息的测试。
- **审查:** 批准意见指出，这与现有行为一致。提交四周后合并。
- **经验:** 两个从未打过照面的功能之间，很适合去找活干。

<a id="fossilize-tests"></a>

## 在 Valve 的项目中导致构建失败的测试

[ValveSoftware/Fossilize #315](https://github.com/ValveSoftware/Fossilize/pull/315) · `test` · +10 / -8

- **问题:** 两个测试依赖一个只有开启某个选项时才存在的库。关闭该选项后，项目就无法构建。
- **改动:** 把这两个测试放进该选项的条件判断里。
- **证据:** 分别用两种配置构建项目，测试都通过了。
- **审查:** 没有讨论。提交五分钟后就合并了。
- **经验:** 试试那些没人用的构建选项，然后准确说明你试过哪几种。

<a id="discord-team-user"></a>

## Discord API 文档中的一个错误类型

[discord/discord-api-docs #8626](https://github.com/discord/discord-api-docs/pull/8626) · `docs` · +6 / -6

- **问题:** 文档说团队成员包含一个部分用户对象，而 API 实际返回的是完整对象。
- **改动:** 只改了表格中的一行。diff 的其余部分是表格重新对齐，描述中作了说明。
- **证据:** 官方 API schema，其中本来就描述了完整对象。
- **审查:** 审查者致谢并批准，提交五天后合并。
- **经验:** 如果 diff 看起来比实际改动大，在别人问之前先解释原因。

<a id="budoux-separators"></a>

## 让 BudouX 的 Python 版本跟上 JavaScript 版本

[google/budoux #1457](https://github.com/google/budoux/pull/1457) · `feat` · +11 / -0

- **问题:** BudouX 决定日文文本可以在哪里换行。JavaScript 版本会尊重文本中已有的断点，Python 版本却会再添加一次。
- **改动:** Python 版本现在会跳过这些位置。源码四行，外加一个测试。
- **证据:** 一个修改前失败、修改后通过的测试，以及描述中展示两种输出的示例。
- **审查:** 没有讨论。一小时内就被批准并合并。
- **经验:** 同一个库的两个版本，就是一张缺失工作的地图。

<a id="nmos-logging"></a>

## Sony 的 nmos-cpp 中一个无声的 404

[sony/nmos-cpp #524](https://github.com/sony/nmos-cpp/pull/524) · `fix` · +7 / -0

- **问题:** 批量请求中有某一项找不到时，响应会说明，日志里却没有记录，很难知道是哪里失败了。
- **改动:** 为找不到或有冲突的条目增加一行日志。
- **证据:** 改动沿用了相邻情况的日志写法。没有新增测试，只加了七行。
- **审查:** 两位审查者对在哪里记录、用什么级别看法不同。作者两次调整位置，给出两种方案并等待决定。其中一位审查者注意到检查从未运行过，因为首次贡献需要批准。
- **经验:** 当审查者意见不一致时，把两种方案都给出来，让他们选择。

想做同样的事？先看[如何找到可以参与的 issue](guide/02-find-issues-to-work-on.md)，并打开[检查清单](checklist.md)备用。

> 在一个项目里写第一个 pull request 之前，先读十个已经合并的。

<!-- next:start -->

上一篇: [建立声誉](guide/10-build-an-open-source-reputation.md) · 下一篇: [检查清单](checklist.md)

<!-- next:end -->
