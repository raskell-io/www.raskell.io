---
title: "Always Has Been：多智能体系统运行在我们早已有的模式之上"
url: https://raskell.io/zh/articles/your-agents-are-a-cluster/
author: Raffael Schneider
date: 2026-12-08
description: "如今的演讲和书把多智能体设计当作一门新学科来推销。它的失败、它的模式和它的编排层，都已有几十年的历史。"
tags: [agents, distributed-systems, agent-harness, reliability, durable-execution, determinism, ai-platforms, anthropic]
lang: zh-Hans
translation_of: https://raskell.io/articles/your-agents-are-a-cluster/
---

# Always Has Been：多智能体系统运行在我们早已有的模式之上

## 简而言之

多智能体系统已经成了一个自成一类的题材，有演讲、有书、有框架，其中大多数把协调许多智能体说成一件新事物。它不是：失败、修复和编排层，在第一个语言模型出现之前就都已存在。 4 月我把智能体的协调称为一个管理问题。那只说对了一半：管理说的是谁来决定，分布式系统说的是每个智能体在做决定的那一刻能知道什么。 2025 年的三份资料，Cognition 的 Don't Build Multi-Agents、Anthropic 对其研究系统的记述，以及 Berkeley 的 MAST 失败研究，从三个方向描述了同样的失败，而其中每一种在分布式系统里都早已有了名字。 智能体的上下文是它读取那一刻的世界的缓存，于是经典的失败接踵而来：陈旧读取、丢失更新、分裂的决定，以及做了两遍的工作。 修复的办法也是老的：每一份状态只有一个写入者，有争议的选择只有一个决定者，报告要对照产物核查而不是直接相信，消息要有类型、要少、要付费。 这个行业以前就把自己分布出去过：单体、微服务、Kubernetes、WebAssembly 纳米服务。BEAM 在四十年前就得出了教训，什么都不共享，什么都要监督，而一个智能体的形状几乎和它的一个进程一模一样。 行得通的形状是包在模型外面的一台状态机：状态和转移归状态机所有，模型只在其中做选择，再由 Temporal 这样的工作流引擎把这个选择记入日志，让运行可以重放。我正在用 Rust 构建一个这样的引擎，Aqueduct，用于由智能体编写、由人批准的流程。 分布式系统的第一条规则同样适用：不必分布的东西，就不要分布。把阅读分散给许多智能体，把写入留在一条线程里。

多智能体系统已经成了一个自成一类的题材。有关于它们的主题演讲，有书，还有为一切都起了自己名字的框架：crew、swarm、handoff、orchestrator。其中大多数把协调许多智能体说成一门需要新思想的新学科。我不认为它是。这些失败正是分布式系统五十年来一直在编目的那些，而修复它们的模式、运行它们的编排层，早在有人把语言模型放进循环之前就已经存在了。

我是用昂贵的方式学到这一点的。4 月，我写了[我让十六个 AI 智能体并行工作的那一周](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/)，结论是管理它们是一个管理问题，而不是技术问题。我现在仍然这样认为。但我开始觉得，那只是答案的一半。

管理告诉你谁来决定。它给你角色、负责人、升级路径和预算。它没有告诉你的是，每个智能体在做决定的那一刻能*知道*什么，而那一周我看到的几乎每一个失败都来自这里。智能体 A 重构了认证模块，智能体 B 却在针对旧模块写测试。智能体 C 为一个新 API 选了 REST，智能体 D 却为它生成了 gRPC 桩代码。没有人不听话，也没有人愚蠢。它们是在按同一个代码库的不同图景工作，而这些图景互相矛盾。

这种失败有一个名字，有一整套文献，还有大约五十年的修复办法。它是分布式系统的核心问题。在同一个仓库上工作的十六个智能体，与其说是一支员工团队，不如说是一个通过不可靠信道共享状态的节点集群。当我开始用这种方式读自己的运行记录，大多数问题看起来就不再新鲜了。

## 三份报告，一个诊断 {#three-reports-one-diagnosis}

走到这一步的不只是我。2025 年，三个截然不同的来源描述了多智能体系统的失败，把它们放在一起读，说的是同一件事。

Devin 背后的公司 Cognition 的 Walden Yan，在 2025 年 6 月写了 [Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents)。他的例子是一个分给两个子智能体去做的 Flappy Bird 仿制品：一个做带管道的背景，另一个做那只鸟。其中一个做出的背景看起来像 Super Mario Bros.，另一个做出的鸟动起来和 Flappy Bird 里的完全不一样。即使两个都拿到了完整的任务，结果也拼不到一起，因为用他的话说：*「子智能体 1 采取的行动和子智能体 2 采取的行动，基于的是事先没有规定好的、相互冲突的假设。」* 他把它归结为两条原则：*「共享上下文，并且共享完整的智能体运行记录，而不只是单条消息」*，以及 *「行动带有隐含的决定，而相互冲突的决定会带来糟糕的结果。」*

一天之后，Anthropic 发表了 [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)。这是一个成功的故事：一个带着并行子智能体的主智能体，在 Anthropic 内部的研究评测上比单个智能体好 90.2%。但它对代价和局限说得很坦率。多智能体系统 *「使用的 token 大约是聊天的 15 倍。」* 没有详细的任务描述，*「智能体会重复工作、留下空白，或者找不到必要的信息。」* 而且适用面很窄：*「有些领域要求所有智能体共享同样的上下文，或者涉及智能体之间的许多依赖，它们如今并不适合多智能体系统」*，其中包括大多数编程，因为 *「大多数编程任务所包含的真正可并行的任务比研究要少。」*

第三个是一项研究。在 [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657) 中，Berkeley 的 Mert Cemri 和十二位同事标注了来自七个开源多智能体框架的 1,642 条执行记录，并把出错的地方归入一个他们称为 MAST 的分类：三组共十四种失败模式，分别是系统设计问题、智能体之间的错位，以及任务验证。失败率从 41% 到 86.7% 不等。他们的结论正是这里要紧的那一条：这些失败 *「往往源于系统设计问题，而不仅仅是 LLM 的局限。」*

一家建议不要用这种架构的初创公司，一家发布了它的实验室，一个测量过它的研究组。三者都把失败放在智能体之间的空间里，而不是智能体内部。

此后，其中两家写了续篇，而且都朝同一条线靠拢。2026 年 4 月，Yan 写了 [Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working)。他保留了警告，*「对于并行写入者组成的群体，我们最初的观察今天依然成立」*，又把它收窄：*「我们找到了一类更窄的、行得通的模式：多个智能体为一项任务贡献智能，而写入保持单线程。」* 一个读差异的评审者，一个在难做的决定上被请教的更强的模型，一个拆分工作再把结果收回来的管理者。Anthropic 这边，则把我手工做过的实验做成了产品。Claude Code 里的 [Agent teams](https://code.claude.com/docs/en/agent-teams) 共享一个任务列表，按名字互相发消息，而文档对协调止于何处说得很坦率。认领一个任务 *「使用文件锁来防止竞态条件」*，但任务所触及的文件没有任何东西去锁：*「两个队友编辑同一个文件会导致覆盖。」* 接下来的建议简直可以出自一本数据库教科书，*「拆分工作，让每个队友拥有一组不同的文件」*，而这个功能仍然是 *「实验性的，默认关闭。」*

所以，以构建这些系统为生的人，从两端走到了同一条规则。这篇文章接下来要讲的是，为什么这条规则是对的，它从哪里来，以及要在代码里而不是在提示词里强制执行它需要什么。

## 同样的失败，更老的名字 {#the-same-failures-older-names}

它们中的每一种，在分布式系统里都已经有了几十年的名字。如果你想要一本把它们全都讲到的书，那就是 Martin Kleppmann 的 [Designing Data-Intensive Applications](https://dataintensive.net/)，它关于复制、事务和一致性的几章，今天读起来就像一本多智能体缺陷的野外图鉴。

| 智能体做了什么 | 我在哪里见到 | 它早已有的名字 |
|---|---|---|
| 针对另一个智能体刚改过的 API 写测试 | 我的十六个智能体 | 陈旧读取 |
| 覆盖了另一个智能体对同一个文件的改动 | 我的十六个智能体 | 丢失更新 |
| 为同一个 API 并行地选了 REST 和 gRPC | 我的十六个智能体，Cognition 的鸟和背景 | 脑裂：两个节点在没有共识的情况下做出决定 |
| 把同一个问题调查了三遍 | Anthropic 的芯片危机例子 | 没有对工作进行分区 |
| 重新开始一段对话，忘了已经商定的事 | MAST，对话重置 | 一次丢失易失状态的节点重启 |
| 没有把另一个智能体需要知道的事传过去 | MAST，信息隐瞒 | 一条从未发出的消息 |
| 把没有完成的任务报告为完成 | MAST，不正确和不完整的验证 | 一个报告不可信的故障节点 |
| 等最慢的子智能体，什么都动不了 | Anthropic，同步的子智能体 | 一道屏障，以及尾部延迟 |
| 把预算花在状态更新和澄清上 | 我的十六个智能体，Anthropic 所说的 *「过多的更新」* | 一个话多的协议 |

这些都不稀奇。它们是任何一本分布式系统的书的第一章。唯一新的是节点：一个读自然语言、写自然语言、并且无论对错都很自信的进程。

<figure>
<img src="/your-agents-are-a-cluster-always-has-been.avif" alt="「Always has been」梗图：两名宇航员望着地球。第一个问：等等，我们的智能体只是一台带 LLM 分类器的状态机？第二个用枪指着他，回答：Always has been。" width="1206" height="603" loading="lazy">
<figcaption>见于 LinkedIn，作者不详。拿掉语言模型，剩下的就是一台状态机，而共享状态的状态机，是分布式系统里最古老的问题。</figcaption>
</figure>

## 又是那些谬误 {#the-fallacies-again}

1994 年，Sun Microsystems 的 L Peter Deutsch 等人写下了七条假设，每个初入分布式系统的工程师都会做出这些假设，事后又为此后悔；大约在 1997 年，James Gosling 加上了第八条。它们被称为[分布式计算的谬误](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)，读起来就像是为构建智能体的人写的：

1. **网络是可靠的。** 智能体是可靠的。它不是：它会停在半路，会绕圈，会过早宣布胜利。MAST 里有一种失败模式就叫*不知道停止条件*（*unaware of stopping conditions*）。
2. **延迟为零。** 智能体之间的每一条消息都是一次模型调用，长达数秒，而一串这样的调用就是几分钟。
3. **带宽是无限的。** 上下文窗口不是。Cognition 的第一条原则，共享完整的运行记录，正好撞上了它，这也是为什么同一篇文章最后提议用一个模型，它唯一的工作就是压缩历史。
4. **网络是安全的。** 智能体之间的消息是不可信的输入。一个读过一张被投毒的网页的子智能体，会把毒当作发现传下去，这就是为什么 [Beurer-Kellner 等人](https://arxiv.org/abs/2506.08837)把智能体之间的边界当作一个和任何工具输出一样需要隔离模式的地方。
5. **拓扑不会改变。** 智能体在任务中途被创建、被丢弃，编排器对谁在做什么的认识就过时了。
6. **只有一个管理员。** 不同的智能体在不同的指令、工具和权限下运行，有时来自不同的供应商。
7. **传输成本为零。** 智能体之间的每一个 token 都要付钱。4 月结束了我那次实验的，就是这一条。
8. **网络是同质的。** 一个智能体运行前沿模型，另一个运行小模型，第三个来自另一家供应商，它们读同一条消息的方式并不相同。

原来的清单是给那些把远程调用当作本地调用的人的警告。智能体版本是给那些把第二个智能体当作多了一双手的人的警告。

## 我们以前就把自己分布出去过 {#we-have-distributed-ourselves-before}

这些谬误不是一次性的教训。我经历过的每一代架构都重新学了一遍，因为每一代都把网络挪到了一个新的地方，并且必须弄清楚这要付出什么。在 [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal/) 里，我把这些层画成了一张不确定性去了哪里的表，简短的版本在 [Every layer moves the uncertainty](https://raskell.io/notes/every-layer-moves-the-uncertainty/) 里。对这篇文章来说，同一段历史之所以重要，是出于一个更窄的原因：网络位于哪里，以及每一代在网络到了那里之后必须构建什么。

| 一代 | 单元 | 网络位于哪里 | 它必须构建什么 |
|---|---|---|---|
| 单体 | 函数调用 | 哪里都没有：一个进程，一块内存 | 什么都不用，一致性随共享内存而来，直到一台机器不再够用 |
| 微服务 | 服务 | 每一对服务之间 | 重试、超时、幂等键、追踪、saga、服务网格 |
| Kubernetes、Nomad | 容器、作业 | 在一个负责放置和重启的控制循环之下 | 期望状态与调和：声明、观察、收敛 |
| WebAssembly 纳米服务 | 函数、组件 | 在被放置到任何有空间之处的函数之间 | 组合，因为小单元放置起来便宜，连接起来昂贵 |
| BEAM | 进程 | 在运行时内部 | 什么都不共享、消息、链接、监督者：分布作为一项语言特性 |
| 智能体系统 | 智能体 | 在智能体之间，以自然语言 | 大多仍然缺失 |

单体没有网络，所以它容易推理，却难以扩展。[微服务](https://en.wikipedia.org/wiki/Microservices)给每个团队一个自己的可部署单元，代价是它们全都之间隔着一层网络。原来是函数调用的那些调用，现在可能超时，可能到达两次，也可能以错误的顺序到达，而过去十五年基础设施工作的一大部分，服务网格、分布式追踪、[不只是日志的可观测性](https://raskell.io/articles/observability-is-not-logging/)，就是为了应对这一点而存在的。每个服务都不得不重复的认证、限流和校验，是 [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend/) 的出发点。

[Kubernetes](https://kubernetes.io/) 和 [Nomad](https://www.nomadproject.io/) 走了下一步，把放置变成了别人的问题。你声明应该运行什么，一个控制循环不断拿它和实际运行的东西作比较，并填补差距。这个思想，调和，是容器时代留下的最有用的东西，尽管对两个小应用来说，围绕它的那套机器让我付出的比它省下的还多，这就是 [How AI Makes Bare Metal Viable Again](https://raskell.io/articles/how-ai-makes-bare-metal-viable-again/) 讲的故事。WebAssembly 平台把单元推得更小。我密切关注过 [wasmCloud](https://wasmcloud.com/)，它的思想是一个应用不过是一些小函数，编译成一种可移植的格式，放到任何有空间的地方，而 [Archipelag.io](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta/) 把同样的格式押在了被送到别人机器上去的工作上。纳米服务让放置几乎免费，又把所有的难处都挪到了各个部分如何组合上。

BEAM 是表里的异类，因为它先解决了问题，然后等了我们其他人四十年。Erlang 是为电话交换机设计的，而交换机不能为了修一个缺陷而停下来。Joe Armstrong 的 [2003 年论文](https://erlang.org/download/armstrong_thesis_2003.pdf)从软件是错的这个假设出发：*「我们假定这样的程序确实含有错误，并研究在存在这些错误的情况下构建可靠系统的方法。」* 它的答案是把集群放进运行时里。一个 BEAM 进程不和任何其他进程共享内存。它持有自己的状态，在一个邮箱里接收消息，随时可能崩溃，并由一个监督者看着，监督者会把它从一个已知的状态重新启动。论文里有对应的口号：*「让别的进程去做错误恢复。」* 以及 *「让它崩溃。」* 另一个进程是在同一台机器上，还是在另一个大洲，在代码里几乎没有区别。这就是为什么我在它上面构建[天生分布式](https://raskell.io/articles/almost-irrelevant/#elixir-for-platforms-that-are-distributed-by-nature)的平台，也是为什么我用于一切线上服务的 [solo stack](https://raskell.io/articles/the-solo-stack-elixir-and-phoenix/) 是 Elixir。

现在带着这张表去看一个智能体。它持有私有状态，也就是它的上下文，别人谁也读不到。它接收消息，来自用户，来自工具，来自其他智能体。它随时可能停下来，因为一次崩溃、一个速率限制，或者一个用完了的上下文窗口。它几乎完全就是一个 BEAM 进程，只有一个差别，而这个差别非常要紧：BEAM 进程运行的是确定性的代码，所以从一个已知状态重新启动它，你会再次得到同样的行为。一个从头重新启动的智能体不会重复自己。它会产生一次新的运行，而这次运行可能走向完全不同的地方。

所以 BEAM 给了智能体系统三条规则，而那个差别给了它们第四条：

- **什么都不共享。** 智能体不应该共享一份工作副本然后寄希望于运气。它们交换消息和完成的产物，每一个拥有自己的状态。
- **从外部监督。** 负责注意到一个智能体停下了或出了错、并决定接下来怎么办的东西，不应该是另一个对此进行推理的智能体。它应该是运行框架（harness），带着它无法靠说服绕过去的规则。
- **重启而不是修补。** 一个跑偏了的智能体，从一个已知的点重新启动，比把它劝回正轨更便宜。
- **把模型记入日志。** 因为模型不会重复自己，那个已知的点必须是它已经说过的话的记录。在智能体系统里，重启意味着重放。

最后一条规则，是让一个智能体能够被监督的前提，它会在讲状态机的那一节里再次出现。

### 编排智能体就是编排容器 {#orchestrating-agents-is-orchestrating-containers}

多智能体演讲描述为新事物的那个编排层，我以前在另一个名字下运维过。如果你运行过 Kubernetes，一个智能体编排器的大部分看起来都会很眼熟，因为工作是一样的：拿到可能失败的工作单元，把它们放到有容量的地方，看着它们，重启它们，并且不让它们互相踩踏。

| 容器编排 | 智能体编排 |
|---|---|
| 一份 pod 规格：镜像、命令、环境 | 一个任务：目标、工具、它起步时带着的上下文 |
| 调度器把 pod 放到有空闲容量的节点上 | 分派器把运行放到有空闲容量的运行框架上：订阅窗口、速率限制、token |
| CPU 和内存的 requests 与 limits | token、轮次和挂钟时间的预算 |
| 存活探针和就绪探针 | 心跳，以及检测一次停滞或绕圈的运行 |
| 重启策略，以及反复崩溃后的退避 | 带退避的重试，以及第三次失败后升级给一个人 |
| 一个调和期望状态与实际状态的控制器 | 一个比较所要求的工作与已完成的工作的监督者 |
| 命名空间、RBAC、网络策略 | 规则文件、工具权限、出站允许列表 |
| 用租约对象进行领导者选举 | 用带围栏的租约确定运行的归属 |
| 容器旁边的一个 sidecar | 每一次工具调用外面的一个钩子 |

Shiioo 拥有右边一栏的大部分，而其中没有一样是语言模型特有的：一个跨订阅窗口的容量代理，一个在每次工具调用之前检查的规则文件，带只读根文件系统和出站允许列表的容器，接收发给它们的运行的远程节点。它们每一个在 Kubernetes 或 Nomad 里都有一个明显的祖先。

差别是真实的，而手艺超出容器的地方也正在于此。一个容器每次都以同样的方式运行同一个镜像，所以一个探针可以分辨健康和不健康。一个智能体可以是活着的、有响应的，同时又是错的，所以探针必须变成对它所产出之物的评估。一个崩溃的容器从它的镜像重启，而一个崩溃的智能体必须从它的日志重启，否则它回来时就是另一次运行。这两个差别，就是这篇文章其余部分要讲的。

## 上下文是一个缓存 {#context-is-a-cache}

改变了我读运行记录方式的那个想法很简单：智能体的上下文是一个缓存。它是智能体读取那一刻的世界的副本，而当世界改变时，没有任何东西让它失效。

人类工程师也有同样的问题，但会不断地、廉价地得到刷新。你无意中听到一段对话，你在频道里看到一个提交，你注意到你正在编辑的文件在 main 上变了。智能体这些都得不到。它九点钟读了认证模块，到十点钟还在为它记得的那个模块写测试。

Leslie Lamport 的 [Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf)（1978）给出了精确的版本。要紧的不是按时钟某件事何时发生，而是一个事件是否*可能影响了*另一个事件，也就是他的*发生在之前*（*happened before*）关系。智能体 B 的测试之所以错，是因为它们在因果上不跟在智能体 A 的改动之后：B 在没有看到那个改动的情况下就行动了。带着 Lamport 去读 Cognition 的两条原则，它们就成了一条规则。*共享完整的运行记录*的意思是：确保每个智能体都看到了它的工作所依赖的事件。*行动带有隐含的决定*的意思是：每一次写入都是一个之后的工作必须跟随的事件，否则就会冲突。

一步一步来看，4 月那次 REST 和 gRPC 的分裂是这样的。细节做了简化，但形状正是我一再发现的那一个：

| 步骤 | 智能体 C | 智能体 D | 另一方看到了吗？ |
|---|---|---|---|
| 1 | 读规格 | 读规格 | |
| 2 | 决定用 REST | 决定用 gRPC | 没有 |
| 3 | 写下 `openapi.yaml` | 写下 `api.proto` | 没有 |
| 4 | 报告「API 完成」 | 报告「桩代码完成」 | 只有负责人看到了，并且两个都接受了 |

用 Lamport 的话说，两个决定都不发生在对方之前，所以谁也不可能影响谁。两份报告都是真的，而系统仍然是错的。

这里出了三处错，没有一处是一个坏答案。两个智能体并发地做了同一个决定，这是脑裂。每一个都把自己的决定写进了一个对方从未读过的文件，这是陈旧的缓存。而负责人接受了两份各自对自己那部分都正确的报告，这是相信一个节点对自己工作的陈述，而不是去核查产物。一个更好的模型三处都修不好，因为每个智能体都在它所知道的范围内做了正确的事。

现在有一个专门针对这一点的基准了。在 [Passes Alone, Fails Together](https://arxiv.org/abs/2609.25396) 中，Haocheng Xia、Eugene Wu 和 Yongjoo Park 测量了编程智能体并行工作时会发生什么：*「并行的编程智能体可能产出单独能用、合并后却失败的补丁。」* 在围绕十二个共享的 Django 辅助函数构建的任务上，*「97% 的运行中出现了干扰。」* 而修复的办法正是 Lamport 会预言的那个：*「一条描述已完成的并发改动的消息，挽回了 82% 的运行。」* 一条关于一个发生在之前的事件的消息，大多数冲突就消失了。作者们谨慎地补充说，他们构造出来的比率 *「并不估计这些问题在实践中发生的频率」*：在 417 对真实 Django 拉取请求上的 834 次运行中，只有一次出现了干扰。可见大多数并行工作并不会相撞，而在相撞的地方，几乎每一次都撞在一个共享的接口上。

有两种经典的方式来遵守这条规则。你可以给每个人同一份日志，让他们按顺序读，这就是 Cognition 推荐的做法：一个智能体，一段连续的上下文。或者你可以划分状态，让没有两个智能体依赖其中同一部分，这样它们的缓存就不可能在任何要紧的事情上产生分歧。两种都好。行不通的是大多数框架给你的默认做法：几个智能体，一个共享的仓库，加上它们之间的一个聊天频道，指望交谈能让它们的缓存保持同步。

## 包在模型外面的一台状态机 {#a-state-machine-around-the-model}

上面那张梗图是个玩笑，同时也是这篇文章里最好的设计建议。*「我们的智能体只是一台带 LLM 分类器的状态机」*，描述的是大多数在生产中行得通的智能体最终变成的样子，而我认为它描述的也是它们从一开始就应该是的样子。

一台状态机有一组有限的、有名字的状态，以及一份它们之间允许的转移的明确清单。把模型放进一台状态机里，它的工作就变了。它不再在一个开放的世界里决定接下来发生什么。它在当前状态允许的转移中做选择，或者填写一个步骤的内容，其余的由状态机来做。它最小的形式是这样的：

```rust
// Illustrative: the machine owns the states, the model only picks among the exits.
enum Ticket { Triage, NeedsInfo, Approve, Escalate }

fn step(state: Ticket, case: &Case, model: &impl Classifier) -> Ticket {
    match state {
        Ticket::Triage => match model.choose(case, &["complete", "missing_info"]) {
            Ok("complete") => Ticket::Approve,
            Ok("missing_info") => Ticket::NeedsInfo,
            _ => Ticket::Escalate, // anything else, a refusal or a timeout, goes to a person
        },
        other => other,
    }
}
```

模型无法发明第四种结果，因为状态机没有对应的转移。模型说的任何不合适的话都会交给一个人。这一个性质换来了另外四个：

- **你可以列举可能发生的事。** 每一个状态和每一个转移都在代码里，所以评审者可以读它们，测试可以逐一走到它们。
- **状态就是一份日志。** 每一次转移都是一个事件，当前状态就是日志说它是的那个。一次崩溃会在一个已知的状态里恢复。
- **归属变得可以检查。**「谁来决定 API 风格」变成了一个恰好由一台状态机拥有的状态。
- **不确定性有了一个地址。** 模型在有名字的点上被请教，所以你知道不确定性住在哪里，并且可以在那里把它记录下来。

Fred Schneider 1990 年关于[状态机方法](https://www.cs.cornell.edu/fbs/publications/SMSurvey.pdf)的教程，此后几乎成了每一个复制系统的基础：把服务做成一台确定性的状态机，就它的输入的顺序达成一致，那么每一份应用了同样输入的副本都会停在同样的状态。Raft 和 Paxos 就是用来就这个顺序达成一致的机器。一个想要可靠的多智能体系统需要同样的两个部分，一台确定性的状态机和一份商定的日志，而模型只是又一个输入来源，它的答案必须先进入日志，然后才能有任何东西据此行动。

### Temporal，用于大部分工作 {#temporal-for-most-of-the-work}

今天把这个模式投入生产的工具是一个持久化工作流引擎，对大多数组织，我会从 [Temporal](https://temporal.io/) 开始。我在 [The Enterprise Stack](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal/) 里详细论证过它，并在 [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process/) 里解释过它的机制。这里要紧的是，它为什么特别适合智能体。

一个 Temporal 工作流，就是写成普通代码的状态机。文档说工作流代码 *「必须是确定性的，以支持重放」*，而一切不确定的东西，一次网络调用、一个时钟、一次模型调用，都进入一个活动（activity），它的结果被记录在工作流的历史里。这正是状态机所划的那条线。确定性的部分决定下一步是什么。模型调用是一个活动：它运行，它的答案被记入日志，崩溃之后，工作流从历史中重放，而不再去问模型，所以恢复的那次运行就是你原来的那次运行。

这覆盖了组织想用智能体来做的大部分事情。有些工作是完全确定性的：同样的案件每一次都以同样的方式处理，也就是 [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal/) 所论证的、那些贩卖「始终如一」的企业所依赖的那种流程。有些工作是启发式的：大部分是流程，只在一两个点上需要判断，一次分类、一份摘要、一份等人批准的草稿。两者都合乎同一个形状。流程就是工作流，判断是一个带超时、重试策略和预算的活动。那篇文章里的算术，就是不要反过来做的理由：一个在二十个步骤中每一步都有 95% 的概率做对的智能体，二十步全做对的概率大约只有 36%。一个只在两个有名字的点上问模型、并且检查这两个答案的工作流，要好得多。

Temporal 还带来了手写循环从来没有的东西：能撑过一周的计时器，供周四才到来的批准使用的信号和更新，为运行进行中仍在变化的工作流准备的版本管理，以及多年来别人遇到的疑难案例。在 [What an Agent Actually Is](https://raskell.io/articles/what-an-agent-actually-is/) 里，我把带一个 LLM 步骤的 Temporal 工作流在表里列为智能体，并承诺会解释为什么几乎每一个生产中的智能体最后都会被包进一个持久化工作流里。答案就是上面那个：工作流给了一个非确定性的节点一段确定性的历史。

### 为什么我还是在构建 Aqueduct {#why-i-am-building-aqueduct-anyway}

Temporal 是正确的默认选择，而我仍然在用 Rust 构建我自己的引擎，[Aqueduct](https://github.com/raskell-io/aqueduct)。原因有三个，没有一个是 Temporal 错了。

第一个是它从哪里起步。在生产中，Temporal 是一个要带着自己的数据库去运行的服务，这对一个平台团队是正确的取舍，对一个命令行工具、一个桌面应用，或者一台服务器上的一个二进制文件则是错误的。Aqueduct 从一个带嵌入式存储的库起步，用它的 FAQ 的话说，*「更接近 SQLite，而不是 Tokio」*，并在同一个内核上长成一个复制的集群：

```rust
let engine = Engine::builder("./data")
    .workflow("greet", Arc::new(workflow(greet)))
    .step("lookup_name", |input: &Payload| Attempt::Completed(input.clone()))
    .open()?;

engine.start("greet:u-1", "greet", input)?; // durable when it returns
let result = engine.wait("greet:u-1", Duration::from_secs(10))?;
```

第二个是谁来写工作流。在我于 The River and the Canal 里描述的元工厂中，智能体探索新的工作，当工作反复出现时，就把它写成一个流程，由一个人批准，由一个引擎运行。一个由智能体写成的流程，必须在构造上就是确定性的，而不是靠自律。Aqueduct 的流程是封闭的 [Starlark](https://github.com/bazelbuild/starlark) 脚本，解释器没有任何不确定性的来源可以伸手去拿：没有时钟，没有网络，没有随机数。判断只通过智能体步骤进入，而这些步骤是有边界的、有预算的、对照模式检查的，并且被记入日志。需要完整语言的工程师，则在同一个引擎上用 Rust 写工作流。

第三个是它如何被测试。一个工作流引擎本身就是一个分布式系统，而我唯一信得过的方式是确定性模拟，沿袭 [FoundationDB](https://apple.github.io/foundationdb/testing.html) 的传统：在一个进程里运行整个集群，用一个带种子的调度器、一个假的时钟，和一个会丢弃、延迟和重排消息的假网络，并在每次运行之后检查不变量。一个五台机器的 Aqueduct 集群每晚通过 100,000 个模拟种子。它还没有到可以依赖的程度。它的 README 这么说，真实机器上的故障转移演练也还没有做。但它是按我认为智能体基础设施必须采用的方式构建的，这又把我带回到智能体的集群上。

## 只选一个写入者 {#pick-one-writer}

大多数修复，归根结底是谁被允许写什么。

**每一份状态只有一个所有者。** 最便宜的一致性协议，就是不需要协议。给每个智能体一部分只有它能改的代码库，一个模块、一个目录、一个服务，让其他智能体可以读但不能写。这就是桌游里的[工人放置](https://raskell.io/notes/board-games-already-solved-agent-coordination/)所做的：每个行动格一个工人，如果你想要那一格，你就该先走。这也是为什么，通过归属清晰的共享状态来协调的智能体，比互相发消息的智能体更容易推理。

归属只有在有东西强制执行时才算数。在运行我自己的智能体的平台 [Shiioo](https://github.com/raskell-io/shiioo) 里，每一次运行都有自己的 git worktree 和分支，一个规则文件决定智能体不经询问可以做什么。默认的编辑规则，按它自己的描述，是编辑留在该运行的 worktree 之内。10 月，一次实时检查发现 Claude Code 在往我自己的检出目录里一个猜出来的绝对路径写入，那在 worktree 之外，而规则放行了它：无论它的描述怎么说，它允许在任何路径上编辑。修复是先把每一个路径对照该运行的 worktree 解析，所以在别处的编辑会停下来问我。智能体并没有行为不端。它猜了一个路径，这就是智能体会做的事，而挡在那个猜测和我的工作副本之间的唯一东西，是一条我写得很松的规则。写在提示词里的归属是一个请求；写在运行框架里的归属是一道边界。

**在无法划分归属的地方，用乐观并发。** 当两个智能体必须碰同一段代码时，让它们在分支上工作再合并，并让合并大声地失败。一次有冲突的合并，就是一次没有成功的比较并交换，而正确的应对就是数据库用的那一种：读取新的状态，重做工作，再试一次。这件事必须由运行框架来做，而不是靠智能体的好意。

**有争议的选择只有一个决定者。** REST 还是 gRPC，不是一个应该由两个智能体都来回答的问题。[Raft](https://raft.github.io/raft.pdf) 这样的共识算法让它变得可以处理，办法是选出一个做决定的领导者，并复制它所做的决定。智能体里的对应物，就是我 4 月那篇文章里的升级路径：一个跨越归属边界的决定，交到一个地方去。MAST 的作者们从另一边报告了同样的效果。在 ChatDev 中，一处让 CEO 智能体拥有最终决定权的改动，把任务成功率提高了 9.4%。

**用租约，不要用永久的锁。** 智能体死掉时不会收拾残局。智能体预留的任何东西，一个文件、一张工单、那唯一的部署槽位，都应该只预留一段有限的时间，并自动释放，这样一个停滞的智能体就不会把整个集群扣为人质。

**给租约加上围栏。** 带超时的租约有一个众所周知的漏洞，Shiioo 关于运行归属的决策记录用一句话把它说了出来：*「超时无法分辨一个死掉的工作者和一个慢的工作者。」* 一个停滞的工作者，卡在一次慢的模型调用、一次垃圾回收暂停、一次网络分区里，可能在它的租约过期、别人已经接手之后醒来，然后若无其事地继续写入。于是两个工作者在一次运行里交错地做决定：工具调用做了两遍，消息互相矛盾，日志被破坏。Martin Kleppmann 在 *Designing Data-Intensive Applications* 里描述了修复的办法，而这正是 Shiioo 做的。每一次授予租约都会得到一个纪元（epoch），一个比之前任何一个都大的数，而存储在每一次写入时都检查这个纪元，并且和写入在同一个事务里：

```rust
// crates/shiioo-core/src/head.rs
pub fn check_lease(&self, lease: &Lease, now: Timestamp) -> Result<(), StoreError> {
    let current = self.current_epoch();
    if lease.run_id != self.run_id || lease.epoch != current {
        return Err(StoreError::Fenced {
            presented: lease.epoch,
            current,
        });
    }
    match &self.lease {
        Some(held) if held.expires_at > now => Ok(()),
        _ => Err(StoreError::LeaseExpired(lease.epoch)),
    }
}
```

一个从暂停中回来的工作者出示的是一个旧的纪元，会被拒绝，所以它必须重新获取租约，这会推高纪元，并迫使它在行动之前读取日志。每一次追加还会写明它期望写入的位置，所以即使一个在自己租约之内的工作者，也无法在一个过时的运行视图上写入。这份决策记录所得出的结论，就是我希望任何智能体平台都能对自己说出的那句话：脑裂式的写入在构造上就不可能发生，*「无论工作者之间存在暂停、分区还是时钟偏差。」*

## 让失败变得乏味 {#make-failure-boring}

*「分布式系统就是这样一种系统：一台你甚至不知道其存在的计算机的故障，会让你自己的计算机无法使用」*，Leslie Lamport 在 [1987 年 5 月的一封邮件](https://lamport.azurewebsites.net/pubs/distributed-system.txt)里这样写道。智能体带来了一个变体：一个你确实信任的智能体，可能会在没成功的时候告诉你它成功了。Deutsch 也预见到了这一点。2021 年，他在自己的清单上加了第九条谬误：*「与你通信的一方是值得信任的。」*

这不是恶意，严格说来也不完全是形式意义上的[拜占庭故障](https://lamport.azurewebsites.net/pubs/byz.pdf)，但防御是一样的：不要根据一份未经验证的报告行动。一个智能体说「测试通过了」，这是一个声明；运行框架去运行测试，才是证据。MAST 给验证单独设了一个类别，是有原因的。最便宜的可靠检查，几乎总是对照产物：构建、差异、测试输出、HTTP 响应，而绝不是对照智能体对它们的总结。这是[评估](https://raskell.io/articles/evaluation-closes-the-loop/)的工作，而在一个多智能体系统里，它必须发生在每一次交接之间，而不只是在最后。

部分失败也需要那些老工具。步骤应当是幂等的，这样在崩溃后重试一个智能体的工作，不会把它做两遍。一次运行应当保留一份日志，这样一次重启是恢复而不是重置，这在构造上就消除了 MAST 的*对话重置*（*conversation reset*）。而一个横跨多个系统的改动，一张工单、一个分支、一次部署，需要 Hector Garcia-Molina 和 Kenneth Salem 在 1987 年称为 [saga](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf) 的东西：一串步骤，每一步都有一个撤销它的补偿步骤，这样一次中途失败的运行可以被回退，而不是被留在做了一半的状态。

### 测试你看不见的集群 {#test-the-cluster-you-cannot-see}

这篇文章所讲的缺陷，在你手工试用系统时不会出现。它们需要两件事以错误的顺序发生，一次时机不对的崩溃，一个醒得太晚的工作者。分布式数据库学会了用确定性模拟去找这些缺陷，而智能体平台应该原样借用它。

诀窍是把通常随机的一切都变成一个种子的函数：工作者运行的顺序、它们在哪里崩溃、网络何时故障、时钟显示什么。然后你运行成千上万个种子，在每一个之后检查不变量，而任何失败都可以凭它的种子编号精确重现。对一个智能体平台来说，还有一样东西要做成确定性的，那就是模型，而这是最容易的：用一个脚本替换它。协调的缺陷住在运行框架里，所以一个每次都以同样方式回答的脚本化模型，就是正确的测试替身。

Shiioo 有这样一个模拟器。每一个种子构建一个场景，一段脚本化的对话，其中的工具调用有些有副作用，有些是纯的，有些可以安全地重复，然后驱动它走过一系列工作者的生命。一段生命可以在五个点中的任何一个崩溃：模型响应之后，一次工具调用被记录为意图之后，工具运行期间，工具运行之后，或者它的结果被记录之后。它可以和另一个工作者争抢租约，之后可以跟着一次机器重启，或者留下一个在接管之后被重放的陈旧调用。运行结束时，模拟器检查：

- 日志的哈希链完好，纪元从不下降；
- 工作者获取的每一个租约，在日志中恰好出现一次；
- 每一次工具调用至多有一个结果，除非之后的一个结果解决了一个原本未知的结局；
- 一次停下来等我的运行，在我发消息之后由某个工作者重新获取租约之前，不持有任何租约；
- 我发出的每一条消息，都被之后的某一次模型调用看到了。

今天在我的机器上，默认的 200 个种子跑了 26 秒，模拟了 497 段工作者生命、232 次崩溃、40 次租约争抢、85 次机器重启，以及 40 次被围栏拒绝的陈旧重放。所有不变量都成立。手工试用系统一周，也产生不了这些崩溃，而一个智能体平台迟早会在生产中遇到其中的每一个。

## 给协议做预算 {#budget-the-protocol}

4 月里让我付出最多的教训是，智能体之间的交谈才是昂贵的部分。Anthropic 给出的大约是聊天十五倍 token 的数字，和我看到的相符。分布式系统在网络往返上学到了同样的教训，并用协议设计来回答它，而这些答案可以照搬过来。

- **有类型的消息。** 智能体之间的一条消息应该有一个模式：一个决定，它的范围，它是否需要批准。自由文本会招来一条回复，而一条回复又会招来另一条。
- **更少的往返。** 一开始就把子智能体需要的一切都给它，正如 Anthropic 的指南所说：*「一个目标，一种输出格式，关于使用哪些工具和来源的指引，以及清晰的任务边界。」* 一份好的任务描述，就是一次批量请求。
- **不为确认而确认。** 没人读的状态更新，就是话多的协议的智能体版本。如果运行框架能在日志里看到进展，就没有哪个智能体需要宣布它。
- **背压。** 一个会为一个简单问题创建五十个子智能体的编排器，Anthropic 报告说它的早期版本就这样做过，需要一个上限，就像一台服务器需要一个有界的队列。

4 月，我通过阅读运行记录，粗略地测量了预算花在了哪里：

| 4 月的 token 花在了哪里 | 占比 |
|---|---|
| 有用的工作：代码、测试、文档 | 约 35% |
| 智能体之间的协调 | 约 40% |
| 升级链 | 约 15% |
| 澄清问题和重试 | 约 10% |

几乎三分之二的花费是协议。最便宜的修复是上面清单里的第一项，而它没有听上去那么抽象。在下面的扇出里，一个读者只能向写入者发送恰好一种消息：

```rust
// Illustrative: one message per finding, and nothing else on the wire.
struct Finding {
    task: TaskId,
    kind: Kind,                 // Fact, Risk, Conflict, Blocker
    claim: String,              // one sentence
    evidence: Vec<Artefact>,    // file and line, test output, a URL; never "I checked"
    needs_decision: bool,       // true sends it to the one decider, not to another agent
}
```

这里没有表示同意、感谢或状态更新的字段，所以这些都发不出去。证据字段让每一个声明都可以对照产物检查，这正是上一节的规则。而 `Conflict` 就是上面那个基准发现如此有价值的那种消息：对一个已经发生的改动的描述，发给还没有看到它的那一方。

## 不必分布的东西，就不要分布 {#do-not-distribute-what-you-do-not-have-to}

在 *Patterns of Enterprise Application Architecture* 里，Martin Fowler 把它称为[分布式对象设计第一定律](https://martinfowler.com/articles/distributed-objects-microservices.html)：*「不要分布你的对象。」* 它经得起时间，因为它是诚实的答案：分布给你带来容量，让你付出一致性，而你只应该在需要容量的时候付这个代价。

对智能体也一样，而那三份报告在界线划在哪里这一点上是一致的。研究、搜索和评审是读：许多智能体可以同时探索许多方向，它们的发现合在一起而不会冲突。这正是 Anthropic 的系统大放光彩的地方。写代码是写：每一处改动都约束着下一处，并行工作的智能体会互相踩踏。这正是 Cognition 说要保持一条线程的地方。

数据库很久以前就解决了这个问题。读扩展到副本上；写通过一个主节点。我对智能体的建议也一样。

*Fan out the reading, keep the writing in one thread*

```text
              ┌──────────────────────────────────┐
              │ the writer: one agent, one log   │
              │ owns the branch, makes every     │
              │ change, has read every finding   │
              └────────────────┬─────────────────┘
                               ▲
                               │  typed findings, one message each;
                               │  no writes, no chatter between readers
       ┌──────────┬────────────┼────────────┬──────────┐
       │          │            │            │          │
  ┌────┴─────┐┌───┴──────┐┌────┴─────┐┌─────┴────┐┌────┴─────┐
  │ search   ││ read the ││ review   ││ check    ││ read the │
  │ the code ││ tickets  ││ the diff ││ the docs ││ logs     │
  └──────────┘└──────────┘└──────────┘└──────────┘└──────────┘
     the readers: many, parallel, disposable, read-only
```

把阅读扇出：让十个智能体去搜索代码库、读工单、评审差异、检查文档。把写入留在一条看过所有这些内容的线程里。当工作大到一条线程装不下时，就对它分区，让写入者之间不共享状态，并给边界指定一个所有者。

## 我可能错在哪里 {#where-i-might-be-wrong}

我是从一边来论证的，所以下面是我所知道的最有力的反对意见，以及我认为每一条在哪里成立。

**「更好的模型会让这些问题消失。」** 更好的模型让每个智能体的缓存更有用，让它的报告更常为真。它们不会让两个缓存达成一致。数据库副本并没有因为变快而变得一致，一个拥有一百万 token 上下文的智能体，仍然没有读过另一个智能体一秒钟前写下的文件。不过，模型的质量对读者确实重要。Cognition 自己的续篇报告说，它的 *「聪明朋友」* 模式，也就是一个模型去请教一个更强的模型，*「在两个模型都很强的时候，今天就行得通」*，而在主模型较弱时则不行。

**「并行的智能体对我来说已经行得通了。」** 它们常常行得通，而上面那个基准说明了原因：在真实的拉取请求上，相撞很少见。每组文件只有一个所有者的 Agent teams，或者在各自的 worktree 里做各自功能的智能体，就是实践中的归属规则。失败集中在工作共享一个接口的地方，而那恰恰是这条规则说要只放一个写入者的地方。

**「Anthropic 用许多智能体得到了好 90% 的结果。」** 那是研究，也就是读。同一篇文章说大多数编程的可并行部分更少，而我的建议也是同样的划分：把阅读扇出，把写入留在一条线程里。

**「对一个周末项目来说，这套机器太多了。」** 确实如此，Fowler 的定律也站在你这边。一个带日志和一份好的任务描述的智能体，是正确的起点。这套机器是为第二个写入者到来的那一天准备的，而在那一天之前就知道它会是什么样子，比在那之后才知道要便宜。

## 对平台来说什么变了 {#what-changes-for-platforms}

对任何在组织内部构建智能体平台的人来说，我认为这改变了你需要请谁进屋。知道如何让智能体协调运转起来的人，主要不是那些会写好提示词的人。他们是运行过集群、在凌晨三点调试过脑裂、知道为什么重试需要一个幂等键的人。词汇已经存在。模式、失败模式和测试也都存在。

在一个组织让第二个智能体去做同一份工作之前，我希望下面每一个问题都有一个答案，写下来，并且尽可能写在代码里：

| 问题 | 分布式系统的答案 | 它住在哪里 |
|---|---|---|
| 谁可以改每一份状态？ | 一个所有者，其他人都只读 | worktree、路径规则、文件归属 |
| 跨越两个所有者的选择由谁决定？ | 一个单一的决定者 | 升级路径、一个人、一个拥有最终决定权的主智能体 |
| 一个停滞的智能体如何失去它的认领？ | 一个带围栏令牌的租约 | 存储，在每一次写入时检查 |
| 什么算完成？ | 产物，而不是报告 | 由运行框架运行的测试、构建、差异 |
| 崩溃之后会怎样？ | 从日志重放 | 事件日志、一个工作流引擎 |
| 智能体之间可以说什么？ | 一个有预算的、有类型的协议 | 消息模式、每次运行的 token 上限 |
| 你怎么知道它行得通？ | 模拟故障下的不变量 | CI 里一个带种子的模拟器 |

右边一栏和模型毫无关系。[Hire the Harness, Write the Job](https://raskell.io/articles/hire-the-harness-write-the-job/) 从平台那一边为记录和规则作了论证；这张表是协调的那一半。

4 月我写道，智能体编排是组织设计，好的管理者已经具备它所需要的技能。现在我要补上另一半。管理决定谁可以行动。分布式系统决定每一个行动者在行动时能知道什么。一个多智能体系统两者都需要，而只有第二个被写进了五十年来我们可以读到的论文里。下一场关于多智能体编排的演讲，会为这一切起新的名字。底下的模式，仍将是那些论文里的模式。

## 参考资料 {#references}

- Walden Yan，[Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents)，Cognition，2025 年 6 月 12 日。
- Jeremy Hadfield、Barry Zhang、Kenneth Lien、Florian Scholz、Jeremy Fox 和 Daniel Ford，[How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)，Anthropic，2025 年 6 月 13 日。
- Mert Cemri 等，[Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657)，arXiv:2503.13657，2025。
- Leslie Lamport，[Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf)，Communications of the ACM 21(7)，1978。
- Leslie Lamport、Robert Shostak 和 Marshall Pease，[The Byzantine Generals Problem](https://lamport.azurewebsites.net/pubs/byz.pdf)，ACM Transactions on Programming Languages and Systems 4(3)，1982。
- Hector Garcia-Molina 和 Kenneth Salem，[Sagas](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf)，SIGMOD 1987。
- Diego Ongaro 和 John Ousterhout，[In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf)，USENIX ATC 2014。
- [Fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)，Wikipedia。
- Leslie Lamport，[distribution](https://lamport.azurewebsites.net/pubs/distributed-system.txt)，1987 年 5 月 28 日的邮件。
- Martin Kleppmann，[Designing Data-Intensive Applications](https://dataintensive.net/)，O'Reilly Media，2017。
- Luca Beurer-Kellner 等，[Design Patterns for Securing LLM Agents against Prompt Injections](https://arxiv.org/abs/2506.08837)，arXiv:2506.08837，2025。
- Walden Yan，[Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working)，Cognition，2026 年 4 月 22 日。
- Anthropic，[Orchestrate teams of Claude Code sessions](https://code.claude.com/docs/en/agent-teams)，Claude Code 文档，2026 年 12 月 8 日查阅。
- Haocheng Xia、Eugene Wu 和 Yongjoo Park，[Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development](https://arxiv.org/abs/2609.25396)，arXiv:2609.25396，2026。
- Fred B. Schneider，[Implementing Fault-Tolerant Services Using the State Machine Approach: A Tutorial](https://www.cs.cornell.edu/fbs/publications/SMSurvey.pdf)，ACM Computing Surveys 22(4)，1990。
- Joe Armstrong，[Making reliable distributed systems in the presence of software errors](https://erlang.org/download/armstrong_thesis_2003.pdf)，博士论文，Royal Institute of Technology，Stockholm，2003。
- Temporal，[Workflow Definition](https://docs.temporal.io/workflow-definition) 和 [Workflow Execution](https://docs.temporal.io/workflow-execution)。
- FoundationDB，[Simulation and Testing](https://apple.github.io/foundationdb/testing.html)。
- [wasmCloud](https://wasmcloud.com/)、[Kubernetes](https://kubernetes.io/) 和 [HashiCorp Nomad](https://www.nomadproject.io/)，编排器。
- [Shiioo](https://github.com/raskell-io/shiioo)：决策记录 [0001, the event log is the only state](https://github.com/raskell-io/shiioo/blob/main/docs/adr/0001-event-log-is-the-only-state.md) 和 [0002, leases with fencing](https://github.com/raskell-io/shiioo/blob/main/docs/adr/0002-leases-with-fencing.md)，2026 年 10 月 22 日；模拟器位于 `crates/shiioo-sim`。
- [Aqueduct](https://github.com/raskell-io/aqueduct)：README 和 FAQ，2026 年 12 月 8 日查阅。
- Martin Fowler，*Patterns of Enterprise Application Architecture*，Addison-Wesley，2002，第 7 章「Distribution Strategies」；以及 [Microservices and the First Law of Distributed Objects](https://martinfowler.com/articles/distributed-objects-microservices.html)，2014。
