# 斯科特·托林斯基：用 AI 写代码更高效了，我却从没这么累过 ("I'm more productive, but I've never felt so tired." — Scott Tolinski, @syntaxfm)

- Speaker: Scott Tolinski · Syntax
- Source: [AI Engineer · YouTube](https://www.youtube.com/watch?v=6zJIyE-Wy_8)
- Published: 2026-11-29
- Added: 2026-12-20
- Duration: 26:53
- Category: AI & Agents, 工程与效率, 心理与成长
- Tags: ai-agents, engineering, mental-health, productivity

## AI 导览

AI 把编程产能推高之后，不确定的回报机制、隐性交付通胀与多智能体并发切换正把开发者拖进新型倦怠——要避免「效率更高却前所未有地疲惫」，必须靠硬边界夺回注意力与离线休息。

**作者背景与立场**：Scott Tolinski 是知名 Web 开发播客 Syntax 的联合主持人，同时任职于开发监控平台 Sentry。他在开场便明确说明自己并非心理健康专业人士，整场分享建立在他本人脑震荡康复后重度使用编程 Agent 的亲身经历，以及播客社区大量开发者的真实反馈之上。这种一线从业者的坦诚自述极具共情力，能敏锐捕捉高强度人机协作下的新型倦怠，但也带有个人体质与高频内容/开发节奏的特殊性，不宜直接等同于临床心理结论。

- **超 3,500 名开发者的真实压力画像**：Syntax 问卷（图表基于 3,593 份有效样本）显示，**52%** 经常过了收工时间仍在发提示，**71%** 因工具产能提升而感到「理应交付更多」，**57%** 觉得编程乐趣或心流减少，**63%** 自评编程技能正在退步。
- **「拉老虎机」机制与多 Agent 并发引发决策疲劳**：结果时好时坏的变率奖励（variable rewards）让人总想「再试一条提示就能收尾」，不断挤占午饭与睡眠；同时开 4 个以上 Agent（如每个各抛 20 个澄清问题）会制造剧烈的上下文切换与决策疲劳，即便手写代码都让人产生「在偷公司时间」的愧疚感。
- **理性看待「技能退化」：有些遗忘是范式迁移的常态**：如同前端开发者早已忘掉 IE5 兼容、清除浮动与 Angular 1，不再手写旧套路未必等于丧失问题解决能力；工作模式正从「按蓝图从地基往上搭」转向「对着模型给的整块材料往下凿」，挫败感源于习惯尚未重建，但也有资深管理者借 AI 重拾了动手创造的火花。
- **自律没有一键开关，必须建立物理与流程边界**：少开并行线程、一次盯好一个智能体能显著降低焦虑；用看得见摸得着的线下活动（陶艺、徒步）把人拉离屏幕，且绝不在看球或休息时把手机变成查看 Agent 进度的「第二个工位」。

阅读提示：第 4–11 节用大样本数据与一线引语精准命名了「AI 疲劳」的四种成因，第 14–18 节则提供了跳出情绪内耗、重建工作与生活边界的务实解药。

_由 Gemini Neon (High) 生成_

## 1. 编程变快了，身体却先发出警报 [0:00](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=0s)

我是 Syntax 的联合主持人 Scott Tolinski，也在 Sentry 工作。我们每周聊 Web 开发和编程，收到成千上万条评论。今天要谈心理健康。我不是这方面的专业人士，只想讲讲自己的经历，以及开发者在评论里说了、平时却很少公开谈的事。

将近两年前，我遭遇严重脑震荡，有段时间每晚只能睡两小时，全身肌肉频繁抽动。好不容易恢复，Opus 4.5 这代模型又让我第一次觉得，生成的代码开始值得信任了。我兴奋地不停发提示，随后发现，失眠和肌肉抽动这些老症状又冒了出来。

I’m Scott Tolinski, co-host of Syntax and an executive producer at Sentry. Our weekly coverage of web development and programming brings in thousands of comments. I’m not a mental health professional. I want to share my own experience and some things developers tell us that rarely get discussed in public.

Nearly two years ago I had a severe concussion. At one point I was sleeping two hours a night and experiencing constant muscle twitches. Just as I was recovering, models like Opus 4.5 made me feel I could finally trust more of the code they produced. I was excited about the possibilities and started prompting a lot. Then the insomnia and twitching began creeping back.

## 2. 赶在模型下线前用光额度，代价可能有多大？ [2:57](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=177s)

后来我读到 Rob Hallam 的帖子。他说，听说 Fable 要下线，自己想趁最后的机会把 token 用完，熬了一整夜，最后因压力过大进了医院。

不少人在转发时拿这件事开玩笑。我第一反应也有些怀疑。可一想到自己承受压力和焦虑时出现的身体症状，我就能理解他了。

Then I saw a post from Rob Hallam. He said he’d stayed up all night trying to use his tokens before Fable went away. He pushed himself to exhaustion and ended up in the hospital with what he described as stress.

A lot of the replies and quote posts made fun of him. My first reaction was disbelief, too. Then I thought about the physical symptoms I had experienced under stress and anxiety. His story made much more sense to me.

## 3. 五道题之外，一千多人还写下了自己的经历 [4:03](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=243s)

我们在 Syntax 做了一份五题问卷，问开发者用 AI 编程时的心理感受。投影片上的图表以 3,593 份答卷为基础。到我演讲时，参与者已经超过 4,000 人。

我自己填问卷几乎从来不写“其他想法”，这次却有一千多人专门留下文字。接下来穿插的引语都来自这些回答。许多人一直有这些感受，只是找不到地方说。

At Syntax we asked developers five short questions about their mental health while coding with AI. The charts show 3,593 responses. By the time of this talk, more than 4,000 people had participated.

I almost never fill in the “other thoughts” field on a survey. Here, more than a thousand people did. The quotes throughout the talk come from those answers. People had been feeling these things without much opportunity to talk about them.

## 4. 52% 的受访者经常过了收工时间还在发提示 [4:30](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=270s)

我们问：“你是不是过了原定的结束时间，还在给模型发提示？”从“从不”到“每天”分五档，1,867 人选择了第四档或第五档，占 52%。原定五点收工，一晃到了五点一刻，又到了五点半。

我自己也常这样。晚上九十点，看到结果不对，心想再试一次就好。我会掏出手机继续发，甚至故意不把笔记本合严。

We asked how often people kept prompting past the time they meant to stop. On a five-point scale from never to daily, 1,867 people picked four or five. That’s 52%. You mean to finish at five and suddenly it’s 5:15, then 5:30.

I’ve done it at nine or ten at night. The result isn’t right, so I tell myself I’ll try just once more. I’ll pull out my phone or leave my laptop cracked open.

## 5. 午饭提醒也会被忽略，深夜工作还会挤占睡眠 [5:07](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=307s)

一位受访者说，几个月前就让 AI 提醒自己停下来吃午饭和晚饭，结果弹窗照样被忽略。设置了提醒，并不意味着人真的会停手。

我们也问了睡眠变化。许多说自己难以停下的人，同样报告了睡眠困难。我自己深夜一头扎进编程会话后，要么很难入睡，要么睡得很差。对一个还在脑震荡恢复期的人来说，这尤其难熬。

One respondent had asked AI months earlier to signal when it was time for lunch and dinner. They still ignored the pop-ups. Setting a reminder didn’t mean they actually stopped.

We also asked about changes in sleep. Many people who reported trouble stopping also reported difficulty sleeping. After a deep late-night session I’d either struggle to fall asleep or sleep poorly. During concussion recovery that was particularly rough.

## 6. 像拿注意力买彩票：下一次也许就对了 [6:09](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=369s)

有人形容：“好像在用时间和注意力买彩票，可做东西实在太好玩了。”问卷里频繁出现赌博的比喻。模型或工作流程还不够稳定时，每一次尝试的回报都不确定，像在游戏里开箱。

这次内边距错了，下次把别处弄坏了，再下次却擅自换了布局。你总觉得再给一条提示就能收尾。模型进步、用法熟练后，情况也许会改善，但这种不确定的奖励已经让不少人熬过了该睡觉的时间。

One person described buying lottery tickets with their time and attention, then added how much fun it was to build things. Gambling came up a lot. Before your process is dialed in, the payoff can feel variable, like opening a loot box in a game.

One attempt gets the padding wrong. The next breaks something else. Then the model invents a layout you never approved. Maybe the next prompt will fix it. Better models and more practice may change that, but the pull of another try is already keeping people up past bedtime.

## 7. 工具能做得更多，怎么就变成了人应该做得更多？ [7:30](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=450s)

因为 AI 让更多产出成为可能，你是否觉得自己就应该交付更多？3,593 人中有 2,535 人选择了频率最高的两档，约占 71%；只有 195 人选择“从不”。

压力可能来自股东、老板和同事，也可能来自社交媒体。看着别人不断晒出惊人的成果，你很容易觉得自己一刻都不能停，得不断用掉更多 token 才不会掉队。

How often do you feel you should produce more simply because AI makes it possible? Of 3,593 respondents, 2,535 chose one of the two highest frequency ratings, about 71%. Only 195 chose “never.”

Pressure can come from shareholders, managers, teammates or people posting extraordinary projects online. It’s easy to feel you have to keep pushing and spending tokens just to avoid being left behind.

## 8. 从每周一两项任务，到每天一次大交付 [8:04](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=484s)

一位受访者说，以前一周完成一两项大任务就可以，现在公司希望每天都有一项重要交付，产出没有提高的人还会受到惩罚。

另一位说，手写代码已经像在偷公司的时间，真正休息更是近乎违规。我不觉得手写代码算休息，却很理解那种不敢休息的感觉。过去我就很难离开桌子去吃午饭，现在又有了一个理由：边吃边发提示就好了。

One respondent said that finishing one or two substantial tasks in a week used to be fine. Now the company expects a major delivery every day and penalizes people whose productivity hasn’t risen.

Another said writing code by hand felt like taking a break on company time, and an actual break felt almost illegal. Handwriting code doesn’t feel restful to me, but I understand the guilt about stepping away. I already had trouble leaving my desk for lunch. Now I can tell myself I might as well keep prompting while I eat.

## 9. 同时开四个以上的智能体，注意力往哪儿放？ [9:15](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=555s)

调查问的是通常同时运行多少个编程智能体。1,109 人开一个，1,144 人开两个，771 人开三个，255 人开四个，还有 314 人开五个或更多。也就是说，多数人同时用一两个，四个及以上的有 569 人。

做问卷已经是大约半年前的事了，今天的分布也许会不同。我刚切到自己的工作区，那里就开着大约五个。麻烦在于，每个窗口都可能把注意力从另一个窗口拉走。

We asked how many coding agents people typically run at once. The counts were 1,109 for one, 1,144 for two, 771 for three, 255 for four and 314 for five or more. Most ran one or two. A total of 569 ran at least four.

I put the survey together about six months ago, so the distribution may have changed. I just switched to my own workspace and found about five agents there. Each one can pull my attention away from another.

## 10. 五个智能体各问二十个问题，决策也会累 [10:00](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=600s)

`grill-me` 这类技能很有用：它不断追问，直到你和智能体对任务的理解一致。可是五个智能体各问二十个问题呢？一天里反复做这么多决定，人很快就会感到决策疲劳（decision fatigue）。

一位开发者说：“我觉得自己效率更高了，却从没这么累过。”我以前也会为一个 bug 忙到很晚，现在更难抽身。问卷里，常开四个以上智能体的人也报告了停不下来的困扰。Redux 维护者 Mark Erikson 形容得很贴切：能开一个就能开两个，两个变四个，四个变八个，仿佛没有上限。

A skill like `grill-me` is great for getting you and your agent on the same page by asking questions. But what happens when five agents each ask twenty questions? Making that many decisions all day can leave you with decision fatigue.

One developer put it this way: “I feel like I’m more productive, but I’ve never felt so tired.” I used to stay late chasing bugs, too, but pulling away feels harder now. People running four or more agents also reported trouble stopping. Redux maintainer Mark Erikson captured the temptation: if I can run one, I can run two, then four, then eight. Why stop there?

## 11. 57% 的人觉得编程乐趣或心流减少了 [11:47](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=707s)

和使用 AI 之前相比，编程带来的乐趣或心流有何变化？图里有 924 人选“少得多”，1,136 人选相邻的第二档，合计 2,060 人，约占 57%。另有 659 人觉得没变化，874 人觉得更多了。

许多工程师正在重新理解自己的工作。过去的满足感来自亲手敲下代码、知道每一部分怎样运转，或用熟悉的方式解决问题。如今要放下其中一些习惯，难免会有失落感。

How does the enjoyment or flow you get from coding compare with the days before AI? The chart shows 924 respondents choosing “much less” and 1,136 choosing the next category. Together that’s 2,060 people, or about 57%. Another 659 reported no change and 874 reported more enjoyment.

Many engineers are renegotiating what their work means. Writing code by hand, understanding every part of it and solving problems in familiar ways used to be sources of satisfaction. Giving some of that up can feel like a loss.

## 12. 有人失去了热情，有人终于又能动手了 [12:32](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=752s)

一位受访者说，热情已经耗光，现在写代码只是为了挣钱，能干多久算多久。我听起来觉得很像倦怠。另一位说，AI 对自己不只是加速器，更是点燃兴趣的火花。以前压根不会考虑的项目，现在敢试了。比如我自己，以前就不会想用 Three.js 做这套三维幻灯片。

还有人升到资深职位或管理岗，日常事务挤掉了整块编程时间。如今能借助 AI，把过去积累的编程本领重新用起来。对他们来说，久违的乐趣回来了。

One respondent had lost the spark and was coding only for the money, for as long as they could keep going. That sounds like burnout to me. Another said AI wasn’t merely an accelerant; it was the spark. It opened up projects they would never have considered. I wouldn’t have thought to build this 3D slide deck in Three.js before AI, for example.

Others had moved into senior or management roles and lost the uninterrupted time they needed to code. With AI they could put their old programming skills back to work. For them, building things was fun again.

## 13. 63% 自评技能在退步，问卷测的是感受 [13:37](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=817s)

我们请大家评价自己的编程技能是在进步、保持稳定，还是退步。3,593 人中，1,366 人选了第四档，913 人选了代表退步最明显的第五档，合计 2,279 人，约占 63%。选正中间“稳定”的有 869 人，选最靠近“进步”一端的第一档有 120 人。

这是自我评价。我自己也有这种感觉：以前我对许多前端细节特别在意，现在有些已经说不上来了。

We asked people to rate whether their coding skills were sharpening, holding steady or diminishing. Of 3,593 respondents, 1,366 chose four and 913 chose five, the strongest rating for decline. That adds up to 2,279, or about 63%. The midpoint, “steady,” drew 869 responses, while 120 chose the strongest rating for improvement.

These are self-assessments. I share that feeling. There are details of front-end development I once cared deeply about that I’d struggle to recall today.

## 14. 忘了旧技巧，和失去解决问题的能力是一回事吗？ [14:13](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=853s)

我用神经可塑性（neuroplasticity）来理解这种感受：一条解决问题的路径越常用，就越熟悉；不再练习的技能，调用起来也可能变难。屏幕上的粒子动画只是比喻，并非大脑结构的准确模型。

一开始，我很舍不得那些花了好久才摸索出来的 Svelte 或 React 组件写法。后来想想，我曾经熟悉好几种 CSS 清除浮动的办法，会用透明 GIF、jQuery 技巧，还要让网站兼容 IE 5。如今连 Angular 1 组件也写不出了。这些遗忘早在 AI 出现前就发生了。工作变了，我们也会练出新的本领。

One way I think about this is neuroplasticity. A route to an answer becomes familiar with repeated use, while a skill you no longer practice can get harder to access. The particle animation is a metaphor, not an accurate model of a brain.

I used to feel bad about losing the particular ways I’d learned to structure Svelte or React components. Then I remembered all the CSS clearfix techniques, transparent GIFs and jQuery tricks I once knew. I built sites for IE 5. I couldn’t write an Angular 1 component today. AI didn’t cause that forgetting. As work changes, we practice new skills too.

## 15. 等“拉老虎机”的兴奋过去，重新学一套工作习惯 [16:51](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=1011s)

Syntax 的受众里，有人拥护 AI，也有人反对。但这份问卷给许多疲惫的人提供了一个难得的倾诉机会。要怎么调整？我听到一条很有意思的回答：“现在已经没有拉老虎机的快感了，它就是个工具。”

过去我喜欢从地基开始，按自己设计的结构一层层往上搭。现在常常是模型先给我一整块材料，我再往下凿，凿掉不该掉的还得补回去。这个转变让我很挫败。适应这种工作，需要建立新的习惯，还得坚持下去。

The Syntax audience includes people who love AI and people who oppose it. The survey gave a lot of worn-out developers a rare place to say how hard things felt. What can we do? One response stuck with me: the thrill of the slot machine was gone. Now it was just a tool.

I used to build from the foundation up, following a structure I’d planned. Now I often start with a solid block and chisel away at it, sometimes sticking a piece back on when it falls off. That change frustrates me. It takes new habits, and the hard part is sticking with them.

## 16. 省下来的时间，能不能留给工作以外的事？ [18:17](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=1097s)

一位受访者说，自己的工时减半、产出变成四倍，心理状态好多了，还有时间发展爱好。这是个人经历。公司如果把节省的时间立刻换算成更多任务，别人就未必能这样安排。

我采访微软的 Sarah Bird 博士时，她说自己眼下最愿意花时间钻研的是日本陶艺。其他人也提到陶艺课和徒步。过去我觉得这些活动有当然好，没有也行。现在我越来越觉得，做些看得见、摸得着的事，才能把人从工作里拉回来。

One respondent said they had halved their hours, quadrupled their output, felt much better mentally and had time for hobbies. That’s one person’s experience. It may not be an option if your employer immediately fills the time you save with more work.

When I interviewed Dr. Sarah Bird at Microsoft, she told me she was investing her time in Japanese pottery. Others mentioned pottery classes or hiking. I used to think of those tangible, grounding experiences as nice extras. Increasingly, they feel necessary.

## 17. 少开几条线，离开屏幕才算真正休息 [19:32](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=1172s)

有位开发者说，自己只看一个智能体工作，不趁机并行做另一件事，心里就安静多了。我也有同感。昨天在飞机上冒出一个好点子，本来只想试一下，转眼又开了好几个智能体。

有人建议：“出去走走。”我理解的重点是离开屏幕，同时也远离那些随时待答的问题、来回切换的上下文和催人的进度。脑震荡之后，压力过大时，我的身体会发出警报。要是出了门还一直盯着手机发提示，对我来说就已经过了界。

One developer felt calmer simply watching an agent work instead of starting another task in parallel. That rings true for me. Yesterday on a flight I had one idea I wanted to explore. Before long I had several more agents going.

Someone advised getting outside. For me the point is to get away from screens and from the questions, context switches and progress updates demanding my attention. Since my concussion, physical symptoms have become a personal warning sign of stress. If I’m still staring at my phone and prompting outside, I’ve gone past my limit.

## 18. 看冰球时，别把手机变成第二个工位 [21:25](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=1285s)

一位受访者说，换作一个月前，现在肯定在手机上看 Claude 的进度，这次却选择休息。在工作时间用手机操作智能体没什么问题。可我明明在看冰球，手却伸向手机，想看看任务跑得如何。这是在把休息时间重新变成工作时间。

我考虑过卸载应用，或用家长控制给自己设限，又知道自己很可能绕过去。有人在视频评论里说：“自律一点就行了。”可自律没有一个随手能打开的开关。得想办法让工作和休息有实际的边界。Syntax 的长视频里还有心理学家和一线开发者的访谈。

A respondent said that a month ago they would have been checking Claude’s progress on their phone. This time they were relaxing. Working from a phone during work hours is fine. But when I reach for it during a hockey game to see how an agent is doing, I’ve turned downtime back into work time.

I’ve considered uninstalling the apps or putting them behind parental controls, knowing I’d probably get around those limits. People in the comments tell me to use self-control. There’s no switch I can flip for that. I need a system that creates real boundaries. Our longer Syntax video includes interviews with psychologists and working developers.

## 19. 现场问答：五个智能体并行，交付质量也会提高吗？ [23:35](https://www.youtube.com/watch?v=6zJIyE-Wy_8&t=1415s)

观众先问，能显示智能体状态的工具有没有帮助？有。状态可靠时，我就不用不停切回去问“做得怎么样了”。如果工具显示的状态和实际进度不同步，我又会忍不住反复检查。

另一位观众追问，有没有人认真比较过：盯住一个问题直到解决，和同时让五个、十个智能体各做一件事，哪种结果更好？我记得有份报告，但它受到不少质疑，细节我也没把握，不能拿来当定论。

就我自己而言，一次专注一件事更容易做完。以前写代码我就容易跑题。如今随便冒出个念头，立刻可以让模型去查，转眼工作区又多了两条线程。

An audience member asked whether tools that show agent status help. Yes, when the status is reliable, I don’t have to keep switching back to ask how things are going. When the display gets out of sync with the work, I start checking again.

Another person asked whether anyone had compared taking one problem to completion with running five or ten agents on separate tasks. Are we producing better work or simply more mediocre work? I remember a report that attracted criticism, but I’m not confident enough about the details to cite it as fact.

Personally, I finish things more reliably when I focus on one problem. I was prone to tangents even before AI. Now every passing idea can be investigated instantly, and suddenly I have two more threads open.
