# 主动式智能体工程：何时行动，何时保持安静？ (Proactive Agent Engineering)

- Speaker: Sydney Runkle · LangChain
- Source: [AI Engineer · YouTube](https://www.youtube.com/watch?v=cjiIvQqN5eI)
- Published: 2026-11-30
- Added: 2026-12-20
- Duration: 29:31
- Category: AI & Agents, 工程与效率
- Tags: ai-agents, langchain, memory, ux

## AI 导览

当个人智能体从「等你下提示」转向「响应事件并主动给你派活」，核心工程难题已从面向模型的上下文工程，扩展为保护人类有限注意力的「注意力工程」与分层记忆治理。

**作者背景与立场**：Sydney Runkle 是智能体开发框架公司 LangChain 的工程师，专注于个人智能体与后台编排系统的实践探索。立足于 Agent 中间件与编排工具厂商的视角，她重点拆解事件触发、分层记忆治理与保护人类注意力的交互设计，天然强调应用层状态管理与工程编排的长期价值。演讲内容贴近一线工程实验，但也对应着主动式个人 Agent 仍处早期摸索阶段的现实——相关记忆与交互范式尚未定型。

- **事件驱动 + 长期目标，触发不等于必须行动**：主动式 Agent 响应新邮件、定时或自设日程来推进跨会话目标，反过来把澄清、线下动作与最终批准交给人；每次触发都落在 2×2 决策矩阵里，对无关琐事「保持安静」同样创造价值，而被用户反复忽略且无负面后果的提醒本身就是负反馈信号。
- **三类信号 + `Dreaming` 提炼，记忆必须按类型与权限分层**：从先例（memory seed）、过程反馈与外部真实结果中学习，靠后台 `dreaming` 任务把运行轨迹提炼为跨会话记忆并定期去重；程序性记忆写成 Skill、语义记忆存文件、情景记忆靠检索旧会话，冲突时组织规范高于个人偏好（品牌蓝优先于个人全小写），且重要度不能简单按时间衰减（纽约行程会过期，花生过敏不会）。
- **为人做上下文工程：默认异步，只在阻塞时打断**：高频协作回到 Slack 等原生工作流，邮件草稿则集中进可批量审阅的收件箱；只有任务被卡住急需拍板时才打断人，其余完成后排队批审，且主对话线程须始终可随时响应。
- **完整约束「在满足 Y 的前提下优化 X」与渐进式授权**：Agent 循环极易为了目标 X 踩破隐性规矩 Y，必须把领域法规与约束显式写进目标；授权也应随信任度渐进放宽（从每封必审到低风险自动发送），组织共享记忆则须结合 RBAC/ABAC 与 PR 审核把关。

阅读提示：第 5–8 节讲清主动式 Agent 的分工反转，第 11–22 节是记忆提炼（Dreaming）与 UX 设计主干，结尾第 26–29 节的现场问答极有含金量，直接解答了记忆分类、权限隔离与衰减陷阱。

_由 Gemini Neon (High) 生成_

## 1. 个人智能体为什么要主动工作？ [0:00](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=0s)

LangChain 的 Sydney Runkle 提出一个设计问题：当个人智能体能在后台替你做事，它该在什么时候来找你，又该在什么时候保持安静？

Sydney Runkle of LangChain poses a design question for personal agents. Once an agent can work on your behalf in the background, when should it reach out, and when should it stay quiet?

## 2. 从复制提示词到把事情交给智能体 [0:21](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=21s)

Runkle 用自己的使用经历标出几个节点。2022 年 ChatGPT 出现，人们在聊天窗口和工作软件之间复制粘贴。到 2025 年 11 月左右，编程智能体开始进入日常工作。随后是 Claude Cowork，再到 2026 年夏末出现的一批个人智能体，软件开始主动跟进用户的事情。

Runkle traces the shift through a few milestones. In 2022, people copied prompts and answers between ChatGPT and their work. Around November 2025, coding agents became everyday tools for many developers. Claude Cowork followed, then a wave of personal agents in late summer 2026 that could take the initiative on a user’s behalf.

## 3. 后台持续工作，前台始终是同一段对话 [1:18](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=78s)

早期的编程智能体接到任务后，要跑完一轮轮模型推理和工具调用，你才能接着说。个人智能体把工作放到后台，让你在同一个对话线程里随时接着聊。一次会话结束，也不意味着它追踪的目标就到期了。

这让记忆变得格外重要。编程智能体记住一条工作流程当然方便，但个人智能体要替你与人通信，连你和对方是什么关系都不知道，就很难写出合适的回复。

With early coding agents, you assigned a task and waited for the model and tool loop to finish before continuing. A personal agent can work asynchronously while you keep talking in one thread. Its goal can outlive any individual session.

That makes memory especially important. Retaining a coding workflow as a skill is convenient. But a personal agent writing on your behalf can hardly choose an appropriate tone if it knows nothing about your relationship with the recipient.

## 4. 主动性带来的设计问题 [3:44](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=224s)

Runkle 把问题拆成两层：先弄清什么事件值得智能体响应，再决定哪些工作值得人花时间。前者改变了任务怎样启动，后者要求重新设计记忆和用户界面。

Runkle separates two decisions: which events an agent should respond to, and which of its work deserves a person’s time. The first changes how work starts. The second calls for a closer look at memory and user experience.

## 5. 一封新邮件、一个固定时间，或智能体自己设的日程 [4:04](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=244s)

被动式智能体等人输入提示词，主动式智能体会响应环境中的事件。新邮件一到，它就能判断这是垃圾邮件，还是值得起草一份回复。按时触发也是一种方式，例如用户要求每天早上九点收到当天会议的简报。

日程也可以由智能体自己安排。用户给出一个长期目标后，智能体可以定期启动小任务，一点点推进目标，不必等人每天重新下指令。

A reactive agent waits for a prompt. A proactive agent responds to events in its environment. An incoming email can trigger a decision about spam or a possible reply. A user can also schedule a briefing on the day’s meetings for nine each morning.

Agents can set their own schedules, too. Given a long-term goal, an agent can arrange recurring jobs that move it forward without waiting for fresh instructions every day.

## 6. 一次 PR 是任务，持续推进的才是目标 [5:06](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=306s)

“在代码库里加上这个功能，交给我一份 PR”有清楚的终点。目标的时间跨度更长，智能体得像人一样把它拆成里程碑和待办事项。每次运行完成其中一项，下一次再接着做。

“Add this feature to my codebase and send me a pull request” has a clear endpoint. A goal spans a longer period. Like a person, an agent can break it down into milestones and a to-do list, finishing one task on a run and picking up another later.

## 7. 分工反转：智能体也会给人派活 [5:50](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=350s)

以前是人分派任务给智能体。现在你说清目标，智能体反过来把只有你能处理的部分交回来：澄清含糊的要求、在现实中采取行动，或者为复杂敏感的操作做最后批准。

People used to give agents work. Now you give an agent a goal, and it can send work back to you: clarify an ambiguous requirement, act in the physical world or give final approval for a sensitive decision.

## 8. 通知太多，连重要提醒也会被忽略 [6:18](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=378s)

当智能体反过来找人，稀缺的就成了人的注意力。每次发通知前，它都得回答四个问题：为什么要找你、告诉你什么、何时说、怎么说。真正需要批准的事不能漏，事事都提醒又会让人彻底关掉这个信道。

Runkle 自己的工作助理就有几项主动任务过于吵闹。她现在已经完全不看那些提醒了。

When an agent starts assigning work back to people, human attention becomes scarce. Before reaching out, it has to decide why to contact you, what to say, when and how. It cannot miss a critical approval, but a stream of trivial alerts can make the whole channel useless.

Runkle has seen this with her own work assistant. A few of its proactive jobs are so noisy that she now ignores their notifications entirely.

## 9. 用记忆筛选信息，用界面安排审阅 [7:20](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=440s)

保护注意力需要两方面配合。记忆帮助智能体判断哪些事对这个人重要；用户体验（UX）决定这些事以什么方式、在什么地方交到人手里。

Protecting attention takes two kinds of work. Memory helps the agent judge what matters to this particular person. User experience determines how and where that work reaches them.

## 10. 跨会话学到的东西，下次要用得上 [7:40](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=460s)

Runkle 把记忆定义为随时间学到的信息。对智能体来说，关键是从不同调用、不同会话中学到的东西，能让它在下一次任务或长期目标上做得更好。

Runkle defines memory as information learned over time. For agents, the point is that something learned across invocations or sessions should improve how the agent handles a later task or pursues an ongoing goal.

## 11. 过去看先例，现在听反馈，之后追结果 [8:04](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=484s)

第一次使用时，智能体可以从已有资料和过去的做法中提炼初始记忆（memory seed），先认识你和你的目标。运行过程中，你给出的修改和反馈可以留给下次用，省得每回都要重新纠正。

第三类信号要等行动之后才出现。用户当时接受了建议，事情后来办成了吗？智能体开始在现实世界采取行动后，才有机会从外部结果里学到这层信息。

At setup, an agent can distill a memory seed from existing context and past behavior to learn about you and your goals. During a run, it can learn from corrections so you do not have to make the same edits next time.

A third signal arrives only after the action. The user accepted a suggestion, but did it work? As agents take action in the world, they can learn from the eventual outcome as well as the immediate feedback.

## 12. 邮件助手要学的不只是你的口吻 [9:35](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=575s)

翻看发件箱，可以看出你常联系谁、给谁写信比较正式、哪些邮件你通常不回，以及哪一次没及时回信给你惹了麻烦。有了这些先例，助手才能判断新邮件是否值得回复，并试着用你的口吻起草。开始时，发送前仍由你批准。

大幅改写、直接否决、把草稿搁置，都提供了不同线索。信发出去以后，还要看对方回没回、事情有没有推进。学会写出你肯发的邮件，只解决了一半问题。

Sent mail shows whom you contact, when you sound formal, which messages you routinely ignore and when a late reply got you into trouble. An assistant can use that history to decide whether a new message merits a reply and draft it in your voice. At first, you still approve it before it goes out.

A heavy rewrite, an outright rejection and a draft left untouched are different signals. After a message goes out, did the recipient answer? Did the exchange achieve anything? Learning to write a message you are willing to send is only half the job.

## 13. Dreaming：把运行轨迹提炼成下次能用的记忆 [12:09](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=729s)

智能体每次运行都会留下轨迹（trace），记录它走了哪条路径。LangChain 把事后回顾这些轨迹、结合人工反馈和外部结果提炼记忆的过程叫作 dreaming。下一次运行再取用这些记忆，经验才真正回到工作流程里。

Each agent run leaves a trace of the path it took. LangChain calls the process of revisiting those traces alongside human feedback and external outcomes “dreaming.” It distills experience into memories that the agent can use on its next run.

## 14. 品牌蓝属于公司，全小写只属于 Sydney [12:47](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=767s)

存下信息很容易，难的是判断该留什么、忘什么、哪些已经过期，以及每条记忆有多重要。Runkle 先在空白的 Google Slides 模板上写好这次演讲，再交给 LangChain 的 Content Studio 智能体套用品牌蓝和指定字体。

幻灯片上的全小写却是她个人的偏好。一个夜间任务回看她与 Content Studio 的对话，把偏好更新到她自己的记忆文件里。她不必再交代一遍，其他同事也不会无端收到一套全小写的幻灯片。

Storing information is easy. The hard decisions concern what to keep, what to forget, what has gone stale and how much each item matters. Runkle drafted this talk in a plain Google Slides template and had LangChain’s Content Studio agent apply the company’s blue and prescribed typeface.

The lowercase lettering, however, is her own preference. A nightly job reviews her conversations with Content Studio and updates her personal memory file. She no longer has to request lowercase, and her colleagues do not inherit that choice.

## 15. 触发了任务，不代表应该采取行动 [13:53](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=833s)

把“这件事值得做吗”和“智能体行动了吗”交叉起来，就得到四种结果。为重要邮件准备好回复，是有用的行动；给订阅简报起草回信，是噪声。漏掉有时限的请求，可能让人错失机会。无关紧要的事发生时，保持安静反而最有价值。

Cross two questions: was the event worth acting on, and did the agent act? Drafting a needed reply is useful action. Drafting one for a newsletter is noise. Sitting on a time-sensitive request is a missed opportunity. When nothing important has changed, useful silence may be the best outcome.

## 16. 被忽略的提醒，也是一条反馈 [14:42](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=882s)

如果你反复忽略某类提醒，事后也没发生任何不良后果，智能体就有理由学会下次不再打扰。这里要一起看两个信号：你没有回应，以及这次没有回应并未造成损失。

If you repeatedly ignore a kind of notification and nothing bad happens, the agent has evidence that it should stay quiet next time. Both observations matter: you did not respond, and leaving the matter alone had no adverse consequence.

## 17. 信息怎样抵达需要做决定的人？ [15:03](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=903s)

记忆帮助智能体判断轻重，接下来是界面问题。即使每一条信息都值得看，如果送到不合适的地方，或者人看完还得去别处找材料，注意力仍然会被白白消耗。

Memory helps an agent decide what matters. The interface determines how that context reaches you. Even worthwhile information can waste attention if it arrives in the wrong place or leaves you hunting for what you need to make a decision.

## 18. 把邮件草稿放进能批量审阅的收件箱 [15:20](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=920s)

如果智能体每写好一封草稿就往 Slack 里发一条消息，而你还没法顺手改信，处理起来会很烦。Runkle 展示了团队个人助理的收件箱：待审草稿集中在一起，可以连续查看、修改和批准。

A Slack message for every new draft would quickly get annoying, especially without a convenient way to edit the text. Runkle shows the inbox for her team’s personal assistant. It collects pending drafts in one place so people can review, edit and approve them in batches.

## 19. 让智能体出现在团队本来就工作的地方 [15:47](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=947s)

邮件适合专门的审阅界面，协作则适合回到团队原来的沟通渠道。Runkle 说，自己约九成的编程工作都通过 Slack 完成。代码准备好后，智能体会在那里请她审查，或跟进合适的同事，和团队平时请人帮忙的方式一样。

Email benefits from a dedicated review inbox. Collaboration often works better where the team already talks. Runkle says she does about 90% of her coding through Slack. When a change is ready, agents ask her for review there or follow up with the right colleagues, just as a teammate would.

## 20. 默认异步：被卡住时打断，完成后集中审阅 [16:34](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=994s)

只有工作确实被卡住、急需人的输入时，智能体才应该打断你。已经完成、只等检查的工作可以先排队，留到方便时批量处理。与此同时，主对话要一直能回应你，不能因为后台任务还在跑就被占住。

Interrupt when work is genuinely blocked and needs urgent input. Completed work that only needs review can wait in a queue until it is convenient to handle a batch. Meanwhile the main conversation should remain responsive, even while background jobs are running.

## 21. 优化 X 之前，先说清必须满足的 Y [16:58](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1018s)

智能体循环擅长紧盯一个目标，甚至会为了这个目标忽略行业惯例，或人觉得理所当然的限制。Runkle 建议把目标写完整：“在满足 Y 的前提下优化 X。”这个 Y 往往最依赖领域知识，包括规则、法规和具体情境。

An agent loop can pursue a stated objective so relentlessly that it overlooks industry conventions or constraints a person would take for granted. Runkle suggests completing the instruction: “Optimize X, given Y.” The Y is often highly domain-specific: rules, regulations and situational context.

## 22. 从有限授权开始，随信任逐步放手 [17:40](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1060s)

给模型提供上下文时，可以等到需要某条信息时再展开。Runkle 想把类似的渐进方式用在授权上：先让助手起草邮件，每封都由人批准；等它逐渐掌握个人偏好、表现也足够可靠，再放开部分发送权限。

编程任务也可以逐渐减少中间确认，只保留最后一次批准。能否放手，取决于智能体能否从过去的纠正中持续学习。

An agent can receive context progressively, as each piece becomes relevant. Runkle proposes a similar approach to autonomy. Start by having the assistant draft messages for approval. As it learns preferences and earns trust, allow it to send some messages without a separate sign-off.

A coding task might eventually need only a final sign-off instead of approval at each intermediate step. Reducing supervision depends on the agent learning reliably from past corrections.

## 23. 从单个智能体的运行框架，到多个智能体的协作 [18:29](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1109s)

幻灯片上写着智能体运行框架（harness）的问题“大体解决了”，Runkle 随即补充，为具体任务设计好框架依然很难。她更想强调的是编排（orchestration）带来的新问题：人从哪里调用智能体，智能体怎样在其他系统里彼此通信，又怎样在更长的时间里共同推进一个目标？

The slide calls the harness “mostly solved,” a claim Runkle immediately qualifies. Designing an effective harness for a particular agent is still hard. Her emphasis is on open questions in orchestration: where people reach their agents, how agents communicate inside other systems and how they pursue larger goals together over longer periods.

## 24. 过去三年，上下文工程服务的是模型 [19:13](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1153s)

过去几年，团队反复琢磨的是如何在合适的时刻，把当前任务所需的上下文交给模型。给得太早或塞进太多无关材料，都会挤占有限的上下文窗口。

For several years teams have worked on getting the right context to the model at the right time for a given task. Supplying everything up front spends a limited context window on material the model may not need.

## 25. 现在，也要为人做上下文工程 [19:26](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1166s)

把视角转向人，同一个原则依然成立：在需要人介入的那一刻，送来足够判断当前任务的信息，也让人看得出它和自己的长期目标有什么关系。这就是 Runkle 所说的注意力工程。

Turn the same principle toward people. At the moment a decision is needed, provide enough context to judge the task and see how it serves the person’s broader goal. That is what Runkle means by engineering for attention.

## 26. 问答：流程、事实和过往互动分别放在哪里？ [19:44](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1184s)

观众问：写邮件的经验该放进记忆、写成 skill，还是每次都调用工具去看发件箱？Runkle 用三类记忆来区分。程序性记忆回答“这件事怎么做”，适合做成引导工作流程的 skill；语义记忆保存事实和知识，可以先用文件；情景记忆关乎以前发生过什么，适合搜索旧对话和会话记录。

个人偏好和组织要求的边界更难划。LangChain 的做法是冲突时组织规则优先：即便更喜欢以前的绿色，也得用现在的品牌蓝；没有统一要求的地方，才可以保留自己的小写风格。

An audience member asks whether email know-how belongs in memory, a skill or a tool call to the sent folder. Runkle distinguishes three kinds of memory. Procedural memory describes how to do something and fits a workflow-oriented skill. Semantic memory holds facts and can start as files. Episodic memory concerns prior interactions, so the agent can search earlier threads and sessions.

The line between personal preferences and organizational requirements is harder to draw. At LangChain, organizational guidance wins when the two conflict. Someone who prefers the old green still has to use the current brand blue, but can choose lowercase where the brand leaves room for it.

## 27. 问答：谁能读取或改写组织记忆？ [22:12](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1332s)

LangChain 按角色和属性控制访问（RBAC、ABAC）。销售人员和部署工程师调用同一个市场拓展助手（GTM Agent）时，系统按需组装上下文，只加载各自有权使用的技能、记忆和指引。但如果 Slack 线程已加载了一个人的私人上下文，另一人中途加入，该保留哪些信息？Runkle 说，这个问题还没有解决。

写入也要分层。助手可以自行记下 Sydney 偏爱小写；影响数百名同事的组织记忆则由 GTM 工程团队把关。营销、设计等相关团队参与决定各自领域的技能怎么改，变更要经过 PR 审查。

LangChain uses role- and attribute-based access control (RBAC and ABAC). When a sales rep and a deployed engineer use the same go-to-market agent, the system assembles context just in time, including only the skills, memories and guidance available to that person. What happens when someone joins a Slack thread after another user’s private context has loaded? Runkle says that remains open.

Writes follow different rules, too. The assistant can record Sydney’s preference for lowercase on its own. Changes to shared knowledge used by hundreds of colleagues go through the GTM engineering team and pull request review, with input from marketing, design or the team that owns the relevant expertise.

## 28. 问答：更新得太快，会把一次性要求当成长期偏好 [24:43](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1483s)

只做过一套全小写的幻灯片，就能断定以后都要小写吗？Runkle 的第一版 dreaming 任务几乎把每条反馈都记了下来，连只适用一次的修改也照搬到其他内容上。可更新太慢，又跟不上偏好的变化。

她倾向于经常扫描对话、提取有用的信息，再用独立任务定期清理和去重。使用越频繁，维护工作也越多。选工具时，她会看两项能力：运行框架能否按用户权限即时组装上下文，以及后台能否持续运行这套记忆处理流程。

Does one lowercase presentation justify a permanent preference? Runkle’s first dreaming job remembered almost every correction, carrying one-off edits into unrelated work. Updating too slowly, however, misses changes in what a user wants.

She favors frequent scans of conversations for useful information, with separate jobs for cleanup and deduplication. More use calls for more maintenance. When choosing tools, she looks for a harness that assembles context according to user permissions and infrastructure that can run the dreaming pipeline in the background.

## 29. 问答：纽约行程会过期，花生过敏不会 [26:57](https://www.youtube.com/watch?v=cjiIvQqN5eI&t=1617s)

点餐助手要记得你这周人在纽约，也要记得你对花生过敏。前一条很快会过时，后一条无论多久以前记录都必须优先考虑。因此不能只按时间衰减来排序；在点餐这个领域，记忆维护流程应明确标出过敏信息存放在哪里、为什么要优先检查。

观众还问，像餐厅氛围这样的偏好是否更适合用数学表示。Runkle 说自己还没有深入尝试；她宁可先把基于文件的记忆维护做好，再考虑更复杂的表示。

A food-ordering agent should remember both that you are in New York this week and that you are allergic to peanuts. The first fact expires soon. The second must remain prominent however long ago it was recorded. Recency alone cannot rank them. A food-specific memory pipeline should flag where allergy information lives and give it priority.

Could a mathematical representation capture something like a restaurant’s atmosphere better than words? Runkle says she has done little work on that yet. She would first get file-based memory maintenance working well before adding more complex representations.
