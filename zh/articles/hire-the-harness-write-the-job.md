---
title: "雇用 harness，写下工作"
url: https://raskell.io/zh/articles/hire-the-harness-write-the-job/
author: Raffael Schneider
date: 2026-12-10
description: "编程智能体已经成了通用的工作运行时。平台应该从其中一个那里租用循环，只构建 harness 做不到的部分：记录、规则和算力容量。"
tags: [agent-harness, agents, ai-platforms, ai-engineering, developer-tooling, agent-protocols, abstraction, anthropic, openai]
lang: zh-Hans
translation_of: https://raskell.io/articles/hire-the-harness-write-the-job/
---

# 雇用 harness，写下工作

## 简而言之

像 Claude Code 或 Codex 这样的编程智能体 harness（运行框架），是在计算机上做工作的通用运行时：它读取、搜索、编辑、运行和检查，而这份清单里没有一项是代码特有的。 把它变成专才的是文本：指令文件、skill、子智能体、hook 和工具服务器，其中大多数所用的格式不止一种 harness 能读。 所以，运行智能体的平台应该停止构建循环。我构建过两次：第一个 Shiioo 自己写了人设、skill 注册表和工作流引擎，第二个则雇用已经存在的 harness。 平台保留的，是 harness 无法给自己的东西：一份谁也改写不了的记录、位于提示词之外的规则、跨订阅和机器的算力容量、隔离，以及工作进来和出去的方式。 治理是租用代价最大的地方：专门构建的智能体靠构造来治理，通用 harness 则靠隔离、策略、记录和对其输出的检查来治理，而这些都在它之外。 反对的理由是真实的：你依赖一个你不控制的接口、标为实验性的功能，以及厂商的条款。当智能体就是你的产品、当延迟和每次调用的成本起决定作用、或当模型运行在你自己的硬件上时，就自己拥有循环。

1 月，我写了 44,000 行 Rust，为 AI 智能体提供一个工作的地方。它有工作流引擎、skill 注册表、带角色和汇报关系的人设、审批看板，以及策略引擎。10 月，我用一个只有它一半大的东西替换了它，而让大部分旧代码变得多余的那句话，写在一份决策记录里：*「Harness 是主要的员工。」*

11 月底，LinkedIn 上流传着一张图，总结了 Claude Code 一个月的发布，最后一句说 Claude Code 正在 *「从编程助手变成一个可编程的工程运行时」*。这个说法出自图的作者，而不是 Anthropic；我在 Anthropic 发表的任何东西里都没有找到它。但它背后的想法，我已经在上面构建了一年，而到现在，它在构建这些工具的人中间已接近共识。这篇文章试图把它表述为一条设计原则，把其他选择摆在旁边，并认真对待反对它的理由。

这条原则是：**智能体平台应该自带 harness，只构建 harness 无法给自己的东西。**

## 什么是 harness，以及为什么编程 harness 与代码无关 {#what-a-harness-is-and-why-a-coding-harness-is-not-about-code}

Harness（运行框架）是包在模型外面、把模型变成智能体的软件。LangChain 的 Vivek Trivedy 给出了我认为最有用的定义：*「harness 是除模型本身之外的每一段代码、配置和执行逻辑。」* 调用模型的循环、它可以使用的工具、上下文的组装和裁剪方式、权限检查、错误处理：这些都是 harness。在[手册的第一部分](https://raskell.io/articles/what-an-agent-actually-is/)里，我用大约两百行 TypeScript 写了一个，我仍然认为每个和智能体打交道的人都应该做一次。

最先变好的 harness 是编程用的，原因很朴素：程序员是第一批愿意容忍智能体在自己机器上运行的用户，而代码是可以检查的工作。Claude Code、Codex、opencode、Amp、Gemini CLI 以及其余的那些，花了两年时间，被那些会把抱怨写得很详细的人打磨得坚固。

由此得到的东西，并不像名字所暗示的那样专属于代码。看看这样一个 harness 实际做些什么：

| 能力 | 在编程任务中 | 在计算机上的任何其他任务中 |
|---|---|---|
| 读取和搜索文件 | 找到那个函数 | 找到那个条款、那张发票、那行日志 |
| 编辑文件 | 修改代码 | 修改文档、表格、配置 |
| 运行命令 | 构建和测试 | 转换、查询、部署、发送 |
| 检查结果 | 测试通过 | 数字对得上、链接有响应、页面能渲染 |
| 保持工作上下文精简 | 总结一个长会话 | 一样 |
| 做有风险的事之前先问 | 在 `git push` 之前 | 在发送、付款、删除之前 |

右边一栏里没有哪一项需要另一种循环。Simon Willison 在 2025 年 10 月说过：*「事后看来，Claude Code 这个名字起得不好。」* 他接着把它称为 *「一个通用智能体」*。几周之前，Anthropic 已经表达了同样的观点，把 Claude Code SDK 改名为 Claude Agent SDK；迁移指南给出的理由是：*「这一变化反映了该 SDK 更广泛的能力，可用于构建编程任务之外的 AI 智能体。」* 发布公告说得更直接：*「驱动 Claude Code 的智能体 harness（Claude Code SDK）也可以驱动许多其他类型的智能体。」* OpenAI 从另一边讲了 Codex 的同一个故事：*「内部团队和外部合作伙伴希望能把同一个 harness 嵌入他们自己的产品」*。

到今年 11 月，这个想法进入了 Thoughtworks 技术雷达，成为一项名为「coding harness for general-purpose agents」（用于通用智能体的编程 harness）的技术：*「我们看到团队转而在用于通用智能体的编程 harness 之上构建，复用一个成熟编程智能体的运行时。」*

## 岗位描述就是一个目录 {#a-job-description-is-a-directory}

如果循环是通用的，专门化就必须放在别处。它放在文本里。

*One employee, as files*

```text
  claims-triage/
  ├── AGENTS.md              who you are here, what the work is, what done means
  ├── .claude/
  │   ├── skills/
  │   │   ├── read-a-claim/SKILL.md        how to do one recurring thing
  │   │   └── write-the-summary/SKILL.md
  │   ├── agents/
  │   │   └── fact-checker.md              a helper with its own context and tools
  │   └── settings.json                    hooks: what runs before and after a tool call
  ├── .mcp.json              the systems this job may reach
  └── work/                  the files the job is about
```

其中每一部分在人类的工作里都有对应。指令文件是岗位描述和内部规矩。一个 skill 是某人做过三次之后写下来的一套流程。一个子智能体是你把一个窄问题交给他的同事，他带回来的是一个答案，而不是他的整张桌子。一个 hook 是一项不依赖任何人记得的控制。工具服务器是这个角色有权访问的系统。

这些格式比看上去更重要。Claude Code 的文档说它 *「也可以读取仓库的 `AGENTS.md` 文件来代替 CLAUDE.md」*；Codex 的文档说它 *「在做任何工作之前都会读取 `AGENTS.md` 文件」*。两者的 skill 都遵循同一个开放标准。所以岗位描述不是为某一个厂商的程序写的。换 harness 时，它的大部分都会跟着你走。

我就是这样运行这个网站的，而且我并没有把它当作一个实验来规划。raskell.io 有一份 352 行的 `AGENTS.md`，说明每一种内容在哪里登记、必须到达哪些地方；有四个 skill，每个 80 到 120 行（分别用于整理内容、处理图片、生成图片和社交媒体帖子）；还有 22 个小任务。[Always Has Been](https://raskell.io/articles/your-agents-are-a-cluster/) 的检查、发布、在线上网站的验证和宣布，都是把这些文件交给一个编程智能体完成的。仓库里根本没有智能体代码：没有循环，没有工具定义，没有用编程语言写的提示词模板。我维护的是对工作的描述。

让它在没有人坐在键盘前时运行，只需要一个参数。平台就是这样把同一个 harness 作为子进程启动的：

```sh
claude -p "Triage the claims in work/inbox and write a summary per claim." \
  --output-format stream-json --verbose
```

返回的每一行都是一个 JSON 事件：一次模型响应、一次工具调用、一个工具结果，以及一条带有最终答案和累计成本的结果消息。Codex 有对应的功能，用它自己的话说：*「非交互模式让你可以从脚本（例如持续集成（CI）任务）中运行 Codex，而无需打开交互式 TUI。」* opencode、Gemini CLI、Amp、goose 和 Cursor 的命令行智能体也都有。没有可脚本化模式的 harness，如今反倒是例外。

## 五种设计，以及谁拥有什么 {#five-designs-and-who-owns-what}

「把 harness 当作运行时」只是让智能体投入工作的几种方式之一。它们的区别在于谁拥有循环，而这几乎决定了其余的一切。

| 设计 | 谁拥有循环 | 你写什么 | 你能替换什么 | 适合 |
|---|---|---|---|---|
| 1. 在模型 API 上运行你自己的循环 | 你 | 一切：循环、工具、上下文处理、权限 | 模型，要费些力气 | 本身就是你的产品的智能体；延迟和成本卡得很紧 |
| 2. 作为库的框架或 SDK（Strands Agents、Pydantic AI、LangGraph） | 库，由你组装 | 用代码写出的智能体形态、工具、有类型的结果、状态 | 模型，有时还有框架 | 嵌入在你交付的应用中的智能体 |
| 3. 托管的智能体服务 | 厂商，在他们的机器上 | 配置 | 很少 | 完全不想要基础设施的团队 |
| 4. 自带 harness | harness，作为由你驱动的子进程 | 以文本写成的岗位，加上它周围的平台 | harness 本身 | 一支在真实工作上、按你自己的规则行事的智能体队伍 |
| 5. Harness 就是平台 | harness，而你留在它里面 | 以文本写成的岗位，别无其他 | 除了文本什么也换不了 | 一个人或一个小团队，有人值守的工作 |

设计 1 是每个人的起点，也是这个网站上的手册系列有意停留的地方。Thorsten Ball 关于它的那句话依然成立：*「它就是一个 LLM、一个循环，再加上足够的 token。」*

当问题是平台时，这篇文章主张的是设计 4。我在产品文档里找到的最清楚的表述，是 Docker 关于其智能体工具的那句：*「外部 CLI 驱动编程循环，而 Docker Agent 提供编排、hook、权限和分发。」* Conductor 说自己 *「在底层运行第一方的 Claude Code、Codex、Cursor、OpenCode、Muse Code 和 Antigravity 智能体。」* 自称 *「你的编程智能体所栖身的运行时」* 的 Herdr 承诺它 *「运行你已经在运行的东西」*，自己只拥有它们的终端。Google 的 Agent Executor 是一个 *「在集群中运行数百万个自主智能体工作负载的声明式编排器」*，智能体以容器镜像的形式交付。规模不同，划分相同。

设计 5 是 harness 厂商自己正在前往的方向，也是那张图真正在讲的东西。

## 发布说明在说什么 {#what-the-releases-say}

把最近几个月 Claude Code 的更新日志当作一个方向而不是功能清单来读，它朝着一个方向移动：过去属于平台的工作，越来越多地发生在 harness 内部。

| 日期 | 版本 | 更新日志怎么说 |
|---|---|---|
| 2026 年 11 月 12 日 | 2.1.323 | *「新增 Code Mode，一个实验性的可选功能，在其中 Claude 编写 JavaScript 来调用它的工具」* |
| 2026 年 11 月 16 日 | 2.1.326 | *「新增在启用 agent teams 时开启 Code Mode 的支持」* |
| 2026 年 11 月 19 日 | 2.1.329 | *「把本会话的计划任务、`/loop` 唤醒、目标以及本对话的分叉加入 `/tasks`」* |
| 2026 年 11 月 23 日 | 2.1.331 | *「新增在 Amazon Bedrock、Google Cloud 的 Agent Platform、Microsoft Foundry 和 Claude Platform on AWS 上的终端会话中对 Code Mode 的支持」* |
| 2026 年 11 月 25 日 | 2.1.332 | *「新增来自 MCP 服务器的 skill（beta）。它们在 `/` 菜单中显示为 `server:skill`」* |

其中有三件事，价值超过它们所占的那一行。

由工具服务器提供的 skill，意味着一套流程现在可以像工具一样分发：一个团队发布它的系统应该如何使用，每个连接上来的智能体在获得访问权限的同时也收到了方法。这就是岗位描述在网络上传递。

Code Mode，以及 6 月到来的动态工作流，意味着 harness 会编写一个程序来协调它自己的工作。Anthropic 的文档把工作流描述为 *「一个同时编排许多子智能体的 JavaScript 脚本。Claude 为你描述的任务编写脚本，再由一个运行时在后台执行它」*。介绍它们的那篇文章标题是「A harness for every task」，它的框架正是我会采用的：*「虽然默认的 Claude Code harness 是为编程而构建的，但它对许多其他类型的任务也很有用」*。

新增来自工具服务器的 skill 的同一个版本，还新增了一个 hook，可以在 skill 或命令加载时拒绝其中的内联 shell 命令。更多的能力和更多的控制一同到来，由此可以看出，一个工具正在被构建成可以无人监督地使用。

这里需要一句提醒，因为那张图漏掉了它。用文档的话说，Code Mode *「是实验性的，默认关闭。它可能在任何版本中被更改或移除。」* Agent teams 也带着同样的标签。一个方向还不是一个地基。

## 构建它们的人如何运行它们 {#how-the-people-who-build-them-run-them}

如果 harness 就是运行时，那么关于如何大规模运行它的最好证据，来自构建 harness 的团队，以及已经让成千上万个变更经过它们的公司。我读了他们发表的东西，它们比那些图要冷静得多。

**配置很朴素。** 创造了 Claude Code 的 Boris Cherny，2025 年 5 月在 Latent Space 播客上谈到它时说：*「我们把它看作类似一个 Unix 工具。」* 他为此引用的原则来自 Anthropic：*「先做简单的事」*。2026 年 1 月 2 日，他在一条被广泛转发的帖子里描述自己的配置，称之为 *「出奇地朴素」*：五个会话开在编了号的终端标签页里，网页上还有五到十个；工作之前先做计划；一个签入仓库的指令文件，每当智能体做错一件事，团队就修订它；几个子智能体；还有一个格式化代码的 hook。他排在所有建议之上的一条是 *「给 Claude 一个验证自己工作的方法」*。而关于子智能体为什么有用：*「价值其实在于互不相关的上下文窗口」*。这些都不是框架。这是一个默认设置很好的工具，加上一个会把事情写下来的团队。

**仓库就是控制面。** OpenAI 讲述了用 Codex 和一个三名工程师（到他们写下这篇文章时是七名）的团队构建一个约一百万行的产品、没有一行代码是手写的经历，开篇一句是 *「人类掌舵。智能体执行。」* 人做的工作，用他们的话说：*「我们为工作排定优先级，把用户反馈转化为验收标准，并验证结果。」* 他们的指令文件刻意写得很短：*「我们不把 AGENTS.md 当作百科全书，而是把它当作目录。」* Thariq Shihipar 从 Anthropic 内部报告了同样的情况，那里的 skill 数以百计，他还点出了回报最高的那一类：*「在内部，验证类 skill 对 Claude 输出质量的影响最可衡量。」*

**数字最大的公司都租用了循环。** Stripe 的无人值守智能体由一条聊天消息启动，运行在隔离的开发机器上，每周产出超过 1,300 个被合并的拉取请求，每一个都由人审查。关于引擎，Stripe 写道：*「核心的智能体循环运行在 Block 的编程智能体 goose 的一个分支上」*。Ramp 围绕 OpenCode 构建了自己的后台智能体，每个会话都运行在一台沙箱化的虚拟机中，并报告说 *「合并到我们前端和后端仓库的所有拉取请求中，约 30% 是由 Inspect 编写的。」* 两家都没有写循环。两家都写了它周围的一切：任务从哪里来，在哪里运行，可以触及什么，结果如何检查。OpenAI 自己为 Codex 做的编排器 Symphony，在厂商内部做了同样的划分：*「我们把我们的问题跟踪器变成了控制平面」*，以及 *「如果一个智能体崩溃或停滞，Symphony 会重启它。」* 他们构建它的理由，是一个每个平台都应该作为起点的数字：*「大多数人可以舒适地同时管理三到五个会话」*。

这些团队让许多智能体做同一项工作的方式，彼此之间的差异比他们的工具更大：

| 模式 | 谁描述了它 | 他们报告了什么 |
|---|---|---|
| 独立的会话，每个都由一个人审查 | Cherny；OpenAI | 每人三到五个会话，再多注意力就耗尽了 |
| 一个主智能体把问题交给子智能体 | Anthropic 的研究系统；Cherny | 每个问题一个干净的上下文，代价约为一次聊天的十五倍 token |
| 通过 git 中的锁文件认领任务的对等智能体 | Nicholas Carlini 的 C 编译器 | 十六个智能体，没有协调者：*「我不用编排智能体。」* |
| 规划者、工作者和一个裁判 | Cursor | 带锁的扁平对等结构陷入停滞；层级结构运行了数百个智能体 |
| 一个循环，用同一个提示词重启一个新的智能体 | Geoffrey Huntley 的 Ralph；Carlini；Cursor | *「Ralph 最纯粹的形式，就是一个 Bash 循环。」* |
| 从聊天或 issue 启动的无人值守智能体 | Stripe；Ramp；OpenAI 的 Symphony | Stripe 每周超过 1,300 个被合并的拉取请求 |
| 内含智能体步骤的固定工作流 | Stripe 的 blueprints | 循环周围是确定性的步骤，CI 最多两轮 |
| 互相发消息的一组智能体 | Claude Code 的 agent teams | 实验性；*「对大多数工作流，从 3 到 5 个队友开始。」* |

有两行互相矛盾，而这个矛盾很有启发。Carlini 的十六个对等智能体只需要一个放锁文件的目录，而 Cursor 用同样的想法却发现 *「二十个智能体会慢到只有两三个的有效吞吐量」*。Carlini 自己指出的差别在最后的检查：*「任务验证器几乎是完美的，否则 Claude 就会去解决错误的问题。」* 一个编译器有一套能回答是或否的测试。大多数工作没有，而没有它，协调就必须承担验证器本来会承担的东西。

这份清单里没有人描述过一屋子在讨论的智能体。Anthropic 测量过最接近的那种东西的代价：*「多智能体系统使用的 token 大约是聊天的 15 倍」*，还补充说 *「大多数编程任务所包含的真正可并行的任务比研究要少」*。Cognition 在 2025 年曾主张根本不要构建多智能体系统，今年 4 月收窄了这个立场：一个带子智能体的管理智能体，以及一个拥有干净上下文的审查者，是行得通的；并行的写入者仍然不行，而且 *「这个领域里大多数性感的想法，仍然没有得到有意义的采用。」*

而约束已经移动了。Anthropic 报告说，*「截至 2026 年 5 月，我们合并进 Anthropic 代码库的代码中，超过 80% 是由 Claude 编写的」*，同一份报告里还写道：*「人工代码审查已经成为一个新的瓶颈。」* 在这些叙述的每一个里，稀缺的都是一个人用来检查结果的注意力。一个不在这上面节省的平台，优化错了资源。

## 平台保留什么 {#what-the-platform-keeps}

如果循环是租来的，还剩下什么要构建？一切 harness 无法给自己的东西，因为若由它来给，就得相信它会监管自己的工作。我是先构建了错误的东西，才得到这份清单的。

第一个 [Shiioo](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/) 模拟了一家公司：智能体是带着 skill 文件的员工，有小组和组长，通过消息协调，运行在我写的一个工作流引擎之上。它同时是一个 harness、一个框架和一个平台，而哪一个都没做好。[第二个](https://raskell.io/articles/shiioo-reimagined-and-a-home-ai-lab/)从一份决策记录开始，其中部分内容是：

> Harness 是主要的员工。Claude Code 和 Codex 作为子进程在一个节点上运行，通过它们的 headless / JSON 接口或 Agent Client Protocol 驱动，由 Shiioo 把它们的步骤记录为事件，并把它们的权限请求交给 Shiioo 的规则处理。
>
> — Shiioo's decision record

它给出的理由很实际。我的算力容量在订阅里，而订阅只能通过厂商自己的程序使用。而且这些程序 *「无需 Shiioo 这边做任何工作就会改进」*。在新的 Shiioo 里，一个员工就是五行：

```toml
[[employees]]
name = "sango"
kind = "claude-code"
max_five_hour = 0.8
max_seven_day = 0.9
```

Shiioo 自己做的是其余部分：

| 关注点 | 为什么 harness 无法拥有它 | 平台做什么 |
|---|---|---|
| 记录 | 一个进程不能做自己行为的见证人 | 一份只追加、哈希链接的日志，记下每一条模型消息、工具调用、裁决和批准，在任何东西据此行动之前写入 |
| 规则 | 提示词里的一条指令是请求，不是控制 | 一个智能体够不着的规则文件；harness 在每次工具调用之前询问，没有答复就意味着否 |
| 算力容量 | 一个会话知道自己的预算，不知道其他会话的 | 在订阅、机器和本地模型之间路由；窗口用完时排队 |
| 隔离 | harness 以进程被允许的一切权限运行 | 一个 worktree、一个容器、一份网络允许列表、不进入日志的密钥 |
| 接收与交付 | 一个会话在有人启动它时才开始 | 工作来自手机、issue、计划任务；它以分支、文件、待批准的草稿离开 |
| 身份与问责 | 智能体借用启动它的那个人的身份 | 哪个智能体做了什么、代表谁、由谁批准 |

两层之间的连接很小，这正是重点。Claude Code 和 Codex 都允许一个程序在每次工具调用之前运行，并决定它是否继续。Shiioo 就在那里注册自己。Harness 保留它的循环、工具和上下文处理，而每一个动作仍然要通过我写在一个智能体无法编辑的文件里的规则。在 Shiioo 的原则中，这叫「规则高于提示词」：智能体可以做什么，由平台和所有者决定，而不是由智能体的指令决定。

在[智能体体验](https://raskell.io/articles/agent-experience/)里，我主张一个系统应该让智能体需要猜的东西尽量少。这是从运营者那一边看的同一个想法：一个平台应该让人需要信任的东西尽量少。

## 治理：你租来的自由 {#governance-the-freedom-you-rent}

到目前为止的一切都在主张租用循环。治理是这个论证必须为自己买单的地方，因为让编程 harness 成为好的通用运行时的那个特性，恰恰也是让它难以治理的特性。

我说的治理，是一个狭窄而实际的东西。运营者把一项工作交给智能体，附带一些条款：内部规矩、适用于这些数据的法规、它所工作的系统的设计约束、运营者亲自设定的限制。治理就是对这些条款的两个问题的回答。智能体运行时，我能阻止它越出这些条款吗？事后，我能否向自己或向有权过问的人证明，它一直待在条款之内？

### Harness 的两种形态 {#two-shapes-of-harness}

用智能体框架为一项工作专门构建的 harness，比如用 Strands Agents 或 Pydantic AI，从一个封闭的世界开始。构建者写下智能体可以调用的工具，每个都带着有类型的参数。构建者决定控制流：哪一步接哪一步，哪里必须由人批准，运行何时结束。结果有类型，验证器会拒绝任何不符合的东西。无论模型在运行时决定什么，它都是在代码事先列举好的空间里做决定。

编程 harness 则有意从一个开放的世界开始。它最重要的工具是 shell 和文件编辑器，而 shell 不是一个工具，而是机器上的每一个程序。它的专门化存在于文本中，正如前面几节所示，而文本是最弱的一种控制：指令文件可以要求智能体不要碰计费目录，但指令里没有任何东西让这件事变得不可能。Harness 被设计成可以装下任何工作的空容器，而空容器恰恰是审计员最不想看到的东西。

框架已经为那个封闭世界长出了工具。AWS 的开源工具包 Strands Agents 有 hook，用于 *「在智能体循环的任何位置进行日志记录、验证、护栏或自定义逻辑」*；有用 Cedar 编写、默认拒绝的授权策略（*「没有匹配 permit 语句的工具会被自动阻止。」*）；有一个步骤让 *「一个人批准、编辑或拒绝一次工具调用」*；还有 *「依照 schema 验证」* 的结果。自称 *「一个有类型、可扩展的智能体循环」* 的 Pydantic AI 用 Pydantic 验证结构化输出，让工具调用等待人的批准，对 token、请求、工具调用和成本设上限，并输出 *「每次运行、每次模型请求和每次工具调用的 OpenTelemetry 追踪」*。

有一个细节让图景复杂起来，而它支持本文其余部分的论点。这两个项目现在都在框架旁边附带了一个现成的通用 harness。Strands 的 harness 文档说：*「智能体开箱即可获得 shell、文件工具和网页访问。」* Pydantic 则附带了一个编程智能体。所以界线不在厂商之间，也不在框架与产品之间。它在两种形态之间，封闭的世界和开放的世界，而同一个工具包现在两者都提供。

通用 harness 也长出了控制手段，而 Anthropic 为 Claude Code 写的文档对它们的局限坦率得少见。一个组织可以推送用户无法覆盖的托管设置（*「你自己的设置文件或 `--settings` 都无法覆盖托管的键」*）：只用它自己的权限规则，只用它自己的 hook，只用经批准的工具服务器，不允许跳过权限检查的模式。在工具调用之前运行的 hook *「可以阻止它」*。沙箱隔离 shell 命令及其子进程。然后，同一份文档解释了这些手段各自做不到什么。拒绝规则 *「覆盖的是 Claude 通常产生的那种调用，而不是围绕该程序的安全边界」*：一条针对 `curl` 的规则挡不住 `/usr/bin/curl` 或 `sh -c 'curl …'`。*「试图约束命令参数的 Bash 权限模式是脆弱的。」* 超时的 hook 不会阻止，*「所以不要指望一个停滞的 hook 充当关卡」*。沙箱的读取限制不适用于读文件的工具，它的域名列表也不限制抓取网页的工具。而一个开发者 *「如果是机器上的管理员，就可以自己编辑托管来源」*。Codex 提供同样种类的控制（操作系统沙箱、审批策略、由管理员设定且用户无法覆盖的要求），也带着同样种类的边界。

| | 专门构建的 harness（一个智能体框架） | 通用 harness（Claude Code、Codex） |
|---|---|---|
| 智能体能做什么 | 代码列出的工具，带有类型的参数 | shell 和机器允许的任何事 |
| 约束放在哪里 | 在代码里，像代码一样审查和版本化 | 在智能体读的文本里，以及它之外的控制里 |
| 约束是什么 | 某种能力的缺席 | 一条捕捉某种能力的规则 |
| 运行之前能出示什么 | 来自代码的可能动作清单 | 它周围那些控制的配置 |
| 运行之后能出示什么 | 代码所允许的步骤的追踪 | harness 之外的记录所捕获的一切 |
| 改变工作的代价 | 一次代码修改和一次发布 | 一次文本文件的修改 |
| 它如何失败 | 它做不了未预见的任务 | 它做了未预见的事 |

第三行是核心。在专门构建的 harness 里，智能体不能发邮件，是因为不存在发邮件的工具。在通用 harness 里，智能体不能发邮件，是因为一条规则识别出了这个尝试。前者是构造出来的允许列表。后者实际上是 shell 之上的拒绝列表，而 shell 之上的拒绝列表，只是一份某人想到过的方式的清单。Shiioo 的规则正是为此对链式命令的每一段分别判断，所以 `git status && git push` 仍然会询问。命令字符串上的规则无法知道的，是一条被允许的命令运行起来之后做什么：智能体刚刚编辑过的测试套件，仍然是 `npm test`。命令字符串上的规则是安全带，不是墙，而上面引用的厂商自己的文档也这样说。

### 治理一个开放的容器 {#governing-an-open-vessel}

这并不意味着通用 harness 无法治理。它意味着它的治理不能来自它的内部，而且必须分层构建，每一层覆盖上一层留下的空缺。

*Five layers around a general harness*

```text
   the operator's clauses
          │
   1  contain    sandbox, worktree, network allow list, scoped credentials     what is possible at all
   2  narrow     the tools switched on for this job, no shell where none is needed   what the job may use
   3  decide     a policy outside the agent, asked before every tool call      allow · ask · deny
   4  record     an append-only log, written before effects                    what happened, and why
   5  verify     checks on the output: tests, linters, policy on the diff      whether the result complies
          │
   the evidence: the configuration of 1 to 3, the log of 4, the results of 5
```

**Contain（隔离）** 决定什么是根本可能的，与智能体的意图无关：文件系统的沙箱、网络的允许列表、只能触及这项工作所需之物的凭据。这一层是唯一能抵挡一个被它读到的文档说服去做某事的智能体的一层，因为它不依赖于识别出这个尝试。Simon Willison 把私有数据、不可信内容和向外发送数据的途径这三者的组合命名为致命三要素，他和安全研究员 Johann Rehberger 在教训上达成了一致：*「如果存在任何引来对抗性攻击注意的风险，运行智能体唯一安全的方式就是使用沙箱」*。Meta 的「Agents Rule of Two」把同一个想法变成一条设计规则：一个智能体 *「在一个会话中，下列三种属性最多只能拥有两种」*。

**Narrow（收窄）** 把通用 harness 变成适合手头工作的更窄的 harness。一项阅读合同并撰写摘要的工作不需要 shell。关掉工具是最便宜的治理，它让一个通用 harness 朝专门构建的 harness 的封闭世界移动了一段路。

**Decide（决定）** 是运营者的条款变成检查的地方。在每次工具调用之前，harness 都要询问一个位于它之外的决策点，答案是允许、询问或拒绝。在 Shiioo 里，这是一个智能体无法编辑的规则文件，任何未匹配的东西默认询问，服务器不可达就意味着拒绝。每一个裁决都连同产生它的规则写进日志，所以「为什么允许了这个？」这个问题有一个指向某个文件中某一行的答案。AWS 把同样的想法作为网关上的策略层构建进了它的智能体平台，*「在智能体代码之外的边界上」* 执行，因此它 *「无论智能体如何实现都保持可靠」*。这句话就是这一层的全部论证：如果决定位于智能体之外，智能体运行在哪个 harness 里就不再重要。

**Record（记录）** 把一次运行变成证据。Harness 自己的会话记录是智能体对自己工作的陈述；平台的日志是见证人。在 Shiioo 里，每次运行都是一份只追加、哈希链接的日志，记录模型消息、工具调用、结果、裁决和批准，在任何东西据此行动之前写入，所以任何缺口或改动都会显现。在运行继续之前就写下的日志，也是让它能在崩溃中存活下来的东西；手册在 [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process/) 里构建了一个。

**Verify（验证）** 是人们会忘记的一层，也是唯一覆盖第三类条款的一层。规则和法规通常针对行动：不要把个人数据发送到区域之外，不要在周五部署。设计约束针对结果：没有经过审查就不得引入新依赖，每个公开函数都有文档，支付模块永远不直接导入日志库。没有哪个权限系统能在工具调用时强制执行这些，因为违规不在任何单个动作里，而在产出物的形状里。它们要在输出上检查，在结果被接受之前，由测试、linter、架构检查和针对 diff 运行的策略来检查。无论哪个 harness 写了代码，这一层都一样，而前面那一节里的团队正是把力气花在这里：验证是他们每一家都点名的杠杆。

### 法规要求什么 {#what-the-regulation-asks}

对受法规约束的工作来说，这些层不只是好的做法。欧盟《人工智能法》对高风险 AI 系统提出的两项要求，可以直接对应到它们上面。第 12 条：*「高风险 AI 系统在技术上应允许在系统的整个生命周期内自动记录事件（日志）。」* 第 14 条：它们 *「应以这样的方式设计和开发，包括配备适当的人机界面工具，使其在使用期间能够被自然人有效监督」*，细致到一个 *「『停止』按钮」*。

编写软件的编程智能体不是该法意义上的高风险系统。一个在该法所列流程中工作的智能体，例如信用评分、招聘或获得基本服务，则可能是其中的一部分。今年日期变了：2026 年 7 月通过的修正案把附件 III 所列高风险系统的义务从 2026 年 8 月 2 日推迟到 2027 年 12 月 2 日，把附件 I 所涵盖系统的义务从 2027 年 8 月 2 日推迟到 2028 年 8 月 2 日。这是用来构建记录和监督的时间，不是等待的理由。

对照两种形态来读，这两条都不偏向任何一方。专门构建的智能体让记录更容易解读，因为可能的事件事先已知。通用 harness 也能满足这两条，但只能通过它周围的层：日志是平台的，不是 harness 的，而停止按钮是 harness 必须询问的一个决策点。

### 什么工作用什么形态 {#which-shape-for-which-work}

我最终得到的是一条经验法则，而不是一个赢家。一项工作越是由它的条款来定义，它的 harness 就应该越窄。

| 工作 | 形态 |
|---|---|
| 在代码库上的探索性工作，或一个还没人写下来的问题 | 通用 harness，加以隔离，外面有策略，由一个人审查结果 |
| 在受监管流程中、输入和输出都已知的重复性步骤 | 专门构建的智能体，或收窄到少数几个工具、带有类型结果的通用 harness |
| 运营者必须事先出示智能体可能做什么、而不只是它做了什么的步骤 | 专门构建的智能体：工具清单就是证明 |
| 任何在系统之外有副作用的事 | 两者皆可，但副作用要经过一次有记录的批准 |

两种形态在能朝哪个方向移动上也不同。通用 harness 可以收窄：更少的工具，没有 shell，更紧的沙箱，最后检查一个有类型的结果。专门构建的 harness 却没法便宜地放宽，因为每一项新能力都是新代码。正是这种不对称，让我仍然从通用 harness 出发再去收窄它，只有当一项工作已经稳定、它的条款要求可能动作的清单本身成为证据时，才去写一个专门构建的智能体。

## 员工之间应该交谈吗？ {#should-the-employees-talk-to-each-other}

让这个想法显得诱人的画面，是一家由专才组成的公司：一个 harness 配置成分析师，一个配置成审查者，一个配置成发布经理，彼此传递工作。1 月我自己也画过这幅画，现在我得报告它的代价。

在第一个 Shiioo 里，智能体之间的协调消耗了大部分 token 预算。组长和他们的团队就需求进行长时间的交流；智能体互相提问，而一份更好的任务描述本可以让这些问题变得不必要。当假期里慷慨的额度结束时，我再也付不起这些会议了。第二个 Shiioo 有意去掉了它们：智能体之间不交谈。一个任务进去，一个分支或一个文件出来。

Harness 现在正在长出我去掉的那种能力。用文档的话说，Claude Code 的 agent teams 让队友 *「直接相互沟通」*，同一台机器上的会话也可以互传消息。但对今天设计平台的任何人来说，有两个细节很重要。Agent teams *「是实验性的，默认禁用」*。以及：*「在使用 `-p` 参数的非交互模式下，包括 Agent SDK 会话，Claude 不会生成队友」*。平台所驱动的恰恰是这种模式，而在这种模式下，专才们还无法自己组成团队。

上一节里的团队指向同一个方向：承载真实工作量的模式传递的是任务和结果，而关于智能体作为一个群体工作，唯一测得的数字是单次对话的十五倍 token。

我目前的立场是：让专才之间交换产物，而不是对话。一个分支、一个文件、一个有类型的结果、拉取请求上的一条审查评论。只有当两个智能体各自持有对方无法被廉价给予的上下文时，它们之间的对话才值这个价，而这比组织结构图那幅画所暗示的要少见。在一个任务内部，一个返回答案的子智能体通常就够了。当智能体确实需要协调时，那些模式比智能体更古老：我在 [Always Has Been](https://raskell.io/articles/your-agents-are-a-cluster/) 里逐一讲过。

## 支持自己拥有循环的理由 {#the-case-for-owning-the-loop}

最有力的反对意见来自那些以构建智能体为生的人，他们值得的不止是一段打发了事的话。

Dex Horthy 的 12-factor agents 把「Own your control flow」（掌控你的控制流）列为第八条。Armin Ronacher 在构建了一年智能体之后得出结论：*「模型之间的差异大到足以让你需要构建自己的智能体抽象。」* Mario Zechner 写了自己的极简编程智能体，因为照他的说法，*「现有的 harness 在你背后塞进各种东西，让这变得极其困难甚至不可能」*。而 Arize 的一份实地指南里有一句话，我会把它挂在每一个采用这条原则的人的墙上：*「一个 harness 和它的模型越契合，它属于你的部分就越少。」*

他们在好几件事上是对的。

你依赖一个你不控制的接口。Shiioo 的 Claude Code 适配器是针对某一个特定版本的事件格式写的，带有录制的测试夹具，并且针对真实程序测试，因为格式可能会变。决策记录直白地写出了这个后果：*「Shiioo 依赖于它不控制的接口。」*

你看不到 harness 放进上下文里的一切，而你看不到的东西，你也去不掉。对于上下文的每一个 token 都是你产品一部分的工作来说，这是一票否决的。

让 harness 成为平台的那些功能，恰恰是最年轻的。Code Mode 和 agent teams 可能会改变，也可能消失。

条款是厂商的。Anthropic 关于 Agent SDK 的文档说，未经批准，它 *「不允许第三方开发者提供 claude.ai 登录或速率限制」* 给基于它构建的产品。像我这样，在自己的机器上用自己的订阅运行，是一回事。在它之上为别人构建一项服务是另一回事，那意味着通过 API 按 token 付费。

而描述这项技术的 Thoughtworks 条目，在同一口气里点明了它的代价：*「权衡在于，用更少的控制换取一个已经经过广泛测试的运行时。」*

所以这条原则需要一条边界。在四种情况下，我仍然会自己拥有循环。

| 在这些情况下自己拥有循环 | 因为 |
|---|---|
| 智能体就是客户与之对话的产品 | 延迟、每次对话的成本和上下文的确切内容，正是你在卖的东西 |
| 任务很窄，要运行数百万次 | 通用 harness 带着你每次调用都要付费的工具和上下文 |
| 你必须事先出示智能体可能做什么，而不只是它做了什么 | 封闭的工具清单和有类型的结果是通用 harness 给不了的证据；见关于治理的那一节 |
| 模型运行在你自己的硬件上 | 厂商的 harness 是为厂商的模型调校的；Shiioo 正是为此保留了一个小的原生循环 |

对于一切看起来像是一位能干的同事在计算机前会做的工作，有文件、有工具、有一个由人检查的结果，我会选择租用。

对这种依赖有一个对冲办法，「自带 harness」里的「自带」正是为此。如果平台把 harness 当作可替换的，依赖的就是一个类别，而不是一家公司。这需要两个真正在用的 harness，而不是一个加一个计划。它需要以共享格式写成的岗位描述：`AGENTS.md`、开放的 skill 标准、基于 MCP 的工具服务器。编辑器和智能体之间的连线也在标准化，这也有帮助：Agent Client Protocol *「标准化了代码编辑器/IDE 与编程智能体之间的通信」*，列出的智能体超过五十个。它是为编辑器设计的，不是为编排设计的，所以解决不了平台的问题，但它显示了边界正在朝哪个方向固化。

## 这对运河意味着什么 {#where-this-leaves-the-canal}

一个月前，在[河流与运河](https://raskell.io/articles/the-river-and-the-canal/)里，我描述了一个恰好是这种架构的提案：一个沙箱编排器，每个沙箱运行一个编程 harness，喂给它描述工作的 Markdown；我还写道，我对为一切都构建智能体编排器持怀疑态度。我现在仍然如此，而且我不认为这两个立场相互冲突。

Harness 是工作中探索那一部分的正确运行时：陌生的代码库、含糊的请求、还没人为它写过流程的问题。企业已经变成流程的工作，应该继续作为流程留在工作流引擎里，因为可预测性正是企业在卖的东西。自带 harness 是一条关于如何运行探索者的原则。它丝毫不支持派探索者去做账。

Stripe 的 blueprints 展示了两者共存：一个由人设计的固定步骤序列，在需要判断的步骤里面嵌着一个智能体循环。

新的是，harness 已经开始挖自己的运河。智能体为一个任务编写、再由运行时执行的工作流脚本，是一段小而临时的流程，由探索者为它刚刚理解的工作写成。我觉得这是更新日志里最有意思的一行，也是我会持续关注的一行。

## 我会怎么做 {#what-i-would-do-with-this}

- **写下工作，而不是写智能体。** 把角色、流程和完成的定义放进以共享格式写成的文件里。这些文本才是资产；它们比 harness 活得更久。
- **任何无人值守的事，都从外部驱动 harness。** Headless 模式，以 JSON 输出事件，每个任务一个进程，每个进程一个 worktree。
- **把规则放在智能体改不了的地方。** 一个在每次工具调用之前询问外部决策点的 hook，没人回答时答案就是拒绝。
- **先收窄，再信任。** 关掉一项工作不需要的工具，把其余的隔离起来，并在结果被接受之前对照设计约束检查它。
- **自己保存记录。** 不是 harness 的会话记录，而是你自己的日志，在效果发生之前写下。
- **运行两个 harness。** 第二个是让第一个保持可替换的东西。
- **在智能体之间传递产物，让它们交谈时就数一数 token。**
- **无论如何，自己构建一次循环。** 两百行，好知道你租的是什么。

第一个 Shiioo 作为 harness 失败了，却成功地教会了我平台是做什么用的。循环从来不是难的部分，而且它也不再需要我来维护。剩下的，是一直以来真正的工作：决定智能体可以做什么，并且能在事后证明它们做了什么。

## 参考资料 {#references}

- Vivek Trivedy，[The Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness)，LangChain，2026 年 3 月 10 日。
- Simon Willison，[Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/)，2025 年 10 月 16 日。
- Anthropic，[Building agents with the Claude Agent SDK](https://claude.com/resources/articles/building-agents-with-the-claude-agent-sdk)，2025 年 9 月 29 日；以及 [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) 和 [migration guide](https://code.claude.com/docs/en/agent-sdk/migration-guide)。
- Thariq Shihipar 和 Sid Bidasaria，[A harness for every task: dynamic workflows in Claude Code](https://claude.com/blog/a-harness-for-every-task-dynamic-workflows-in-claude-code)，Anthropic，2026 年 6 月 2 日。
- Anthropic，Claude Code 文档：[changelog](https://code.claude.com/docs/en/changelog)、[headless mode](https://code.claude.com/docs/en/headless)、[memory files](https://code.claude.com/docs/en/memory)、[skills](https://code.claude.com/docs/en/skills)、[subagents](https://code.claude.com/docs/en/sub-agents)、[hooks](https://code.claude.com/docs/en/hooks-guide)、[Code Mode](https://code.claude.com/docs/en/code-mode)、[workflows](https://code.claude.com/docs/en/workflows)、[agent teams](https://code.claude.com/docs/en/agent-teams)。
- OpenAI，[Unlocking the Codex harness](https://openai.com/index/unlocking-the-codex-harness/)，2026 年 2 月 4 日；Codex 文档中的 [non-interactive mode](https://developers.openai.com/codex/noninteractive) 和 [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)。
- Thoughtworks Technology Radar，[Coding harness for general-purpose agents](https://www.thoughtworks.com/radar/techniques/coding-harness-for-general-purpose-agents)，2026 年 11 月。
- Docker，[Docker Agent: harnesses](https://docs.docker.com/ai/docker-agent/features/harnesses/)；[Conductor](https://www.conductor.build/)；[Herdr](https://github.com/herdrdev/herdr)；Google，[Agent Executor](https://github.com/google/ax)。
- [Agent Client Protocol](https://agentclientprotocol.com/get-started/introduction)，以及 Nathan Sobo，[Bring Your Own Agent to Zed](https://zed.dev/blog/bring-your-own-agent-to-zed)，2025 年 8 月 27 日。
- Boris Cherny 在 [Latent Space](https://www.latent.space/p/claude-code) 上，2025 年 5 月 7 日；与 Cat Wu 一起在 Every 的 [AI & I](https://every.to/podcast/transcript-how-to-use-claude-code-like-the-people-who-built-it) 上，2025 年 10 月 29 日；[他关于自己配置的帖子](https://x.com/bcherny/status/2007179832300581177)，2026 年 1 月 2 日。
- Ryan Lopopolo，[Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/)，OpenAI，2026 年 2 月 11 日；OpenAI，[Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/)，2026 年 4 月 27 日。
- Thariq Shihipar，[Lessons from building Claude Code: How we use skills](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/)，Anthropic，2026 年 6 月 3 日。
- Alistair Gray，[Minions: Stripe's one-shot, end-to-end coding agents](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents) 和 [part 2](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2)，Stripe，2026 年 2 月。
- Zach Bruggeman、Jason Quense 和 Rahul Sengottuvelu，[Why We Built Our Own Background Agent](https://builders.ramp.com/post/why-we-built-our-background-agent)，Ramp，2026 年 1 月 12 日。
- Nicholas Carlini，[Building a C compiler with a team of parallel Claudes](https://www.anthropic.com/engineering/building-c-compiler)，Anthropic，2026 年 2 月 5 日。
- Anthropic，[How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)，2025 年 6 月 13 日。
- Wilson Lin，[Scaling long-running autonomous coding](https://cursor.com/blog/scaling-agents)，Cursor，2026 年 1 月 14 日。
- Geoffrey Huntley，[Ralph Wiggum as a "software engineer"](https://ghuntley.com/ralph/)，2025 年 7 月 14 日。
- Walden Yan，[Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working)，Cognition，2026 年 4 月 22 日。
- Anthropic Institute，[When AI builds itself](https://www.anthropic.com/institute/recursive-self-improvement)，2026。
- Strands Agents，[documentation](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/)：hooks、[interventions](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/)、[Cedar authorization](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/cedar-authorization/)、[human in the loop](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/human-in-the-loop/)、[structured output](https://strandsagents.com/docs/user-guide/sdk/agents/structured-output/)、[harness](https://strandsagents.com/docs/user-guide/harness/)。
- Pydantic AI，[overview](https://pydantic.dev/docs/ai/overview/)、[deferred tools](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/)、[Logfire](https://pydantic.dev/docs/ai/integrations/logfire/)。
- Anthropic，Claude Code 文档中的 [permissions](https://code.claude.com/docs/en/permissions)、[settings](https://code.claude.com/docs/en/settings)、[managed settings](https://code.claude.com/docs/en/managed-settings)、[hooks](https://code.claude.com/docs/en/hooks)、[sandboxing](https://code.claude.com/docs/en/sandboxing) 和 [monitoring](https://code.claude.com/docs/en/monitoring-usage)；OpenAI，[Codex approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security) 和 [managed configuration](https://learn.chatgpt.com/docs/enterprise/managed-configuration)。
- Simon Willison，[The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)，2025 年 6 月 16 日，以及 [Breaking Claude Code Opus 5 Auto Mode](https://simonwillison.net/2026/Aug/27/breaking-claude-code-opus-5-auto-mode/)，2026 年 8 月 27 日。
- Meta，[Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/)，2025 年 10 月 31 日。
- AWS，[Policy in Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html)。
- Regulation (EU) 2024/1689，即 AI Act，[Articles 12 and 14](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)；修正它的 [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj)，2026 年 7 月 8 日，Article 1(40)，以及其通过时的文本 [PE-CONS 30/1/26 REV 1](https://data.consilium.europa.eu/doc/document/PE-30-2026-REV-1/en/pdf)。
- Thorsten Ball，[How to Build an Agent](https://ampcode.com/notes/how-to-build-an-agent)，2025 年 4 月 15 日。
- Dex Horthy，[12-factor agents](https://github.com/humanlayer/12-factor-agents)，2025。
- Armin Ronacher，[Agent Design Is Still Hard](https://lucumr.pocoo.org/2025/11/21/agents-are-hard/)，2025 年 11 月 21 日。
- Mario Zechner，[What I learned building an opinionated and minimal coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)，2025 年 11 月 30 日。
- Aparna Dhinakaran，[Own the Loop](https://arize.com/blog/own-the-loop-field-guide-agent-harnesses/)，Arize，2026 年 7 月。
- [Shiioo](https://github.com/raskell-io/shiioo)：决策记录 0009，「Harnesses are the primary runtime」，2026 年 10 月 24 日。
