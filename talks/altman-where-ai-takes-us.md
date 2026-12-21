# OpenAI CEO 谈 AI 将把我们带向何方 (OpenAI CEO on Where AI Takes Us Next)

- Speaker: Sam Altman、Ben Horowitz、Erik Torenberg
- Source: [a16z · YouTube](https://www.youtube.com/watch?v=oXqDllZfe5g)
- Published: 2026-12-06
- Added: 2026-12-20
- Duration: 46:29
- Category: AI & Agents
- Tags: ai-agents, ai-safety, science, robotics

## AI 导览

当机器以秒级推进而人类制度仍按年演化，真正的分水岭不是某项技术突破，而是人类能否在能力差距失控前守住理解力、决定权与分配规则，把这场变革导向「文艺复兴」而非以交出自主权换取富足。

**作者背景与立场**：Sam Altman 是前沿模型公司 OpenAI 的 CEO，两位对谈主持 Ben Horowitz 与 Erik Torenberg 均来自硅谷顶级风投机构 a16z。受访者与主持方同处前沿 AI 资本与商业化扩张的核心阵营，对技术持续演进与大规模投入抱有强烈的长期信心。因此在阅读其关于能力边界、开源算力与监管协调的论述时，需留意其中隐含的头部实验室与科技乐观主义视角——它更倾向于在继续推进的前提下设计治理方案，而非质疑扩张本身。

- **以「人机理解差距」而非绝对指标设上限**：Altman 呼吁提前启动后量子加密迁移，并提出随人类理解与工具能力同步移动的相对能力上限；对全面启动递归自我改进（RSI）他坦言并无十足把握，认为全球前沿实验室需就推进节奏与边界达成共识。
- **数学与形式化验证率先突破，物理世界反馈仍是减速带**：机器可在数小时内生成上千万行 Lean 形式化验证代码、产出 25 万页证明，打破人类对「简洁可读」的约束；但生物与医学等必须等待现实实验反馈的领域能提速多少，目前尚无定论。
- **智能体集群与预测视界坍缩重塑商业形态**：上万个无单一领队的 **Agent Swarms** 可动态切换思路协同攻关；预测窗口缩短到连 2029 年都难以看清，长期锁仓 10 年的风险骤增，而「三位创始人 + 庞大智能体团队」的新型初创公司正成为观察企业演化的最佳样本。
- **拒绝「快乐宠物」交易，守住人的主体性（Agency）**：Altman 期待 AI 带来重塑通才与创造力的文艺复兴，但强调机器人要靠现场任意出题的实时交互迎来 ChatGPT 时刻，而人类绝不能交出塑造未来的决定权来换取物质富足。

阅读提示：第 4–8 节聚焦能力上限、开源算力与 RSI 治理，第 9、15–19 节信息密度最高，直击形式化数学、万级智能体集群与投资周期失效的底层判断。

_由 Gemini Neon (High) 生成_

## 1. 机器按秒推进，社会怎么跟上？ [0:00](https://www.youtube.com/watch?v=oXqDllZfe5g&t=0s)

片头回放了 Sam Altman 讲述 ChatGPT 发布的场景。最初只打算低调做一次研究预览，结果短时间内就有十万人试用。如今，连研究者自己对模型能做什么的直觉也在不断失准。

在 a16z 的这场访谈中，Ben Horowitz 和 Erik Torenberg 问 Altman：假如几百年的发明挤进一年，社会靠什么消化这些改变？Altman 最在意的是，人类能否继续决定未来的方向。

The opening revisits Sam Altman describing the launch of ChatGPT. What was meant to be a low-key research preview quickly attracted 100,000 people. Even researchers keep having to revise their intuitions about what these models can do.

Ben Horowitz and Erik Torenberg ask Altman how society could absorb centuries of invention compressed into a year. For Altman, the question running through the conversation is whether people will still get to decide where all that invention takes us.

## 2. 安全迁移需要时间，不能等到危机才开始 [1:15](https://www.youtube.com/watch?v=oXqDllZfe5g&t=75s)

OpenAI 和另外七家公司呼吁加快向后量子加密过渡。为什么是现在？Altman 说，他不知道有什么迫在眉睫的危机。他担心的是，世界各地模型的数学能力都在快速提升，而更换社会赖以运行的安全基础设施需要很长时间。

Horowitz 追问，行业怎样有序地完成交接？Altman 认为，这关系到国家安全，不能指望各家公司各自决定。哪些标准经过了验证、谁在什么时候得到信息、先部署什么，都需要政府和企业紧密协调。

OpenAI joined seven other companies in calling for a faster transition to post-quantum encryption. Why now? Altman says he is not aware of an imminent crisis. His concern is the difference between the rapid improvement in mathematical capabilities worldwide and the time it takes to replace critical security infrastructure.

Horowitz asks how the industry can manage an orderly transition. Altman expects governments to take the lead given the national security stakes. Verifying standards, coordinating disclosure and deciding the sequence of deployment will require unusually close cooperation with companies.

## 3. 即使一切顺利，日常生活会变成什么样？ [3:53](https://www.youtube.com/watch?v=oXqDllZfe5g&t=233s)

Altman 想问一个容易被灾难情景盖过去的问题：假设我们平安度过他所说的「奇点」，当 AI 能以极快的速度做出发现，普通人的一天会是什么样？

他认为，下一代模型的一大特点，是能把大量算力和持续反馈的数据结合起来，探索过去做不到的事。小到一款游戏，大到芯片设计和计算内核，再远一些是太空电梯、纳米机器人一类的科幻想象。他不敢断言哪件会先成真。

Altman asks a question that gets lost in discussions of disaster. Suppose we make it through what he calls the singularity. What will an ordinary day feel like when AI can make discoveries this quickly?

He expects the next generation of models to combine vast amounts of computation with a feedback loop of fresh data. He imagines applications ranging from games to chip design and new computing kernels, and speculates about space elevators or nanobots. He would not bet on the order in which any of them arrive.

## 4. 给模型设限，限制的是多大的差距？ [5:13](https://www.youtube.com/watch?v=oXqDllZfe5g&t=313s)

Horowitz 说，人类过去发明新东西的速度还算可以预期。要是一千年的发明压缩到一年，社会还有时间权衡利弊吗？Altman 说，这几年最强烈的感受就是时间变得古怪。公布模型的困惑度（perplexity）能让人看到进步有多快，却很难据此想象能力远超人类的系统会做出什么。

他主张讨论一个相对上限：人至少要能理解发生了什么、预判后果，才谈得上控制局面。这个上限可以移动。机器也许能把难懂的事讲明白，人自身的能力也可能提高。他担心的是两者的差距大到人们无意中就交出了决定权。

Horowitz asks how society can weigh the costs and benefits if a thousand years of invention arrive in a year. Altman says the strangest experience so far is how time itself feels different. Publishing model perplexity gives people a sense of the pace of progress. It does little to tell them what a system far beyond human ability might do.

He suggests discussing a limit relative to human capabilities. People need to understand events and anticipate consequences to remain in control. The limit could move as machines get better at explaining things or humans expand their own abilities. He worries about a gap so wide that people hand over control almost by accident.

## 5. 谁有权使用算力和模型？ [7:56](https://www.youtube.com/watch?v=oXqDllZfe5g&t=476s)

开源能防止权力过度集中吗？Altman 把问题拆成两层：人类不能失去对 AI 的控制，人类内部也不能让某个模型、某家公司或某个人说了算。两者都关乎权力怎样分配。

他希望有多家前沿实验室并存，也看重开源的作用。不过，模型开放以后，谁拿得到运行它所需的算力？在他看来，真正决定多种力量能否共存的，还有资源的使用权，以及各方是否接受共同规则。

Can open source keep power from concentrating? Altman sees two kinds of imbalance. People could lose control to AI, or one model, company or individual could end up making decisions for everyone else.

He wants multiple frontier companies and sees a place for open source. But even when a model is available, who can afford to run it? He thinks the distribution of access to compute and models, and agreement that no single entity gets to decide everything, will matter most.

## 6. 先公开模型，足以管住递归自我改进吗？ [9:00](https://www.youtube.com/watch?v=oXqDllZfe5g&t=540s)

Torenberg 提到一种提议：实验室用新模型自动推进下一轮研发之前，先让公众用上它。这样大家有机会测试模型，看看它究竟能做什么。Altman 认同让外界了解能力的目标，也认为人们会从每周、每月的科学进展中更直接地感受到变化。

但对于全面启动递归自我改进（RSI）会不会平安无事，他没有多大把握。他自称天生倾向加速技术进步，所以很不情愿得出这个结论：除了讨论谁先用上模型，还需要共同约定改进可以有多快、走多远。

Torenberg describes a proposal to give the public access to a model before a lab uses it to automate the next round of AI research. People could test the model and see what it can do. Altman supports that goal and thinks a steady stream of scientific advances will make the pace of change especially tangible.

He has little confidence that turning on unrestricted recursive self-improvement, or RSI, would be uneventful. As a self-described technology accelerationist, he comes reluctantly to the view that shared limits on speed and scope matter more than who gets access first.

## 7. 先用已有的智能，还是继续加速？ [10:38](https://www.youtube.com/watch?v=oXqDllZfe5g&t=638s)

Horowitz 说，从火开始，新技术总有两面。过去人有时间摸索怎样减轻代价，今天机器按机器的时间推进，人类却还得按人的时间改造制度和基础设施。等替代方案准备好再换掉旧系统，和旧系统先失效，结果会差很多。

Altman 反过来请教：换作你来决定，看到什么才会启动 RSI？Horowitz 转述他和 Demis 的谈话：眼前已有许多值得做的事，不走这条路也能实现。与其急着再把智能推高一大截，不妨先用现有能力解决一批问题。难点是，全球实验室得一起行动。

Every technology since fire has had a downside, Horowitz says. In the past, people had time to mitigate it. Machines now work on machine time while institutions and infrastructure still change on human time. It matters enormously whether a replacement is ready before the old system fails.

Altman turns the question around. What would Horowitz want to see before authorising RSI? Horowitz recalls a conversation with Demis about how much good could already be done without it. Why not first put today’s intelligence to work on the problems in front of us? The difficulty is coordinating that choice across labs worldwide.

## 8. 有了能力指标，仍要防范普通人的误用 [14:18](https://www.youtube.com/watch?v=oXqDllZfe5g&t=858s)

Altman 介绍，OpenAI 在公开困惑度等指标之后，又提出结合安全风险和人机能力差距来考虑上限。团队还在拟订更具体的方案。他对各方达成某种共识持乐观态度，但并没有说行业已经达成协议。

Horowitz 觉得公众讨论太容易跑向科幻：一个系统根本不需要产生自己的意志，只要有人让它去做一件很蠢的事，就可能造成严重后果。Altman 也承认，即便模型只达到人的水平，事故照样会发生。研究顺序、验证和部署都需要人负责。

After publishing perplexity and other metrics, OpenAI floated the idea of tying a limit to safety concerns and the gap between human and machine capabilities. Altman says a more specific proposal is still being drafted. His optimism about reaching agreement is not a claim that the industry has agreed.

Horowitz thinks the public conversation strays too far into science fiction. A powerful system needs no will of its own for a person to ask it to do something foolish and damaging. Altman agrees that even human-level systems can cause serious accidents. People still have to take responsibility for research priorities, verification and deployment.

## 9. 如果一份证明长达二十五万页 [17:45](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1065s)

数学是 Altman 这一年最意外的领域。结果出来后，人们很容易说模型当然做得到。可一年前，又有多少 AI 研究者或数学家相信模型会这么快做出有创造性的成果？

Horowitz 举了个极端例子：人很难想象自己写完一份二十五万页的证明。Altman 谈到机器能在几小时内生成上千万行 Lean 形式化验证代码。人写证明追求简洁优雅，部分原因是得让另一个人读懂。机器能处理的规模不同，这也让应用数学家开始追问：有了这些结果，我们能拿来做什么？

Mathematics has been the biggest surprise of the year for Altman. Once the results are in, it seems easy to say that models were bound to achieve them. A year earlier, how many AI researchers or mathematicians expected creative breakthroughs this soon?

Horowitz asks who would ever write a 250,000-page proof. Altman describes machines producing more than ten million lines of formal verification in Lean in a matter of hours. Part of the pressure for elegance in human mathematics comes from having to make a proof intelligible to another person. The different scale of machine work has applied mathematicians asking what they can now do with these results.

## 10. 当反馈必须来自现实世界 [20:04](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1204s)

如果今年的惊喜来自数学，接下来会轮到生物学或医学吗？Altman 预计会有明显进展，但他说不准，等现实世界给出新数据这一步会把速度拖慢多少。数据有限时，AI 能比人多走多远，专家们的估计也相去甚远。

他更愿意看创业团队正在尝试什么。有些项目必须先取得科学突破，过去团队根本不敢接，如今却愿意动手了。对他而言，这比替下一个突破排出日程更有说服力。

If this was the year of mathematics, will biology or medicine come next? Altman expects substantial progress but cannot say how much waiting for new physical data will slow things down. Experts disagree sharply about how far AI can get beyond human researchers with limited data.

He takes encouragement from what startups are attempting. Some projects depend on scientific advances so difficult that the founders would never have taken them on before. Their willingness to try tells him more than a timetable for the next breakthrough would.

## 11. 工业革命，还是又一次文艺复兴？ [21:23](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1283s)

Horowitz 从工业革命读到今天。过去即使家境优渥，亲人也可能早逝。他读到 J. P. Morgan 的第一任妻子病重时，医生给她开的是黑啤酒。也许将来的人听说我们还会死于癌症，也会一样难以置信。

Altman 更希望这场变化像文艺复兴。工业革命带来了物质富足，可一个在工厂里日复一日做机械动作的人，未必觉得自己活得更像个人。文艺复兴吸引他的地方，是人们把新旧知识重新组合，让科学、艺术和许多别的领域同时迸发出创造力，连自己能做什么的想象都变了。

Horowitz has been reading about the Industrial Revolution. Even wealthy families routinely lost people young. When J. P. Morgan’s first wife was gravely ill, he recalls, her doctors prescribed dark beer. Perhaps future generations will be equally astonished that people still died of cancer in our time.

Altman hopes the better analogy is the Renaissance. Industrialisation brought material abundance, but repeating a mindless task on a factory shift could make daily life feel less human. What interests him about the Renaissance is the recombination of old and new knowledge. Creativity erupted in many fields at once and changed what people imagined themselves capable of.

## 12. 从专业分工里走出来，到底有多难？ [23:40](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1420s)

Horowitz 说，工业革命让分工越来越细，AI 却让人有机会做个通才。对职业生涯已经过半的人，这种调整可能像当年离开农场到福特工厂上班。Altman 说，农场、工厂和今天的生活都不轻松；人未必想要毫不费力的人生，但会想有更多选择，做出更大的贡献。

他看过第一次接触 ChatGPT 的孩子和八十五岁的老人打开语音模式，很快就用它做出有意思的事。Horowitz 身边也有人从没学过开发，如今却能写应用。Altman 预计，许多东西变得便宜以后，生活质量可能大幅提高，GDP 却未必能反映出来。

Industrialisation pushed people into narrower specialities, Horowitz says. AI could let them become generalists again. For someone well into a career, that adjustment might feel like leaving a farm for a job at Ford. Altman doubts people want life to be effortless. They do want more options and a chance to contribute at a higher level.

He has watched both children and 85-year-olds try ChatGPT’s voice mode and almost immediately do interesting things. Horowitz knows people with no software background who now build apps. Altman expects falling costs to improve living standards in ways that GDP might fail to capture.

## 13. 孩子会觉得，我们怎么忍得了每天通勤三小时？ [26:43](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1603s)

将来的孩子最难相信 2026 年的人把什么当成日常？Altman 猜，或许是参加一次聚会，染上感冒或流感，接下来五天都难受；也可能是每天单程通勤一个半小时。这样的辛苦很难说有什么成长价值。

谈到工作，他提醒大家，很多人想创造、想贡献，却并不喜欢手头这份差事。Horowitz 补了一句：即便不喜欢，有工作通常还是好过没有。两人都希望，人能更容易找到自己擅长、也觉得值得做的事。

What will children find hardest to believe about 2026? Altman imagines having to explain how going to a party could mean catching a cold or the flu and feeling terrible for five days. Another candidate is commuting ninety minutes each way. That hardly seems like the kind of struggle that helps a person grow.

People want to create and contribute, he says, yet many dislike their actual jobs. Horowitz adds that most would still rather have a job than be out of work. Both would like people to have a better chance of finding something they do well and find worthwhile.

## 14. 我们在乎作品，也在乎是谁做的 [28:37](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1717s)

假如 AI 更擅长许多白领工作，人靠什么找到自己的位置？Altman 不愿意先替大家列职业清单。他有把握的是，人会在乎另一个人的判断、品味和独特经历。喜欢一位视频作者，未必就想看他的 AI 替身。

但如果人只能在陪伴、照护和娱乐中因为「是真人」而有价值，他会很失望。他希望人还能凭自己的工作创造实用价值。Horowitz 打了个比方：让一个一辈子没走出家门二十英里的十九世纪农民去想象经营夜总会，也一样为难。

If AI does much of today’s white-collar work better, where will people find a distinctive role? Altman resists drawing up a list of future jobs. He is confident that people value other people’s taste, judgement and individuality. Enjoying a YouTuber does not mean wanting to watch an AI version of that person.

He would be disappointed if care, companionship and entertainment were all that remained for people simply because they were human. He hopes people will still create practical value through their work. Horowitz compares the difficulty of imagining those roles to asking an 1880s farmer who had never travelled twenty miles from home to picture running a nightclub.

## 15. 三年后的事，反而比过去二十年更难猜 [30:20](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1820s)

除了时间被压缩，Altman 觉得最奇怪的是眼光能看出去的距离变短了。他回忆，站在 2000 年，似乎还能把 2020 年猜个大概；到了 2020 年，看五年后也还行。现在要他笃定地描述 2029 年，他却做不到。

这种不确定性也改变了他对递归自我改进的感受。OpenAI 创立将近十一年，他们从一开始就在讨论这件事。把它当作理论问题想上十年，和亲眼看见它走到面前，仍是两回事。

Alongside the compression of time, Altman finds it strange how much the horizon for forecasts has shrunk. In 2000, he felt he could sketch a plausible picture of 2020. In 2020, he could still see five years ahead. Today he would hesitate to describe 2029 with any confidence.

That uncertainty colours how he feels about recursive self-improvement. The founders of OpenAI were talking about it nearly eleven years ago. A decade of thinking about a theoretical possibility feels very different from watching it come into view.

## 16. 一万个智能体怎样一起解一道题？ [32:02](https://www.youtube.com/watch?v=oXqDllZfe5g&t=1922s)

Altman 把智能体集群（agent swarms）看作扩展模型能力的另一个方向。一大群智能体围绕同一问题分散协调，能让更多算力真正派上用场。他一直想画一张图：从 2020 年开始，每一年，在一道题上最多能有效花掉多少钱的算力？

他用数学研究举例：一万个智能体可以在没有单一领队的情况下协作。哪条思路更有希望，就把手头的工作放下转过去，或者接着别人的思路做。对一万名人类研究者来说，光是协调分工、处理成果归属和个人得失就够难了。

Altman sees agent swarms as another way to scale. A large team coordinating in a decentralised fashion can put much more compute to productive use on one problem. He wants to chart the largest dollar amount of compute that could be usefully spent on a single problem each year since 2020.

He describes ten thousand agents collaborating on mathematics without a single leader. They can abandon an idea for a more promising one or take up another agent’s work without worrying about credit. Coordinating that many human researchers, each with a stake in their own approach, would be a very different undertaking.

## 17. 人人用得更多，用量差距仍可能拉大 [33:33](https://www.youtube.com/watch?v=oXqDllZfe5g&t=2013s)

Torenberg 看到一个反差：少数重度用户已经花了很多钱，也从 AI 里得到很大回报，许多企业却还没把它用进日常工作。这种少数人占据大部分用量的幂律分布会持续吗？

Altman 预计两头都会增长。今天很少用 AI 的公司会多用，拿它做前沿科学的公司则可能把用量提高几个量级。要是真想在一年里推进上百年的科学研究，算力需求会极大。人们还没充分想过要把目标定多大，所以现在很难判断用量最终会有多集中。

Torenberg sees a contrast between a small group of heavy users already spending heavily and getting substantial returns, and many businesses that have barely integrated AI into everyday work. Will usage continue to follow a power law?

Altman expects growth at both ends. Companies doing little today will use much more, while those pursuing frontier science could increase their usage by orders of magnitude. Compressing a century of science into a year would take enormous compute. He thinks people have barely begun to imagine the scale of projects they might attempt, making the eventual distribution hard to predict.

## 18. 三位创始人加一大群智能体，能看出什么？ [35:05](https://www.youtube.com/watch?v=oXqDllZfe5g&t=2105s)

从泡沫破裂到实验室包揽一切，市场预测几乎走向两个极端。Altman 说，假如超级智能很快到来，现有芯片可能因为需求旺盛而更值钱，也可能因为更好的计算介质出现而贬值。既断言明年就会出现超级智能，又能精确预报接下来的经济走势，这两种自信很难放在一起。

他更想观察一些只有三位创始人、却调动庞大智能体团队的初创公司。一年前，连最积极采用 AI 的团队都还不太像这样。这些公司的分工和产出，或许比宏观预测更能说明企业会变成什么样。

Forecasts range from a bubble bursting to AI labs becoming the only companies left. Altman notes that existing chips might become more valuable as demand rises, or less valuable if a better computing substrate is invented. He finds it hard to reconcile certainty that superintelligence will arrive next year with certainty about exactly what the economy will do after that.

He would rather study startups with three founders and an enormous fleet of agents. Even the most AI-intensive companies looked different a year ago. How these teams divide work and what they produce might tell us more about the future shape of a company.

## 19. 今天的市场赢家，还值得锁仓十年吗？ [37:05](https://www.youtube.com/watch?v=oXqDllZfe5g&t=2225s)

Horowitz 提醒，工业革命中也发生过信贷枯竭、铁路公司破产的恐慌，短期危机并没有扭转长期趋势。Altman 反问，他做投资时曾经特别喜欢长期持有，愿意赚流动性溢价。今天若要把钱锁上十年，自己会很不安，投资人现在怎么办？

Horowitz 说，客户和现金流都很好的领域，如今也可能迅速消失。有的创业者看出苗头，会趁还有时间并入一家能带他们跨过变化的公司。过去那句「好公司千万别卖」的忠告，有个隐含前提：只要还在领跑，市场就不会突然从脚下消失。

Horowitz recalls credit panics and railroad bankruptcies during industrialisation. They did not reverse the long-term trend. Altman turns to investing. He once liked holding stock as long as possible and collecting an illiquidity premium. Now the thought of locking up capital for ten years makes him uneasy. How does an investor respond?

Even a field with plenty of customers and cash can disappear quickly, Horowitz says. Some founders recognise the danger and merge with a business that can carry them through the transition. The old advice never to sell a great company assumed that a market would not vanish from under its leader.

## 20. 机器人的 ChatGPT 时刻，要让观众现场出题 [39:33](https://www.youtube.com/watch?v=oXqDllZfe5g&t=2373s)

机器人模型的进步也让投资人措手不及。但精彩的机器人视频早就有了，大家看惯了波士顿动力的演示，再看一次跳舞很难有当初用 ChatGPT 那种感觉。

Altman 觉得，ChatGPT 让人信服的关键在于自己可以试。机器人或许也一样：你临场交给它一件事，亲眼看着它完成，确信这段表演没有事先编好。未必要站在机器人旁边，能实时互动的直播也可能做到。

Progress in robotics has caught investors by surprise. Yet spectacular robot videos have been around for years. After so many Boston Dynamics demonstrations, another dancing robot is unlikely to feel like a first encounter with ChatGPT.

What made ChatGPT convincing, Altman says, was that you could try it yourself. A comparable moment in robotics might come when you assign a task on the spot and watch the robot carry it out, confident that the sequence was not carefully scripted. An interactive live stream might be enough.

## 21. 面对不确定性，团队怎样稳住判断？ [41:03](https://www.youtube.com/watch?v=oXqDllZfe5g&t=2463s)

Torenberg 问，预测越来越难，制造恐慌的声音又越来越多，个人和公司怎么保持冷静？Altman 回忆，曾有亲近的人给他一句听起来像玩笑的忠告：在 AI 公司工作，最重要的事是别把自己逼疯。后来他越看越觉得这句话有分量。

他的办法是尽量务实，不走极端，也不随着每次新进展从一个极端摇到另一个。让团队说清楚现在做什么、为什么做，以及模型能力到了不同阶段准备怎么调整，比先宣告世界上最可怕的事就要发生、再逼大家二选一更有用。

Torenberg asks how individuals and companies stay calm when forecasts get harder and warnings get louder. Altman recalls a friend telling him that the key to succeeding at an AI company was simply not to go crazy. He laughed at the time. Watching the industry has made him take the advice more seriously.

He tries to stay pragmatic and avoid swinging between extremes with every new development. It helps to spell out what the team is doing, why it is doing it and how the plan will change at different capability levels. Framing everything as a terrifying choice between two extreme responses makes that harder.

## 22. 如果富足的代价是交出选择权 [42:55](https://www.youtube.com/watch?v=oXqDllZfe5g&t=2575s)

为什么美国公众对 AI 的态度相对消极？Altman 提到一张图，把各国的财富、个人主义程度和 AI 态度放在一起比较。他特意说明自己没有核实过这张图。他猜，人们的反应与手头有什么、又可能失去什么有关。对连基本医疗都负担不起的人，能得到帮助的意义就很不一样。

他担心行业给出的许诺听起来像一笔交易：交出自由和决定未来的权利，换取物质富足。如果最后只是当一只被照顾得很开心的宠物，换个说法也无济于事。他希望看到的未来，是人人都能用得上足够的 AI，仍能靠自己的工作影响社会往哪儿走。

Why is public sentiment towards AI relatively poor in the US? Altman recalls a chart comparing national wealth, individualism and attitudes to AI. He explicitly says he has not verified it. His hunch is that people weigh what they have to gain against what they might lose. Access to help means something very different to someone who cannot afford basic medical care.

He worries that the industry’s pitch sounds like a trade: give up freedom and a say in the future in return for material abundance. If the offer is to become a happy pet, better messaging will not fix it. He wants people to have enough access to AI to contribute through their own work and still shape the direction society takes.
