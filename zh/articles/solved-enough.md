---
title: "解决得足够了"
url: https://raskell.io/zh/articles/solved-enough/
author: Raffael Schneider
date: 2026-12-14
description: "2026 年，我开始认为软件工程在很大程度上已经解决了。我这样说是什么意思，有意思的工作接下来会去哪里，以及我可能错在哪里。"
tags: [ai-engineering, machine-learning, forecasting, interfaces, life-sciences, fractals, robotics, openai, google-deepmind, nvidia]
lang: zh-Hans
translation_of: https://raskell.io/articles/solved-enough/
---

# 解决得足够了

## 简而言之

2026 年的某个时候，我不再问一个软件能不能构建出来；我认为软件工程如今已经解决得足够了，注意力正转向它被用在什么地方。 基准测试并不能证明这一点，而且有些证据指向相反的方向；这是一年构建下来的判断，我也会说明它在哪里不再成立。 接下来的创新，将更少来自人为处理器编写规则，而更多来自在关于世界的数据上学习，用到的是各种机器学习，而不只是生成式模型。 我预计物理 AI 先来，包括机器人、地图和农场；然后是把没人连接过的数据连接起来的本体；大约到 2028 年，语音成为常规的界面；生命科学则更晚。 内容会分裂成越来越细的小众领域，像分形一样，而那里的难点将是找到东西，现在已经是这样。 留给工程师的，是经理那一半的工作与构建者那一半的结合：说出什么应该存在，评判回来的东西，在看清风险的情况下做决定，并且要有广度和品味。

在我职业生涯的大部分时间里，关于任何一个想法，第一个问题都是我们能不能把它做出来。我们有没有人手，会不会花上一年，在生产环境里撑不撑得住。今年的某个时候，我发现自己已经不再问这个问题了。我现在问的是，这个东西是否应该存在，以及它应该知道关于世界的什么。

这不是在某一刻发生的，也不是在某一个地方。在我的日常工作中，那里比前沿慢一些，大公司都是如此，关于什么能构建的讨论变成了关于什么应该构建的讨论。到了晚上，在我自己的项目里，我不再亲手写代码：我决定构建什么，把它写下来，交给智能体，再检查回来的东西，这更像是经理的工作，而不是程序员的。而在更广的圈子里，在 X 上、在 LinkedIn 上、在同行之间，这样的例子已经不再引人注目。

我在 12 月读到的一个是 [RSCode](https://github.com/rokartur/rscode)，Artur Rok 把 Visual Studio Code 1.150.0 移植成了一个原生 Rust 应用。按照它自己的 README，它由 AI 智能体在 2026 年 11 月 23 日到 12 月 11 日之间的 1,997 个会话里写成，用了 187 亿个 token，按标价约 10,400 美元。它报告说，它覆盖的 VS Code 的 442 个部分与原版一一对应，扩展无需修改即可运行，内存峰值为 199 MiB，而 VS Code 要用 1,153。我没有核实这些数字，但我还是相信它们，因为其中没有什么再让我惊讶，而这正是变化所在：一年前，一个在三周内重建的编辑器会是一条新闻。现在它只是许多例子中的一个：现有程序的复制品，用 Rust 重写的程序，被反编译后公开重建的闭源程序。为某一个需求或某一个人量身定做的软件，已经成了常态。

其中很多是用 Rust 写的，我认为这是好事。当代码由智能体来写时，值得拥有的语言，是那门在人读到结果之前其编译器就拒绝最多错误的语言。我在 [Almost Irrelevant](https://raskell.io/articles/almost-irrelevant/) 里更详细地论证过：语言的选择远不如从前重要，而在它仍然重要的地方，它指向 Rust。在我看来，它已经成了智能体时代的语言，是那个时代最接近圣杯的东西。

我得出了一个听起来比我本意更大的结论：软件工程在很大程度上已经解决了。这篇文章讲的是我这样说是什么意思，为什么我在一些有力的反面证据面前仍然相信它，以及我认为有意思的工作接下来会去哪里。

## 我所说的「解决」是什么意思 {#what-i-mean-by-solved}

造桥是一个已经解决的问题。人们仍然在造桥，这仍然需要技艺，偶尔也会有一座桥垮掉。但一条给定宽度的河能不能跨过去，已经不再是一个悬而未决的问题。剩下的问题是桥应该建在哪里，谁来付钱，以及它会对对岸的小镇带来什么。

我说的就是这个意思。给出一份清楚的描述，说明一个程序应该做什么，得到一个能运行的程序已经成了例行公事、成本和耐心的问题。重点在这句话的前半部分。清楚的描述一直是稀缺的部分，而在这个行业历史的大部分时间里，它藏在编程的工作之中：你在打字的过程中发现自己想要的是什么，因为打字慢到足以让你边打边想。现在打字只需要几分钟，以前在途中发生的思考必须提前发生，否则就根本不会发生。瓶颈移到了上游，移到了必须说出自己想要什么的那个人身上。在 [The Behavioural Turn](https://raskell.io/articles/the-behavioural-turn/) 里我写过，我们越来越多地按软件做了什么来评判它，而越来越少去读它是怎么做的。这一点，和语言分量的减轻，是同一件事的症状。

测量结果并不能下定论。

| 指向「已解决」 | 指向相反方向 |
|---|---|
| 在 SWE-bench Pro 上，公开分数在大约八个月里从 23.3% 升到 80.3%（OpenAI，2026 年 7 月） | 同一篇文章说其中约 30% 的任务是坏的，而 OpenAI 在 2 月停止报告 SWE-bench Verified，因为它已被污染 |
| METR 在 11 月估计，智能体能完成的任务长度大约每 3.6 个月翻一番 | METR 在 3 月发现，通过基准测试的拉取请求中大约有一半不会被维护者合并 |
| 在 METR 的开发者研究中，2025 年测得的减速在 2026 年初变成了加速 | METR 称这些较新的数据是不可靠的信号，而 2025 年的 DORA 报告发现，使用 AI 伴随着较低的交付稳定性 |

所以，基准测试显示的是在本身正在磨损的测试上的快速进步。我的判断依据的是一些不那么整齐的东西：在这一年里，我，一个有日常工作的人，构建了一个反向代理、三个游戏引擎、一个编译器前端、一个语言学习应用和一台幻想主机，而软件从来不是挡住我的东西。这是一个个人经历，我也把它当作个人经历来看待。但我注意到，和我交谈的那些动手构建东西的人报告了同样的情况，而我听到的反对意见，大多是关于最后那百分之十。

有三个地方它不成立，而它们有一个共同点。

第一个是有对手的软件。一个只需要为用户正常工作的程序，和一个在聪明人设法让它失败时还必须继续工作的程序，是不同的问题。生成能通过测试的代码，并不能告诉你任何关于没人为之写过测试的那个输入的事，而攻击者恰恰就生活在那里。任何调过 Web 应用防火墙的人都知道，难的部分从来不是写过滤器。

第二个是一个错误会让人丧命的软件：医疗设备、飞行控制、信号楼。在那里，代码也从来不是昂贵的部分。昂贵的是证明它正确的论证，要写下来让别人能够检查，而这个论证并不会因为代码变便宜而变便宜。

第三个是那个没人再理解的、又老又大的代码库。模型能比人读得更快，但阅读不等于理解，而关于某个分支为什么存在的知识，往往已经随着写它的人一起离开了。这三者的共同点是，难度在代码之外：在一个对手里，在一个证明里，在一段记忆里。这也是为什么我预计它们在未来几年里仍然很难。解决得足够了，不等于已经完成。

## 编写规则的时代 {#the-rule-writing-era}

七十年来，软件意味着这样一件事：一个人理解世界的一小块，把这种理解变成规则，再把规则映射到处理器上。我们把这些规则叫作业务逻辑。银行的利息计算、路由表和税表都是这一类，只要人们知道规则，它就行得通。

在人们不知道规则的地方，我们写启发式方法，也就是规则形状的猜测。大量的工程努力都花在了那里。早期的垃圾邮件过滤器是禁用词列表，而每一份列表都在几周之内被学会了故意拼错的垃圾邮件发送者打败。欺诈检测是一千个阈值，每一个都是在一次损失之后加上的。在图片中识别一张脸，意味着一位研究者用手去描述边缘和眼睛是什么样子。这一切都有一点用，而且都有同样的形状：结果需要越好，就得有人写越多的规则，而每一条规则都是世界可能与写规则的人意见不合的地方。这三件事现在大多由学习来完成，而我不认识任何想要回那些列表的人。

另一种方式已经被描述了一段时间。Andrej Karpathy 在 2017 年把它称为 Software 2.0，他观察到 *「现实世界中很大一部分问题具有这样的性质：收集数据（或者更一般地说，识别出一种期望的行为）要比明确地写出程序容易得多。」* Rich Sutton 的文章 *The Bitter Lesson* 在 2019 年从历史角度论证了这一点：在几十年的 AI 研究中，随计算规模扩展的通用方法，即搜索和学习，胜过了人们手工内置的知识。Sutton 的重点在计算。而我在这篇文章里的重点，是学习被喂了什么。

天气是我知道的最干净的例子。数值天气预报是编写规则的伟大成就之一：大气物理，写成代码，运行在一些世界上最大的计算机上。2023 年，Google DeepMind 发布了 GraphCast，一个从四十年的天气记录中学习的模型，能在一分钟之内给出十天的预报。2025 年 2 月 25 日，欧洲中期天气预报中心（ECMWF）把自己的学习型模型 AIFS 投入运行，报告称在许多指标上提升最多 20%，而能耗约为千分之一。没有人敲进一个更好的方程。这个模型是拟合在已经存在的数据上的。

*Two ways to get a forecast*

```text
  RULES     a person understands the world
               -> writes the equations as code
               -> the processor runs them
            better result = a better understanding, typed in

  LEARNING  the world is measured, for years
               -> a model is fitted to the measurements
               -> the model is asked
            better result = better data, or more of it
```

这里的限定条件很重要。ECMWF 说，它的学习型预报仍然依赖基于物理的资料同化来生成初始条件。旧代码并没有消失；它移到了规则已知且精确的地方。我预计这种模式会到处出现：有规则的地方用规则，没有的地方用学习。

我们走到这一步的方式里有一种反讽。让基于规则的软件变得便宜好写的那些系统，本身是学出来的。一个没人按旧的意义去编程的语言模型，现在写着大部分旧式的程序。一旦这成为事实，规则就成了管道，稀缺的是关于世界的数据，以及使用它的判断力。我在 [The Original Data Company](https://raskell.io/articles/the-original-data-company/) 里为一个行业做过这个论证，并在一篇笔记里写下了一般规律：[模型归于看得见路的人](https://raskell.io/notes/the-model-goes-to-whoever-sees-the-road/)。

在进入预测之前还有一件事。我说机器学习的时候，指的是它的全部。GraphCast 是一个图网络。后面提到的喷雾机用的是计算机视觉。一个欺诈模型常常是表格上的提升树。生成式模型得到了关注，这是应得的，但我下面描述的大部分东西并不需要聊天机器人。

## 我预计什么，以及何时 {#what-i-expect-and-when}

| 什么 | 我预计它何时变得寻常 | 什么会表明我错了 |
|---|---|---|
| 物理 AI：机器人，以及能感知的机器 | 2027 | 学习型控制停留在演示里；工厂继续只购买编程控制的机械臂 |
| 地球数据：地图、农场、大型物理系统 | 从 2027 年起，悄无声息地 | 数据保持封闭，或者一直没被使用 |
| 本体：把没人连接过的数据连接起来 | 2027，先在公司内部 | 模型读原始数据读得足够好，以至于没人费这个事 |
| 语音成为常规界面 | 2028 年前后 | 到 2029 年，大多数事情我仍然在填网页表单 |
| 生命科学 | 在那之后 | 它来得更早，我会为此高兴 |
| 越来越细的小众内容 | 已经开始 | 小众内容被做了出来，却从没被找到 |

### 触及世界的机器 {#machines-that-touch-the-world}

我认为下一轮兴奋属于物理 AI：首先是机器人，但也包括每一台能感知和行动的机器，从喷雾机到仓库再到建筑。

这个基础比关于人形机器人的讨论所暗示的要大。国际机器人联合会统计，2025 年安装的工业机器人超过 600,000 台，在运行的有五百万台。它们大多是编程控制的机械臂，是钢铁形态的编写规则的时代。我预计的变化是，它们不再被编程，而开始被教。

清醒的数字来自一家人形机器人制造商。根据一篇关于 1 月一次采访的报道，优必选（UBTech）的 Walker S2 能达到人的生产率的 30% 到 50%，而且只在特定任务中。这就是学习型控制今天所处的位置，也是为什么我说 2027 年是兴奋之年，而不是结果之年。在世界中行动，也是对任何智能的真正考试，正如我在 [in vivo, not in vitro](https://raskell.io/notes/in-vivo-not-in-vitro/) 里论证的那样。

### 作为数据集的地球 {#the-earth-as-a-dataset}

不那么光鲜，而我认为至少同样重要的，是地理信息、农业，以及其他几十年来一直被测量着、而测量它们的人从不称之为 AI 的大型物理系统。

2025 年 7 月，Google DeepMind 发布了 AlphaEarth Foundations，一个把卫星观测转换成对每一块十米乘十米陆地的紧凑描述的模型，逐年发布。Overture Maps Foundation 现在提供关于 25 亿栋建筑和 8,800 万个地点的开放数据。John Deere 报告说，它的 See & Spray 机器会查看每一株植物，只对杂草喷药，在 2025 年覆盖了超过五百万英亩，除草剂用量减少了将近一半。最后这个数字是公司自己的，我希望看到别人来测量它。但形状是对的：一台摄像头，一个模型，一个喷嘴，以及作为数据集的一片田地。

### 再说本体 {#ontologies-again}

2001 年 5 月，Tim Berners-Lee、James Hendler 和 Ora Lassila 在 *Scientific American* 上描述了语义网，说它「不是一个单独的 Web，而是对现有 Web 的扩展」，在其中，数据携带着自己的含义，让机器能够处理它。事情没有像他们希望的那样发生。手工描述数据，工作量太大，回报太小。

我认为它正在回来，原因是他们当时无法预料到的：读者已经到了。一个智能体需要知道，这个系统里的这位客户就是另一个系统里的那位投保人，地图上的一栋建筑就是一份合同里的保险标的。我预计很大一部分价值将来自这些关系，尤其是在还没人连接过的数据集之间。这就是我在 [IT Intelligence](https://raskell.io/articles/it-intelligence/) 里努力构建的方向，也是为什么这个网站声明了[它自己的本体](https://raskell.io/zh/ontology/)。标准也还在演进：RDF 1.2 在 11 月达到了 W3C 的候选推荐草案（Candidate Recommendation Draft）阶段。

反对的理由很有力。模型擅长读懂杂乱的东西，所以也许没人需要那个整齐的层。我的回答是，模型可以猜出一种关系，但一个组织必须能够检查它，而能被检查的东西必须被写下来。写下来的成本也已经崩塌了，因为智能体可以起草它。留给人的是[注释](https://raskell.io/notes/the-annotations-are-the-most-valuable-records/)：地图出错的那些地方。

### 语音与对话 {#voice-and-conversational}

我预计语音和对话会成为与软件打交道的常规方式，并取代我们今天点来点去的大部分网页表单、菜单和向导。这可能要到 2028 年。

技术已经差不多到位了。OpenAI 把它在 5 月发布的模型描述为它第一个在推理能力上与其主力模型同级的语音模型。更早的想法来自 Mark Weiser：最好的技术是那些会消失的技术，我在 [the interface that disappears](https://raskell.io/notes/the-interface-that-disappears/) 里写过这一点。表单是机器的语言。说话是我们的。

记住表单为什么存在会有帮助。表单是印在页面上的一个模式（schema）：程序无法理解你，所以你被要求替它做理解的工作，一个字段接一个字段，按它的数据库想要的顺序。每一个下拉菜单，都是软件承认自己不知道你是什么意思的地方。一个能听、在缺了什么时会追问、并在行动之前复述它所理解内容的系统，把这份工作从你身上拿走了。挂失一张卡，改一次送货，弄清楚为什么这张账单比上个月高：这些都是当网站让人失望时，人们已经在电话里和一个人进行的对话，而网站从来只是那通电话一个更便宜、也更差的版本。

这也是上面那些本体发挥作用的地方。要合理地追问，系统必须知道一个完整的回答是什么样子，哪些字段属于一组，以及你的哪个词指的是它记录里的哪个东西。表单把这种知识显示为屏幕上的字段；对话则必须把它承载在底下，在没人看得见的地方。

有两个限制是真实的。听比读慢：一项大型的研究综述把默读速度定在每分钟大约 238 个词，而没有人对你说话会有那么快。所以我预计人们会先说，然后读，而不是什么都听。而且语音需要一个安静的房间和一些隐私，这是开放式办公室和火车都提供不了的。在你输入的内容必须准确并且被看见的地方，表单会继续存在：一份合同、一个地址、一笔付款。我仍然认为它们会成为例外。

### 基因，晚一些 {#the-gene-later}

我相信生命科学将是所有这些里最大的一个，而我不认为它会发生在 2027 年。在 [the atom, the bit, and the gene](https://raskell.io/notes/the-atom-the-bit-and-the-gene/) 里，我把机器人和 AI 称为比特达到它的全部范围，而基因是它之后的那一波。我在这个网站其他地方提出过的三个论点支撑着这个判断。

**我们正处在晶体管阶段，而不是互联网阶段。** CRISPR 让我们能够剪切和编辑一段序列，但对于大部分序列做什么，我们只理解一小部分。物理学从爱因斯坦 1905 年的论文到发电厂花了大约五十年，计算从晶体管到 Web 也差不多那么久。如果生物学走同样的弧线，那么医学、衰老、食物和材料几乎全部还在前面。

**基因组是现存最古老的代码库，而没人写下为什么。** Philip Ball 在 [*How Life Works*](https://raskell.io/articles/review-how-life-works/) 里论证，基因 *「不是指令，而是资源」*，而且生命的每一个层级都有它自己的规则。这就是第一节里软件的那种困难情形，只是更甚：测序给了我们源代码，而不是运行时。在像这样的系统上，从测量中学习是我知道的唯一有效的方法，而它已经在起作用了。AlphaFold 预测了实验室花了几十年研究的蛋白质结构，它的数据库现在收录了超过两亿个。

**生命是比我们更好的工程。** 按照 Ball 所引用的一项估计，一个细胞的计算能耗在理论最小值的大约十倍之内；我们的计算机用的大约多一百万倍。我们所知的最高效的机器不是我们造的。

拖慢它的，是实验要在活的生命体里进行。行业协会 BIO 测得，从第一期临床试验到获批平均需要 10.5 年，获批的可能性为 7.9%，而没有哪个模型能缩短一项五年生存期研究。其中有些就应该慢：在胚胎中做的编辑会改变一个无法在表格上签字的人，而在 2018 年做了第一例的贺建奎，[也有知情同意书](https://raskell.io/notes/whose-consent/)。那是行动缓慢的机构的工作。所以兴奋会在机器人之后到来，而结果会在兴奋之后到来。

### 分形（又一次） {#the-fractal-again}

最后一个是关于我们看什么、读什么。我预计内容会专门化到一个我们从未见过的程度：每一个过去小到不值得服务的小众领域都会得到服务，而在每个小众领域内部还有更小的，就像分形，你看得越近，显出的结构就越多。[Everything is a fractal](https://raskell.io/notes/everything-is-a-fractal/)是我带在身边最久的想法，而我没想到会在 YouTube 上遇见它。

原因是成本。如果一个拥有好工具的人能做出关于中世纪瑞士桥梁木工的、用心的一小时，就会有人去做，而自动配音会把它送到地球上关心这个话题的那四万人面前。YouTube 说，每天上传的视频超过两千万个，而在 2025 年 12 月，每天有超过六百万人观看了至少十分钟的配音视频。我预计这些大多发生在 YouTube 和其他适合长内容的地方，包括 X 和 Reddit。

反对的证据和一直以来的一样。Ethan Zuckerman 团队的一项研究发现，YouTube 视频的播放量中位数是 39。长尾很长，而其中大部分没人看。YouTube 也已经不再为它所谓的泛泛的、重复的或套模板的内容付钱。所以制作已经解决了，寻找还没有，而谁来做寻找，谁就把着门。我会在 12 月底的年度回顾里回到这一点。

## 留给工程师的是什么 {#what-is-left-for-an-engineer}

如果构建已成例行公事，那么问一问过去做构建的那些人现在做什么，是合理的。我的回答是，这份工作一直都是好几份工作，而敲代码是花时间最多的那一份，并不是最重要的那一份。其他几份都还在，而现在它们占了大部分。

- **说出什么应该存在。** 一份精确到机器能据此构建的规格说明，以及说明什么叫正确的测试。这是第一节移到上游的那项技能，它比听起来难，因为大多数人只有在看到错的东西时才发现自己想要什么。
- **评判回来的东西。** 读一份不是你写的改动，判断它是否做到了本意，并留意它还做了什么别的。那就是审查，而在 [The Behavioural Turn](https://raskell.io/articles/the-behavioural-turn/) 里，我论证过它正在从读代码转向观察行为。
- **运行它。** 部署、限额、故障、凌晨两点的电话。生产环境不在乎程序是谁写的。
- **保卫它。** 第一节里的那个对手。每一个新程序都是新的攻击面，而攻击者手里有同样的工具。
- **喂养它。** 收集、清理和连接那些学习型系统所拟合的数据，并写下它在哪里出错。如果这篇文章的论证是对的，这是增长最快的部分。

这些没有一项是新的。新的是比例。一个过去主要是构建者的工程师，变成主要是规格制定者、审查者、运维者和数据工作者，而这让他们与一个很少被视为对手的人形成了竞争：经理。

再看一遍这份清单，再看看经理们一直在做什么。他们做决定。他们权衡风险和结果，并通过用正确的信息做决定来降低风险。他们提问，清楚地说出自己想要什么，分配工作并跟进。总的来说，工程师不想要那份工作。许多人不喜欢和人打交道，不了解上级的那门手艺，有些人干脆讨厌经理。我理解这种感受，不过我讨厌的是糟糕的管理，而我有我的理由。有些经理非常擅长这件事，而没有哪份工作里，好坏的差别会像这里一样显眼，既体现在一个团队完成了什么，也体现在人们来上班时的感受。我对好的经理怀有同理心，也有几分钦佩：每一行都有它的手艺，而他们的手艺是真实的。

工程师喜欢的则是问题本身：用抽象来思考，把问题翻转过来从另一个角度看，构想出一个解决方案，构建它，测试它，做一个小规模的科学家，收集刚好足够的证据来选择下一步。我在[给十六个智能体一张组织结构图](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/)的时候，写过从工程师那一边看，经理那一半是什么感觉。

所以我不认为保住工作的会是纯粹的经理或纯粹的工程师。会是那个把两半结合起来的人：动手解决问题，以及在看清风险的情况下做决定。还有三样东西会让这个人强大得多。

- **广度。** 在工程之外，还有经济学、创业、科学、法律、数学和物理。智能体会在你指向的任何东西上深入下去。知道把它指向哪里，并注意到两个领域在谈论同一件事，仍然是人的工作。
- **与人和机器都善于交往。** 提问、解释、交代任务、跟进，对同事和对智能体都一样，在同一天里，而且常常用同样的话。过去回避开会的工程师，现在必须整天交代任务，而交代任务就是工作本身。
- **品味。** 人是视觉动物。模型擅长产出设计，但判断什么是好的仍然是人的事，而我预计它会是保持为人的事最久的那一样。我看到的许多用智能体快速构建出来的东西都显示了这一点：产品能用，而没人质疑它看起来如何、用起来感觉如何。我总是在最后那百分之五上多走一步，让一个东西看起来对、用起来对，而这是看得出来的，因为那正是用户最先注意到的部分。这也是我[作为一个艺术家](https://raskell.io/notes/about-art-and-skill/)的成长经历至今仍有回报的地方。

## 我为什么可能是错的 {#why-i-might-be-wrong}

**以前就有人这样说过。** 第四代语言、CASE 工具和无代码，每一个都曾被认为会终结编程。我看到的不同之处在于，那些去掉的是打字，而这一次去掉的是从意图到程序的大部分翻译。但每一个以前错了的人也都看到了一个不同之处。每一次发生的事情是，工具让某一类程序变得便宜，而对程序的需求增长得比节省下来的更快。如果这再次重演，「已解决」最终会意味着有更多的软件工程，而不是更少，瞄准的是以前没人负担得起去构建的东西。我会把那算作对了一半。

**我看到的是小的新项目。** 我在家里构建的东西从零开始，只有一个用户。那是最容易的环境：没有历史，没有需要达成一致的同事，没有其数据必须在下一次发布中保存下来的客户。一个为一家医院维护着一套二十年老系统的人，读到这篇文章的前半部分可能会笑出来，而且有理由笑。运行着这个世界的大部分软件，看起来像他们的，而不像我的。

**我是一个做软件的人，在预测别人的领域。** 机器人、农学和生物学里满是听过某个工程师解释说他们的问题其实是一个数据问题的人。他们对此感到厌倦，通常是有道理的。那些领域的数据收集起来很昂贵，结果回来得很慢，而且常常归某个没有理由分享它的人所有，这正是一个习惯了互联网之丰富的人会低估的。我在这里称之为预测的东西，有一些是局外人的乐观。我已尽量把日期标为猜测。

**已解决的东西仍然需要照看。** 一个软件多了十倍的世界，就有多了十倍的东西要打补丁，而写软件的智能体也会写下它的缺陷。桥是已经解决的，而每一座桥只要还立着，就仍然必须每隔几年检查一次。便宜的建造并不会让维护变便宜；如果说有什么影响，那就是它产出了更多需要维护的东西，写得比任何人读得都快。

## 我对此在做什么 {#what-i-am-doing-about-it}

我在学习另一边。今年我训练游戏引擎，主要是为了理解把一个模型拟合到数据上、而它出错时是什么感觉，而它以富有教益的方式出了错：我的一个引擎[因为一个常数丢了 176 Elo](https://raskell.io/articles/the-engine-plays-itself/)，那是我忘了去拟合的一个常数。

接下来，我想处理来自世界而不是来自游戏的数据，而通往那里的第一步，又是一种游戏。1 月，我开始了 [RoboGym](https://github.com/raskell-io/robogym)，一个在浏览器里、在模拟中训练机器人智能体的地方，因为一个物理 AI 在被托付任何物理的东西之前，需要一块训练场。它当时感觉像是一个空白。几天之内，NVIDIA 在 CES 上发布了 Isaac Lab-Arena，一个用于在模拟中大规模评估机器人策略的开放框架；而在 4 月，Epic Games 主张 Unreal Engine 正在成为机器人模拟的首选平台。我把这当作确认，而不是竞争：这个想法是显而易见的，而显而易见的想法正是大公司最先构建的。RoboGym 仍然处在非常早期。

除此之外，我没有具体的东西，只有一个信念。有大量关于世界的数据从来不值得收集，因为收集它的成本比任何人能从中赚到的都多。这笔账正在改变。一台带着模型的摄像头花费不多，一个处在边缘的设备可以自己决定什么值得保留，而一个地理信息系统可以由智能体而不是专家来查询。我预计它会首先在农业上带来回报，正如上面的喷雾机所暗示的。然后是城市规划，以及那些没有哪一家公司或哪一个机构能统管的大型基础设施，在那里数据以碎片的形式存在，没有人掌握整体。在某种程度上也包括地缘政治，过去需要一个情报机构才能知道的事情，如今很多已经对任何拥有卫星图片和耐心的人可见。还有那些放在档案馆里的书籍和记录，而欧洲拥有的比任何地方都多：我在 [The Bottleneck Is Data, and Europe Is Sitting on It](https://raskell.io/articles/the-bottleneck-is-data-and-europe-is-sitting-on-it/) 里论证过，这些没人读过的档案是欧洲在 AI 上最强的一张牌，而打出这张牌更多是一件协调的事，而不是技术的事。

我预计这会在没有任何计划的情况下发生，就像水会找到最低的地方。路上的瓶颈是芯片和能源，它们是真实的。但数据被称为新的石油已经很久了，而现在的不同在于，每个人都能看见它。

我正在努力养成的习惯，是换一个第一问题。现在当我看到一个问题时，在问程序会是什么样子之前，我先问关于它测量过什么，由谁测量，测量了多久。答案常常是什么都没测量过，而那时有意思的工作就根本不是软件：它是一个传感器，一份日志，一张某人必须填上几年、模型才有东西可学的表格。

我不认为这对热爱构建软件的人来说是坏消息。我热爱它的地方从来不是打字。而是让一个原本不存在的东西运转起来，而如今这样的机会比我记忆中的任何时候都多，覆盖世界上更多的地方。

## 参考资料 {#references}

- OpenAI，[Why we no longer evaluate SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)，2026 年 2 月 23 日；以及 [Separating signal from noise in coding evaluations](https://www.openai.com/index/separating-signal-from-noise-coding-evaluations)，2026 年 7 月 8 日。
- METR，[Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)，2026 年 11 月 20 日；[Many SWE-bench-passing PRs would not be merged into main](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/)，2026 年 3 月 10 日；以及 [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/)，2026 年 2 月 24 日。
- Artur Rok，[RSCode: Visual Studio Code, rebuilt in Rust](https://github.com/rokartur/rscode)，README 于 2026 年 12 月 14 日阅读；所有数字均为该项目自己的数据。
- Google Cloud，[Announcing the 2025 DORA report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report)，2025 年 9 月 23 日。
- Andrej Karpathy，[Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35)，2017 年 11 月 11 日（[存档副本](https://web.archive.org/web/20181230154813/https://medium.com/@karpathy/software-2-0-a64152b37c35)）。
- Rich Sutton，[The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)，2019 年 3 月 13 日。
- Google DeepMind，[GraphCast: AI model for faster and more accurate global weather forecasting](https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/)，2023 年 11 月 14 日。
- ECMWF，[ECMWF's AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational)，2025 年 2 月 25 日；以及 [ECMWF's ensemble AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ensemble-ai-forecasts-become-operational)，2025 年 7 月 1 日。
- International Federation of Robotics，[Five million robots now operate in factories globally](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally)，2026 年 9 月 24 日。
- VnExpress，[Humanoid robots only half as efficient as humans, says UBTech](https://e.vnexpress.net/news/tech/tech-news/humanoid-robots-only-half-as-efficient-as-humans-says-third-largest-global-maker-ubtech-5009929.html)，2026 年 1 月 26 日，报道的是 Financial Times 的一次采访。
- NVIDIA，[NVIDIA Releases New Physical AI Models as Global Partners Unveil Next-Generation Robots](https://nvidianews.nvidia.com/news/nvidia-releases-new-physical-ai-models-as-global-partners-unveil-next-generation-robots)，2026 年 1 月 5 日。
- Epic Games，[UE5 is becoming the platform of choice for robotics simulation](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation)，2026 年 4 月，阅读的是 [Duality AI 转载的摘录](https://www.duality.ai/blog/ue5-robotics-simulation)，2026 年 4 月 8 日。
- Google DeepMind，[AlphaEarth Foundations helps map our planet in unprecedented detail](https://deepmind.google/blog/alphaearth-foundations-helps-map-our-planet-in-unprecedented-detail/)，2025 年 7 月 30 日。
- Linux Foundation，[Overture Maps Foundation brings planetary-scale geospatial data to a new agentic AI toolkit](https://www.linuxfoundation.org/press/overture-maps-foundation-brings-planetary-scale-trusted-geospatial-data-to-new-nvidia-geonemo-agentic-ai-toolkit)，2026 年 12 月 1 日。
- CropLife，[John Deere customers use See & Spray technology across five million acres in 2025](https://www.croplife.com/smart-tech/john-deere-customers-use-see--spray-technology-across-five-million-acres-in-2025/)，2025 年 11 月 6 日。公司自己的数据。
- Tim Berners-Lee、James Hendler 和 Ora Lassila，[The Semantic Web](https://www.cs.cmu.edu/~fgandon/lecture/licence_travaux_etude2002/TheSemanticWeb/)，Scientific American，2001 年 5 月。
- W3C，[RDF 1.2 Concepts and Abstract Data Model](https://www.w3.org/TR/rdf12-concepts/)，Candidate Recommendation Draft，2026 年 11 月 16 日。
- OpenAI，[Advancing voice intelligence with new models in the API](https://openai.com/index/advancing-voice-intelligence-with-new-models-in-the-api/)，2026 年 5 月 7 日。
- British Psychological Society Research Digest，[Most comprehensive review to date finds the average person's reading speed is slower than thought](https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower)，关于 Marc Brysbaert 2019 年的综述。
- [AlphaFold Protein Structure Database](https://www.alphafold.ebi.ac.uk/)，EMBL-EBI 和 Google DeepMind，于 2026 年 12 月 3 日阅读。
- Biotechnology Innovation Organization，[clinical development success rates, 2011 to 2020](https://www.bio.org/gooddaybio-archive/nasdaqs-ceo-biopharma-diversity-and-gamestop)，2021 年 2 月 17 日。
- YouTube，[press page](https://blog.youtube/press/) 和 [The future of YouTube, 2026](https://blog.youtube/inside-youtube/the-future-of-youtube-2026/)，2026 年 1 月 21 日。
- Ethan Zuckerman，[How big is YouTube?](https://gwern.net/doc/www/ethanzuckerman.com/abcd4165d0a5fc8872862aff4b97f4883367c367.html)，2023 年 12 月 22 日，存档副本。
- TechCrunch，[YouTube clarifies policies around AI slop and upsetting videos](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)，2026 年 7 月 20 日。
