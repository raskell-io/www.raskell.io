---
title: "火与苹果"
url: https://raskell.io/zh/articles/review-the-code-breaker/
author: Raffael Schneider
date: 2026-11-29
description: "Walter Isaacson 的 The Code Breaker 讲述 CRISPR 如何一点一点成为工具。一本引人入胜的书，赞美太多，解释太少。"
tags: [genetics, synthetic-biology, history-of-science, ethics, hubris, mythology, technology-races]
categories: [reviews]
review_of: "The Code Breaker"
review_of_author: "Walter Isaacson"
review_of_kind: book
review_of_year: 2021
rating: 7.5/10
lang: zh-Hans
translation_of: https://raskell.io/articles/review-the-code-breaker/
---

# 火与苹果

## 简而言之

Walter Isaacson 的 *The Code Breaker* 讲述 CRISPR 如何从细菌 DNA 里的一种图样变成编辑基因的工具，并透过 Jennifer Doudna 来讲；我给它打 7.5 分（满分 10 分）。 书中最好的材料，是那场由细小洞见组成的接力：每一个洞见来自不同的人，合在一起成了 CRISPR-Cas9。 它对科学的解释只到故事需要的程度，从不展示实验台前的工作是什么样子，也不说明为什么一步难、另一步易。 它对 Doudna 过于仰慕，而它对与 Eric Lander 之争的处理，加上了一层故事并不需要的政治色彩。 它的题词，从创世记到 Prometheus 再到 Frankenstein，就编辑我们自己的基因提出了正确的问题；它的伦理章节把问题提得很好，回答得却很轻。

在 *The Code Breaker* 的引言里，Walter Isaacson 为书中的人物给出了一句电梯演讲：「*A Beautiful Mind* 遇上 *Jurassic Park*。」这是对后文的一个公允描述。这本书是 Jennifer Doudna 的传记，她是伯克利的生物化学家，与 Emmanuelle Charpentier 共享了 2020 年诺贝尔化学奖；透过她，这本书也讲述了 CRISPR，一种细菌用来抵御病毒的防御机制，如何被变成一种可以编辑任何生物基因的工具，包括我们自己。它从 Doudna 在夏威夷希洛的童年讲起，经过编辑人类细胞的竞赛、专利战、中国首批基因编辑婴儿的诞生以及它们引出的道德问题，一直讲到疫情的第一年，那时同一批实验室转向了新冠病毒检测。

Isaacson 站在 Doudna 一边写作，并且直说了这一点。他访谈了几乎所有相关的人，包括她的对手，还亲自在她的实验室里编辑过一个基因。结果是一本引人入胜、但也有沉闷段落的书，我给它打 7.5 分（满分 10 分）：与 Karen Hao 的 [*Empire of AI*](https://raskell.io/articles/review-empire-of-ai/) 相同，理由也有许多是相同的。

<figure>
<img src="/review-the-code-breaker-copy.avif" alt="我的那本 The Code Breaker，在一家安静的咖啡馆里被举起，馆内有木桌，混凝土墙上投映着一幅大图" width="1600" height="800" loading="lazy">
<figcaption>我的那本 <cite>The Code Breaker</cite>，一个星期天的早晨。</figcaption>
</figure>

## 什么是 CRISPR {#what-crispr-is}

这个名字代表「clustered regularly interspaced short palindromic repeats」（成簇的规律间隔的短回文重复序列），念起来很拗口，但它描述的正是科学家最初在细菌 DNA 里看到的东西：同一段短序列一再重复，每两个重复之间夹着一段不同的序列。这些夹在中间的片段，也就是间隔序列，原来是曾经攻击过这个细菌或其祖先的病毒的 DNA 副本。它们是一面贴满嫌犯照片的墙，这个比喻是本书从最早猜出它们用途的生物学家那里借来的。当一个已经存档的病毒再次来袭，细胞就把对应的嫌犯照片复制成一小段 RNA，由一种 CRISPR 相关蛋白（简称 Cas）像拿着通缉令一样带着它四处巡查。每当它遇到一段与通缉令相符的 DNA，就把它切断，病毒便失去了作用。这是一个有记忆的免疫系统，而细菌会把这份记忆传给它的后代。

基因编辑始于其中一种蛋白，Cas9，它来自化脓性链球菌（*Streptococcus pyogenes*），也就是引起链球菌咽喉炎的那种细菌。2012 年 6 月，Doudna 和 Charpentier 展示了它的通缉令是如何制成的：一条 RNA 携带一段 20 个字母的序列，用来选定目标；另一条，即 tracrRNA，把复合体维系在一起；两者可以融合成一条科学家自己就能写出的「向导 RNA」。在向导里写入任意 20 个字母，Cas9 就会在任何 DNA 中找出并切断与之匹配的序列，无论是在细菌、植物还是人类细胞里。20 个字母足以做到特异：20 个字母的序列大约有 1 万亿种可能，而人类基因组大约有 30 亿个字母，所以一条选得好的向导通常只匹配一个位置，别无他处。说「通常」，是因为近似匹配的位置也会被切。这就是在 He Jiankui（贺建奎）那对双胞胎身上出现的脱靶编辑。

切割只是编辑的一半，另一半由细胞完成。Cas9 切断 DNA 的两条链，细胞则赶紧修复断口。快速的修复把断端重新粘合，途中常常多出或丢掉几个字母，这通常会破坏这个基因：这就是关闭一个基因的办法。如果科学家同时提供一段经过修正的 DNA，细胞就能把它复制进缺口，基因便被改写了。2019 年 7 月，来自密西西比州、患有镰状细胞病的女性 Victoria Gray 接受了治疗：她的造血干细胞被取出，经过编辑，使它们能够制造她的身体早已不再制造的胎儿型血红蛋白，然后再输回体内。书中报道说，九个月后，她骨髓中 81% 的细胞都在制造这种血红蛋白，她没有再需要输血，也没有再发作过疼痛。

而 CRISPR-Cas9 只是第一件工具。到本书结尾，已经有了碱基编辑器，它可以不把 DNA 切断就改变一个字母；还有先导编辑器，它可以写入多达 80 个字母。两者的发明者 David Liu 说得最好：「如果说 CRISPR-Cas9 像剪刀，碱基编辑器像铅笔，那么你可以把先导编辑器看作文字处理软件。」在疫情期间，同样的对匹配序列的搜寻变成了新冠病毒的检测。如果你想看这个机制动起来，而不只是读到它，我做了[一个可以逐步演示的模型](https://raskell.io/notes/how-crispr-works/)。

## 一场由细小洞见组成的接力 {#a-relay-of-small-insights}

我最喜欢的，是这本书如何展示一项发现由许多双手拼合而成。阿利坎特的微生物学家 Francisco Mojica 注意到嗜盐微生物的 DNA 里有奇怪的重复序列，花了多年时间追问它们的用途。他给它们起名为 CRISPR，而在荷兰的结核杆菌中发现了同样图样的 Ruud Jansen 在一封邮件里表示赞同：一个很棒的缩写。Danisco 的食品科学家 Rodolphe Barrangou 和 Philippe Horvath 证明，酸奶菌种里的细菌用它们来记住曾经攻击过自己的病毒（第 12 章「The Yogurt Makers」）。Charpentier 找到了这个系统所需的那个小 RNA 分子，tracrRNA。Martin Jinek 和 Doudna 实验室在试管里弄清了这些部件如何拼合，2012 年 6 月，Doudna 和 Charpentier 发表论文，表明这个系统可以被编程，在你想要的任何位置切断 DNA。维尔纽斯的 Virginijus Šikšnys 几乎在同一时间也走到了这一步。随后，Broad 研究所的 Feng Zhang 和哈佛的 George Church 与 Doudna 竞相让它在人类细胞中发挥作用。

这些人每人添上一块，而没有之前的那些块，谁也添不上自己的那一块。Isaacson 在引言里说，他想「表明科学是一项团队运动」，在这里他做到了。我觉得这令人着迷。第 12 章也让「先有纯科学、再有应用」这个整齐的故事变得复杂起来，我在 [Beautiful, and useful](https://raskell.io/notes/beautiful-and-useful/) 里写过这一点。

## 这本书没有展示的东西 {#what-the-book-does-not-show}

书中的解释足以让人跟上故事，但也仅此而已。这和我在 Hao 那本书里发现的弱点是同一个。Isaacson 告诉你，Doudna 是一位结构生物学家，也就是用 X 射线晶体学看清分子形状的人，所以她的实验室能够解释 Cas9 如何运作。他告诉你，Zhang 的实验室懂得如何处理人类细胞，所以 Broad 可以主张，从试管走到细胞本身就是一项独立的发明。在第 24 章里，他甚至给出了裁决：「他们都是对的。」但他从未解释，是什么让一个实验室适合做这一类工作而不适合做另一类，也没有解释，为什么把一个分子送进人类细胞的细胞核，比让它在试管里起作用要难得多。

这本书也没有展示这一切是怎么做的。在实验台前的一天是什么样子？这些实验室里的人究竟用双手做些什么，哪些步骤要花一周，哪些要花一年？第 45 章「I Learn to Edit」是唯一的例外：Isaacson 在 Doudna 的实验室里和两位博士后待了几天，把 Cas9 和一条向导 RNA 混在一起，把结果跑一遍凝胶，又在显微镜下看着人类细胞改变颜色。这是书中最好的章节之一，它让我希望其余 55 章也能这样做。

至于科学本身，Philip Ball 的 [*How Life Works*](https://raskell.io/articles/review-how-life-works/) 是更好的书。它讲述每一份知识是如何赢得的、由谁赢得、用的是哪种技术，并且相信读者能够承受其中的复杂。Isaacson 告诉你的是谁赢了。

## 过于仰慕 {#too-admiring}

这本书是一部传记，它向着传主倾斜。Isaacson 在第 19 章里承认了这一点，他说自己可能过于看重 tracrRNA 了，「既因为我是从 Doudna 的视角来写这本书，也因为她在我们的许多次访谈中都强调了这一点。」这份坦诚有帮助。但它改变不了一个事实：对手们，首先是 Zhang 和 Lander，大多是透过 Doudna 的眼睛被看到的。

最让我不舒服的，是围绕 Eric Lander 2016 年那篇文章「The Heroes of CRISPR」的争吵（第 30 章）。Broad 研究所所长 Lander 为 *Cell* 写了一篇这个领域的历史，给 Doudna 与 Charpentier 的工作的篇幅是 67 段中的一段，给 Zhang 的叙述则长得多，而当时 Broad 和伯克利正在为专利打官司。Isaacson 称这篇文章是「被武器化的历史」，这很公允。但他随后用了很长一段篇幅，写那场把它解读为一个男人把女性从科学中抹去的反弹，并引用了 Jezebel 的一个标题：「How One Man Tried to Write Women Out of CRISPR, the Biggest Biotech Innovation in Decades」。更早，在讲 Editas 创立的那一章（第 28 章）里，Doudna 把她的对手形容为「主宰着波士顿生物技术和金融界的那帮男人」。Isaacson 自己的判断是，Lander「作为导师也许犯了热心过度、热衷于话术的毛病，但没有不诚实」，而且他「在支持女性科学家方面有着值得称道的历史」。这场争端关乎两个机构之间的专利、金钱和功劳。把它读成一个关于男人和女人的故事，加上了一层书中事实并不支撑的政治色彩，也让一段尖锐的插曲变得更浅了。

这一切都不是在抱怨书中的人物阵容，我很喜欢这个阵容。这个故事里的女性比大多数科学史里都多：Doudna 和 Charpentier，还有 Jillian Banfield、执掌 Doudna 第一家公司 Caribou 的 Rachel Haurwitz、Jennifer Hamilton，以及其他许多人。我一直有一种印象，生命科学比计算机科学吸引更多的女性，而这本书里到处都是她们。这是一个长处，而且它体现在实质内容里。我不需要的，是叠加在上面的那一层：它让故事更讨喜，却没有为发生过的事增添任何东西。Hao 的书也这样做，而在两本书里，这都是一本原本不错的书中最弱的那一类写作。

## 火与苹果 {#the-fire-and-the-apple}

我会记住的那条线索，是这本书在题词里铺开的。第一部分以创世记开篇：伊甸园，「园子当中又有生命树和分别善恶的树」。第四部分以 Aeschylus 的 *Prometheus Bound* 开篇，第五部分以撕咬 Prometheus 的「宙斯的有翼猎犬」开篇，第六部分以 Mary Shelley 的 Frankenstein 开篇：「一个新的物种将会奉我为它的创造者和源头，并为此祝福我。」第七部分以 James Watson 开篇：「如果科学家不扮演上帝，谁来扮演？」而在各章之中，出现了人们在害怕生物学能做到什么时会想起的那些小说：Huxley 的 *Brave New World*、Michael Crichton 的 [*The Andromeda Strain*](https://raskell.io/zh/reading/#the-andromeda-strain)，以及电梯演讲背后的 [*Jurassic Park*](https://raskell.io/zh/reading/#jurassic-park)。我很喜欢这些引用。

这两个最古老的意象指向不同的方向。在伊甸园里，知识是违背命令取得的，代价是此后所有人的放逐。Prometheus 为了人类从众神那里盗来火种，代价只落在他一人身上。哪一个适用于基因编辑，才是这本书真正在问的问题。2018 年，深圳的年轻科学家 He Jiankui 编辑了人类胚胎，使其能够抵抗 HIV，一对双胞胎女孩出生了。在香港的峰会上被问到他是否会对自己的孩子这样做时，他回答：「如果是我的孩子处在这种情况下，我会尝试的。」这是 Prometheus 会用的说法：一份给人类的礼物，风险由他自己承担。Isaacson 的裁决是，他推进前沿，「靠的与其说是伟大的科学，不如说是极大的急切」。这次编辑在医学上并无必要，结果一团糟，而世界是从一篇新闻报道里得知此事的。它看起来更像那只苹果。

Isaacson 自己的伦理观在第七部分，而且很理智。他把生殖系，也就是会传给后代的编辑，看作「一道防火带，给了我们一个停下来的机会」，而不是一堵墙。他警告说，危险也许不再是像 Huxley 笔下那样由国家培育人，而是「一种自由主义的或自由意志主义的优生学，建立在自由选择和市场化的消费主义之上」。他介绍了 Michael Sandel 的论点：我们的天赋是一份礼物，「并非完全出于我们自己的作为」；他还寻找一条道路，「既避免以 Prometheus 式的追求去控制我们的天赋，也避免完全屈从于抽签般的运气」。到了尾声，他的立场变了：「如今我对 CRISPR 的希望看得比它的危险更清楚。」

对于扮演上帝的指控，他的回答是：「自然和自然之神，以其无限的智慧，演化出了一个能够修改自身基因组的物种，而这个物种恰好就是我们。」这是一句好话，也是这本书停止思考的地方。第七部分提出了每一个要紧的问题（治疗还是增强，谁来付钱，谁来决定），然后几乎一个也没有解决。它以一个希望作结：我们将「一起摸索前行，一步一步地」。对于一本如此认真对待神圣之物的题词的书来说，它的伦理太轻了。

我自己的立场比 Isaacson 的更开放。我原则上并不反对增强。我主张慢慢来，并且只在知情同意、完全了解一次编辑意味着什么的前提下去做。难点在于，这是谁的同意，这本书碰到了这一点，却没有停下来细想：基因在胚胎里被编辑的那个人，并不是在表格上签字的那个人。He Jiankui 也有知情同意书。我在 [Whose consent?](https://raskell.io/notes/whose-consent/) 里把这个想法又往前推了一点。

## 我想读到更多的那部分 {#the-part-i-wanted-more-of}

第 33 章「Biohacking」只有几页，而我想要一百页。它以 Josiah Zayner 开篇，这位前 NASA 科学家在自家车库里出售 CRISPR 套件，2017 年在一场会议的台上给自己注射了旨在让肌肉生长的 DNA。Isaacson 把关于技术普及的最佳台词给了他，「任何伟大的技术，在人们能够完全接触它之前，都未曾繁荣过」，又把生物黑客比作 Homebrew Computer Club，并得出结论：「Zayner 多半会如愿以偿。」这是一个很大的论断，而书就把它留在了那里。

围绕 CRISPR 的更广泛的文化，在实验室和专利法庭之外的那些，大多是缺席的。它值得关注，因为 CRISPR 被谈论的程度远远不及生成式 AI，尽管它带来的改变可能一样多。大多数人对 ChatGPT 都有看法，很少有人对编辑胚胎有看法。Isaacson 知道这一点；他在尾声里写道：「对人类基因工程持有强烈的观点是好事，但如果你知道基因是什么，那就更好了。」一本像对待诺贝尔奖得主那样认真对待生物黑客和公众的书，在这方面能做到的，会比再多写一章专利要多。

## 比比特更大 {#bigger-than-the-bit}

我会比「一样多」走得更远，在这一点上，我与我认识的大多数人分道扬镳，无论他们是否身在技术圈内。我认为生命科学会变得比生成式 AI 更显要，也比我预计会在未来几年涌来的那波机器人浪潮，也就是物理 AI，更显要。正如我在 [The atom, the bit, and the gene](https://raskell.io/notes/the-atom-the-bit-and-the-gene/) 里论证的，这两者是比特达到了它的全部疆域：它们改变的是我们如何处理信息、如何移动物质。基因改变的是什么是活的。我预计它触及的人会更多、更深，超过任何模型或机器所能做到的。

这也是我打造 [Cyanea](https://cyanea.bio) 的原因：一套在浏览器里运行的生物信息学笔记本，日后可以再次运行并得到相同的结果。这是对生命科学的一点小小贡献，我也不指望它会变大。但我学习一个领域的最好方式，是围绕它动手搭建；我教它读懂的每一种文件格式、接上的每一项分析，都让我看到一点这本书所遗漏的东西：这项工作从内部看是什么样子。

这本书指向了事情的去向，却没有跟过去。第 23 章里那位哈佛遗传学家 George Church 想让猛犸象复活：从大象身上取一个皮肤细胞，把它逆转回胚胎状态，再编辑它的基因，直到与从猛犸象遗骸中测出的序列相符。Isaacson 把它当作一个爱玩的人的怪癖来讲。我却把它读作书中最严肃的想法。2025 年 4 月，围绕这个项目建立的公司 Colossal Biosciences 展示了三只狼崽，它们是在灰狼的 14 个基因上做了 20 处编辑培育出来的，这些编辑依据古 DNA 选定，以匹配已灭绝的恐狼。批评者公允地指出，这些是带有某些恐狼特征的灰狼，而不是恐狼。第一步看起来就是这样。第一个晶体管看起来也不像一台计算机，这也是同一想法的一篇笔记的标题：[The first transistor did not look like a computer](https://raskell.io/notes/the-first-transistor/)。

我也不会止步于猛犸象。2005 年，Mary Schweitzer 和她的同事溶去了在蒙大拿出土的一块霸王龙（*Tyrannosaurus rex*）股骨中的矿物，在里面发现了透明、柔韧、中空的血管。两年后，他们报告发现了胶原蛋白的片段，那是骨骼中的主要蛋白质。公认的看法曾是化石里不会留下任何软组织，而它不得不为此让出位置。没有人找到过恐龙的 DNA，大多数生物学家会告诉你，永远也不会有人找到。我没有他们那么确定。Isaacson 在第 22 章里告诉我们，Feng Zhang 上学时看了 *Jurassic Park*，看完后「兴奋地发现动物可以是一个可编程的系统」。我认为他对的地方，比他本意所指的更多。

更近的例子是最近灭绝的物种，它们的遗骸更年轻，保存得也更好。更远的则是从未存在过的生命，它们是被设计出来的，而不是被找回来的。题词正是在这里回来了：Victor Frankenstein 的梦想，「一个新的物种将会奉我为它的创造者和源头，并为此祝福我。」大多数人把这句话只读作一个警告。我把它既读作警告，也读作预言，而我希望能看到它成真的那一天，只要是慢慢走到那里，并且先回答了上面关于同意的那些问题。

## 谁应该读它 {#who-should-read-it}

任何想把 CRISPR 的故事当作故事来读的人：其中的人物、竞赛、对立，以及从伯克利一间实验室里看到的疫情第一年。它节奏得当，常常扣人心弦，对那许许多多各自添上一块的人也很慷慨。为了那场洞见的接力，为了它题词里的那些问题去读它。至于科学，先读 Ball。

Isaacson 用三场革命为这本书定框：「原子、比特和基因」。我同意他，并且认为第三场才刚刚开始（[The atom, the bit, and the gene](https://raskell.io/notes/the-atom-the-bit-and-the-gene/)）。等它真正展开，题词里的那个问题会回来，而那时不会有一本书为它定框：我们手里握着的，是火，还是苹果。这本书没有回答它，但它确保了当这个问题到来时，你会认出它。

## 参考资料 {#references}

### 这本书 {#the-book}

- Walter Isaacson, *The Code Breaker: Jennifer Doudna, Gene Editing, and the Future of the Human Race* (Simon & Schuster, 2021). Introduction, "Into the Breach"; chapter 9, "Clustered Repeats"; chapter 12, "The Yogurt Makers"; chapter 16, "Emmanuelle Charpentier"; chapter 17, "CRISPR-Cas9"; chapter 18, "Science, 2012"; chapter 19, "Dueling Presentations"; chapter 20, "A Human Tool"; chapter 22, "Feng Zhang"; chapter 23, "George Church"; chapter 24, "Zhang Tackles CRISPR"; chapter 26, "Photo Finish"; chapter 27, "Doudna's Final Sprint"; chapter 28, "Forming Companies"; chapter 30, "The Heroes of CRISPR"; chapter 31, "Patents"; chapter 32, "Therapies"; chapter 33, "Biohacking"; chapter 37, "He Jiankui"; chapter 38, "The Hong Kong Summit"; chapters 40 to 42; chapter 45, "I Learn to Edit"; chapter 51, "Mammoth and Sherlock"; chapter 55, "Cold Spring Harbor Virtual"; epilogue, "Royal Street, New Orleans, Fall 2020".
- Jennifer Doudna and Samuel Sternberg, *A Crack in Creation: Gene Editing and the Unthinkable Power to Control Evolution* (Houghton Mifflin Harcourt, 2017). Doudna 自己的叙述，Isaacson 通篇都在引用。
- Kevin Davies, *Editing Humanity: The CRISPR Revolution and the New Era of Genome Editing* (Pegasus Books, 2020). 这个领域的另一部历史，也是 Isaacson 引用最多的二手资料。
- Michael Sandel, *The Case against Perfection: Ethics in the Age of Genetic Engineering* (Harvard University Press, 2007). 天赋是一份礼物这一论点的出处，Isaacson 在第七部分里对它做了一番推敲。

### 里程碑式的论文 {#the-milestone-papers}

上文所述的那场洞见的接力，按发生的顺序排列。这些论文每一篇都在书的注释中被引用过；我把它们列在这里，是因为这篇书评透过人来讲故事，而这些才是工作本身发表的地方。

- Yoshizumi Ishino, Atsuo Nakata, et al., ["Nucleotide Sequence of the iap Gene, Responsible for Alkaline Phosphatase Isozyme Conversion in *Escherichia coli*"](https://pubmed.ncbi.nlm.nih.gov/3316184/), *Journal of Bacteriology*, December 1987. 这些重复序列第一次被看到，当时没有人知道它们是什么。
- Francisco Mojica, Francisco Rodriguez-Valera, et al., ["Long Stretches of Short Tandem Repeats Are Present in the Largest Replicons of the Archaea *Haloferax mediterranei* and *Haloferax volcanii*"](https://pubmed.ncbi.nlm.nih.gov/7476211/), *Molecular Microbiology*, July 1995.
- Ruud Jansen, Leo Schouls, et al., ["Identification of Genes That Are Associated with DNA Repeats in Prokaryotes"](https://pubmed.ncbi.nlm.nih.gov/11952905/), *Molecular Microbiology*, March 2002. 引入 CRISPR 这个名字的论文。
- Francisco Mojica, Elena Soria, et al., ["Intervening Sequences of Regularly Spaced Prokaryotic Repeats Derive from Foreign Genetic Elements"](https://pubmed.ncbi.nlm.nih.gov/15791728/), *Journal of Molecular Evolution*, February 2005. 间隔序列是病毒 DNA 的副本：那些嫌犯照片。
- Kira Makarova, Eugene Koonin, et al., ["A Putative RNA-Interference-Based Immune System in Prokaryotes"](https://pubmed.ncbi.nlm.nih.gov/16545108/), *Biology Direct*, March 16, 2006. 仅凭序列分析就预言 CRISPR 是一个免疫系统。
- Rodolphe Barrangou, Sylvain Moineau, Philippe Horvath, et al., ["CRISPR Provides Acquired Resistance against Viruses in Prokaryotes"](https://pubmed.ncbi.nlm.nih.gov/17379808/), *Science*, March 23, 2007. 酸奶制造者在实验室里证明了这一点。
- Luciano Marraffini and Erik Sontheimer, ["CRISPR Interference Limits Horizontal Gene Transfer in Staphylococci by Targeting DNA"](https://pubmed.ncbi.nlm.nih.gov/19095942/), *Science*, December 19, 2008. 目标是 DNA 而不是 RNA，正是这一点让编辑工具成为可能。
- Josiane Garneau, Rodolphe Barrangou, Philippe Horvath, Alfonso H. Magadán, and Sylvain Moineau, ["The CRISPR/Cas Bacterial Immune System Cleaves Bacteriophage and Plasmid DNA"](https://pubmed.ncbi.nlm.nih.gov/21048762/), *Nature*, November 4, 2010.
- Elitza Deltcheva, Krzysztof Chylinski, Emmanuelle Charpentier, et al., ["CRISPR RNA Maturation by Trans-encoded Small RNA and Host Factor RNase III"](https://pubmed.ncbi.nlm.nih.gov/21455174/), *Nature*, March 31, 2011. Charpentier 的 tracrRNA。
- Martin Jinek, Krzysztof Chylinski, Ines Fonfara, Michael Hauer, Jennifer Doudna, and Emmanuelle Charpentier, ["A Programmable Dual-RNA-Guided DNA Endonuclease in Adaptive Bacterial Immunity"](https://pubmed.ncbi.nlm.nih.gov/22745249/), *Science*, August 17, 2012. 诺贝尔奖所表彰的那篇论文：两条 RNA 融合成一条向导。
- Giedrius Gasiunas, Rodolphe Barrangou, Philippe Horvath, and Virginijus Šikšnys, ["Cas9-crRNA Ribonucleoprotein Complex Mediates Specific DNA Cleavage for Adaptive Immunity in Bacteria"](https://pubmed.ncbi.nlm.nih.gov/22949671/), *PNAS*, September 25, 2012 (received May 21, 2012). 维尔纽斯的 Šikšnys，几乎在同一时间，投稿更早，发表更晚。
- Le Cong, Fei Ann Ran, David Cox, Shuailiang Lin, Luciano Marraffini, and Feng Zhang, ["Multiplex Genome Engineering Using CRISPR/Cas Systems"](https://pubmed.ncbi.nlm.nih.gov/23287718/), *Science*, February 15, 2013 (published online January 3, 2013). CRISPR 在人类细胞中起作用。
- Prashant Mali, Luhan Yang, Kevin Esvelt, George Church, et al., ["RNA-Guided Human Genome Engineering via Cas9"](https://pubmed.ncbi.nlm.nih.gov/23287722/), *Science*, February 15, 2013 (published online January 3, 2013). 同一天，来自 Church 的实验室。
- Martin Jinek, Alexandra East, Aaron Cheng, Steven Lin, Enbo Ma, and Jennifer Doudna, ["RNA-Programmed Genome Editing in Human Cells"](https://pubmed.ncbi.nlm.nih.gov/23386978/), *eLife*, January 29, 2013. Doudna 的实验室，晚了三周，发表在一份能够快速出版的期刊上。
- Alexis C. Komor, Yongjoo B. Kim, Michael S. Packer, John A. Zuris, and David R. Liu, ["Programmable Editing of a Target Base in Genomic DNA without Double-stranded DNA Cleavage"](https://pubmed.ncbi.nlm.nih.gov/27096365/), *Nature*, May 19, 2016 (published online April 20). 第一个碱基编辑器：那支铅笔。
- Jonathan Gootenberg, Omar Abudayyeh, Feng Zhang, et al., ["Nucleic Acid Detection with CRISPR-Cas13a/C2c2"](https://pubmed.ncbi.nlm.nih.gov/28408723/), *Science*, April 28, 2017. SHERLOCK，这项检测工作后来成了新冠病毒检测。
- Janice Chen, Lucas B. Harrington, Jennifer A. Doudna, et al., ["CRISPR-Cas12a Target Binding Unleashes Indiscriminate Single-Stranded DNase Activity"](https://pubmed.ncbi.nlm.nih.gov/29449511/), *Science*, April 27, 2018. 同一想法在 Mammoth 一方的版本，后来成了 DETECTR。
- Andrew Anzalone, David Liu, et al., ["Search-and-Replace Genome Editing without Double-Strand Breaks or Donor DNA"](https://pubmed.ncbi.nlm.nih.gov/31634902/), *Nature*, December 2019 (published online October 21). 先导编辑器：那个文字处理软件。
- Haydar Frangoul et al., ["CRISPR-Cas9 Gene Editing for Sickle Cell Disease and β-Thalassemia"](https://pubmed.ncbi.nlm.nih.gov/33283989/), *New England Journal of Medicine*, January 21, 2021. Victoria Gray 参加的那项试验的正式报告。这种疗法于 2023 年 12 月在美国以 Casgevy 之名获批，那是在这本书出版之后。

### 围绕它的争论 {#the-arguments-around-it}

- Eric Lander, ["The Heroes of CRISPR"](https://doi.org/10.1016/j.cell.2015.12.041), *Cell*, January 14, 2016. Isaacson 称之为「被武器化的历史」的那篇文章。
- Nathaniel Comfort, ["A Whig History of CRISPR"](https://genotopia.scienceblog.com/573/a-whig-history-of-crispr), *Genotopia*, January 18, 2016. 回应之一；Isaacson 引用的另一篇，是 Michael Eisen 发表在他的博客 *It Is Not Junk* 上的「The Villain of CRISPR」，2016 年 1 月 25 日。
- Joanna Rothkopf, ["How One Man Tried to Write Women Out of CRISPR, the Biggest Biotech Innovation in Decades"](https://web.archive.org/web/20261103080053/https://www.jezebel.com/how-one-man-tried-to-write-women-out-of-crispr-the-big-1753996281/), *Jezebel*, January 20, 2016（存档版本；原网页已不存在）。我在上文反对的，正是对这场争端的这种解读。
- Jiankui He and Michael W. Deem, ["Heterogeneous Diversity of Spacers within CRISPR"](https://doi.org/10.1103/PhysRevLett.105.128102), *Physical Review Letters*, September 14, 2010. He Jiankui 自己的 CRISPR 论文，比那对双胞胎早了八年。
- Antonio Regalado, ["Exclusive: Chinese Scientists Are Creating CRISPR Babies"](https://www.technologyreview.com/2018/11/25/138962/exclusive-chinese-scientists-are-creating-crispr-babies/), *MIT Technology Review*, November 25, 2018. 爆出这则新闻的报道。
- Jon Cohen, ["The Untold Story of the 'Circle of Trust' behind the World's First Gene-Edited Babies"](https://www.science.org/content/article/untold-story-circle-trust-behind-world-s-first-gene-edited-babies), *Science*, August 1, 2019.
- Rob Stein, ["A Year In, 1st Patient to Get Gene Editing for Sickle Cell Disease Is Thriving"](https://www.npr.org/sections/health-shots/2020/06/23/877543610/a-year-in-1st-patient-to-get-gene-editing-for-sickle-cell-disease-is-thriving), *Morning Edition*, NPR, June 23, 2020. Isaacson 关于 Victoria Gray 的资料来源。
- Sarah Zhang, ["A Biohacker Regrets Publicly Injecting Himself with CRISPR"](https://www.theatlantic.com/science/archive/2018/02/biohacking-stunts-crispr/553511/), *The Atlantic*, February 20, 2018，关于 Josiah Zayner 的自我注射，他在 2017 年 10 月把它拍成了「DIY Human CRISPR Myostatin Knock-Out」。
- Nicholas Wade, ["Regenerating a Mammoth for $10 Million"](https://www.nytimes.com/2008/11/20/science/20mammoth.html), *New York Times*, November 19, 2008. Church 的猛犸象项目由此公之于众。

### 书以外的资料 {#outside-the-book}

- Mary H. Schweitzer, Jennifer L. Wittmeyer, John R. Horner, and Jan K. Toporski, ["Soft-Tissue Vessels and Cellular Preservation in *Tyrannosaurus rex*"](https://pubmed.ncbi.nlm.nih.gov/15790853/), *Science*, March 25, 2005. 另见 [NC State 的新闻稿](https://www.eurekalert.org/pub_releases/2005-03/ncsu-nss032405.php)。
- Mary H. Schweitzer et al., ["Analyses of Soft Tissue from *Tyrannosaurus rex* Suggest the Presence of Protein"](https://pubmed.ncbi.nlm.nih.gov/17431179/), *Science*, April 13, 2007.
- NPR, ["A biotech company says it has bred three pups with traits of the extinct dire wolf"](https://www.npr.org/2025/04/08/nx-s1-5355686/dire-wolf-extinct-colossal-biosciences), April 8, 2025.
