# 大实验室要吞掉机器人领域了吗？｜Sergey Levine (Are the big labs about to eat robotics? – Sergey Levine)

- Speaker: Sergey Levine · Dwarkesh Patel
- Source: [Dwarkesh Patel · YouTube](https://www.youtube.com/watch?v=ZEheHVY89Iw)
- Published: 2026-12-22
- Added: 2026-12-28
- Duration: 1:10:46
- Category: AI & Agents
- Tags: robotics, embodied-ai, reinforcement-learning, machine-learning

## AI 导览

前沿大模型与高保真仿真并不会自动「吞并」机器人：现实物理世界既缺乏代码的干净抽象，又无法靠纯旁观或代理目标绕开真实结果优化，真正决定机器人能否跨越「锯齿状能力前沿」的，是连接语言常识与底层运动控制、并靠已部署设备持续自我改进的数据飞轮。

**作者背景与立场**：Sergey Levine 是加州大学伯克利分校计算机科学教授、深度强化学习领域代表学者（早年曾在 Google 主导「机械臂农场」等机器人探索实验），同时是机器人基础模型公司 Physical Intelligence（π）的联合创始人；主持人 Dwarkesh Patel 则长期深度访谈前沿 AI 实验室核心人物，惯于从「智能爆炸」「递归自我改进」与 AGI 经济终局切入追问。需要注意的是，Physical Intelligence 的商业押注正是打造跨硬件形态的通用机器人智能层（访谈录制于其发布 π1 模型之后），因此 Levine 对「大实验室靠仿真降维打击」和「单一人形机器人终局」的质疑与自身产品路线高度一致；他在技术判断上保持了审慎的认知谦逊（拒绝给出具体时间表），但在谈及体力劳动自动化对就业的冲击时，相比 Dwarkesh 的「资本替代劳动」直白判断，更倾向于以个人电脑历史类比、强调技术扩张能力边界的渐进乐观视角。

- **数据而非算法主导能力前沿，仿真存在与 RLHF 同源的目标空子**：Levine 指出，AI 能力高度依赖能否获取目标领域的真实数据切片；用代码重建物理仿真固然有用，但若只优化「看起来逼真」的代理指标，更强的模型反而会像早期 RLHF 产生幻觉一样更高效地钻目标空子，最终仍需像 RLVR 一样回归真实物理世界的实际结果优化。
- **现实世界没有干净 API，高层规划与底层物理交互深度交织**：以评测 π1 撕开蘑菇盒塑料膜为例，拉环随时可能撕断，决定「继续抠还是换刀划」无法靠先看图规划再调用运动 API 分离完成；正如经典「小猫坐篮子」视觉实验所示，主动控制动作并观察物理后果（而非被动旁观）才是高效率认知的根基，语言符号只是人类认知冰山露出水面的一角。
- **长时域任务时长是通用性的代理指标，瓶颈在「意外恢复」而非单步精度**：相比有界场景的组装宜家家具，打扫 Airbnb 面对的是开放世界的不可预测性；任务越长、分支出错点越多（如螺丝滚进沙发底），只会标准步骤的系统成功率会指数级暴跌，唯有把大模型的常识理解与丰富的运动技能库打通，才能实现真正的鲁棒性。
- **机器人数据飞轮指向「异构硬件 + 通用智能层」而非机械版人类**：由于现实中尚无庞大的机器人装机基数，从已部署系统回收经验构建自我改进闭环的威力远超其他领域；Levine 将机器人智能层类比个人电脑时代的操作系统——硬件必将走向高度异构（冰箱机械臂、建筑重机、微型手术臂），硬件本身并非当前 AI 研发瓶颈，而是反过来等待智能层成熟后释放形态创新。
- **持续学习需要权重更新，而代码 RL 的成功恰恰暴露了物理世界缺口**：上下文学习扮演快速试错的「短期记忆」，但要将新经验与既有知识融会贯通、实现探索未知世界的持续自我改进，长期仍离不开权重更新；策略梯度在数学和代码上奏效，是因为人类能手工构造可验证的环境模型，而物理世界无法手工写死环境模型，这正是两类领域进度分化的根源。

阅读提示：全篇围绕 Dwarkesh「大实验室与仿真能否速通机器人」的连续追问展开，信息密度最高的硬核技术段落在第 1–4 节（数据/仿真/RLHF 类比与常识补齐）、第 6–8 节（蘑菇膜案例、主动感知与小猫实验）及第 14–17 节（任务时长指标、上下文学习 vs 权重更新、RL 环境模型）；第 9–12 节转向自动化对就业与经济「强化」的宏观思辨，两位对话者均非经济学家、立场分歧鲜明，适合作为对照视角阅读。

_由 Gemini Neon (High) 生成_

## 1. 语言模型能学会操控机器人吗？ [0:00](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=0s)

**Dwarkesh Patel：** 今天我聊天的对象是 Sergey Levine，加州大学伯克利分校计算机科学教授，也是机器人模型公司 Physical Intelligence 的联合创始人之一。他被公认为全球强化学习领域的顶尖专家之一。

我觉得大家现在对机器人模型最大的问题在于：它最终会不会就是大实验室正在做的同一种东西，或者像他们的 computer use（计算机操控）模型那样，直接脱胎于他们正在研发的主流模型。

这背后也许是一个更深层的问题：如果大实验室正试图开发出极其擅长做机器学习研究的 AI，我们会不会迎来智能爆炸？机器学习研究的任务之一，就是开发高数据效率的算法，让 AI 能够像人类一样迅速学会一款新视频游戏。而人类快速学会新视频游戏的能力，似乎与快速学会遥操作一套新机器人硬件的能力高度相关——目前模型的遥操作水平远不如人类。

所以如果真是这样，你可以设想一种图景：数学领域发生过的事，明年或 2028 年就会在机器学习领域重演。到那时，你就能拥有只需几小时到几天，就能把机器人操控得差不多和人类一样好的 AI。你怎么看这种图景？

**Sergey Levine：** 这个问题里裹着很多层意思。我觉得很大一部分取决于：AI 问题到底在多大程度上是数据问题，还是算法问题。归根结底就是，过去 5 到 10 年的 AI 研究给了我们什么正确的教训？

如果我们看这个领域的进展，算法上肯定有进步，但总体而言，很多能力更多是被数据驱动，而不是被算法驱动。而且我觉得，这背后其实有一个非常根本的原因。

只要你的算法比随机猜测强，那就是因为你的算法——广义地说，你的模型之类的东西——对自己所处的领域有所了解。

模型对它所处的世界理解得越深，就越能高效地在这个世界里习得行为或解决问题。问题在于，我们往往没办法拿整个宇宙、甚至拿整个地球去训练模型，因为宇宙太大了，地球也太大了，所以我们只能从中切出一块来。

于是我们能玩的游戏就变成了：怎么挑选这一块切片，好让我们只用这块切片，就能在真正想要的东西上取得好结果？这本质上就是数据问题。

我们一次又一次看到的是，在能拿到数据的领域，我们就能做出非常好的方案。语言是个绝佳的例子，因为你能拿到海量语言数据。计算机视觉其实更难一些，但也还能拿到数据，多花点工夫就能把它整理成有效的形式。像数学和代码这样的领域非常好，因为你基本可以自动生成大量数据。

但还有另一些领域要难得多。举个例子，为什么你最喜欢的 AI 助手总是写出让人恼火、所有人一眼就能认出来是 AI 生成的文字？这是个很难直接训练的领域，因为要直接训练，你实际上得把写出来的东西给人看，观察他们的反应之类的。不是不可能，只是难得多。

所以我认为，我们之所以会看到这种锯齿状的能力前沿（jagged frontier），背后是有原因的，它指向的正是数据的重要性。

我确实想澄清一个重点：这并不意味着你不可能拥有一个非常强大、能极高效适应新任务的元学习（meta-learning）系统。完全不是这个意思。我觉得你可以拥有这样的系统。关键在于，这个系统必须真正理解它所处的那个宇宙。挺讽刺的是，恰恰是通过获取大量数据去真正理解某个特定的宇宙，你才能在之后用更少的数据掌握其他技能。

**Dwarkesh Patel:** Today, I’m chatting with Sergey Levine, who is a professor of computer science at UC Berkeley and one of the co-founders of Physical Intelligence, which is a robotics model company. He’s widely regarded as one of the world’s leading experts in reinforcement learning.

I think the big question that people have right now about robotics models is just whether it’ll end up being the same thing that the labs are doing, or very closely descendant from what the labs are doing, in the way that, say, their computer use models are descendant from the models they’re developing.

This is maybe a deeper question just about, will there be an intelligence explosion where the labs are trying to develop AIs that are really good at doing ML research? One of the tasks of ML research is developing data-efficient algorithms that make an AI really good at, say, rapidly learning a new video game. And it seems like the skill which in humans allows us to rapidly learn a new video game is very linked to the skill which allows us to rapidly learn to teleoperate a new piece of robotics hardware much better than current models can teleoperate a piece of robotics hardware.

So if that’s the case, a vision that you could have is that what happened in mathematics is going to happen to ML next year or in 2028. When that happens, you’ll have AIs that can learn to operate robots about as well as humans can learn to operate robots within a matter of hours to days. What do you think of that vision?

**Sergey Levine:** There’s a lot wrapped up in that question. I think that a big part of it is the extent to which the AI problem is a data problem or an algorithms problem. Basically what it comes down to is, what’s the right lesson to learn from the past 5 to 10 years of AI research?

If we look at the progress in the field, there’s definitely progress on algorithms, but on the whole, a lot of the capabilities are driven more by data than they are by algorithms. And I think there’s actually a very fundamental reason why that’s the case.

Insofar as your algorithm is better than random guessing, it’s because your algorithm — broadly construed, your model or whatever — knows something about the domain that it’s in.

The more your model understands about the world that it’s in, the more effectively it can acquire behaviors or solve problems in that world. The problem is that we often can’t train our models on the entire universe, not even on this planet, because the universe is really big, this planet is really big, so we pick some slice of that.

Then the game that we can play is, how do we pick that slice so that when we use only that slice, we get good results on the thing we really want? That’s basically the problem of data.

The thing that we’ve seen again and again is that we can build very good solutions in domains where we get data. Language is a great example of this because you can get lots of language data. Computer vision was actually harder, but you can also get computer vision data, and with a bit more work, you can get it into a form where it’s effective. Domains like math and code are very good because you can essentially auto-generate lots of data.

But there are other domains that are much harder. There’s a reason why, for instance, your favorite AI assistant will produce infuriating writing that everybody can recognize instantly as being AI-generated. That’s a much harder domain to train on directly, because to train on it directly, you can actually show your writing to people and see how they react and stuff like that. It’s not impossible. It’s just harder.

So I think there’s a reason why we see this jagged frontier of capabilities, and I think what it points to is that data is important.

I do want to address one important point, which is this doesn’t mean that you can’t have a really powerful meta-learning system that learns to adapt very effectively. It doesn’t mean that at all. I think you can have that system. I think the key is, that system needs to really understand the universe that it’s in. Ironically enough, getting lots of data to really understand a particular universe is what enables you to then master other skills with less data.

## 2. 更好的仿真能弥合与现实世界的鸿沟吗？ [4:01](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=241s)

**Dwarkesh Patel：** 这很有道理。我想归根结底就是：它将从什么东西泛化出来，以及我们能指望这种泛化有多好。

在 AI 受过训练的领域里，我觉得它们的元学习能力相当惊人。显然，只要用过编程智能体（coding agent）的人都知道，你能让它写代码，甚至能做一些超出写代码范畴、和训练数据分布里任何东西都大相径庭的事情。

我觉得大实验室正在预判的是，现在我们有了非常擅长构建仿真、制作视频游戏、用自己写的游戏引擎或 Blender 生成动态图形的智能体。

假设你可以这样做：“嘿，这有一段现实世界的视频。纯靠代码把这段视频重新推导出来，包括所有的接触力、动力学和形变等等，做到裁判分辨不出真实视频和仿真的区别。”

你可能会觉得这听起来不大现实，但过去几个月里，模型在仿真方面的能力似乎变得强得离谱，就像它们在数学上变得强得离谱一样。所以也许再过半年或一年，这种仿真技术还会有更大进步。这听起来确实会非常强大。

它可能还是不如现实世界，但泛化鸿沟会小得多，以至于只要在这些模拟世界里把操控硬件练到炉火纯青，理论上只需要很少的微调，AI 就能在模拟世界里很好地适应新硬件和新任务；而且也包括那种能真正复刻物理世界及其动力学的仿真构建任务。

这样一来，泛化鸿沟似乎就落在了深度学习的能力边界之内——尤其是考虑到递归自我改进（RSI）可能带来的进一步机器学习突破。

**Sergey Levine：** 我认为构建仿真非常有用，这个工具会对很多机器人问题起到巨大的帮助。但这里存在一个挑战，我可以用一个例子来说明。

几年前，大家刚真正开始用 AI 助手、ChatGPT 刚出来的时候，用强化学习训练大语言模型的主流方法之一是 RLHF（基于人类反馈的强化学习）。RLHF 是个非常好的点子，因为你确实能让模型生成人类喜欢的文本。但大家很快注意到一个问题：当大语言模型被训练去生成“看起来对”的文本——本质上是哄着人类以为它很厉害——有时候它确实不错，但有时候它会写出看起来很合理、非常令人信服、实则完全错误的东西。这就是幻觉。

如今情况好多了，一个真正的变化是，大语言模型越来越多地针对实际结果进行训练。这有时被称为基于可验证反馈的强化学习（RLVR），不管你怎么叫它，本质上就是真正的强化学习。它的效果好得多，因为当你针对结果训练时，它才真的把任务完成了。编程智能体被训练成真正写出能跑通的代码，而不只是写出让你分不清好坏的代码。我觉得这是一个非常重要的教训：你优化的目标函数到底是什么，真的很重要。

让机器人真正做成一件事的麻烦在于，它必须就在自己所处的那个真实情境里把事做成。在这点上，仿真并不是独一无二的难题。如果你把它放在一个过度人为设计的实验室环境里训练，也会遇到完全一样的问题。所以你必须优化正确的目标。而麻烦在于，你的模型越强、算法越好，它就越会高效地钻目标函数的空子，于是你就陷入了一场军备竞赛。

再说一遍，这不是新鲜事，之前在其他领域也发生过。而且这也不是坏事，因为每次发生这种事，都会催生出非常实用的工具。RLHF 非常好，它是个有用的工具，但只是解决方案的一部分。我觉得那些能生成“像模像样输出”的方法可以成为方案的一部分，但我们需要的远不止于此——我们需要真正去优化那个想要达成的目标。

**Dwarkesh Patel：** 我知道咱们越聊越深了，但我实在忍不住想继续往下挖，因为这正是我觉得最有趣的部分。我觉得关于时间表、硬件之类的所有其他问题，归根结底都指向这个更深层的问题，而我觉得你是这方面的世界顶尖专家：智能到底是什么，以及它怎么才能被训练出来。

所以很值得再往深处聊聊。

当你说 RLVR 因为直接优化你想要的目标，所以跨越了仿真的鸿沟——我不知道这是不是最好的描述方式，因为你其实还是在仿真里训练啊。

据我理解，这些模型现在主要的学习方式或强化学习方式，并不是终端用户在用 Claude 做某件事、然后模型从真实使用中学习；而是有很多环境公司基本上在搭仿真环境，然后这些仿真环境泛化到了用户真正想要的东西上。

我理解这是一种不同类型的泛化鸿沟，因为毕竟两边都发生在计算机里。但一边是真实用户，他可能想要不同的东西，会在交互中不断修改软件、改变反馈；另一边全是 LLM 编出来的假判断。所以我不知道，我总觉得 sim-to-real（仿真到现实）的鸿沟，我们应该跨得过去吧？

**Sergey Levine：** 我觉得你的例子恰恰说明了问题所在，因为用户交互本身可能正是目前最粗糙的边缘地带。

这可能有点跑题了，但按理说 LLM 应该非常懂人，因为它们是用人类产出的东西训练出来的。所以你会以为，在所有事情里，LLM 最擅长的应该就是直觉心理学——理解用户怎么想、揣摩他们的意图。

但这其实没那么容易。我觉得是因为没有真实的交互，很难把模型训练成能把那些知识真正调动出来。当然，它们依然很有用，你还是能让它们做很多事，但这非常清楚地照出了短板在哪里。

自由写作是另一个例子，或者说 AI 助手也是。这些领域都有不小的进步，但它们远没有像那些高度可验证的领域一样迎来爆炸式增长。

**Dwarkesh Patel:** That makes sense. I guess it just comes down to a question about what it will be generalizing from, and how good we can expect that generalization to be.

Within the domains in which AIs are trained, I think their meta-learning is quite exceptional. Obviously, if anybody’s used a coding agent, you’re able to get it to write code and even do things beyond writing code that are quite different from anything that was plausibly in the data distribution.

I think what the labs are anticipating is that now we have these agents which are really good at building simulations, building video games, building animated motion graphics that are derived from a game engine that they wrote themselves or built in Blender or something.

Hypothetically, a thing you could do is, “Hey, here’s a video of the world. Rederive that video just from code, including all the contact forces and dynamics and deformation and everything, such that a judge cannot tell the difference between the real video and the simulation.”

You might think that seems implausible or something, but it just seems like the models have gotten incredibly good at simulation over the last few months, the way they’ve gotten incredibly good at math. So you could have maybe more progress over the course of six months or a year on this kind of simulation. It just seems like it would be very powerful.

It might still not be as good as the real world, but the generalization gap would be much smaller, such that getting really good at the task of manipulating hardware in these simulated worlds would, with slight amounts of fine-tuning, at least theoretically, lead to AIs that are really good at adapting in simulated worlds to new kinds of hardware, new kinds of tasks that they’re doing in those simulated worlds. And then also the task of building simulations that really replicate the physical world and the dynamics of the physical world.

Then the generalization gap seems like it’s within the bounds of what we can expect out of deep learning, especially out of the further progress in ML that might hypothetically happen as a result of RSI.

**Sergey Levine:** I think building simulation is very useful, and I think this is a tool that’s going to be tremendously useful for a lot of robotics problems. But there is a challenge here. I could explain this challenge with an example.

A few years back, when people really started using AI assistants, when ChatGPT came out and so on, one of the dominant ways to train LLMs with RL was with RLHF. RLHF was a really good idea because with RLHF, you could actually get a model to generate text that people like. But one of the things that people quickly noticed is that when the LLM is trained to generate text that looks right, that essentially tricks people into thinking that it’s good, sometimes it’s good, but sometimes it’ll produce things that look reasonable and very convincing, but are actually completely wrong. That’s hallucinations.

These days, that situation is a lot better, and one of the things that really changed is LLMs are increasingly trained for actual outcomes. This is sometimes referred to as RL from verifier feedback or whatever you want to call it, but it’s essentially actual RL. That works a lot better because when you train it for outcomes, it actually achieves the task. The coding agent is trained to actually produce working code rather than just produce code that is indistinguishable to you from good code. I think that’s a very important lesson, which is that the objective that you optimize for really matters.

The trouble with getting a robot to actually do something is it really needs to do that thing in the situation that it’s situated in. It’s not that simulation is uniquely hard in that respect. If you train it in an overly contrived laboratory environment, you actually get the same problem. So you have to optimize the right objective. And the trouble is that the better your model gets, and the better your algorithm gets, the more effectively it’ll optimize its objective. So you end up in an arms race.

Again, this is not a new thing. This has happened before in other domains. And it’s not a bad thing either, because every time this has happened, it has yielded very useful tools. RLHF was very good. It was a useful tool, but it was a part of the solution. I think that these kinds of things that produce plausible outputs can be a part of the solution. But I think there’s more that’s needed, and what’s needed is to really optimize the objective that you want to accomplish.

**Dwarkesh Patel:** I know we’re getting in a rabbit hole, but I’m so tempted to keep going deeper in this rabbit hole because this is the part that I find especially interesting. I think all these other questions about timelines and hardware and whatever ultimately come down to this deeper question, which I think you are one of the world-leading experts on: what intelligence is and how it can be trained.

So it’s worth going deeper into this.

When you say RLVR gets past this gap from simulation because you’re actually optimizing for the thing you want, I don’t know if that’s the best way to describe it, because you are training in simulation.

My understanding is that the way these models are mostly learning or doing RL is not that end users are using Claude to do something and the model is learning from that. It’s really that there’s all these environment companies that are basically making simulations, and those simulations are generalizing to real things that users want.

I understand it’s a different kind of generalization gap, because it’s still both things happening on a computer. But in one case, you have an actual user who might want different things and is interacting with it and changing the software and changing its feedback. And in another case, it’s all fake judgment calls by LLMs. So I don’t know. I feel like the sim-to-real gap, we can cross it, right?

**Sergey Levine:** I think that example actually illustrates the point, because it is actually the user interactions that are probably the roughest edge.

This is maybe a bit too much of a tangent, but LLMs should in principle understand a lot about people because they’re trained on stuff that people produced. So you would think that of all the things that an LLM would be excellent at, it’s intuitive psychology, understanding how users think and intuiting their intent.

But this is actually not that easy. I think it’s because it’s quite a struggle to train the models to bring that knowledge to bear without that interaction. Now, they’re still very useful. You can still get them to do lots of things, but it is, I think, very illuminating as to where the rough edges are.

Freeform writing is another example, or AI assistants. These are all domains that have progressed quite a bit, but they have not seen nearly as much of an explosion as domains that are very verifiable.

## 3. 从已部署的机器人身上学习 [10:22](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=622s)

**Dwarkesh Patel：** 好的，显然现在所有基础模型实验室，比如 OpenAI、Anthropic 等等，都在组建机器人团队。你们打造机器人模型的方式会有什么不同？

**Sergey Levine：** 我肯定不是唯一一个说数据非常重要的人。事实上，如果你去问大多数做基础模型的人，他们都会同意这一点。而且我不觉得有什么理由其他公司不能做 Physical Intelligence 正在做的事，因为如果核心只是数据，那这算不上什么高深莫测的洞见。

但技术发展向来如此。归根结底，你必须真正把精力聚焦在那个主题上，执行得非常出色，然后把它真正做通。

不过有一点是不同的：我认为机器人比其他领域更能从“已部署机器人系统的经验”中获得巨大提升，原因在于这类数据会比其他数据源充沛得多。这是机器人和其他领域的一个很大差异。

如果聊计算机视觉，我们能从网上抓到海量图片。如果聊自动驾驶，人们天天都在开车。但在机器人领域，因为市场上还没有庞大的机器人装机基数，所以搭建一个自我改进闭环——真正利用已部署系统的经验来反哺模型——威力要大得多。我觉得这在一定程度上是机器人独有的。

**Dwarkesh Patel：** 在那个世界里，如果数据飞轮才是关键，那似乎哪家公司能造出最多机器人——或者至少保证只要造出机器人，上面跑的就是它的模型、遥测数据也回传给它——哪家就处于“赢家”的位置。

这里既有公司层面的问题，也有国家层面的问题。众所周知，今天几乎所有的机器人设备都是在中国制造的。在公司层面，Anthropic 似乎账上躺着 2000 亿美元现金。

我不知道造机器人或建工厂要花多少钱。但如果这最终变成一个工业问题——看谁能建出机器人版的汽车工厂——那似乎就会变成一种工业化进程，只有中国或者这些超级大公司才吃得下。

**Sergey Levine：** 这是个很有意思的问题。毫无疑问，在某种层面上机器人是个工业问题。只是这个工业问题和底层技术绑得非常紧。随着技术演进的路径不同，工业问题本身也会改变。

但也不是谁钱最多谁就一定能做出更好的方案。比如以前 Anthropic 的钱比 OpenAI 少得多，人家也干得挺好；再往前 OpenAI 的钱比 Google 少。所以技术本身还是很重要。

另一点是，我觉得大家很容易把机器人想得很同质化，觉得机器人基本上就是机械版的人。但我不认为我们会迎来那样的未来。

我觉得未来的图景会更像我们在计算机领域看到的那样：桌子上可以放台式机，手边有笔记本电脑，口袋里还有手机，计算机并没有某一种唯一的原型。

真正让计算爆发并无处不在的，是一种巧妙的拆解方式——把硬件问题和软件问题分开，而操作系统恰好促成了这一点。操作系统让大批人可以在计算机硬件上创新，让另一批人基于对应用场景的理解在软件应用上创新，中间有这么一个接口撑着。我觉得对机器人来说，这个接口就是智能层。

**Dwarkesh Patel：** 有意思。所以你可以想象这样一种局面：“好吧，别人都去买机器人。”但如果你想拿到最高吞吐量——让它去打包食品或者在仓库里搬东西——只要用 Pi（Physical Intelligence）的模型，同一台机器人就能跑出更高吞吐量，比如效率高 10%，或者出错更少。

为了用同样的资本设备多干 10% 的活，你就愿意把数据开放给 Pi 让它去学习。然后这些数据又让你的模型在相同时间里比竞争对手再强 20%，如此循环。

**Sergey Levine：** 这种事情有很多种运作方式。我没法用 30 秒的回答凭空造出一套完整的商业模式。也许事情会以别的方式展开，也许会有某种联盟、数据共享之类的机制。完全可以想象很多种演进方式。

但我相当确信的是，一个机器人真正能跑通的未来一定是异构的——我们需要很多不同种类的机器人——而且来自机器人的数据对于让模型变强至关重要。

**Dwarkesh Patel:** Okay, so obviously all the foundational labs like OpenAI, Anthropic, et cetera, are spinning up robotics teams. What is going to be different about the way you guys are approaching the challenge of building robotics models?

**Sergey Levine:** I am certainly not the only one that’s going to say that data is really important. In fact, probably if you talk to most people that work on foundation models, they’ll agree with that statement. And I don’t think there’s any reason why other companies can’t do the same thing that Physical Intelligence is doing, because if it’s about data, that’s not a deep, profound realization.

But that’s always the case with technology development. In the end, you have to actually put the focus on that topic, execute on it really well, and get it to really work.

There’s one thing that is different, which is that I think robotics, more so than other domains, will be greatly improved by being able to leverage experience from deployed robotic systems, for the reason that it’ll be much more plentiful than other data sources. That is a big difference between robotics and other areas.

If we’re talking about computer vision, we can get lots of images from the web. If you’re talking about autonomous driving, people drive cars all the time. But in robotics, because there isn’t a huge deployment base of robots, there is a lot more power in creating a self-improvement loop, something where you can actually leverage experience from deployed systems to make your models better. I think that is to some extent unique in robotics.

**Dwarkesh Patel:** In that world, if the data flywheel is what matters, it seems like the company which is able to manufacture the most robots — or at least make it so that if a robot is manufactured, it is their models which are deployed and the telemetry is shared with them — would be in a position to “win.”

There’s a question of what happens at the level of companies, and at the level of countries. It is a widely known fact that almost all the robotics equipment manufactured today is being manufactured in China. At the level of companies, it does seem like Anthropic is sitting on $200 billion of cash.

I don’t know how much it costs to manufacture robots or spin up the factories. But if it just becomes an industrial question of who can make the car factories but for robots, it does seem like it will be this industrial kind of process that either China or these really big companies would be in a position to absorb.

**Sergey Levine:** It’s a very interesting question. I think there’s no doubt that at some level robotics is an industrial problem. It’s just an industrial problem that is very deeply tied to the underlying tech. Depending on how the tech evolves, the industrial problem changes.

But it’s not always the case that whoever has the most money ends up with a better solution. It used to be that Anthropic had a lot less money than OpenAI, for example, and yet they managed pretty well. And it used to be that OpenAI had less money than Google. So the tech matters.

The other thing is, I think it’s very tempting for people to think of robots in a very homogeneous way. You think of a robot as basically a mechanical version of a person. But I don’t think that’s the future that we’re going to get.

I think the future we’re going to get is like what we saw with computers. You could have a computer that sits on your desk, you could have a laptop, you could have a computer in your pocket, and there isn’t one archetype of a computer.

What really made computing explode and become so ubiquitous was a nice way to decompose it into a hardware problem and a software problem, and the operating system, incidentally, is what enables that. The operating system makes it possible for lots of people to innovate on computer hardware, for other people to innovate on applications using their understanding of that application domain, and to have this interface that supports that. I think that interface for a robot would be this intelligence layer.

**Dwarkesh Patel:** Interesting. So you could imagine a situation where you’re like, “Okay, everybody else buys the robots.” But if you want to get the highest throughput — you want it doing a job, packaging food or moving things around in a warehouse or something — if you use Pi’s models, then you’ll just get higher throughput out of that robot. It’ll be 10% more efficient, or they’ll make fewer mistakes or something.

In exchange for getting 10% more tasks done with the same amount of capital equipment, you’re willing to give Pi the ability to learn on that data. Then that data ends up being something that makes it so that now your model is 20% better than the competitors at getting tasks done in the same amount of time, or something like that.

**Sergey Levine:** There are lots of ways that this kind of thing could work. I don’t think I could produce an entire business model in a 30-second answer. It may be that things will work differently. It may be that there will be some sort of a consortium, shared data, whatever. There are many ways to imagine that kind of stuff playing out.

But what I’m fairly convinced of is that a future where robotics really works is going to be heterogeneous, in the sense that we’ll want many different kinds of robots, and where data from robots will be important for making models better.

## 4. 语言模型如何赋予机器人常识 [17:09](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=1029s)

**Dwarkesh Patel：** 你怎么看待机器人领域的进展？不仅是你做 Physical Intelligence 的这两年，还包括你做机器学习研究的过去 15 年。

**Sergey Levine：** 如果回到大约 15 年前，那正是深度学习刚刚起飞的时候，再往后几年到了 2016 年，出现了 AlphaGo 这个大里程碑。当时机器人学习领域的主流想法之一是：我们可以让机器人通过自主交互从零开始学习，最后达到相当有意思的性能水平。

那在当时是个非常激进的想法，紧跟在另一波 AI 技术浪潮之后。那时候大家对深度强化学习（deep RL）充满热情，觉得把机器通上电，它就能自己动起来，从零学会一堆东西。我觉得这个想法挺好的，但它缺了点什么。

我在这个方向上投入了很多精力。当年我们在 Google 有个外号叫 Arm Farm（机械臂农场）的项目，在一个房间里摆了好多机器人让它们自己探索。我觉得那是一组很有意思的实验，也跑出了一些很漂亮的结果。通过探索确实能学出有趣的行为，但还是缺了点什么。

缺的正是先验知识（prior knowledge），缺的是对世界的理解。你可以让一个系统去尝试一堆动作，在抓东西这类运动技能上做得非常好。但你没法跟它说：“嘿，现在自己琢磨怎么把这顿饭做出来。”

在那之后，我认为也许最重要的转变，是机器人与基础模型的合流。这件事发生在 2020 年代，本质上也是最直接促使我们创办 Physical Intelligence 的契机。

当时的想法是这样的：已经有了大语言模型（LLM），而 LLM 非常擅长获取语义知识。到了 2020 年代初，人们又想出了怎么把 LLM 和视觉接起来，让它真正去感知世界。这非常强大。和以前做计算机视觉的方式相比，这其实是个相当激进的转变——以前是针对特定任务（比如给 ImageNet 分类）训练一个视觉系统，现在你得到了一个通用的视觉系统。

于是我们的想法就是：把之前让机器人探索世界、收集经验的那一套，和语言模型里的先验知识接起来，就像视觉被接进语言模型一样。

放在机器人的语境里，这在当时是个非常古怪的想法，因为表面上看，机器人跟 LLM 简直八竿子打不着。当然，今天大家不会再这么想了，但当时这真的被当成是一件很奇怪的事。

但结果它非常管用，管用的原因就在于，它补上了传统机器人学习的那个大窟窿——先验知识的窟窿。一旦你引入了先验知识，再让机器走进真实世界去干活，本质上你就拿到了机器人领域最难问题——鲁棒性（robustness）——的解法雏形。

鲁棒性是什么意思？意思是你把一台机器人放到现实世界里，它能可靠地完成某个复杂任务。这基本上拆成两部分：它原本该做的事（预期情况）要做得非常稳；然后当出了岔子（意外情况），它得能用常识去应付。

如果你反复练习某件事、喂给它大量数据，就能把预期情况做得非常好，这真的非常重要。但如果你还有常识，就能处理意外情况——比如出了问题，你会想：“好吧，我本来在组装这个东西，但零件掉了，那我该怎么办？我得把它从地上捡起来，要是脏了可能还得擦干净。”这就是常识。

如果你把这两样东西都拿到手，并且妥善整合在一起，就能造出一个真正鲁棒的系统。正是这件事把我们带到了今天这条路上。

**Dwarkesh Patel：** 好的，我想听听你对未来两到五年机器人——或者说整个 AI——的看法。我们可以期待哪些标志性节点？

机器人的进步会更像我们在数学上看到的——一两年内从高中水平跃升到超人类水平？还是会更像个人助手，或者你提到的创意写作——随着时间推移确实在进步，但不太清楚能走多远，显然不会极快地达到通用的人类水平？

**Sergey Levine：** 这个问题很微妙，因为机器人在某些方面更简单，在另一些方面却难得多。

我觉得一个可能会成为拐点的大里程碑，是现实世界里真正部署了大量机器人的那一刻。

只要 AI 是个数据问题，机器人面对的就是这个问题的极难版本。世界上有大批机器人运转起来，在很大程度上就能弥合这个缺口。但这也意味着，在机器人数量足够多之前，我们看到的“身边机器人的进展”似乎会显得慢一些，一旦过了临界点就会起飞。

说得更技术一点：我记得上次咱们聊的时候，关于时间数字我给了你一个不算回答的回答。这次我还是给一个不算回答的回答，但我记得我当时大概说的是“个位数”吧——距离出现真正实用、能干活的机器人。

**Dwarkesh Patel：** 不好意思，是个位数年吗？

**Sergey Levine：** 对。我觉得如果说有什么偏差的话，这些东西的进展其实比我预想的还要快。我想强调的是，这里面是有阶段的。首先是自举（bootstrapping）阶段，核心问题是怎么让它变得“够用”；然后是持续改进（continual improvement）阶段。

对我来说，持续改进阶段要有趣得多，因为那才是我心目中真正的 AI：能通过自身经验不断变强、探索世界、了解更多新东西的 AI。这未必最有经济价值，但我最期待的时刻，是人类第一次把一台由 AI 驱动的机器人派去探索另一颗星球。那会太棒了，因为它真的是在探索、在发现人类从未见过的东西。

虽然这可能是个有点天马行空的例子，但它说明了一点：真正最强大的其实是持续改进阶段，因为到那时，机器就能想出人类永远想不到的做法。它们能学会如何操控那些人类也许能想到去制造、却绝对想不到该怎么控制的身体形态（embodiment）。这才是最重要的部分。

而要启动这个阶段，我们就得先把鲁棒性问题踏踏实实解决好——让机器非常擅长完成分布内的既定任务，同时拥有常识和足够丰富的技能库去从意外中恢复。

**Dwarkesh Patel:** How do you think about the progress you’ve seen in robotics, not only over the last two years that you’ve been doing Physical Intelligence, but maybe over the last 15 years that you’ve been doing machine learning research?

**Sergey Levine:** If we go back about 15 years, this was right around the time when deep learning was taking off, and the big milestone around that time, which was 2016, a few years later, was AlphaGo. I think that one of the dominant ideas in robotic learning at that time was the idea that we could have robots learn from scratch through autonomous interaction and actually get to some interesting level of performance.

That was a very radical idea at the time. That was coming on the heels of a different wave of AI technologies. This was around the time when there was a lot of excitement about deep RL, and the idea was that you could turn on the machine, and it will start moving and do a bunch of stuff from scratch. I think that was a good idea, but it was an idea that was missing something.

I worked on this quite a bit. Back then we had this project that was nicknamed the Arm Farm at Google, where we set up lots of robots in a room, and we had them exploring. I think it was a very interesting set of experiments to do that showed some very nice results. You could actually get interesting behaviors through exploration, but it was missing something.

What it was missing was prior knowledge. It was missing an understanding of the world. You could have a system that could try out a bunch of stuff, and it could do really well at motor skills like picking up objects. But what you couldn’t do is tell it, “Hey, now figure out how to cook a meal,” for instance.

What I think was perhaps the most important transformation after that is the coming together of robotics and foundation models. This happened in the 2020s, and this was basically the event that most directly inspired us to start Physical Intelligence as a company.

The idea at the time was, okay, there were LLMs, and LLMs were really good at getting semantic knowledge. In the early 2020s, people also figured out how to take LLMs and connect them to vision, get them to actually perceive the world. That was very powerful. It was actually quite a radical idea compared to how computer vision had been done previously, because now, instead of having a vision system that is trained for a specific task like classifying ImageNet, you get a general-purpose vision system.

So the idea was, let’s take all of the stuff about having robots explore the world and collect experience, and connect it with the prior knowledge in language models in the same way that vision had been connected to language models.

In the robotics context, this was a very weird idea because robotics, on the surface, looks about as far away from LLMs as it could get. Now, of course, these days we wouldn’t see it that way, but back then this was considered a really strange thing to do.

But it turned out to work really well, and the reason it worked well is that it patched that hole in traditional robotic learning, which was the hole of prior knowledge. Once you bring to bear prior knowledge, and you can have a machine that goes out into the world and does stuff, then essentially what you get is the beginnings of a solution to what is probably the hardest problem in robotics, which is the problem of robustness.

Robustness, what does that mean? That means that you can put a robot out into the world, and it can do some complex task, and it will do it reliably. That basically breaks down into two parts. The thing it’s supposed to do, the expected case, should work really well, and then when something goes wrong, the unexpected case, it should handle it with common sense.

If you practice something, if you get lots of data for it, then you do a really good job of the expected case, and that’s really, really important. But if you have common sense, then you can also handle the unexpected case, because if something goes wrong, you’re like, “Okay, I was supposed to be assembling this thing, but I dropped this part, so what do I do? I should pick it up off the floor, and if it needs to be clean, maybe I should clean it off or something.” That’s the common sense.

If you get both of those things together and integrate them properly, then you can have an actual robust system. That’s what put us on the path that we’re on now.

**Dwarkesh Patel:** Okay, so I want to hear your perspective on what maybe the next two to five years will look like in robotics, or maybe in AI generally. What kinds of landmarks can we expect?

Will the progress in robotics look more like what we’ve seen in, say, mathematics, where we went from getting high school level performance to superhuman within a matter of a year or two? Or will it look something like personal assistants, or maybe creative writing as you mentioned? There’s progress over time, but it’s not really clear how far it’s getting, and it’s certainly not getting to broadly human level extremely rapidly.

**Sergey Levine:** It’s a very nuanced question because robotics is in some ways easier and in some ways a lot harder.

I think that a major milestone that’ll probably be an inflection is when there are a lot of robots out in the world.

Insofar as AI is a data problem, robotics has a very tough version of that problem. Robots that are out there in the world in large numbers will, to a large extent, bridge that problem. But that means that right now we’re going to see seemingly slower progress in terms of robots being around us until there’s enough of them, and then it takes off.

The more technical part of this: I think last time we talked, I gave you some non-answer about the number. I’ll still give you a non-answer, but I think I said something like, “Oh, single digits,” until there’s robots that are actually practically usable.

**Dwarkesh Patel:** Single-digit years, sorry?

**Sergey Levine:** Yeah. I think if anything, these things are progressing faster than I would have thought. What I want to emphasize here is I think there are stages to this. There is a bootstrapping stage where the problem is how do you get something to be useful enough, and then there is the continual improvement stage.

To me, the continual improvement stage is by far the most interesting because that’s what I would call real AI: AI that actually improves continually through its experience, explores the world, learns more things about it. This is not the most economically relevant thing, but the thing I would be most excited about is the first time that we send an AI-powered robot to go explore another planet. That would be amazing because then it’s truly exploring and finding things that no human had ever seen.

While that’s maybe a whimsical example, I think it illustrates a point: it’s actually the continual improvement phase that is the most powerful, because that’s when you can have machines that figure out how to do things that people could never figure out. They could figure out how to control embodiments that people can maybe think of building but could never think of controlling. That’s the most important part.

And then to bootstrap that, we need to get that robustness problem really nicely squared away, get machines that are really good at doing the thing that they’re supposed to do in distribution, and have the common sense and repertoire of skills to recover from the unexpected.

## 5. 组装宜家家具与打扫 Airbnb 的区别 [24:17](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=1457s)

**Dwarkesh Patel：** 但我确实想知道你觉得这些事会有多快发生。听你这么说，我是应该指望明年差不多就能有这样的机器人：客人刚退房，它就走进 Airbnb，把整个屋子收拾一遍、打扫干净，准备好迎接下一位客人？还是像拆开一个没开封的宜家随机家具纸箱，然后把它组装起来？

这是我们可以期待的事吗？我知道这显然是个概率问题，未必一定会发生，但在一年内、五年内，这合理吗？

**Sergey Levine：** 我要稍微回避一下你的问题，因为我老实说不知道答案；但我确实觉得可以围绕这两个例子说几句，也许还能给你一点更令人满意的解释作为补偿。

很有意思的是，在你举的两个例子里，宜家家具可能比打扫 Airbnb 简单无数倍。为什么？因为面对宜家家具，你知道自己拿到的到底是什么，只需要处理那个领域就行；而在 Airbnb 里，你打开门什么都可能遇到。我觉得这两个例子举得特别好，它恰恰说明了为什么存在那么多不确定性——带来复杂性的正是真实世界不可预测的本性。

这里有一个很大的区别，比如对比编程智能体和机器人：对编程智能体来说，它在很大程度上是人在回路（human-in-the-loop）的过程。哪怕是非常自主的编程智能体，如果你要交给它一个大任务，它也是在和人或者人类团队配合着干。这就是为什么编程智能体还没有完全取代所有人类软件工程师。

但对于机器人而言，真正的价值在于让它自己去把 Airbnb 打扫干净；如果还要派一支人类团队在旁边盯着它配合它，那意义就没了。所以我认为宜家家具这件事会早得多发生，而打扫 Airbnb 会晚得多。

**Dwarkesh Patel：** 宜家家具对你来说，一年内是可能的吗？

**Sergey Levine：** 嗯，我觉得有可能。不过这里得加上很多星号限定：是你随便买一件宜家家具拿回家往机器人面前一扔，还是固定的一组家具？但总体而言，这是一个可控得多得多的问题。

**Dwarkesh Patel：** 那会非常疯狂，因为我觉得大众根本没预料到一两年后就能做到这种事。我组装过宜家家具，一个人类都得花一小时，而且需要非常微妙地操控很多零件。抱歉，我不是在拿跟机器人比组装宜家家具来吹牛。

**Sergey Levine：** 我相信你组装宜家家具一定非常拿手。不过我想在这里展开多说一句，因为里面裹着机器人问题里一个非常有意思的侧面。大家可能以为，要完成一个耗时一小时的任务，你只需要把任务里每个阶段的技能都练得非常好就行了。其实不对。要完成一个耗时一小时的任务，你需要极其庞大的技能库，去应付中途所有会出岔子的事情。

这些都是我们平时根本不会去想的小事，因为人类太擅长了。但如果你拿起那颗小螺丝，结果手滑掉了，它滚到了沙发底下，你怎么办？一般来说人根本不会慌，因为你知道怎么把沙发挪开、怎么把螺丝摸出来。重点在于，每一个阶段都有这种分支点，背后藏着一百万种可能发生的情况需要处理。

这就是为什么通用模型如此重要。如果你有一个拥有广泛运动技能库的通用模型，它就能纠正所有这些失误，从而完成耗时很长的任务。但如果它只会做任务里的标准阶段，那么任务时间越长，它能做完的概率就会呈指数级暴跌。

**Dwarkesh Patel:** But I do want your sense of how fast these things are going to happen. I’m listening to this, and I want to know, should I expect basically next year having robots that are capable of going to an Airbnb when a guest has just left, and they turn over the whole thing, clean everything, and it’s ready for the next guest? Or something like get an unopened IKEA box of a random piece of furniture and have to assemble it.

Is this the kind of thing that we can expect? I know it’s obviously a probability, things may or may not happen, but is this a plausible thing in a year, in five years?

**Sergey Levine:** I’m going to slightly evade your question for the reason that I honestly don’t know the answer, but I do think I could say a few things about those examples, and maybe something a little bit more satisfying to make it up to you.

For your two examples, interestingly enough, the IKEA furniture example is probably infinitely easier than the Airbnb. Why? Because with the IKEA furniture, you know what you’re getting, and all you have to do is deal with that domain, whereas with the Airbnb, you could find anything in there. I think you gave two very nice examples. It illustrates why there’s so much uncertainty, because it’s the unpredictable nature of the real world that results in the complexity.

There’s a big difference here between, let’s say, a coding agent and a robot, because with a coding agent, it is to a large extent a human-in-the-loop process. Even a very autonomous coding agent, if you’re going to delegate some large thing to it, it’s working with a person or a human team and things like that. There’s a reason why coding agents haven’t fully supplanted all human software engineers.

But with a robot, the value really comes from letting it clean the Airbnb on its own, because if it requires a team of people there working with it, it defeats the point. So I think the IKEA furniture stuff will happen much sooner. The Airbnb thing will happen much later.

**Dwarkesh Patel:** Is the IKEA thing plausible to you in a year?

**Sergey Levine:** Yeah, I think so. I think that there’s a lot of asterisks attached to that, which is, is it any IKEA item that you bring to your home and drop in front of a robot? Or is it a fixed set of items? But I think in general, this is a much, much more manageable problem.

**Dwarkesh Patel:** That would be pretty wild, because I think people are not anticipating that in a year or two you could have that. I’ve assembled IKEA furniture. It takes a human an hour. It requires manipulating lots of things in subtle ways. I’m sorry, I’m not bragging about assembling IKEA furniture, compared to robots.

**Sergey Levine:** I can believe you’re excellent at IKEA furniture. I do want to double-click on something there, because I think there’s a very interesting aspect of the robotics problem wrapped up in that. One would think that to do a task that takes an hour, you just need very good skills for each of the stages of that task. That is not true. To do a task that takes an hour, you need a huge repertoire of skills to handle all the things that will go wrong.

This is little stuff that we hardly think about because people are so good at this. But if you pick up the little screw, and then you drop it, and it rolls under the couch, what are you going to do? Generally people aren’t too perturbed by this, because you know how to move a couch out of the way, and you know how to get the screw. But the point is that each of the stages has these branching points with a million possibilities that need to happen.

That’s why general-purpose models are so important. If you have a general-purpose model that has a broad repertoire of motor skills, then it can correct all those mistakes and do tasks that take a really long time. But if it can only do the stages of the task, then you’re exponentially less likely to finish the task the longer it is.

## 6. 为什么规划不是一串 API 调用 [28:02](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=1682s)

**Dwarkesh Patel：** 我对这种思考方式有点困惑。你们刚发布了新模型 π1，公告里谈到的一件事——大家应该都看过那个 METR 任务时长（horizon length）曲线，也就是 AI 能完成的编程任务长度随时间增长，衡量标准是人类完成同一任务需要多久。你们在机器人领域也看到了类似的趋势。但这有点让人困惑……

发生这件事本身不困惑。困惑的是该怎么理解它，因为从整体 AI 趋势来看，AI 越来越擅长在长时间跨度里维持规划，这几乎是过度确定的（overdetermined）。如果你去问 Astra 或 Fable，它只要看一张图就能说：“嘿，那颗螺丝滚到沙发底下了，你大概得先把沙发挪开。”那就是下一步。而两年前的 AI 可能还没有这种制定规划、处理失误的能力。

感觉真正缺失的只是底层运动策略：真正搞清楚怎么挪开沙发，怎么把手伸进沙发底下把螺丝抠出来之类的。也许我这种理解方式不对，但卡脖子的难道不就是这个短时域（short-horizon）的环节吗？另一部分（规划）已经靠通用 AI 的进步解决得差不多了。

**Sergey Levine：** 两方面都有吧。我试着用简洁的方式来回答。这归根结底在于你如何表征世界。问题在于，现实世界并不会呈现出干净的抽象。

如果你在写一段代码，你拥有干净的抽象。你有一个 API，每次调用它去把两个数加起来，得到的就一定是这两个数的和，不会随机有几次给你做个除法。但现实世界基本从来就没有干净的抽象。

**Dwarkesh Patel:** I am a bit confused about this way of thinking about it. You guys just released your new model, π1, and one of the things you talked about in the announcement is — I’m sure people have seen this METR horizon length thing, where the length of the programming task that AIs can do has been increasing over time, as measured by how long it would take a human to do that same task. You guys are seeing a similar trend in robotics. But it’s a bit confusing…

The fact that that’s happening is not confusing. The confusing thing is how to think about it, because it’s overdetermined that AIs in general are getting much better at keeping track of plans over long periods of time. If you talk to Astra or Fable, it can just look at an image and be like, “Hey, that screw rolled out under the couch. You probably need to move the couch now.” That’s the next step. Whereas an AI maybe two years ago wouldn’t have that same ability to put together a plan and deal with mistakes.

It feels like the missing thing is just that low-level motor policy: actually figuring out how to move the couch, and figuring out how to grab the screw from under the couch and sneak it in there and things like that. Maybe that’s the wrong way to think about it, but it does seem like it’s a short-horizon thing that’s a bottleneck, no? The other thing is overdetermined from general AI progress.

**Sergey Levine:** It’s a bit of both. Let me try to think of a concise way to answer this. It comes down to how you represent the world. The problem is that the real world doesn’t present clean abstractions.

If you’re implementing a piece of code, you would have clean abstractions. You would have an API, and every time you make a call to add two numbers together, you’re going to get the sum of those two numbers. You’re not going to randomly get division some of the time. The real world basically never has clean abstractions.

## 7. 撕断的拉环与运动控制的边界 [29:45](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=1785s)

**Sergey Levine：** 我可以给你举个例子，这是我们评测 π1 时碰到的真事。我们有一个做饭任务，评测集里有一种食材是那种上面封着一层塑料膜的蘑菇塑料盒，你得把膜撕开。我真的讨厌死这种包装了，因为那个小拉环总是会撕断，然后你得在那里抠半天。

这就是一个很好的例子，说明底层物理行为和高层规划绑得有多深。你可以说：“好吧，也许我该做的就是捏住那个小塑料拉环往后拉。”行，没问题。但有时候拉了管用，有时候不管用，有时候拉环直接断了，你就得换个办法；有时候它一开始就没有拉环，你得去抠别的地方；有时候你还得下决心：“嘿，这招不行，我拿把刀划开吧。”

问题在于，这些决策和底层行为之间是极度交织的。如果是我在干这件事，我不可能只看一眼就说：“哦，我得去拿刀了。”我会先上手摆弄一下。而且另一点是，我几乎不用刻意去想，那些物理表征直接就浮现在脑海里了。

要描述这些东西总是非常难，而它之所以难描述，和它之所以难实现是同一个原因：我们以非常物理化的方式表征世界，因为它对我们来说太直觉了。正因为太直觉，我们反而没法用语言解释出来。

事实上，情况甚至是反过来的。我们会用物理类比来帮助自己凭直觉理解复杂的抽象概念，因为物理经验对我们实在太自然了。我们会说：“嘿，那家公司很有冲劲（momentum）”，或者“那个人在研究里撞墙了”。你要是纯按逻辑去琢磨，这些说法其实很怪异，但我们完全能秒懂，因为我们天生就习惯那样思考。

**Sergey Levine:** One example I can give you, this is a real thing that we encountered when we were evaluating π1. We have this cooking task, and one of the ingredients that we have in our evaluation set is this plastic container with mushrooms with a plastic piece of film on top, and you have to peel it back. I really hate these things because the little tab always breaks off, and then you have to fumble with it for a while.

This is a nice example of a case where the low-level physical behaviors tie very deeply to high-level planning. You could say, “Okay, maybe what I should do is I should just grasp this little plastic tab and pull on it.” Okay, fine. Maybe sometimes you pull on it and it works. Sometimes it doesn’t work. Sometimes the little tab breaks off, and you have to do something different. Sometimes it’s not there to begin with, and you have to fumble with some other piece. And sometimes you have to decide, “Hey, this isn’t working. Let me get a knife and slice it open.”

The problem is that those decisions are very intimately tied to the low-level behaviors. If I was doing this, I can’t just look at the thing and say, “Oh, I’m going to have to get the knife.” I play with it a little bit. And the other thing is I hardly have to think about it. The physical representations just come to mind.

It’s always very hard to describe these things for exactly the same reason why it’s hard to implement them, which is we represent the world in these very physical ways because it’s so intuitive to us. Because they’re so intuitive, we can’t explain it in words.

In fact, it actually goes the other way. We use physical analogies to help us intuit complex abstract concepts because the physical stuff is just so natural to us. We’ll say, “Hey, that company has a lot of momentum,” or, “That person hit a wall in their research.” These are bizarre things to say if you think about them logically, but they completely make sense to us because it’s so natural to us to think that way.

## 8. 主动感知教会了我们“旁观”学不到的东西 [31:32](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=1892s)

**Dwarkesh Patel：** 这很有意思，我明白你的点了。这就把我们带回了最开始的问题：基础模型实验室会不会直接把软件这一块拼图给吞了？

我理解你的意思——如果让 Astra 去控制一台机器人，可能就像我想打开这个柜子，然后去指挥我的连体双胞胎去拉门，我自己再思考“柜门开好了没有”。要是整个过程是一体化的，肯定更好。

不知道你怎么看前几天刚出来的 Skydive 这种东西？那是 OpenAI 的原生 computer use 智能体，他们好像说频率达到了 5 赫兹，能在电脑上以极快的速度执行动作。

我们不知道它是怎么训练的、原理是什么，但它似乎把音频、视频、执行动作、理解电脑上发生的事以及理解你的要求全都交织在了一起，更接近人类一边思考一边操控身体的方式。你觉得这已经接近那种也能适用于机器人的架构了吗？

**Sergey Levine：** 我觉得这类 AI 智能体的感知能力，恰好在各大公司真正开始发力 computer use 的同一时期大幅提升，这绝不是巧合。对我来说，这印证了这样一个观点：理解行动与交互，对于真正的 AI——能够像人一样深层解决问题的 AI——是极其根本的。所以我觉得这是个很好的例证。

我从中得到的启示是，这非常好，而我们需要做的是更进一步：我们需要做出这样的系统，它是通过理解物理世界里的交互来训练的——就是那种我们可以凭直觉完成、未必依赖干净抽象的交互。

但我觉得那里确实有一个很重要的教训：如果你是针对交互、针对行动来训练的，那真的会催生出大量更深层的理解。

关于小猫视觉敏锐度的发育，有一个非常著名的实验。研究人员找来两只幼猫，放进一个装置里：一只小猫可以自己走动、到处看；另一只坐在小篮子里，它能看到第一只小猫看到的一切，但不能自己控制移动。也就是说，一只小猫控制着另一只小猫的视觉体验。

研究人员让它们在里面待了一段时间。因为它们是幼猫，正处于视觉能力发育的关键期。等这段体验结束后，研究人员测试它们的视觉敏锐度，看看视觉系统发育得怎么样。

两只小猫看到的东西一模一样，但只有一只在控制运动。结果他们发现，被动坐篮子那只小猫，发育出来的视觉敏锐度远远不如自己控制运动的那只。

对我来说，这类实验给我的启发是，它提示了为什么人类学习似乎如此高效——为什么一个四岁小孩能发展出比我们能造出来的最好机器人还精密的运动控制。尽管总数据量看起来可能没那么大，但体验的质量极高，因为你在亲自控制自己对世界做的动作，观察它的后果，而且这一切是以物理体验全部的丰富性扑面而来的。

这听起来有点抽象，因为纯粹从语言学习里，我们没见过这种事发生。语言把人类经验蒸馏成了一种非常便于学习的特定形式。但我觉得那只是冰山一角。有一座包含所有潜在认知能力的冰山，露出水面的，是我们能用符号表达出来的那一部分；而水面之下的，全都是我们发现极难用语言表达出来的东西。

**Dwarkesh Patel:** That’s really interesting, and I get your point. This brings us back to the question we started with, which is: will the foundational labs just eat the software part of this puzzle?

I get your point that if you’re thinking about Astra controlling a robot, maybe it’s like me, I’m like, “I want to open this cabinet,” and I go tell my Siamese twin to open the door, and then I do the thinking about, did the cabinet door open properly or not? It would be better if the whole thing was unified.

I wonder how you think about things like Skydive that just came out the other day. This is OpenAI’s native computer use agent, which I think they said is 5 hertz. It’s incredibly rapidly able to take actions on your computer.

We don’t know how it’s trained or how it works, but it seems like it interleaves audio, video, taking actions, understanding what’s happening on the computer, what you’re asking it to do, all at once, in the kind of way which is getting closer to the way humans think and operate their body at the same time. Do you feel like that is coming close to the kind of architecture which would be applicable to robotics as well?

**Sergey Levine:** I think it’s not an accident that the perception capabilities of these kinds of AI agents have increased at around the same time when companies really started focusing on computer use. That’s not an accident at all. To me, this supports the idea that understanding action and interaction is really fundamental to real AI, AI that deeply solves the kind of problems that people can solve. So I think it’s a very nice illustration.

The lesson I would take away from it is that that’s very good, and what we need to do is go to the next level. We need to go to the point where we have systems that are trained by understanding interaction in the physical world, the kind of interaction that we can do intuitively, without necessarily relying on the clean abstractions.

But I think there is a very important lesson there. The really important lesson is that if you train for interaction, for actions, then that really drives a lot of this deeper understanding.

There’s this very well-known experiment on the development of visual acuity in kittens. Some researchers took juvenile cats and put them in this contraption where you have two cats. One of them gets to walk around and look at stuff. The other one is sitting in a little basket so that it sees everything that the first cat sees, but it doesn’t get to actually control the movement. So one of them controls the experiences of the other.

What the researchers did is they let them do their thing for a while. These were juvenile cats, so it was during the critical period when they’re developing their ability to see. Then after they had their little experience, they do a test of visual acuity, to figure out how well their visual system developed.

They’re both seeing the same thing, but one of them is controlling the motions. What they found is that the cat that was passive develops much worse visual acuity than the one that was controlling the movements.

To me, the lesson from this kind of stuff is that it offers a hint as to why people can learn things seemingly very efficiently, why a four-year-old can develop more sophisticated motor control than the best robots we can build. Even though the total amount of data might seem like it’s not as large, the quality of the experience is very high because you’re controlling what you do in the world, observing its consequences, and it’s coming at you with the full richness of the physical experience.

This is kind of an abstract thing because this is not something that we’ve seen happen with learning purely from language. Language distills out human experience into a particular form that’s very convenient for learning. But I think it’s like the tip of the iceberg. There’s the iceberg of all the cognitive abilities you could get, and the part above the water is the part that we can express in these symbolic ways. The part below the water is all the stuff that turns out to be very hard for us to express.

## 9. 为什么自动化任务不同于自动化工作 [36:55](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=2215s)

**Dwarkesh Patel：** 我觉得这场关于机器人的对话，核心分歧点在这里：一方面，如果你迎来了智能爆炸，有了一个能极快学会操控机器人的学习算法，机器人是通过这种方式实现大范围普及的吗？还是说它会更像 AI 在编程、数学和其他知识工作上的进步轨迹——一开始很笨拙、只能干很短时域的活，然后一点点摸索着变强？

我想这只是个开放问题，取决于我们近期会不会迎来某种智能爆炸。

在不发生智能爆炸的世界里，我觉得 AI 在知识工作里的部署和扩散，老实说给了很多关于经济的有趣且事前难以预料的教训。其中之一就是“能完成任务”和“端到端完成整份工作”之间的区别。很惊人的是，现在有像 GDPval 这样的基准测试，而且 AI 在 GDPval 上已经能拿到超过 50% 的分数了。

这类基准测试表面上的承诺是：只要你能拿下这个基准，你就能干所有的工作。但显然不是这么回事。据经济学家所能观察到的，目前的 AI 对白领就业几乎没产生什么影响。

放在机器人的语境里思考这件事也很有意思。也许机器人是不一样的领域，光是可靠地完成单一任务的能力，就足以彻底自动化很多工作。但我想听听你怎么看——我们已经看到这些东西能帮你做表格、做很酷的视频，但我并不会说：“这要取代我的视频剪辑师了”，或者“这要取代会计了”。

**Sergey Levine：** 我不是经济学家，所以不太适合谈经济层面的问题。但从 AI 的角度看，我觉得这里确实有一个值得汲取的教训。

我觉得之所以会这样，是有原因的：越是从一项单独的任务（比如写一段代码）走向一个人可能承担的整份工作，就越难把它装进一个盒子里，越难划清它的边界。

拿我非常熟悉的东西举例：一个专门构建 AI 系统的人。他的工作可能包括写一堆代码、跑一堆实验，但也可能包括去琢磨从哪儿搞数据、去面试招人加入公司，还可能包括很多其他事情。

**Dwarkesh Patel：** 还有来上播客。

**Sergey Levine：** 对，还有来上播客。一旦你把那些边界越扩越大，最终它们就会囊括广阔外部世界里的很大一部分事务，你就很难把它塞进“哦，你只是在写软件”的盒子里。

所以我觉得这也是同一个主题的一部分。那这对机器人意味着什么呢？我先说宏观图景，再说微观图景。

宏观来看，我非常乐观——也许有点盲目乐观——我认为，那些基于具身物理经验（也就是我们人类自己用来学习的那种经验）训练出来的 AI 系统，会更像我们一样看待世界。我觉得这会让我们更接近造出能够复现我们部分灵活性与适应性的 AI 系统。从宏观上讲，我做机器人真正的动力就在于，我觉得这是造出和人类一样灵活的 AI 系统的必经之路。

但微观来看，我觉得没理由认为机器人只能“半独立”行动就没用了。当然，有些场景你就是想把它往那一扔，然后撒手不管；也有些场景它们会和人组队一起干活，在部分监管下运行之类的，这其实是件好事。

在那种环境里，我们不会看到机械人走进工地。我们会看到的是，越来越多、无处不在的自动化作业环绕在我们身边，辅助人类原本就在做的事。我说“哦，一切都会好起来的”，不是在打官腔，而是完全基于你刚才观察到的事实——也就是这件事在其他领域实际是如何展开的。

**Dwarkesh Patel:** Here’s how I see the cruxes in this robotics conversation. There is this one crux of, if you get an intelligence explosion and you have this learning algorithm that can really rapidly learn to do robotics, is that how you get wide diffusion of robotics? Or is it going to be similar to the way in which AIs got better at, say, coding or math or these other knowledge work skills, where they’re really derpy, they’re really short horizon at first, and then they have to get better and better in this fledgling way?

I guess that is just an open question that depends on whether we’re going to get some intelligence explosion soon.

In the world where we don’t, I think the deployment and diffusion of AIs in knowledge work has a lot of interesting and hard-to-anticipate ex ante lessons about the economy, honestly. One of these things is the difference between being able to do tasks and doing jobs end to end. It’s been very striking that you have these benchmarks like GDPval, and you have AIs that are getting more than 50% on GDPval.

The face-value promise of this kind of benchmark is that if you can master this benchmark, then you can do all the jobs. But that’s clearly not the case. As far as economists can tell, there’s been very little impact from current AIs on white-collar employment.

That’s interesting to consider in the context of robotics. Maybe robotics is a different kind of domain, where just this ability to reliably do singular tasks is enough to fully automate many jobs. But I wonder what you think about that, where we’ve seen these things can make you a spreadsheet, and they can make you a cool video. But I’m not like, “This is going to replace my video editor,” or, “This is going to replace an accountant.”

**Sergey Levine:** I’m not an economist, so I’m not very well positioned to talk about the economic part of this. But from an AI standpoint, I think there’s an interesting lesson to be learned from this.

I think there’s a reason why this is the case, and the reason is that the more you go from an individual task, like writing a piece of code, to what will be an entire job that a person might do, the harder it is to put it in a box, the harder it is to delineate its boundaries.

Take something I’m very familiar with, a person working on building AI systems. Their job might involve writing a bunch of code, running a bunch of experiments, but it might also involve going and figuring out where to get data, and it might involve going and interviewing somebody to hire them to join the company, and it might involve many other things.

**Dwarkesh Patel:** Going on a podcast.

**Sergey Levine:** Going on a podcast, that’s right. Once you expand those boundaries enough, eventually they encompass a very large fraction of the kinds of things that you see in the greater, wider world, and it’s hard to put them inside this box of, “Oh, you’re just writing software.”

So I think it is part of that theme. Now, what does that imply for robots? I’ll start with the big picture, and then I’ll talk about the smaller picture.

In terms of the big picture, I am very optimistic, perhaps a little bit irrationally so, that AI systems that are trained on embodied physical experience, the kind of experience that we ourselves use to learn, will see the world more like how we see it. I think that’ll bring us much closer to AI systems that reproduce some of our flexibility and some of our adaptability. In terms of the big picture, the true reason why I work on robotics is because I think that is the way to get AI systems that are as flexible as humans are.

But in terms of the smaller picture, I think there’s no reason to think that robots won’t be useful if they can act in a partially independent way. Certainly, there are some places where you just want to throw them out there and forget about it. There are other cases where they might be working on a team with people. They might be working under partial oversight and things like that, and that’s actually a good thing.

That’s the kind of environment where we won’t see mechanical people walking onto a job site. What we will see is increasingly more and more ubiquitous automated work all around us supporting what people already do. This is not just a politician’s answer to say, “Oh, everything will be okay.” This is actually my answer based on exactly the observations you made about how this has panned out in other domains.

## 10. 如果机器人不是取代工作，而是强化工作呢？ [41:25](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=2485s)

**Dwarkesh Patel：** 还有一件很有意思的事：现在我们有了能干中级软件工程师很多活的 AI——但关键是，干不了全部。然而实际发生的并不是大批会计、律师、软件工程师被裁掉；相反，经济上的影响只是：街角的夫妻小会计事务所还和以前一模一样地干活，而 Jane Street 的每个人现在都在烧一百万美元的 Claude token 之类的。

我觉得这种“强化”（intensification），是迄今为止 AI 在知识工作中部署时一个很反直觉的侧面。我在想，机器人领域里对应的现象会是什么？我们平时对自动化很天真的想象，是一股浪潮慢慢把一个个活人替换成机器人。但在机器人领域，“强化”会长什么样？

**Sergey Levine：** 这是个非常好的问题。我觉得要回答它需要极强的想象力。我没有足够的想象力去准确回答，但可以分享几点想法。

我确实觉得个人电脑是个非常好的类比。在个人电脑出现之前，大家对计算机的理解是：那是个工业设备，有房间那么大，你买来是用它解决某些超级难题的，比如给造宇宙飞船算一堆数。但当个人电脑出现后，你就把它塞得到处都是。你的冰箱里都有一台电脑。你的冰箱可能未必需要电脑，但有它确实更好用一点。

现在想象一下，如果物理世界里的东西也变得那样无处不在。你可以有一条机械臂，它唯一的职责就是待在你的冰箱里，帮你整理存放的食物，除此之外什么都不干。你去杂货店，有机器人帮你打包东西、把东西递给你之类的。不同的活会有不同的机器人，高度异构，但上面跑的都是一个理解物理交互的模型。

我们现在去想象这件事，可能就像六七十年代的人去想象个人电脑一样困难。但如果我们回头看那段历史，也许该汲取的教训是：它不会像科幻片里那样，以“机械人替代普通人”的方式展开；它会以一种无处不在、融入我们四周的方式展开，以至于到了 2050 年，我们还会坐在一起问：“机器人都去哪儿了？”——殊不知我们四面八方全都是机器人。

**Dwarkesh Patel：** 我觉得其中有一部分说得对，但我确实感觉物理世界和知识工作世界的区别在于，数字空间里的爆发并不会产生同样的冲击。如果你写出了一百万倍的代码，因为很多时候卡在物理世界这一关，其实不会发生什么大事。

但如果出现大规模的物理自动化，我觉得你很可能迎来经济生产能力的大爆发——工厂造工厂。如果编程领域正在发生的事也发生在物理世界，劳动力被自动化，而且不仅是建工厂的劳动力，还包括采矿、运输、物流等等一切，先不说这能不能反映在 GDP 里，至少经济的物质产出会急剧膨胀。我总觉得，那种体感会和单纯多出更多知识工作截然不同。

**Sergey Levine：** 我希望如此。但如果说的是日常生活，我换个问法：如果你走到旧金山街头，你会看到很多 Waymo 在跑，看到很多机器人开着车。但你会觉得“拥有一辆车”的体验发生了翻天覆地的变化吗？

**Dwarkesh Patel：** 我不知道啊。Waymo 感觉更像是 70 年代的编译器之类的东西。而我真正想象的，是一群物理世界里的 Claude 智能体：你说“我买了这块地”，一个月后再回来看，上面已经矗立着一栋大豪宅了。

**Sergey Levine：** 我敢肯定，随着时间推移，在大多数人看不见的工业领域会发生巨大的变化。但我怀疑，现实中这些变化更多的会是“以前根本没法做的事现在变得可能了”，而不是“以前正在做的事一模一样，只是把人换成了机器人”。

我觉得这才是我们在技术史上通常看到的规律。技术通常带来的不是一对一替换——这原来是个人，现在是台机器；我们看到的是“能做的事”的边界扩张了，而这种扩张通常反而会创造出更多需要人去做的需求，因为作为人类文明，我们现在能成就的新事情变多了。

**Dwarkesh Patel:** Another interesting thing that’s happened is that we have AIs that can do many parts of what a mid-tier software engineer does, but importantly, not all parts of it. And yet what has happened is not that all the accountants or large amounts of lawyers and large amounts of software engineers have gotten laid off. Instead, the economic impact is just that the mom-and-pop accounting shop works the exact same as it used to before, but now every Jane Streeter is using a million dollars of Claude tokens or something.

This intensification has been, I think, a counterintuitive aspect of how AIs have been deployed in knowledge work so far. I wonder what the analogous thing is for robotics. I think the naive way we think about automation is that there’s this tide that is slowly replacing individual humans with robots. But what does the intensification thing in robotics look like?

**Sergey Levine:** It’s a very good question. I think it takes a great deal of imagination to answer that. I don’t think I have enough imagination to answer it accurately, but just to share a few thoughts about this.

I do think that personal computers are a really nice analogy. Before personal computers were a thing, the way people thought about computing was that it’s an industrial device, it’s the size of a room, you get it and you use it to solve some really difficult problem. You’re going to use it to crunch through a bunch of numbers for building your space rocket or something. But when personal computers became a thing, you just stick them everywhere. You have a computer in your refrigerator. Your refrigerator probably doesn’t need a computer, but it makes it a little bit nicer.

Now imagine that physical stuff becomes that ubiquitous. You could have a robot arm whose sole job is to be in your refrigerator to sort the different foods that you keep there, and no other job at all besides that. You go to the grocery store, and there are robots that’ll pack your groceries and bring things to you and stuff like that. There could be different robots for different jobs, very heterogeneous, but running a model that understands physical interaction.

It’s probably as hard for us to imagine it now as it would’ve been to imagine personal computers in the ’60s and ’70s. But if we look back on that, perhaps the lesson we should take away is that it won’t pan out in the science fiction way of mechanical people replacing normal people. It’ll pan out in this way where it becomes ubiquitous all around us, and we’ll be sitting around in 2050 asking, “Where are all the robots?” when we’re surrounded by robots on all sides.

**Dwarkesh Patel:** I think parts of that seem correct, but I do feel like the difference between the physical world and the knowledge work world is that explosions in digital space just don’t really have the same impact. If you write a million times the amount of code, because you’re bottlenecked on the physical world in many cases, nothing much happens.

Whereas if there is broad physical automation, I think it’s pretty likely that you have an explosion in the productive capacity of the economy, where you have factories building factories. If you have the kind of thing that’s happening in coding happen in the physical world, where labor is automating, including the labor to not just build factories, but to mine and to transport things and do logistics and everything, there’s a question of whether that’ll be reflected in GDP, but at least the physical production of the economy would radically expand. I just feel like that would feel different in a way that just more knowledge work doesn’t feel different.

**Sergey Levine:** I would hope so, but if we’re talking about day-to-day life, let me put it this way. If you go out on the street in San Francisco, you’ll see lots of Waymos driving around. You’ll see a lot of robots controlling cars. But would you say that the experience of having a car has changed drastically?

**Dwarkesh Patel:** I don’t know. The Waymo feels more like a compiler from the ’70s or something. Whereas really the thing I’m imagining is a swarm of Claude agents, but for the physical world. You’re like, “I bought this plot of land,” and then you come back a month later, and there’s a McMansion on it.

**Sergey Levine:** I’m sure over time there will be significant changes to the industrial stuff that most people don’t see. I suspect that in reality those changes will have more to do with things that aren’t being done now actually being possible, less so than things that are being done staying exactly the same but just with humans being replaced by robots.

Which is, I think, what we usually see with tech. What we usually see with tech is not just a one-to-one replacement, this was a person, now it’s a machine. We see an expansion of what can be done, and usually that expansion actually creates more demand for people to do things, because now there are all these other things that we as a human civilization can accomplish.

## 11. 自动化体力劳动是件好事吗？ [46:14](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=2774s)

**Dwarkesh Patel：** 这有点超出纯粹的 AI 讨论了，但我觉得值得提一下。你的说法在某种程度上可能成立，但除非有些任务我们纯粹就是喜欢让人类来做——比如我们想看真人歌剧演员或芭蕾舞者——否则全面的物理自动化确实不同于以往的生产力进步。如果它能干所有你能干的活，我觉得这对作为劳动者的人类来说就是坏消息。

当然，如果有再分配，或者纯粹因为经济增长、你的股票估值大涨，我们也许还是会变富。我觉得很多观众都会有这个问题：把人类的体力劳动自动化，为什么是件好事？

**Sergey Levine：** 我觉得这是个完全合理的问题。

我会这样回答：有很多事情是可以去做、去创造经济生产力、去让生活变得更好的，不管它们是什么。其中一部分是体力上的事，一部分不是，目前真正做出来的只占其中一小部分。提高体力劳动的供给能力，意味着我们作为整体能把更多这样的事做成。所以，你问“为什么是好事”，我最直白的回答就是：因为能做成的事变多了。

当然，随着技术进步，人类所做的事情必然会发生改变，这毫无疑问。而且因为技术进步是不可预测的，我们未必知道它会怎么变，这也是技术有时候让人觉得相当可怕的地方。

但换个角度看，如果我们回顾过去是如何从技术进步中受益的，归根结底，人类总能找到某种办法，让技术进步在整体上成为对我们有益的正和结果。

**Dwarkesh Patel：** 退一步说，我觉得这是一个在逻辑上完全自洽的立场，我自己也持这个立场：自动化物质生产是好事，但它依然会导致大多数人失业。因为和以前的技术不同，这不只是拿走人类工作中的一部分；AGI 的承诺是完成人类能做的一切。

也许某些场合还是会雇人，纯粹因为大家希望身边有活人。但现实地看，如果它连咖啡师干的活、修理工干的活都能干，那确实会导致大量工作岗位永久消失。只不过它创造的财富会极其庞大，如果你生活在一个能够进行再分配的民主社会里，每个人都会过得更好。

我觉得值得坦诚地说出那就是终局状态——它相对于今天可能依然是净改善，毕竟今天很多人不得不去做赚不到什么钱或者自己不喜欢的工作。但至于“到时候会冒出很多新工作”的说法，至少我觉得不太可能会真的发生。

**Sergey Levine：** 这个观点很中肯。我觉得有时候纯从“终局状态”来思考这些问题之所以容易误导人，是因为通往那里的过程可能相当复杂。终局状态可能有各种各样，软件自动化也一样。但正如你前面指出的，我们还没有看到所有软件工程师突然集体失业的世界。与此同时，软件工程这份工作的本质正在剧烈变化，明年、后年会变成什么样谁也不知道。

**Dwarkesh Patel：** 但在那个例子里，我觉得只是因为正如你所说，我们还没有真正把软件工程师的整份工作自动化。我们也许一两年内就会做到。但如果微软真觉得 Claude 能干软件工程师干的所有活，我真的认为那些软件工程师会被裁掉。不会突然冒出什么新活计，让一个 40 岁的 IT 从业者去琢磨怎么干。

**Sergey Levine：** 我的意思是，很难通过想象一个“能力无限的 AI 系统”或某种假想未来能力的终局，去预测未来实际发生的事件脉络。因为现实中往往发生的是，正如你之前观察到的，有些能力变得极强，而另一些进步较慢，于是你就得到了那种锯齿状的能力前沿。

这一切随时间演进的动态过程本身，最终可能对我们极其重要。其中有些变化可能会非常快，有些则更慢。

**Dwarkesh Patel：** 我不想在这个问题上纠缠太久，因为我想问你实际的机器人研究。但我之所以想把这点挑明，是因为我觉得有时候科技行业里的人对这项技术的承诺不够坦诚。它的承诺就是资本替代劳动力；如果有大规模的再分配，或者纯粹是你在股市里的财富暴涨，那就会出现巨大的丰裕。

但我觉得有时候大家遮遮掩掩，说什么“会有很多新工作”。我觉得那其实并不是这项技术真正在承诺的东西。

**Sergey Levine：** 我觉得你的观点很对。但我认为这里面有一个很重要的微妙之处：我们往往得到的不是替换，而是一些新能力。计算机领域无疑就是这样的。

所以我非常认同你的看法。我们确实应该坦诚面对技术替代工作岗位的可能性，那是绝对存在的。但与此同时，我觉得我们不该掉进把 AI 进步简单看作“直接替换”的陷阱，因为 AI 进步会带来新能力。

这并不是一条一维线段，你在上面做此消彼长的权衡——这是人类干的份额，那是机器干的份额。现实中，是你真正做成的事情总量变多了。

**Dwarkesh Patel:** This is getting beyond just a raw AI conversation, but I think it’s worth mentioning. That might be true up to a point, but unless there are tasks which we just like for humans to do for their own sake, like we want a human opera singer or ballerina, full physical automation does mean it is different from previous kinds of productivity improvements. If it can do everything you can do, I think it’s bad news for humans as laborers.

It might still make us wealthy if there’s redistribution or if just the economy grows and your stock market valuation grows. This is a question that I think a lot of people in the audience will have. Why is it good to automate physical human labor?

**Sergey Levine:** I think it’s a totally fair question.

The way I’d answer it is this. There are a lot of things that could be done to create economic productivity, make life better, what have you. Some of those things are physical things, some of them are not, and some fraction of those things are being done now. Increasing the availability of physical work means that we collectively can do more of those things. So my literal answer to your question is, that’s why it’s good, because there are more things that could be done.

Now, I think that it’s inevitable as technology progresses that the things that people do will change. That goes without question. I think it’s also true that because technology progresses unpredictably, we won’t necessarily know how it will change. That’s what makes technology quite scary sometimes.

But on the flip side, if you look at how we’ve benefited from technological advances in the past, in the end, people always found some way to make technological progress be a net positive for us.

**Dwarkesh Patel:** Stepping back, I think it is an intellectually coherent position, and one that I myself hold, which is that automating physical production is good, but it will still result in most people losing their jobs. Because unlike previous technology, this is not just taking a part of what humans do. The promise of AGI is to do everything that humans can do.

There might be certain things where people are hired just because people want people around. But realistically, it really does seem like if you can actually do even the thing that the barista does, even the thing that the mechanic does, it would result in a lot of jobs lost in a way that wouldn’t come back. But it would just result in so much wealth that if you live in a society that is democratic and can do redistribution, everybody would be better off.

I think it’s worth just being honest that that is the end state, which might still be a net improvement over now, where I think a lot of people have to do jobs that either they don’t make that much money from or which they don’t like. But the one where it’s like, “There’ll be these new jobs,” at least I find it less plausible that that will actually happen.

**Sergey Levine:** It’s a valid point. I think part of why it’s sometimes misleading to think about these things purely in terms of the end state is that the journey to get there might be quite complex. There could be all sorts of end states, to the same extent for software automation. But as you pointed out before, we haven’t seen a world where all software engineers suddenly find themselves out of a job. At the same time, the nature of the software engineering work is changing dramatically, and who knows how it’ll change the next year or the year after.

**Dwarkesh Patel:** But in that case, I just think it’s because, as you mentioned, we haven’t actually automated the job of a software engineer. We might get there in a year or two. But if Microsoft really thought that Claude could do everything that software engineers would do, I really do think those software engineers would get fired. There’s not some new thing that a 40-year-old IT person is going to figure out how to do.

**Sergey Levine:** My point is that the actual course of events in the future is very hard to predict from imagining an end state of an infinitely capable AI system, or even an AI system with some hypothetical future capability. Because in reality, what tends to happen is, exactly as you observed before, that some capabilities become really good, whereas others progress more slowly, and you get this jagged frontier with these things.

The dynamics of how all this evolves over time actually might end up mattering a great deal for us. Some of those dynamics might evolve very quickly, some more slowly.

**Dwarkesh Patel:** I don’t want to get hung up on this because I want to ask you about actual robotics research. But the reason I wanted to clarify this is that I think sometimes people in the tech industry are just not being straight up about what the promise of this technology is. It is that capital will substitute for labor. There will be vast amounts of abundance if there’s significant redistribution, or if just your wealth in the stock market grows a bunch.

But I think sometimes people hide the ball and say, “There will be all these new jobs.” And I think that’s not really where the technology is promising.

**Sergey Levine:** I think that’s a valid point. I do think that there’s a subtlety there that is important, which is that oftentimes what we get is not replacement, but we get some new capabilities. That’s certainly what we had with computing.

So I think your point is very valid. I do think that we should be upfront about the potential for technology to displace jobs. That is absolutely a thing. But at the same time, I think we should not fall into the trap of thinking of AI advances as direct replacement, because AI advances lead to new capabilities.

It’s not a one-dimensional line where you trade off, this is the fraction of things that humans do and this is the fraction of things that machines do. In reality, you get more stuff being done.

## 12. 给数据中心布线与在家里干活 [52:08](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=3128s)

**Dwarkesh Patel：** 我同意那种情况也会发生。

但前沿实验室对机器人如此狂热的原因之一，是它们想疯狂铺开吉瓦级的算力，想建造越来越多的数据中心。

这也许就是那种“强化”发生的方式之一：建造或布线一座数据中心需要成千上万的人，其中就包括你们目前模型似乎已经开始显露潜力的一些活，比如接线之类的。建数据中心的劳动力里，很大一部分就是把机柜里的线接好，或者把机柜和机柜连起来。

我觉得大家老有一种印象，认为机器人最有价值的用例是家用机器人之类的。但也许实际情况是，只要能帮你把数据中心提前一周上线，那就值几千万美元甚至更多。去想第一批机器人实际会落在哪些场景里，挺有意思的。

**Sergey Levine：** 确实很有意思。需要记住的一点是，灵活性是决定机器人能干什么的一个非常关键的驱动因素。阻碍机器人做比传统自动化更多事情的，不只是能不能完成某一项特定技能。拿你的数据中心例子来说，不只是它能不能插拔一根线缆，而是它能不能应付那个场景里发生的各种意料之外的状况。

至于家用机器人，有意思的地方在于，在某种意义上它是你需要应付的复杂度光谱上的一个极端。从 AI 的角度看这真的很有意思，因为人类极其擅长处理那种复杂性，而机器通常差得很远。

所以从这个角度讲，它构成了一个极具吸引力的挑战。但更实际地说，我觉得它也是一个很好的理由，说明我们为什么要做通用系统——因为真正卡住机器人去干所有其他活计的，恰恰就是通用性。

**Dwarkesh Patel:** I agree that will happen as well.

But one of the reasons the frontier labs are so gung-ho about robotics is that they want to stamp out gigawatts. They want to build more and more data centers.

This is maybe one of the ways that this intensification happens, where there’s thousands of people that are required to build a data center or to wire it up, including things which I think your current models are starting to show some promise at, wiring things together and stuff. A large fraction of the labor in building a data center is just wiring the rack together or wiring the rack to other racks.

I feel like people have this idea that the highest-value use case of robotics is a household robot or something. But it might just be that if you can save a week in getting a data center up, that’s worth tens of millions of dollars, if not more. It’s interesting to think about the ways in which the first robots will actually be applied.

**Sergey Levine:** It is interesting. One of the things that’s important to keep in mind is that flexibility is a very important determining factor in what the robot can do. What prevents robots from being able to do more things than are done currently with traditional automation is not just the ability to carry out one specific skill. In your data center example, it’s not just their ability to plug or unplug a cable. It’s their ability to deal with all of the unexpected things that happen in those domains.

As far as home robots, the thing that’s interesting about home robots is that in some sense that’s one of the extreme points on the spectrum in terms of the amount of complexity you have to deal with. From an AI standpoint, this is really interesting because humans are remarkably good at dealing with that kind of complexity, and machines generally are much less good at it.

So from that standpoint, this presents a really interesting challenge. But also, more practically, I think it is a very good motivation for why we should work on general-purpose systems, because it’s actually the generality that’s holding back the robots from doing all these other things.

## 13. 我们需要什么样的机器人硬件？ [55:14](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=3314s)

**Dwarkesh Patel：** 如果一两年后我们真能拥有堪比人类遥操作水平的模型，现在的硬件质量和数量处于什么水平？也许你不认为一两年内就会发生。如果你非要给一个中位数年份，我挺好奇你预计什么时候会发生。

**Sergey Levine：** 我觉得我之所以很难回答这个问题，是因为我在怀疑这到底是不是一个合适的衡量指标。如果你有某件事的人类遥操作数据，那它是个相当简单的问题；但如果你没有，它就是个更难的问题。

**Dwarkesh Patel：** 假设你没有，就是完全通用的。如果让你亲自去遥操作一台机器人，你在操控和这个 π5.0 之间，我会觉得没差别。

**Sergey Levine：** 那在这种情况下，你的问题就等价于在问：我们什么时候能造出一台拥有人类全部能力的机器？因为只要机器人本身足够强，你就可以通过遥操作它去干你人生里几乎任何自己能干的事。所以你的问题就等价于在问：我们什么时候能拥有在所有领域都和人类一样强的 AI？

这是个非常宏大的问题。在这点上，我不觉得我的答案会比任何其他人更有信息量。我觉得这些东西进步非常快，但正如我前面提到的，人类能力的深度——尤其是那些很难仿真、很难自动生成数据的领域——实在太深了。

**Dwarkesh Patel：** 这里面有很深刻的东西，我真想试着再挖出来一点。不过也许值得先在硬件上停一秒。你刚才那番回答的措辞，听起来你认为硬件不是瓶颈，毕竟如果你觉得遥操作能实现人类能做的一切的话。

**Sergey Levine：** 我不会说硬件不是瓶颈，但得看你说的“瓶颈”是针对什么。我觉得硬件不是 AI 技术研发的瓶颈。但可以肯定的是，一旦机器人基础模型足够强大，我们一定会想要为特定自动化任务研发更好的硬件。

比如你要搞建筑施工，也许你会想要一台 40 英尺高、能举起 10 吨重物的机器人；如果你要做外科手术，你就会想要一台极小、末端执行器极精细的机器人。

反过来看这个问题，我觉得更像是：AI 的进步会让我们更容易去试验各种各样真正对症下药的硬件形态，而不用再操心该怎么去控制它们。

**Dwarkesh Patel:** What does the hardware quality and quantity look like right now, if we do have models in a year or two which will be comparable to a human teleoperating a robot? Maybe you don’t think this will happen in a year or two. I’m actually just curious about when you expect this to happen, if you had to give a median year.

**Sergey Levine:** I think the reason that it’s hard for me to answer that question is that I wonder if that’s not quite the right metric. If you have data of a human teleoperating a robot for that thing, then it’s a fairly easy problem. But if you don’t, then it’s a harder problem.

**Dwarkesh Patel:** Suppose you don’t. Just fully general. If you personally were teleoperating a robot, I would have no preference between you teleoperating a robot and this π5.0.

**Sergey Levine:** But in that case, that question is equivalent to saying, when will you have a machine that has all the capabilities of a person? Because you can teleoperate a robot, if the robot is sufficiently capable, to do most anything that you could do yourself in your life. So in that case, your question is equivalent to asking, when will we have AI that is as capable as a human in all domains?

That’s a very big question. I don’t think I have a more informed answer for you than anybody else in that respect. I think these things are progressing very quickly, but at the same time, as I mentioned before, the depth of human capability, particularly for the things that are really hard for us to simulate, really hard for us to generate automatically, is quite large.

**Dwarkesh Patel:** There’s something deep there, and I wonder if I could elicit it. But maybe it’s worth just staying on the hardware for one second. The way you phrased your answer there suggests that you think hardware is not the bottleneck, if you think teleoperation gives you everything that humans can do.

**Sergey Levine:** I wouldn’t say that hardware is not the bottleneck, but it depends on what you’re considering it a bottleneck for. I think hardware is not the bottleneck for development of AI technology. But certainly it’ll be the case, once robotic foundation models are capable enough, that we will want to develop better hardware to automate particular things.

Maybe if you’re doing construction, perhaps you want a robot that’s 40 feet tall and can lift objects that weigh 10 tons. And if you’re performing surgery, you want a robot that’s tiny and has really small end effectors.

To turn this question around, I think it’s more like the AI progress will make it easier for us to experiment with all sorts of hardware that actually solves the problem we want to solve without worrying about how it’s going to be controlled.

## 14. 机器人的缩放定律：坐标轴上该画什么？ [57:51](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=3471s)

**Dwarkesh Patel：** 你是机器人模型未来走向的世界级专家，我也很欣赏你在认知上的谦逊，不肯随便拍一个具体年份。但你能不能给我一点类似这样的信息：我们看到类似 GPT-3 那样的缩放定律（scaling law）了吗？就是那种只要按某个配方把规模堆上去，显然就能达到某种困惑度（perplexity）的规律。

显然这里纵轴上画的不是困惑度，但我很好奇，纵轴是什么？横轴又是什么？

**Sergey Levine：** 纵轴的问题我们琢磨了很久。如果你想非常通用地量化机器人的能力，很难想出纵轴上到底该放什么。如果你只是想解决工程技术问题——我需要多少参数？需要多少数据？——那还比较好办。但要量化“能力”，就很难。

想了一阵子之后，我们决定：试着用机器人能够完成的任务时长（task duration）来量化能力。这之所以是个好指标，有一个挺微妙的原因，因为我们真正想量化的是灵活性和通用性——它能不能干很多种活，能不能在当下智能地决定该做什么？

如果设计得当，任务时长之所以能成为一个合理的代理指标，是因为任务时间越长，出岔子的地方就越多。真正有趣的部分恰恰是“出岔子”。你也可以用很无聊的方式把任务拉得无限长，比如让它“把机械臂上下挥动五百万次”，但你不会想测那种东西。

但如果你挑一个真实、包含很多步骤的任务，它之所以能衡量通用性，是因为每一步都有一定概率发生意外。你从中恢复的能力，基本上就量化了你的技能库够不够大、以及有没有常识去调度这些技能。所以我觉得这是个不错的指标。也许以后会有更好的，但目前看来这个挺好用。

当我们把这个指标用到自己模型上时，学到的一件事是：我们的老模型不怎么样——这很合理。但另一件我们看到的事是，我们在今年夏天和过去几个月里对模型做的改进，让它们在这个能力上的提升非常快。

这些进步在很大程度上来自提升了模型“把理解连接到行为”的能力。也就是说，不只是手更灵巧了——虽然确实也更灵巧了——更重要的是，它把常识（看着现场，搞明白哪儿出问题了）真正和动手纠正的能力连了起来。这很有意思，因为在某种程度上，它最接近于那种“从经验中提取表征来帮助理解世界”的想法，特别是帮助把东西落地（grounding）、把知识连接起来。

当然，接下来我们可以问：未来这会怎么继续提升？就目前来看，观察过去几个月模型的变化，我们看到这个指标在飞速上升。很容易一拍脑袋说：“曲线在往右上方走，所以它会以更快的速度往右上方走。”但当然，下一个问题必须是：到底是什么在推动它前进？

我觉得在这里我们有一些猜测，但没有确凿答案。更多数据肯定有帮助，更大的模型规模大概也有帮助。但确切答案还有待揭晓。

**Dwarkesh Patel:** You are the world expert here in what’s going to happen to the robotic models, and I appreciate your epistemic humility in not wanting to give a specific year. But can you give us something on the lines of, are we seeing GPT-3-type scaling laws where it’s clear that some recipe, if scaled up enough, would give a certain perplexity?

Perplexity is obviously not on the Y-axis here, but I’m curious, what is the Y-axis? What’s the X-axis?

**Sergey Levine:** We thought about the Y-axis question quite a bit. It’s very hard to figure out what actually goes on the Y-axis if you want to quantify robot capability in a very general way. It’s easier if you just want to solve the technical problem of figuring out, how many parameters do I need? How much data do you need? That stuff is doable. But if you want to quantify capability, that’s tough.

After we thought about it for a while, we decided, let’s try to quantify capability in terms of the duration of a task that the robot can do. There’s a subtle reason why that’s a good metric, because what we really want to quantify is flexibility and generality. Can it do lots of things, and can it intelligently decide what to do in the moment?

The reason that task duration, if done correctly, is a reasonable proxy for this is that the longer your task is, the more things go wrong. So it’s actually the things going wrong that are the interesting bit. You can make a task arbitrarily long in a boring way. You just say, “Move your arm up and down 5 million times.” You don’t want to do that.

But if you pick a task that is realistic and that has many steps, then the reason that measures generality is each of those steps has some probability of something unexpected happening. Your ability to recover basically quantifies the degree to which you have a large enough repertoire of skills, and also the common sense to deploy that repertoire. So that, I think, is a good metric. There might be a better metric, but that one seems pretty nice so far.

When we apply that metric to our models, one thing that we learned is that our old models are not very good. So that’s reasonable. But the other thing that we saw is that the improvements we had been making to our model over the summer and the last few months actually made them rapidly increase in capability.

Those improvements, to a very large extent, come from improving the model’s ability to connect understanding to behavior. So not just in having much finer dexterity, although it does have finer dexterity too, but specifically in the ability to connect common sense — looking at the scene and figuring out, here’s what’s going wrong — to the ability to actually correct it. That’s interesting because in some ways, this is closest to this idea of extracting representations from your experience that help you understand the world, specifically help you ground things, help you connect knowledge.

Now of course, from there, we can ask the question, how will this improve in the future? Right now, if we actually look at how models have changed in the last few months, we see very rapid improvement on that metric. It’s easy to say, the line is going up and to the right, therefore it’ll go up and to the right faster. But of course, the next thing you want to ask is, what’s going to actually make it progress?

I think this is a place where we have guesses, but I don’t think we have concrete answers. Certainly, more data helps it progress. Probably model size helps it progress as well. But I think that’s to be answered.

## 15. 在训练集之外的任务上测试机器人 [1:01:08](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=3668s)

**Dwarkesh Patel：** 我很好奇，在那些不是演示项目、也不是你们专门训练过的任务上，它们表现得怎么样？你们有那种接电线的视频，或者在厨房里做西葫芦的视频。但如果我把这台带履带的机器人拉到我的录音室里，跟它说：“嘿，非虚构区里混了几本小说，去找出来放到另一个书架上，重新整理一下。”它行不行？

**Sergey Levine：** 我们搭任务时长评测集的方式，其实是合成生成提示词。具体做法是，我们基本上告诉一个 LLM：“嘿，这是现场有的东西，这些是物体，这是场景等等，这有一张照片。给机器人提议各种各样可以做的任务。”

当然，它并不是所有任务都能做成，有很大比例都会失败。但关键在于，这些任务确实是为了覆盖足够广的范围而合成生成的。

事后我们可以量化这些生成的提示词里有多大比例是“新颖的”，也就是没在训练集里出现过的。结果很显而易见：非常短的动作，比如“把杯子拿起来”，训练集里很多都有；但随着任务变长，覆盖率会迅速下降，到了最长的任务，训练集里一个都没有。

**Dwarkesh Patel：** 所以听起来答案是“不行”。

**Sergey Levine：** 我不知道，得测了才知道。肯定有些任务能行，有些不行。这就跟你前面提到的 METR 图表一样：核心思路是量化在多大的任务时长下，有一定比例的任务能够成功。

**Dwarkesh Patel：** 有意思的是，Ege Erdil 来上播客时提到过一点：在知识工作里，METR 曲线极其不对称，或者说非常取决于领域。在数学这种领域，它也许能达到相当于人类干一个世纪的水平；而在当个人助手这种任务上，可能只有五分钟的量级。我想知道机器人领域是不是也类似。

**Sergey Levine：** 这是个非常好的观察。显然，如果我们往评测里塞进“修海底光缆”之类的提示词，成功率大概会是 0%，因为这跟我们做过的任何东西都差得太远了。

我觉得也许更有用、更有建设性的看待方式是：在这个阶段，做这件事的目的其实不是证明我们拥有全世界最强的模型，而是证明我们手上有一套行得通的配方。一旦有了配方，你就可以去应用它。所以如果你想修海底光缆，那大概就得想办法让模型去理解那个领域。

**Dwarkesh Patel:** I am curious how good they are in things which are not demos or the kinds of tasks you’re specifically training them for. You guys have this footage where it’s wiring things together, or it’s in this kitchen and it’s making zucchini. But if I had this in the studio and it was on treads, could I say, “Hey, there’s some fiction books in this non-fiction section. Go find them and put them in the other shelf and reorganize things”?

**Sergey Levine:** The way that we set up the evaluation for the task horizon is we actually generate prompts synthetically. The way that we generate the prompts, we basically told an LLM, “Hey, here’s what you’ve got. These are the objects. This is the scene, et cetera. Here’s a picture of it. Propose a variety of tasks for the robot to do.”

Now, it doesn’t do all of those tasks. There’s a large fraction of those for which it fails. But the point is that those tasks are actually generated synthetically to provide broad coverage.

We can quantify afterwards what fraction of those generated prompts are novel, meaning they’re not present in the training set. There, it’s kind of obvious what happens, which is the really short stuff, like “pick up the cup,” a lot of that is present in training. But as you get longer, rapidly you get to less and less of it, where for the longest tasks, none of them are present in training.

**Dwarkesh Patel:** So it sounds like the answer is no.

**Sergey Levine:** I don’t know. I’d have to test it. There’s certainly some tasks that’ll work and some tasks that will not work. It’s like the METR plot that you mentioned before. The idea is that you quantify what is the duration at which some fraction of tasks succeed.

**Dwarkesh Patel:** It’s interesting because Ege Erdil made this point when he was on the podcast that it’s extremely asymmetric, or it really depends on the domain, the METR graph in knowledge work. For some like mathematics, it’s maybe a century of human-equivalent time, and then for some tasks like being your personal assistant, it might be on the order of five minutes. I wonder if a similar thing is true in robotics.

**Sergey Levine:** That’s a very good point. Certainly, if we added prompts for repairing underwater cables or something, probably it would be 0% because that’s so different from anything that we’ve done.

I think that maybe the useful and constructive way to think about this is, the purpose of that exercise at this stage is not actually to show that we have the best possible model in the world. It’s to show that we have a recipe. Once you have the recipe, then you can apply it. So if you want to do repair of underwater cables, then presumably you need to figure out some way to get the model to understand that domain.

## 16. 上下文学习能取代持续学习吗？ [1:03:48](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=3828s)

**Dwarkesh Patel：** 跳出 Physical Intelligence，甚至跳出机器人，我想把你当作一名强化学习研究者来问这个问题。数字心智最终应该拥有的核心优势之一，似乎是能够从远远超过人类一生所能经历的海量经验中学习。一个人类在 70 年里，只能学习他需要掌握的那些新技能和新领域。

而如果 AI 的数据效率能跟人类一样高，你可以同时部署几百万个 AI，它们在干体力活、在干脑力活、在学习新领域。这样你就能拥有多得多得多的分摊专业知识与技能。

所以作为一名 RL 研究者，我想问你，你怎么思考“从已部署经验中学习”这个问题？它是个真问题吗？

我觉得很多人有这样一种观点：上下文学习（in-context learning）就够了。你以前想的是需要从经验里更新权重，但实际上你真正需要的只是一个元学习算法，它被摊销（amortized）进了这些神经网络权重里，让模型极擅长临场适应。

你其实写过一篇很有名的论文，讲怎么打造一个极擅长元学习的模型，而我们现在用上下文学习做到的不就是这个吗？每当有新用户用它来操作电脑或写新程序，AI 都能根据反馈极快地迭代、理解发生的事并制定计划。

在算法层面，我想知道你觉得解决这个问题会不会带来 AI 能力的又一次阶跃？还是说这种思考方式其实不对，因为问题已经被解决了？

**Sergey Levine：** 我觉得从长远来看，如果你想让持续学习真正跑通，权重更新依然非常重要。因为你通过持续学习真正想做的，是学会新东西、获得新知识；而当你获得新知识时，你还应该把它和你之前学过的所有东西连接起来。你也许会学到某个新东西，让你以全新的视角重新看待过去学过的东西。

但我觉得其实这两者都非常有用。如果你能本质上靠“短期记忆”——也就是上下文学习——非常快地适应，你就能更迅速地探索新领域。如果你犯了个错——在运动控制里这种事天天发生——你希望下一次换种做法。能够那样快速地调整，靠的就是追踪上下文；但反复咀嚼那段经验、用一种能和过去所学全部融会贯通的方式重构概念，就应该靠权重更新。

我觉得这两样东西你其实都需要。我来说个乐观的视角：从长远看，如果我们能造出持续自我改进的 AI，它应该能去发现新事物、探索世界、发现人类从未发现过的东西。很难想象它权重里需要的一切东西，全都是我们今天就已经知道的。所以我认为这种“从持续经验中更新权重”的能力一定会很重要。

我觉得这有很多种实现方式。再说一次，我是做强化学习的，我习惯透过强化学习的棱镜看世界。但我不觉得某个特定算法是被写死在石头上的。关键在于模型应该变强，整个模型。

**Dwarkesh Patel:** Stepping back from Physical Intelligence and even robotics, I want to ask you this question as an RL researcher. It seems like one of the key advantages that digital minds should have eventually is the ability to learn from vastly more experience than a human can experience over their lifetime. A human learns over the course of 70 years whatever new skills and domains they might need to master.

Whereas with AIs that are as data efficient as humans, you could have millions of deployed AIs that are doing physical work, that are doing cognitive work, that are learning new domains. So you could just have way, way more amortized expertise and skill.

So as an RL researcher, I want to ask you, how are you thinking about this problem of learning from deployed experience? Is it a real problem?

I think a lot of people have this perspective that in-context learning is enough. You were thinking at a level of needing weight updates from experience, but what you really needed was just a meta-learning algorithm that is amortized in the form of these neural network weights that is really good at adapting.

You actually had this famous paper about building a model that is really good at meta-learning, and that’s what we’ve done with in-context learning. Whenever some new user is using this to do something on their computer or build a new program, the AI can really rapidly iterate on feedback and understand what’s happening and make plans.

At the level of algorithms, I wonder if you think you see another step change in AI capabilities from this problem being solved, or does it feel like that’s actually the wrong way to think about it because it’s already solved?

**Sergey Levine:** I think in the long run, weight updates are actually really important if you want continual learning to really work, because what you would like to do via continual learning is learn new things, gain new knowledge. And when you gain new knowledge, you should also be connecting it to all the things you’ve learned before. You might learn something that allows you to see something from the past in a new way.

But I think that actually both of those things are very useful, because if you can adapt very quickly with essentially short-term memory, which is what in-context learning is, then you can much more quickly explore some new domain. If you make a mistake — certainly in motor control this happens all the time — you’d like to do it differently the next time. Being able to change very quickly like that is going to come from keeping track of context. But ruminating on that experience and reconceptualizing in a way that connects to everything else you’ve learned so far should come from weight updates.

I think you actually do need both of those things. Here’s the optimistic view of this. In the long run, if we can get AI that improves continually, it should be able to find things, explore the world, discover things that people never discovered. It’s kind of crazy to imagine that everything that it will need in its weights is stuff that we know today. So I think that this ability to do weight updates from continual experience will be important.

I think there are many ways it could be set up. Again, I’m a reinforcement learning researcher. I tend to view the world through the lens of reinforcement learning. But I don’t think the particular algorithm is the thing that’s set in stone. I think the key is the model should get better, the whole model.

## 17. 为什么强化学习在代码里比在物理世界里更容易 [1:07:11](https://www.youtube.com/watch?v=ZEheHVY89Iw&t=4031s)

**Dwarkesh Patel：** 作为一个做了 10 到 15 年强化学习研究的人——对观众补充一句，如果你们不知道，过去十年里让深度强化学习跑通的一些奠基性工作就是他做的。

现在我们看到大语言模型也许把大部分算力都砸在了强化学习上，这让它们能做各种不可思议的数学，也彻底改变了软件工程。看起来这种训练方式，就是那个非常基础的强化学习的某种变体加改良——“嘿，做对了就多给点奖励，做错了就少给点奖励”。

这让你感到意外吗？如果我坐时光机回到 2016 年，告诉当年的 Sergey：“我们就是这样让 RL 在 LLM 上跑通的”，那会是你预料中的结果吗？你怎么看事情一路走到今天？

**Sergey Levine：** 我觉得总体上挺说得通的。我不太记得 10 年前自己预期的是什么了，但它之所以说得通，是因为策略梯度（policy gradient）方法基本上就是在大型模型上实现梯度上升或梯度下降最纯粹的方式。

对于任何 RL 方法，你基本上需要两部分：一个模型（环境模型），以及一种优化这个模型的方法。今天 LLM 上的 RL 之所以这么干，是我们用策略梯度去优化，而那个模型通常是由人手工构造出来，或者从现有的人类设计模块里合成出来的。这很合理，因为模型是你自己搭的，你知道它是个好模型；而优化算法就是直截了当的梯度上升，你也知道它一定管用。

真正变难的地方，是你没法手工构造那个模型的时候。再回到我们前面的讨论，我觉得那正是你开始看到各种缺口的地方。所以我想说，那套配方能管用完全合情合理，而那套配方的效用高度依赖于你手上有没有那个模型。说清楚一点，这里的“模型”指的就是你的编程环境之类的东西。

**Dwarkesh Patel：** 也许是最后一个问题了。过去 10 年里最让你感到意外的是什么？

**Sergey Levine：** 我觉得令我感到意外的事情之一，是编程智能体最后演进出来的样子——无论是它们擅长什么，还是不擅长什么。事后诸葛亮很容易说：“嘿，这挺明显的。”但对我来说，它确实挺意外的。

一方面，编程智能体非常擅长推演自己动作的部分后果。作为一个程序员，我自己光盯着刚写好的代码，很难凭空想象：“好吧，这玩意到底能不能跑起来。”但编程智能体似乎非常擅长这个，也很擅长跑冒烟测试之类的。

但与此同时，对你刚才说的那点我其实也挺意外的：居然还没有出现更多自动化，在“编程智能体自己能干的事”和“需要人类一勺一勺喂它的事”之间，划出了一条诡异而模糊的线。回头去事后解释当然很容易，“哦，这就是它为什么会这样”。但这真的很有意思，我觉得里面藏着关于“什么对 AI 是简单问题、什么对 AI 是难题”的某种本质。

**Dwarkesh Patel：** Sergey，非常感谢你来做客播客。

**Sergey Levine：** 谢谢。

**Dwarkesh Patel:** As somebody who has been doing RL research for 10, 15 years — for the audience, if they don’t know, you did some of the foundational work in getting deep reinforcement learning to work in the last decade.

Now we have LLMs where maybe the majority of their compute is in reinforcement learning, and that’s getting them to do all this crazy mathematics. They’ve now transformed software engineering. It seems like the way that this training happens is some derivative of this very basic reinforcement learning of, “Hey, if you did the thing correctly, you get more reward, and if you did it wrong, you get less reward,” with modifications.

Is that surprising to you? If I went back to 2016 Sergey and I told him, “This is how we got RL to work on LLMs,” is that what you would have expected? What is your sense on how things have shaken out?

**Sergey Levine:** I think it generally makes sense. I don’t quite remember what I expected 10 years ago, but the reason that it makes sense is that policy gradient methods are basically the purest way to instantiate gradient ascent or gradient descent for large models.

For any RL method, you basically need two parts. You need a model, and you need a way to optimize that model. The way that RL for LLMs works today is that we use policy gradient methods to optimize the model, and the model is generally constructed by hand or synthesized from existing human-designed parts. That makes sense because then you know that your model is a good model because you built it. And then you know that the algorithm is going to work because it’s just a straight-up gradient ascent method.

The part where that becomes difficult is when you can’t construct the model. Again, to our earlier discussion, I think that’s exactly where you start seeing all the gaps. So what I would say is it makes total sense that that recipe works, and I think that the utility of that recipe is very dependent on having that model. The model in this case, just to be clear, means your coding environment or whatever.

**Dwarkesh Patel:** Maybe final question. What has been the biggest surprise over the last 10 years?

**Sergey Levine:** I think one of the things that has been surprising to me is the way the coding agents have panned out, both in terms of what they’re good at and what they’re less good at. In hindsight it’s easy to say, “Hey, it’s kind of obvious.” But to me, it was actually surprising.

On the one hand, coding agents are really good at figuring out some consequences of their actions. It’s very hard for me as a computer programmer to look at code I’ve written and just imagine, “Okay, this is going to run or this is not going to run.” Whereas coding agents seem to be very good at it, and they’re also very good at running the smoke test and so on.

But at the same time, I am actually kind of surprised by what you said before, that there hasn’t been more automation, that there’s this weird fuzzy line between what a coding agent can do and what a person needs to spoon-feed it. It is easy to go back and rationalize, “Yeah, this is why it’s happening this way.” But it is interesting, and I think there’s something there about what’s an easy problem for AI and what’s a hard problem for AI.

**Dwarkesh Patel:** Sergey, thanks so much for coming on the podcast.

**Sergey Levine:** Thank you.
