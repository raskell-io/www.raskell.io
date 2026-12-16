+++
title = "从这里开始"
description = "第一次来？先读三篇文章，再沿着八条阅读路线深入。每条路线按顺序读最好，每一篇也都可以单独阅读。"
template = "tracks.html"

[extra.quick]
title = "三个切入点"
deck = "三个起点，各自展示我所做之事的一个侧面。"
items = [
  { path = "articles/traffic-replay-as-a-security-primitive.md", note = "从运维者的角度看应用安全：在能够重放触发规则的流量之前，WAF 调优只能靠猜。" },
  { path = "articles/the-economics-of-inference.md", note = "为什么推理 token 更像水、电和燃气，而不像 API 调用，以及这对 AI 经济意味着什么。" },
  { url = "https://arcanist.sh/hx/benchmarks/", title = "hx 基准测试", note = "让你用可以亲自运行的东西来评判工程质量。hx 是一个用 Rust 写的 Haskell 工具链，这一页写明了测试机器、方法和局限。" },
]

[extra.gallery]
title = "书评"
deck = "我从中学到最多的几本书的长篇书评：书中论证了什么，哪里说得对，以及我在哪里不同意。"
items = [
  { path = "articles/review-a-brief-history-of-intelligence.md", note = "Max Bennett 把大脑运作方式的五次突破逐一对应到 AI 的一个想法上：一本有深度的书，初读时进展缓慢。" },
  { path = "articles/review-skin-in-the-game.md", note = "Nassim Taleb 的 Skin in the Game，以及我留下的那一个词：如今代码变得廉价，它说出了剩下的东西，也就是对结果负责的人。" },
  { path = "articles/review-empire-of-ai.md", note = "Karen Hao 对 OpenAI 和 Sam Altman 的内部叙述：报道引人入胜，而她关于帝国的论点我只接受一半。" },
  { path = "articles/review-how-life-works.md", note = "Philip Ball 对新生物学的导览：为什么基因组不是蓝图。这是我所知道的最好的科普书。" },
  { path = "articles/win-everything-control-no-one.md", note = "Sebastian Mallaby 为 Demis Hassabis 写的传记，是我所知道的最好的现代 AI 史。" },
  { path = "articles/the-web-was-the-training-set.md", note = "Tim Berners-Lee 的回忆录，以及他无偿交出的开放网络为何成了 AI 的训练集。" },
]

[[extra.tracks]]
title = "边缘系统与应用安全"
art = "images/what-i-do/edge.avif"
deck = "策略、认证、WAF 和可观测性如何移向边缘，以及这对我们构建后端的方式意味着什么。"
items = [
  { path = "articles/edge-systems-are-the-new-backend.md", note = "认证、策略、推理和业务逻辑正在移向边缘和客户端。传统的后端正在变成一个持久化层。" },
  { path = "articles/what-zentinel-is-really-optimizing-for.md", brand = "zentinel", note = "每一个主流代理都是它那个时代的产物。Zentinel 是这个时代的产物：安全、可运维性，以及运维人员能安心睡觉。" },
  { path = "articles/notes-from-rsac-2026.md", note = "第三次参加 RSA Conference，第一次作为演讲者。我在会场上看到了什么，以及我还在消化的东西。" },
]

[[extra.tracks]]
title = "构建智能体平台"
art = "images/what-i-do/agents.avif"
deck = "《Agent Platform Handbook》从第一性原理出发构建一个智能体框架，每次一篇文章、一段能运行的代码。"
items = [
  { path = "articles/what-an-agent-actually-is.md", note = "业界含义最被滥用的一个词，拆开来看：它的构造、它的来历，以及一个大约两百行 TypeScript 就能运行的智能体。" },
  { path = "articles/your-agent-wants-root.md", note = "一个带 shell 工具的智能体，就是一张友善面孔下的任意代码执行。为什么只有 Docker 还不够，以及一个今天就能用的加固沙箱。" },
  { path = "articles/the-bill-is-part-of-the-loop.md", note = "每一次响应本身都带着它的成本。把这个数字变成循环能够看到并据此行动的东西。" },
]

[[extra.tracks]]
title = "会学习下棋的机器"
art = "images/what-i-do/simulations.avif"
deck = "游戏程序如何学习，以国际象棋、将棋和围棋为例：这个系列、可以对弈的引擎，以及背后的书。"
items = [
  { path = "articles/learning-to-play.md", note = "一本国际象棋神童的手册、三种古老的棋和一台笔记本电脑：用 Rust 重建游戏 AI 背后的思想，在手机浏览器里运行，并加以测量。" },
  { project = "kishi" },
  { work = "reinforcement-learning-an-introduction", note = "自我对弈背后的教科书：一个从自己的对局中学习的引擎，究竟在做什么。" },
  { path = "articles/win-everything-control-no-one.md", image = "review-win-everything-control-no-one.avif", note = "我对《The Infinity Machine》的书评：DeepMind 的道路，从会下棋的程序和 AlphaGo，到通用智能的竞赛。" },
]

[[extra.tracks]]
title = "故事、游戏与世界"
art = "images/what-i-do/stories.avif"
deck = "故事和游戏对与之共同生活的人做了什么，我一再回去的那些世界，以及我想要构建的世界。"
items = [
  { path = "articles/i-stopped-consuming.md", note = "为什么我空闲时打开的应用变成了我自己做的应用，以及为什么做一款游戏感觉就像在玩它。" },
  { path = "notes/the-traveller-mode.md", note = "《刺客信条：影》、桂川边的一个夜晚，以及我更想玩的那种游戏：以学者的身份去造访。" },
  { path = "notes/goat-games.md", image = "start-here-goat-games.avif", note = "我心目中最伟大的二十五款游戏，做成一张图表，从 Phantasy Star Online 到 Anno 1602。" },
  { work = "infinite-jest", note = "华莱士关于一部好看到致命的电影的小说：把逃避现实一路推到尽头。" },
]

[[extra.tracks]]
title = "大脑、仿真与模拟的心智"
art = "images/what-i-do/security.avif"
deck = "把一个大脑复制进计算机需要什么，以及几千个模拟神经元已经能做到什么。"
items = [
  { path = "articles/brain-emulation-as-an-infrastructure-problem.md", note = "一篇 MIT 论文认为，大脑仿真已经进入工程阶段。把它当作基础设施来读，这些数字描述的是一种你的 AI 集群并非为之而建的工作负载。" },
  { work = "from-worm-to-human", note = "一篇把大脑仿真当作工程计划来写的论文，它的数字读起来像一份容量规划。" },
  { work = "state-of-brain-emulation-2025", note = "这个领域自己的综述：连接组学、记录和建模各自走到了哪里，彼此还相距多远。" },
  { project = "hotaru" },
]

[[extra.tracks]]
title = "开放的 Web 与它的数据"
art = "images/what-i-do/open-standards.avif"
deck = "Web 作为一份礼物、一个训练集，以及一片值得保持开放的公地。"
items = [
  { path = "articles/the-web-was-the-training-set.md", image = "review-the-web-was-the-training-set.png", note = "Tim Berners-Lee 的回忆录，讲的是一位英国工程师在一个法瑞边境的实验室里把一个协议送了出去。在 2026 年读，它也是 AI 数据来源的起源故事。" },
  { path = "articles/the-bottleneck-is-data-and-europe-is-sitting-on-it.md", note = "前沿 AI 缺的是公开文本，而不是算力。欧洲的优势在于它从未放到网上的高质量数据。要把它利用起来，需要协调。" },
  { path = "articles/this-site-is-becoming-a-map.md", note = "博客展示的是我最近写了什么。raskell.io 上的新地图展示的是我一再回到的东西，它也是一个公开的第二大脑的开端。" },
  { path = "articles/looking-back-on-2025.md", note = "关于在冲绳读 Tim Berners-Lee，以及为什么 AI 也许会意外地把 Web 从它自己手中拯救出来。" },
]

[[extra.tracks]]
title = "平台自动化与可运维性"
art = "images/what-i-do/automation.avif"
deck = "工作流、护栏，以及让交付可持续的工具。"
items = [
  { path = "articles/how-ai-makes-bare-metal-viable-again.md", note = "我把两个生产应用从 Kubernetes 搬到了一台 Hetzner 服务器上。缺的那一块并不是硬件。" },
  { path = "articles/mise-ate-my-makefile.md", note = "Mise 用每个项目一个 TOML 文件，取代了 Make、asdf 和一堆 shell 脚本。" },
  { path = "articles/how-i-work-these-days.md", note = "从 2020 年的 Kaggle 和 Hugging Face，到 2025 年底的编程智能体，以及为什么这套日常终于感觉对了。" },
]

[[extra.tracks]]
title = "语言、AI 与开源"
art = "images/what-i-do/languages.avif"
deck = "当 AI 写下大部分代码时，编程语言会怎样，以及为什么 Haskell 依然重要。"
items = [
  { path = "articles/what-programming-languages-become-when-ai-writes-the-code.md", note = "人的意图与机器执行之间那一层的三种未来，以及我为什么押注 Haskell。" },
  { path = "articles/all-beginning-is-haskell.md", note = "Haskell 如何塑造了我思考构建系统的方式。" },
  { path = "articles/why-we-built-a-haskell-package-manager-in-rust.md", note = "hx，一个用 Rust 写的快速 Haskell 工具链，以及它为什么沿用了让 Python 工具现代化的那套做法。" },
]
+++

下面八条路线会更深入，每次一个主题。一条路线可以混合不同的类型：一篇文章、它所描述的项目，以及值得一起读的书。
