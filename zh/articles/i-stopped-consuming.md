---
title: "我不再消费了"
url: https://raskell.io/zh/articles/i-stopped-consuming/
author: Raffael Schneider
date: 2026-11-24
description: "我不再租用娱乐，开始自己动手做：游戏、一个语言应用、一个棋类应用、氛围音乐。它的代价是什么，又为什么感觉像在玩。"
tags: [attention-economy, culture, creativity, game-design, local-first, augmentation, simulation, future-of-work]
lang: zh-Hans
translation_of: https://raskell.io/articles/i-stopped-consuming/
---

# 我不再消费了

## 简而言之

Grand Theft Auto VI 发售了，我也想玩，可我的终端已经成了更好的开放世界游戏：有探索，有支线任务，偶尔还有一场和 bug 的 Boss 战。 过去一年里，我空闲时打开的应用变成了我自己做的应用：三款游戏，一个国际象棋、将棋和围棋应用，一个语言应用，还有一个氛围音乐引擎。 其中三个是写给陪我长大的游戏的情书：Advance Wars、Legend of the River King 和 Gangsters: Organized Crime。 这个想法比智能体更早。Robin Sloan 在 2020 年把它叫作在家做饭；智能体改变的是一个人能做出多大的一顿饭。 用智能体构建，满足心理学家为心流列出的三个条件，所以它感觉像在玩。感觉快不等于真的快，有一项研究测出了这个差距。 我并没有停止消费。我把几个订阅换成了一个更大的，换回来的是留得下来的东西。 接下来我想构建世界：城市建造游戏、上帝模拟游戏，以及自己写出自己的故事。

[Grand Theft Auto VI](https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI) 在两次跳票之后，于 11 月 19 日发售了。我真的很想玩。问题是，我的终端已经变成了一个出奇好玩的开放世界游戏，而且每次赢的都是它。

我一直喜欢那种让你探索、建造、试验，再慢慢弄明白一切如何拼在一起的游戏。用 AI 智能体构建软件，挠到的正是同一处痒。有探索，有多得离谱的支线任务，偶尔还有一场 Boss 战，对手是一个本该五分钟就解决的 bug。「再来一个任务」变成了「再加一个功能」，对我的就寝时间影响完全一样。

这不是我计划好的，我也没有放弃什么。过去一年里，一种乐趣取代了另一种，这篇文章是我的一次尝试：说清楚什么变了，它的代价是什么，以及我认为它为什么是这种感觉。

## 什么取代了什么 {#what-replaced-what}

这份清单很短，而且直白得有点让人难堪。

| 我以前花钱买的，或者空闲时打开的 | 我现在打开的 |
|---|---|
| 一个视频流媒体订阅 | 主要是下面这些 |
| Duolingo、LingoDeer，还有几个词典应用 | [Manabi](https://manabi.raskell.io)，一个以阅读为先的应用，学中文、日语、韩语和希伯来语，在浏览器里离线运行 |
| 国际象棋、围棋和将棋应用 | [Kishi](https://kishi.raskell.io)，三种棋都有，对手是我自己编写并训练的引擎 |
| 一个音乐流媒体订阅 | [Driftscape](https://driftscape.raskell.io)，在我自己的机器上生成的氛围音乐 |
| 手机游戏和主机游戏 | [Paw & Claw](https://pawandclaw.raskell.io)、[Rainbow River](https://rainbowriver.raskell.io)，以及我还在做的 Waterfront |
| 一个记录读书的网站 | 本站的[阅读记录](https://raskell.io/reading/)和书评 |

按衡量产品的方式来衡量，这些没有一个胜过它所取代的东西。Manabi 只有一个要紧的用户。Kishi 的棋盘比任何国际象棋应用都安静，这是有意为之。我的阅读记录没有社交动态，也没有阅读挑战。它们各自拥有的是：它按我认为应该的方式运作，不这样的时候，我就改它。

流媒体服务决定我接下来看什么。语言应用决定我怎么学，而其中大多数很久以前就认定，连续打卡和一只失望的吉祥物才是正道。当应用是我自己的，这些决定就由我来做，而做这些决定正是好玩的部分。

## 三封情书 {#three-love-letters}

游戏是最先出现的，每一个都是写给一款陪我长大的游戏的信。

**Paw & Claw** 是我写给 [Advance Wars](https://en.wikipedia.org/wiki/Advance_Wars) 及其续作 [Black Hole Rising](https://en.wikipedia.org/wiki/Advance_Wars_2:_Black_Hole_Rising) 的情书，它们由 Intelligent Systems 为 Game Boy Advance 制作；续作于 2003 年 6 月登陆北美。Paw & Claw 保留了网格、占领建筑，以及各克一物、又各被一物所克的兵种。它把坦克换成了林地里的军队：浣熊、獾、小熊猫和狮子，为每一片灌木丛、每一条小溪而战。它用 Rust 和 Bevy 写成，在浏览器里就能玩。

**Rainbow River** 要追溯到 [Legend of the River King](https://en.wikipedia.org/wiki/Legend_of_the_River_King)，一款钓鱼角色扮演游戏，1997 年在日本登陆 Game Boy，1999 年 11 月在北美登陆 Game Boy Color。这是一款宁静的游戏。你沿着一条河走，弄清哪种鱼喜欢哪种水，没有任何东西爆炸。我的版本是一款钓鱼游戏，带一本手绘鱼种的图鉴，用 Rust 编写并编译成 WebAssembly。它也是 [WASM-AD](https://wasmad.raskell.io) 的第一盘卡带，那是我围绕它做的一台小小的幻想主机（fantasy console），因为一个支线任务显然还不够。

**Waterfront** 是冷门的那一个。[Gangsters: Organized Crime](https://en.wikipedia.org/wiki/Gangsters:_Organized_Crime) 由 Hothouse Creations 为 Eidos 制作，1998 年 12 月在 Windows 上发售，至今没有真正的后继者。你在时钟停住的时候为手下安排一周的指令，然后这一周的工作日实时展开，你的计划与其他所有人的计划迎头相撞。我在 [orders for the week](https://raskell.io/notes/orders-for-the-week/) 里写过这种节奏，又在 [Plan, then let go](https://raskell.io/notes/plan-then-execute/) 里写过，我在工作中使用的一种智能体模式里发现了同样的想法。Waterfront 是我的一次尝试：做出那款我等了二十八年、盼着别人来做的游戏。

重做一款你热爱的游戏，会让你看到原作是由什么构成的。把功能重做出来却丢了感觉，是很容易的事，而找出两者的差别，就是这门功课本身。Advance Wars 之所以成立，是因为每一个回合都只问一个清楚的问题，代价摆在眼前。River King 之所以成立，是因为那个世界不催你。这两样都不是能列进清单的功能。

## 我真正住在里面的应用 {#the-apps-i-actually-live-in}

游戏是摆出来给人看的。另外三样东西，我用得多得多。

**Kishi** 现在是我下国际象棋、围棋和将棋的地方。引擎用 Rust 编写，编译成 WebAssembly，在我自己的设备上运行，所以这个应用可以离线使用。我通过自我对弈训练它们，过程写在 [Learning to Play](https://raskell.io/articles/learning-to-play/) 里。输给一个自己训练出来的引擎，和输给别人的引擎，是两种不同的体验。

**Manabi** 取代了 Duolingo、LingoDeer，以及我放在它们旁边的那些词典应用。它围绕阅读而建，因为阅读正是我想从中文、日语、韩语和希伯来语里得到的东西。它把识别、发音、听力、语境和回忆当作各自独立的技能来训练，用间隔重复，没有手写练习，也没有吉祥物。它取代的那些应用是为数百万学习者而做的。我想要一个只为一个人而做的。

**Driftscape** 做氛围音乐。它是一个本地引擎：音乐在播放的同时在我自己的机器上生成，下面还可以垫一层雨声、风声、浪声或火声，都是当场合成的。没有任何东西是流式传输的，所以流媒体到不了的地方它照样能用。在没有网络的长途航班上，我仍然可以要一段从没听过的东西。

## 用首次提交看这一年 {#a-year-in-first-commits}

我查了这些项目的公开历史，想看看这一年实际是什么样子，因为记忆会美化。

| 首次提交 | 项目 | 它是什么 |
|---|---|---|
| 2025 年 12 月 31 日 | [Terrarium](https://terrarium.raskell.io) | 组成小型社会的 LLM 智能体 |
| 2026 年 1 月 1 日 | Paw & Claw | 林地军队的回合制战术游戏 |
| 2 月 22 日 | Driftscape | 本地氛围音乐引擎 |
| 6 月 23 日 | Manabi | 以阅读为先的语言应用 |
| 10 月 17 日 | Rainbow River、WASM-AD、[Hotaru](https://hotaru.raskell.io) | 一款钓鱼游戏、它的幻想主机，以及玩 Pong 的模拟神经元 |
| 10 月 22 日 | Kishi | 国际象棋、将棋和围棋引擎 |
| 11 月 | Waterfront | Gangsters 的后继之作，尚未公开 |

这段历史里有两件事纠正了我自己讲的故事。我一直以为这是我晚上做的事，但八个公开仓库的 341 次提交里，有 208 次落在周六或周日。它主要是一个周末的习惯。另外，有三个项目共用同一个首次提交日期，10 月 17 日，那是同一个周末。这正是以前不可能的部分：一款钓鱼游戏、运行它的主机，以及一个神经元模拟，在同一个周末开工，而现在三个都已经上线。

提交次数很难衡量投入，智能体又让它更不可靠，因为它们是一阵一阵地提交。我只把这张表当日历来读。它说明这一年是有形状的：上半年每隔几个月一个新项目，从 10 月起则是好几个同时进行。

## 一顿家常饭，在工作日的晚上 {#a-home-cooked-meal}

这些都不是我的主意，它比编程智能体更早。2020 年 2 月，小说家 Robin Sloan 讲述了他用大约一周时间为家人做的一个通讯应用。他写道：*「在编程这件事上，我相当于一个在家做饭的人」*，谈到那个应用时又说：*「它简单得毫不留情；我们很喜欢它；再不会有别人用它」*。在他的讲述里，软件不必是一件产品。把它 *「从必须专业、必须可扩展的要求中」* 解放出来，编程就 *「变成了一种截然不同的活动」*。

也有人看出了这会走向哪里。2023 年 3 月，Geoffrey Litt 预言：*「很快，所有的电脑用户都将有能力从零开始开发小型软件工具」*。2024 年 5 月，Maggie Appleton 在柏林的 Local-first Conference 上说，语言模型将带来 *「一个本地的、家常软件的黄金时代」*，创造它的是她称为赤脚开发者的人：懂技术，有兴趣为自己和身边的人解决问题，却无意成为全职程序员。2025 年 2 月，Andrej Karpathy 给这种做法里漫不经心的那一端起了个名字，叫 vibe coding；几周之后，New York Times 的 Kevin Roose 把他为自己做的那些小应用称为 *「只为一个人做的软件」*。2025 年 6 月，Ink & Switch 的研究者描述了这一切所针对的东西。他们想要任何人都能按自己的需要改造的软件。*「可我们得到的却是电器：在远方造好，密封着，无法改动。」*

智能体改变的是这顿饭的分量。2020 年，一个在职的程序员可以用一周做出一个家庭通讯应用。一个好到可以天天用的语言应用，仍然要花掉一年的晚上，而三个棋类引擎加上背后的训练循环，至少是一整个冬天。有正职的人，没有谁会为了好玩做上五个这样的东西。现在，大部分代码由智能体来写。我在 [Ideas stop waiting](https://raskell.io/notes/ideas-stop-waiting/) 里描述过那种感觉：Kishi 本来会是那一整个冬天，结果在正职之余一个月就做完了。瓶颈从把东西敲出来，移到了决定它应该是什么，而这正是我喜欢的部分。我把它称为[好的意义上的权力](https://raskell.io/notes/power-in-the-good-sense/)：让一样东西存在的那种朴素的能力。

还有一个关于所有权的论点，就是 Nassim Nicholas Taleb 在 *Skin in the Game* 里提出的那个，我在 [The Phrase That Stayed](https://raskell.io/articles/review-skin-in-the-game/) 里写过它。当我租用娱乐时，结果归别人所有。当我自己构建它时，结果归我，bug 也算在内。

## 为什么它感觉像一场游戏 {#why-it-feels-like-a-game}

开放世界这个比方，我是按字面意思说的，而且有研究能解释它为什么成立。

1975 年，心理学家 Mihály Csíkszentmihályi 描述了心流，也就是全神贯注于一项活动、以至于时间不知去向的状态。心流理论为它列出三个条件：清晰的目标和看得见的进展，清晰而即时的反馈，以及任务的挑战与自身技能之间的良好平衡。一款好游戏几乎从定义上就满足全部三条。和一个编程智能体共度的一个下午，也满足。

| 心流的条件 | 在一款好游戏里 | 用智能体构建 |
|---|---|---|
| 清晰的目标和进展 | 任务，以及逐渐填满的地图 | 功能，以及一项项变绿的测试清单 |
| 清晰而即时的反馈 | 这一击打中了，或者没打中 | 构建通过了，或者没通过，通常在一分钟之内 |
| 挑战与技能相称 | 难度曲线 | 我来选下一个问题，智能体扛起那部分超出我的耐心、却没有超出我的判断力的工作 |

第三行是新的。在有智能体之前，一个业余项目的挑战和我拥有的时间很不相称。大部分力气花在了我早就会做、也不想再做一遍的管道活儿上。现在管道活儿归智能体，留给我的是问题里有意思的那部分，难度大致在我应付得来的水平。这就是一条难度曲线，而且由我自己来画。

拿它和默认的情形比一比。2025 年的美国时间使用调查（American Time Use Survey）发现，看电视是占用时间最多的休闲活动，每天 2.6 小时，*「平均占全部休闲时间的一半」*。这些是美国的数字，我没有瑞士的，但它们和我自己的过去足够吻合。Clay Shirky 在 2010 年看着这座由小时堆成的山，在 *Cognitive Surplus* 里论证说，人们正在学着把空闲时间花在创造东西上，而不只是消费。他想到的是 Wikipedia。我认为更大的转变得等工具到位。

结果感觉起来比它客观上更好，这也有一个原因。心理学家称之为宜家效应（IKEA effect）：人们对自己参与制作的东西，会给出高得不成比例的评价。Kishi 不是世界上最好的国际象棋应用，可我喜欢它胜过世界上最好的国际象棋应用。给这个效应命名的研究者发现它有一个条件。他们写道，劳动带来喜爱，*「只有在劳动使任务成功完成的时候」*。做到一半的东西什么也给不了你，这是又一个把东西发布出去的理由。

## 我认真对待的反对意见 {#objections}

拿游戏作比，是一把双刃剑，与其把反驳留给读者，我宁愿自己先来。

**感觉快不等于真的快**。2025 年 7 月，研究机构 METR 做了一项对照试验，让十六位有经验的开源开发者在他们熟悉的大型仓库里完成 246 个真实任务。允许使用 AI 工具时，任务多花了 19% 的时间。开发者们原本预期自己会快 24%，而在研究结束之后，*「他们仍然相信 AI 让自己快了 20%」*。后续研究于 2026 年 2 月发表，用了更新的工具和更多的开发者，结果指向相反的方向，即有所提速，但作者把自己的数据称为不可靠的信号，部分原因是越来越多的开发者拒绝参加：他们不想在没有 AI 的情况下做这些任务。在我看来，第二个发现更能说明问题。我的项目又新又小，与 METR 所测量的情境正相反，而我确实相信它们是因为智能体才存在的。但我对自己的速度感不敢太当真。心流恰恰就是一种会让你错估时间的状态。

**这个循环是个钩子**。游戏设计师给让玩家停不下来的东西起了个名字：强迫循环（compulsion loop），也就是 *「用户可能会感到不得不一再重复的一连串习惯性活动」*。输入提示，等待，看返回了什么，再输入提示。奖励按不规则的节奏到来，而这正是最能抓住注意力的那一种。凌晨一点的「再加一个功能」，和「再来一个任务」是同一股拉力，我不该因为产出看起来像工作就假装不是。对我来说，区分两者的是事后留下了什么。玩一晚上游戏，留下一个存档。构建一晚上，留下的是我周一能用的东西，别人也能用。

**我并没有停止消费**。我是把几个订阅换成了一个更大的。在 [How I Work These Days](https://raskell.io/articles/how-i-work-these-days/) 里，我把智能体的花费算作每月两百美元，这可不是一个小订阅。我现在消费的是算力，按 token 计，来自少数几家公司，我在 [The Economics of Inference](https://raskell.io/articles/the-economics-of-inference/) 里写过这些 token 为什么表现得像一种公用事业。这篇文章诚实的标题应该是「我不再消费娱乐了」。在我看来这笔交换仍然划算：旧的订阅什么也没给我留下，而这一个留给我的是我自己拥有的软件，在我自己的设备上，订阅结束了也照样能用。但它是一笔交换，不是一次逃离。

**那些较小的代价**。没有人和我一起看我的应用，所以一部人人都在谈论的剧集所带来的共同文化，就从我身边溜走了。构建比观看更耗精力，在一个疲惫的晚上，明智的选择是读书或者睡觉。还有永远折腾下去的风险：为了造工具而造工具。我的防线就是宜家效应的研究者发现的那个条件：把东西做完。上面几张表里的东西，大部分已经上线并可免费使用，有些地方还没做完，但已经足够真实，别人能挑出它的毛病。

这些都不是在反对 Netflix，也不是在反对任何人的夜晚。爱电影的人就该看电影，学会做饭的人也没有谁从此不下馆子。Grand Theft Auto VI 是一家非常大的工作室多年的心血，我的任何一个周末都做不出类似的东西。我会去玩它，而且我料想自己会爱上它。

## 博学者的那一半 {#the-polymath-part}

这件事还有另一半。构建是我现在玩的方式，也是我学习的方式。

我感兴趣的领域，一直远远多过一份职业容得下的：生命科学、神经科学、游戏开发、模拟、数学、机器学习、机器人、太空。在我人生的大部分时间里，这份好奇心止步于书架。读一个领域是一回事；要在其中做点什么，需要一间实验室、一个团队，或者好几年。现在它只需要一个项目，而项目会把这个领域教给我，因为那个东西必须能运行。

| 我一直想进入的领域 | 我为了进去而做的或写的东西 |
|---|---|
| 生命科学和微生物学 | [Cyanea](https://cyanea.bio)，可以在浏览器里重新运行的生物信息学笔记本；[How Life Works](https://raskell.io/articles/review-how-life-works/) 和 [A Brief History of Intelligence](https://raskell.io/articles/review-a-brief-history-of-intelligence/) 的书评 |
| 神经科学 | Hotaru，玩 Pong 的模拟神经元培养物，仿照 [DishBrain 实验](https://doi.org/10.1016/j.neuron.2022.09.001) |
| 模拟 | Terrarium 和 Waterfront |
| 游戏开发 | Paw & Claw、Rainbow River、Waterfront |
| 数学、机器学习、博弈 AI | Kishi 和 [Learning to Play](https://raskell.io/articles/learning-to-play/) 系列 |
| 机器人 | [RoboGym](https://github.com/raskell-io/robogym)，在浏览器里训练机器人，还非常早期 |
| 偏偏还有嗅觉 | 笔记 [Smell is pattern recognition](https://raskell.io/notes/smell-is-pattern-recognition/) |
| 太空与航空 | 目前只有[阅读记录](https://raskell.io/reading/) |

本站的[地图](https://raskell.io/map/)从上方展示了同一件事：一个人的兴趣画成一张图，项目、阅读和写作在相触之处连在一起。我[开始做这张地图](https://raskell.io/articles/this-site-is-becoming-a-map/)的时候，把它当成一种整理写作的方式。它后来成了对我如何度过空闲时间最诚实的描述。

最明显的反对意见是有广度而无深度，那种什么都懂一点的半吊子。我的回答是，构建是治它的一剂猛药。阅读让你相信自己理解了一个领域。一个拒绝学习的神经元模拟，或者一个引擎，[因为一个你忘了拟合的常数而丢掉 176 Elo](https://raskell.io/articles/the-engine-plays-itself/)，都不会让你相信任何东西。那个东西要么能运行，要么确切地告诉你，你的理解在哪里到了头。

## 接下来我想做什么 {#what-next}

我说不出 2027 年我会做什么来给自己找乐子，而我喜欢这种不知道。方向我是知道的。

我想构建世界。在我的 [GOAT 榜单](https://raskell.io/notes/goat-games/)上，我回去玩得最多的，是那些让你把一个世界启动起来、然后看它自己会怎样的游戏：Anno 1602 和它之后的城市建造游戏，Black & White 和它那只会从你对待它的方式里学习的生物，还有 Dwarf Fortress，在那里最好的故事是没有人写过的故事。这些游戏只能用规则来假扮它们的居民，因为当时有的只有规则。现在，有能替一个角色开口说话的语言模型，有能判断刚才发生了什么的分类器，还有多模态模型，能为一个一小时前还不存在的地方作画、配乐。Terrarium 是我朝这个方向迈出的第一小步。我想知道，当一个城市建造游戏或一个上帝模拟游戏里的人能够回嘴时，它会变成什么，以及一个模拟能不能给我讲一个我没料到的故事。

我的工作是工程师，而在这一切里我最爱的，是这项技术如何把我身上的艺术家和讲故事的人引了出来。他们一直都在，等着创造东西的成本降下来。我以前买娱乐。现在我自己做，而做的过程就是乐趣所在。

## 参考资料 {#references}

- Robin Sloan，[An app can be a home-cooked meal](https://www.robinsloan.com/notes/home-cooked-app/)，2020 年 2 月。
- Geoffrey Litt，[Malleable software in the age of LLMs](https://www.geoffreylitt.com/2023/03/25/llm-end-user-programming.html)，2023 年 3 月。
- Maggie Appleton，[Home-Cooked Software and Barefoot Developers](https://maggieappleton.com/home-cooked-software)，在柏林 Local-first Conference 上的演讲，2024 年 5 月。
- Geoffrey Litt、Josh Horowitz、Peter van Hardenberg 和 Todd Matthews，[Malleable software: Restoring user agency in a world of locked-down apps](https://www.inkandswitch.com/essay/malleable-software/)，Ink & Switch，2025 年 6 月。
- [Vibe coding](https://en.wikipedia.org/wiki/Vibe_coding)，Wikipedia，用于 Andrej Karpathy 2025 年 2 月 2 日的帖子，以及 Kevin Roose，「Not a Coder? With A.I., Just Having an Idea Can Be Enough.」，The New York Times，2025 年 2 月 27 日。
- U.S. Bureau of Labor Statistics，[American Time Use Survey Summary, 2025 results](https://www.bls.gov/news.release/atus.nr0.htm)，2026 年 6 月 25 日发布。对象为美国 15 岁及以上的人。
- [Flow (psychology)](https://en.wikipedia.org/wiki/Flow_(psychology))，Wikipedia，用于三个条件；这一概念最早见于 Mihály Csíkszentmihályi，Beyond Boredom and Anxiety，1975。
- Michael I. Norton、Daniel Mochon 和 Dan Ariely，[The IKEA effect: When labor leads to love](https://doi.org/10.1016/j.jcps.2011.08.002)，Journal of Consumer Psychology 22(3)，453 至 460 页，2012。引自关于该效应的 [Wikipedia 条目](https://en.wikipedia.org/wiki/IKEA_effect)。
- Joel Becker、Nate Rush、Beth Barnes 和 David Rein，[Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)，METR，2025 年 7 月 10 日；以及后续研究 [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/)，METR，2026 年 2 月 24 日。
- [Compulsion loop](https://en.wikipedia.org/wiki/Compulsion_loop)，Wikipedia，文中引用的定义出自这里。
- Clay Shirky，[Cognitive Surplus](https://en.wikipedia.org/wiki/Cognitive_Surplus)，Penguin，2010。论点依据所链接的 Wikipedia 条目的概述。
- Nassim Nicholas Taleb，[Skin in the Game: Hidden Asymmetries in Daily Life](https://en.wikipedia.org/wiki/Skin_in_the_Game_(book))，Random House，2018。
- Brett J. Kagan 等，[In vitro neurons learn and exhibit sentience when embodied in a simulated game-world](https://doi.org/10.1016/j.neuron.2022.09.001)，Neuron 110(23)，3952 至 3969 页，2022。Hotaru 背后的 DishBrain 实验。
- 游戏：[Grand Theft Auto VI](https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI)（Rockstar Games，2026）、[Advance Wars 2: Black Hole Rising](https://en.wikipedia.org/wiki/Advance_Wars_2:_Black_Hole_Rising)（Intelligent Systems，Nintendo，2003）、[Legend of the River King](https://en.wikipedia.org/wiki/Legend_of_the_River_King)（Tose，Natsume，1997）和 [Gangsters: Organized Crime](https://en.wikipedia.org/wiki/Gangsters:_Organized_Crime)（Hothouse Creations，Eidos Interactive，1998）。日期和工作室来自所链接的 Wikipedia 条目。
- 这篇文章所依托的我自己早先的笔记和文章：[Ideas stop waiting](https://raskell.io/notes/ideas-stop-waiting/)、[Power, in the good sense](https://raskell.io/notes/power-in-the-good-sense/)、[My GOAT games](https://raskell.io/notes/goat-games/)、[How I Work These Days](https://raskell.io/articles/how-i-work-these-days/)、[The Economics of Inference](https://raskell.io/articles/the-economics-of-inference/)、[The Engine Plays Itself](https://raskell.io/articles/the-engine-plays-itself/)、[orders for the week](https://raskell.io/notes/orders-for-the-week/)、[Plan, then let go](https://raskell.io/notes/plan-then-execute/) 和 [This Site Is Becoming a Map](https://raskell.io/articles/this-site-is-becoming-a-map/)。
