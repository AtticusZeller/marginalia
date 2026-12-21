# 梁津晶谈 Orca：一个人怎样管理数百个 AI 任务 (Orca CEO，分享硅谷AI高手们，如何管理数百AI为自己工作？)

- Speaker: 梁津晶（Jinjing Liang）· 立正
- Source: [课代表立正 · YouTube](https://www.youtube.com/watch?v=LZlbXApG60E)
- Published: 2026-09-18
- Added: 2026-12-20
- Duration: 1:06:53
- Category: AI & Agents, 工程与效率, 经济与商业
- Tags: ai-agents, orca, developer-tools, startups

## AI 导览

当单人同时调度上百个编码 Agent，瓶颈不再是模型写不写得出代码，而是如何在不同 Harness 与 Git worktree 之间高效分诊人类注意力——让 Agent 在后台按流程自治，人只在阻塞和验收节点介入。

**作者背景与立场**：梁津晶是多智能体开发工作台（ADE）产品 Orca 的创始人兼 CEO，本场为中文科技创作者「课代表立正」的创业者深度访谈。作为正在大力押注多 Agent 并行协作赛道的工具创始人，他的判断高度聚焦于「人同时调度数十上百个编码任务」的重度前沿场景，并自然强调 ADE 编排层相对单一终端 Harness 的独特价值。访谈包含大量真实的工程权衡与创业一线观察，但在评估其行业终局判断时，宜兼顾创业者对自身品类空间的内在偏好。

- **清晰分层：模型、Harness 与 ADE 各司其职**：Claude Code / Codex / Pi / OpenCode 负责单会话执行循环，Orca 作为 ADE（Agentic Development Environment）接管跨会话协作、400+ Git worktree 生命周期、状态聚合（只把「等你答复」与「等你验收」推到人前）以及跨厂商 Handoff 与约 200 美元档多套餐套利。
- **保留原生 TUI 与工程底座细节，而非做脆弱套壳**：直接兼容终端 TUI 让用户当天即可吃满上游新特性、无需改变既有习惯；底层用本地数据库做 PTY 状态快照与分层缓存，保证 50+ 并发会话在软件升级后不丢进程，并结合 Linear 工单关键词做普通索引检索。
- **四人团队日发一版（~100 PR）的编排实战**：400 多个任务中已有 200+ 沉淀为固定自动化流程（如每小时巡检发版进度并在需拍板时发 Slack、Claude Code 读工单写设计再派 Codex 实现并输出 HTML 报告），同时通过界面插件补齐视频、芯片文件等垂直审阅编辑能力。
- **创业与产品判断：从 100 次深聊出发，押注留存而非尝鲜**：从婚礼直播（低复购）到 Stably 再到 Orca，团队坚持按《The Mom Test》追问「已发生的预算与替代方案」；短期看好 AI 原生消费应用、软硬件结合、芯片到 Token 间的软件层优化以及传统行业（如建筑工地）的最后一公里落地。

阅读提示：前 14 节聚焦 ADE 架构、多 Agent 编排与工作流实战（第 4、7–11 节最具工程参考价值），第 15–26 节转向创业复盘、产品决策与 AI 行业机会判断，可按兴趣分两段阅读。

_由 Gemini Neon (High) 生成_

## 1. 从 20 张工单开始，不在五六个应用之间来回跳 [0:00](https://www.youtube.com/watch?v=LZlbXApG60E&t=0s)

立正：录制时 Orca 在 GitHub 上刚过 4.9 万颗星。一个每天用 Claude Code 或 Codex 的人，为什么还需要 Agent IDE？

梁津晶：我们叫它 ADE，可以理解成让人和 Agent 协作的工作台。早上打开 20 张 Linear 工单，直接分成 20 条并行线程；进展同步回 Linear，代码评审和测试也在这里完成。有人同时推进十几个功能，每个功能又由四五个 Agent 协作。你仍然可以在内置终端里用熟悉的 Claude Code 和 Codex。

Lizheng: Orca has just passed 49,000 stars on GitHub as we record this. If I already use Claude Code or Codex every day, why would I need an agent IDE?

Jinjing Liang: We call it an ADE, a workspace where people and agents collaborate. Take twenty Linear tickets in the morning, turn them into twenty parallel threads and sync progress back to Linear. Reviews and tests happen in the same workspace. Some users have ten to twenty features underway with four or five agents collaborating on each. You can still use the Claude Code and Codex terminals you know.

## 2. Harness 负责执行循环，ADE 管理跨会话协作 [3:00](https://www.youtube.com/watch?v=LZlbXApG60E&t=180s)

梁津晶：模型收到输入，给出输出。Harness 把这个过程接成循环，安排工具调用，让 Agent 能执行命令、查网页，再根据结果继续。Claude Code、Codex、Pi 和 OpenCode 都提供这样的执行环境。Orca 把这部分交给现有 Harness，关注的是人怎么查看中间结果、及时回答问题、审阅设计稿和最终成果。

立正：比如用 Claude Code 的非交互模式给 Markdown 文件做翻译，这是一次 Harness 调用。要是我想调度一百个这样的任务，就到了 ADE 这一层。梁津晶：对，而且不只靠图形界面，用户也会通过 Orca CLI 协调不同的 Harness。

Liang: A model takes an input and produces an output. A harness turns that into a loop with tools: the agent can run a command, search the web and act on what comes back. Claude Code, Codex, Pi and OpenCode provide that environment. Orca leaves the loop to them. We focus on how people inspect intermediate results, answer questions and review designs or finished work.

Lizheng: Calling Claude Code noninteractively to translate a Markdown file would be one harness invocation. Coordinating a hundred such jobs is where the ADE comes in. Liang: Right. And it’s not all graphical. People also coordinate harnesses through the Orca CLI.

## 3. 保留终端，用户当天就能用上游的新功能 [5:58](https://www.youtube.com/watch?v=LZlbXApG60E&t=358s)

梁津晶：同一个会话可以在终端界面（TUI）和图形界面（GUI）之间切换。我们先支持终端，因为很多人本来就在 iTerm 或 Ghostty 里跑 Claude Code，没必要先让大家改习惯。

如果每次上游推出一种新模式，我们都得在 GUI 里重做一遍交互和渲染，团队就一直在追赶。直接运行原来的 TUI，用户更新工具就能用上新功能，也更容易试用 Pi、OpenCode 这样的其他 Harness。

Liang: You can switch between the terminal interface and the GUI in the same session. We started with the terminal because so many people already ran Claude Code in iTerm or Ghostty. Why make them change habits first?

If we had to recreate the interaction and rendering for every new upstream mode, we’d always be catching up. With the original TUI, people get features as soon as they update their tools. They can also try other harnesses such as Pi and OpenCode.

## 4. 看数百个工作区，先找谁在等人答复 [8:00](https://www.youtube.com/watch?v=LZlbXApG60E&t=480s)

梁津晶：我有 400 多个 Git worktree，里面的工作推进速度各不相同。你得把 Claude Code、Codex、OpenCode 的状态汇到一起，看清哪个还在跑，哪个被卡住等你回答，哪个已经做完等你验收。只有后两类需要立刻分配注意力。

跨厂商还有成本上的好处。比如 Claude Code 用到额度上限，可以用 handoff 把上下文交给 Codex 接着做。对个人是让任务别停下来；对企业，则多了比较不同供应商和开放权重模型成本的余地。

Liang: I have more than 400 Git worktrees progressing at different speeds. You need a common view of Claude Code, Codex and OpenCode: which agents are working, which are blocked on a question and which have results ready for review? Those last two are where my attention goes.

There’s a cost advantage, too. If I hit a Claude Code usage limit, a handoff can pass the context to Codex so work continues. Individuals can keep a task moving, and companies can compare providers and open-weight models.

## 5. 当大厂也做编排，独立工具靠什么留下用户？ [11:27](https://www.youtube.com/watch?v=LZlbXApG60E&t=687s)

立正：这些功能和两家厂商的桌面端有重叠，为什么 Orca 不会变成它们的一个功能？

梁津晶：只说今天做得好，当然不够。录制时我们四个人每天发一个稳定版，通常包含上百个 PR。Orca 的名字就来自 Agent 编排（orchestration）：让一个 Agent 管理不同终端，把工作交给另一个。我们自己天天赶着发版，也得操心不同订阅什么时候到期、额度够不够。

还有个长期差异：各家都希望你留在自家工具里，我们的用户偏偏要在几家之间切换。让这件事顺手，本身就会改变产品设计。

Lizheng: There’s overlap with both vendors’ desktop apps. Why won’t Orca become just another feature in one of them?

Liang: Being better today is hardly a lasting defense. At the time of this recording, our team of four ships a stable release every day, typically with over a hundred PRs. Orca takes its name from orchestration: one agent manages terminals and hands work to another. We feel the pressure of shipping every day while tracking subscription renewals and quotas ourselves.

The incentives differ over the longer term. Each vendor wants you to stay in its tool. Our users need to move between them. Designing for that changes the product.

## 6. 能换模型，不等于能换 Harness [14:54](https://www.youtube.com/watch?v=LZlbXApG60E&t=894s)

梁津晶：比如 OpenCode 可以接很多模型，但你依然在用它设计的执行循环。选了 Pi，再接入 Claude 模型，也不等于在用 Claude Code。有些人恰好喜欢 Claude Code 的工具调用和交互方式，哪怕换了底层模型也想保留它。

我们的思路是尽量兼容这些选择，进一步让用户通过插件组合出适合自己的界面。模型、运行 Agent 的工具和人操作的工作台，是三个不同的选择。

Liang: OpenCode can connect to many models, but you’re still using its particular agent loop. Calling a Claude model from Pi doesn’t give you Claude Code. Some people like the tools and interactions in Claude Code so much they want to keep that harness even when they change models.

We want to accommodate those choices and let people compose their own interfaces through plugins. The model, the tool running the agent and the workspace a person uses are three separate decisions.

## 7. 分屏只是起点：工作树、状态和升级都得管 [16:59](https://www.youtube.com/watch?v=LZlbXApG60E&t=1019s)

梁津晶：我们做 UI 测试 Agent 时，用户就问，能不能拿这套会话管理工具管通用编程 Agent？另一个灵感是 Ghostty 和 iTerm 的分屏。我们喜欢同屏开几个终端，但有三件事还缺一块。

第一，要跟着 Git worktree 从创建走到 PR 完结和清理。第二，终端标题不能充分表达“运行中”或“需要答复”；我们把状态做成 API，扩展也能据此定制视图。第三，软件升级不该让人重新清点几十个会话的进度。

Liang: Customers using our UI testing agents asked whether the session manager could handle general coding agents. We also loved the split panes in Ghostty and iTerm. But we saw three gaps.

First, follow a Git worktree from creation through the PR lifecycle and cleanup. Second, a terminal title isn’t enough to tell you what’s running and what needs an answer. We expose status through an API so extensions can build their own views. Third, updating the app shouldn’t mean reconstructing the state of dozens of sessions by hand.

## 8. 升级后，开发服务器和正在跑的任务怎么办？ [19:02](https://www.youtube.com/watch?v=LZlbXApG60E&t=1142s)

梁津晶：假设你开着 50 个 Agent，升级后即使能找回终端历史，你还得一个个确认谁跑完了。我们把伪终端（PTY）的状态快照存进本地数据库，界面回来时恢复现场，尽量让正在跑的进程和开发服务器继续运行。

做一份快照再恢复不难，难在数百个终端一起追踪时的内存占用。为此得做缓存和分层存储。立正：原型看上去可能只是一个分屏界面，这种细节才让人看到离真正能用的产品还有多远。

Liang: Imagine updating with fifty agents open. Even if you can retrieve their scrollback, you still have to work out which jobs finished. We store snapshots of pseudoterminal (PTY) state in a local database, restore the view when you return and keep running jobs and development servers alive.

Taking and restoring a snapshot isn’t the hard part. Tracking hundreds of terminals consumes memory, so we put substantial work into caching and storage tiers. Lizheng: A prototype might look like a split-screen terminal. Details like this show how much engineering remains before it’s ready for daily use.

## 9. 三天前做到哪儿了？从工单关键词找回终端 [21:17](https://www.youtube.com/watch?v=LZlbXApG60E&t=1277s)

梁津晶：两个文档可以摆成两行，到了上千个，你得靠搜索。管理几百个会话也是一样。我们把会话标题、worktree 名称、关联 Linear 工单里的关键词一起纳入排序。哪怕只记得三天前做的那个功能里有个词，也能直接跳回对应终端。

这是普通的索引搜索，不用 Agent 临时替你查。难点在于索引要多新、检索要多快，两者需要取舍。

Liang: Two documents fit in two rows. With a thousand, you search. The same goes for hundreds of sessions. We rank results using the session title, the worktree name and keywords from the linked Linear ticket. A word you remember from three days ago can take you straight back to the right terminal.

It’s indexed search, not an agent going out to search on demand. There’s a trade-off between keeping that index fresh and retrieving results quickly.

## 10. 让 Claude Code 调度 Codex，人只在关键处接手 [23:41](https://www.youtube.com/watch?v=LZlbXApG60E&t=1421s)

梁津晶：有用户通过 Orca CLI 写好一套流程。Claude Code 读 Linear 工单、整理需求、写设计文档，让其他 Agent 反复审查，再派 Codex 实现。测试可以用内置浏览器或移动模拟器，最后交一个 PR 和一份 HTML 报告。

人先讲清目标、验收标准和过去踩过的坑。遇到重大决定，就让 Agent 做一页可视化说明，把选项摊开，请你确认再继续。这样你看的是值得做判断的材料，不必跟读每一轮对话。

Liang: Some users script the workflow through the Orca CLI. Claude Code reads a Linear ticket, gathers requirements, drafts a design and has other agents review it before assigning implementation to Codex. Tests can run in the built-in browser or a mobile emulator. The deliverables are a PR and an HTML report.

The human sets the goal, acceptance criteria and known pitfalls. At a consequential decision, ask the agent to lay out the options on a visual page and wait for approval. You review the material that needs judgment rather than following every conversational turn.

## 11. 四百多个任务里，二百多个已有固定流程 [25:37](https://www.youtube.com/watch?v=LZlbXApG60E&t=1537s)

梁津晶：我那 400 多个任务里，有 200 多个已经在按固定流程跑了。拿每天的发布来说，负责发版的 Agent 每小时检查一次进度，判断从哪里切分支，翻 Linear 和 Slack 找内测报告的缺陷。需要我拍板时，它会主动给我发 Slack 消息。

团队还要管理 Discord、微信和 X 上的社区。哪些反馈值得跟进、今天收到了什么问题，也可以定时分拣。这些自动化任务跑在团队共享的远程主机上。

Liang: Of my four hundred or so tasks, more than two hundred already follow automated procedures. Take our daily release. An agent checks progress every hour, considers where to cut the branch and looks through Linear and Slack for bugs reported during internal testing. If it needs a decision, it messages me on Slack.

We also manage communities on Discord, WeChat and X. Scheduled jobs triage replies and collect the issues that came in that day. Those automations run on a remote host shared by the team.

## 12. 按 API 单价估算，和实际支付的订阅费差多少？ [27:18](https://www.youtube.com/watch?v=LZlbXApG60E&t=1638s)

梁津晶：如果把我的用量全按 API 单价折算，一个月会是几万美元。实际付的不是这笔钱。录制时我会在几个供应商那里各订一两份套餐，通常选 200 美元那档，在 Claude Code、Codex、OpenCode、Grok 和 Antigravity 之间分配任务。这样能覆盖我的日常自动化和产品迭代。

Liang: If I priced all my usage at API rates, the monthly estimate would run into tens of thousands of dollars. That’s not my actual bill. At the time of this conversation I buy one or two subscriptions from each of several providers, usually at the $200 tier. I spread work across Claude Code, Codex, OpenCode, Grok and Antigravity. That covers my automation and day-to-day product development.

## 13. Skill 帮 Agent 做事，界面插件让人看得懂、改得动 [28:19](https://www.youtube.com/watch?v=LZlbXApG60E&t=1699s)

梁津晶：面向 Agent 的插件可以组合 Skill 和命令。我们更关注另一面：人怎么直接处理 Agent 产出的文件。Orca 能打开 Markdown 和 HTML，也能给网页加批注。可做芯片设计的用户有自己的文件格式，另一些用户需要演示文稿或视频编辑器。

如果左边的 Claude Code 生成一段视频，用户想直接在右边打开剪辑。核心团队不可能把所有编辑器都写一遍，界面插件让特定领域的用户自己补上这一环。

Liang: A plugin for an agent can bundle skills and commands. We’re especially interested in what the person can do with the resulting files. Orca opens Markdown and HTML and supports annotations on web pages. But chip designers may have proprietary formats, while others need presentation or video editors.

If Claude Code generates a video on the left, you might want to edit it immediately on the right. Our core team can’t build every editor. Interface plugins let people fill that gap for their own field.

## 14. 从批注股票简报到并行评审 20 个 PR [29:59](https://www.youtube.com/watch?v=LZlbXApG60E&t=1799s)

梁津晶：不少人先用 Orca 做个人项目，写网页、手机应用或 Electron 桌面软件，再带到工作里。有人让 Claude Code 每天收集市场信息，把 HTML 简报放在右边，读完就在页面上批注，把批注送回左边继续讨论。

一位 Cloudflare 工程师分享过另一种用法：在顶层工作区交给一个主 Agent 管理当天待审的 PR，再开 20 个子 worktree 分别处理。这样每个评审都有自己的上下文，也能从一个地方跟进。

Liang: People often start with a personal web, mobile or Electron app and then bring Orca to work. One user has Claude Code collect market information every day, reads an HTML brief on the right and sends annotations back to the agent on the left for discussion.

A Cloudflare engineer shared a different setup: put one agent in charge of the day’s PR reviews in a top-level workspace and open twenty nested worktrees to handle them separately. Each review gets its own context while progress can be tracked in one place.

## 15. 婚礼直播有收入，为什么还要换方向？ [32:50](https://www.youtube.com/watch?v=LZlbXApG60E&t=1970s)

梁津晶：我从小看父亲创业，也想自己决定做什么。毕业后先做量化投资，再去 Google，业余时间参加湾区的创业活动。第一个项目帮婚礼、公司活动做线上直播，用户和收入增长都不错，我们靠它进了 Y Combinator。

但婚礼客户多久才会回来一次？如果增长永远靠买来新用户，下个月广告一涨价就很被动。后来我们做了 AI 软件测试工具 Stably，积累了企业客户。再后来，我们发现通用编程 Agent 也能接手很多专用流程，甚至能看视频帧、调用生成工具。于是把测试 Agent 上积累的经验带到了 Orca。

Liang: I grew up watching my father run a business and wanted to make those decisions myself. I worked in quantitative finance and then at Google, going to Bay Area startup events in my spare time. Our first product streamed weddings and corporate events. Usage and revenue grew, and it got us into Y Combinator.

But how often does a wedding customer come back? Growth that depends entirely on acquiring new users is exposed to next month’s ad prices. We built Stably, an AI testing tool with enterprise customers. Then we saw general coding agents absorb specialized workflows, even inspecting video frames and calling generation tools. We brought what we’d learned from testing agents to Orca.

## 16. 把时间花在打磨上，别先要求用户换习惯 [36:01](https://www.youtube.com/watch?v=LZlbXApG60E&t=2161s)

立正：团队只有四个人，怎么让接连几个产品都做了起来？

梁津晶：我和联合创始人分别在 Google、Uber 工作过，能把想法落成产品。商业模式还得摸索。AI 能很快做个雏形，可要做得好，仍得花时间和大量 token 反复打磨。我们大概 95% 的时间做产品，剩下的时间才想今天在 X 上发点什么。

如果非得让用户在 Claude Code 和 Orca 之间二选一，就得花大价钱改变习惯。告诉同事“公司刚买的 Claude Code 在这里更好用”，推荐就容易多了。

Lizheng: How did a team of four get several products off the ground?

Liang: My cofounder and I came from Uber and Google. We can turn ideas into products, even if we still have to figure out monetization. AI can make a prototype quickly. Getting it right still takes time and a lot of tokens. We spend about 95 percent of our time on the product and the rest thinking about what to post on X.

Making people choose between Claude Code and Orca would mean paying to change an existing habit. It’s much easier to tell a colleague, “Here’s how to get more from the Claude Code subscription we just bought.”

## 17. 试用靠好奇，口碑要等人留下来 [38:26](https://www.youtube.com/watch?v=LZlbXApG60E&t=2306s)

梁津晶：有些用户试完一圈才来，有些先试 Orca，又去比较别家。大家本来就苦于管理会话，愿意尝鲜。更值得看的是，他们比较过后还回不回来。第一天看一眼就走的人，很难把产品介绍给第二个人。

我们做传播也借力。Claude Code 或 Codex 发布新功能，我们就演示在 Orca 里怎么用。用户原本就想学这些技巧。比起只说“我们又加了一个按钮”，这样的内容更有用。

Liang: Some people come to us after trying everything else. Others start with Orca and then shop around. Managing sessions is painful enough that people are willing to experiment. What matters is whether they come back after comparing tools. Someone who leaves on day one is unlikely to refer a colleague.

We take the same approach to distribution. When Claude Code or Codex ships a feature, we show how to use it in Orca. People already want to learn those tricks. That gives them more than an announcement that we added another button.

## 18. 每次重新创业，都从约一百次深聊开始 [41:45](https://www.youtube.com/watch?v=LZlbXApG60E&t=2505s)

梁津晶：工程师的执行力还包括找到方向、认识市场里的参与者、看清大家共同的痛点，再尽快做出解决办法。每做一个产品，包括 Orca，我们都像第一次创业那样，从和大约一百个人深入交谈开始。

做婚礼直播时，我们直接给新人打电话：“为什么想到要直播？找过哪些办法？试过 Zoom 吗？为什么没选它？类似的东西，你以前花过多少钱？”立正：这像《The Mom Test》讲的，问发生过的付款，比问对方愿不愿意为你的设想付钱更有用。

Liang: Execution includes choosing a direction, learning who’s in the market, finding the pain people share and addressing it quickly. For every product, Orca included, we go back to the whiteboard and have in-depth conversations with about a hundred people. A questionnaire won’t do.

For wedding streaming we called couples. What made you want to stream the event? What alternatives did you consider? Did you try Zoom? Why didn’t you choose it? How much have you spent on similar products? Lizheng: That’s the idea behind The Mom Test. Ask about an actual payment rather than whether someone would pay for your idea.

## 19. 企业预算和现有做法，是判断需求的两条线索 [44:37](https://www.youtube.com/watch?v=LZlbXApG60E&t=2677s)

梁津晶：YC 的 Michael Seibel 问我们，客户去年收入多少、增长多快、最大开支是什么？你解决的问题值多少钱，能让你的产品成为他们数一数二的支出吗？我会直接问客户买过哪些工具、花了多少、今年的 AI 预算是多少。一个人答不全，就多问几个角色。

再听他们自己试过什么。内部已经跑过的流程就是很好的比较基准。即便确认了痛点，方案仍要试。比如 Agent 状态最初缩在界面右边的角落，几乎没人看。我们换了好几个位置，才慢慢找到现在的呈现方式。

Liang: Michael Seibel at YC asked us about a customer’s revenue last year, growth rate and largest expenses. Could you solve something valuable enough to become one of their biggest budget items? I ask directly what tools they bought, what they paid and how much they’ve budgeted for AI. If one person can’t answer, ask people in different roles.

Then find out what they’ve already tried. Their internal workaround is a useful baseline. A real problem doesn’t guarantee the first design is right. Our agent status display was once tucked in a corner on the right. Almost nobody used it. We tried several placements before settling on the current design.

## 20. 社区呼声很高，谁来做最后的产品决定？ [47:40](https://www.youtube.com/watch?v=LZlbXApG60E&t=2860s)

梁津晶：社区的 PR、Issue 和论坛留言都值得看。我们会看具体意见，也会数有多少人提到同一个问题，但这还算不上科学实验。最终拍板的是团队四个人。

犹豫不决时，我会把自己当成一个典型用户。这在我们的领域碰巧有用：团队既需要多人协作，又在高频发版，还给大企业做过产品。先试试新设计能不能让我们自己更快完成工作。另一个判断是，给每款软件各加一个聊天框，会在工具之间丢掉太多上下文，所以我们选择在现有编程 Agent 之上做产品。

Liang: We read community PRs, issues and forum posts. We look at individual suggestions and how often the same problem comes up, but I wouldn’t call this a scientific experiment. The four of us still make the decision.

When I’m torn, I try being the reference user. That happens to work in our field: we collaborate, ship frequently and have sold to large companies. Does the change help us finish our own work faster? Another judgment was that separate chat boxes in every app lose too much context between tools. We chose to build on top of existing coding agents.

## 21. 陌生用户怎样在 App Store 和 GitHub 找到你？ [50:41](https://www.youtube.com/watch?v=LZlbXApG60E&t=3041s)

梁津晶：做直播时赶上疫情尾声，产品刚上 App Store，还没来得及通知朋友，就有陌生人自己找来了。后来 AI 生成的代码越来越多，企业开始找测试方案；现在大家又需要管大量 Agent。

平台上的搜索也很重要。当初大家还不知道 ADE 是什么，我们决定先用这个词描述自己。后来搜 ADE 或 agentic development 的人多起来，GitHub 本身就带来了不少访问。

Liang: We launched our streaming app toward the end of the pandemic. Strangers found us in the App Store before we’d even told our friends. Later, as AI generated more code, companies went looking for testing tools. Now they need to manage large numbers of agents.

Platform search matters, too. Hardly anyone knew what ADE meant when we chose it to describe Orca. As more people searched for ADE or agentic development, GitHub itself became a significant source of traffic.

## 22. 乐观的前提：人的智能和 AI 能互补 [52:22](https://www.youtube.com/watch?v=LZlbXApG60E&t=3142s)

梁津晶：我不把创业看作几家公司分一块固定的蛋糕。连替我做饭的机器人都还没有，医疗、能源也有很多没解决的问题。经历过几次转向，一个方向走不通，还可以试下一个。

我现在的乐观有个前提：智能有很多维度。人和虎鲸各有所长，人和 AI 也可能各擅胜场。如果两者互补，AI 是很大的生产力工具。如果 AI 真能完全替代人，而只有少数人掌握它，那我会非常担心财富分配。这是我的判断，不是技术结论。

Liang: I don’t see startups as a handful of companies dividing up a fixed pie. I still don’t have a robot that cooks for me. Medicine and energy have plenty of unsolved problems. After a few pivots, you learn that you can try another direction.

My optimism rests on an assumption: intelligence has many dimensions. Humans and orcas have different strengths, and AI and humans might, too. If they complement each other, AI is a tremendous productivity tool. If AI can replace people entirely and only a few control it, wealth distribution worries me a great deal. That’s my view, not a technical conclusion.

## 23. 历史上短暂的转型，可能占去一个人关键的五年 [56:02](https://www.youtube.com/watch?v=LZlbXApG60E&t=3362s)

立正：我同意人有独特之处。问题是，教育一直在强化容易标准化、也容易被 AI 接替的能力。下一代也许更重视自己的兴趣、手艺和钻研一件事的深度。

梁津晶：我喜欢读历史，可能也太依赖历史经验。技术变迁后，社会往往会找到新的出路，可这不代表经历转型的那一代人过得容易。历史长河里的一眨眼，对一个人来说可能就是决定一生走向的五年。

Lizheng: I agree that people have distinctive abilities. Yet our education has emphasized what’s easiest to standardize and therefore easiest for AI to take over. The next generation may give more weight to interests, craft and mastery.

Liang: I read a lot of history and may rely too much on its lessons. Societies tend to find new paths after technological shifts, but that hardly makes life easy for the generation living through one. A blink in history can be five decisive years in someone’s life.

## 24. 机会之一：做过去根本做不到的消费应用 [57:50](https://www.youtube.com/watch?v=LZlbXApG60E&t=3470s)

梁津晶：以前做企业软件，销售周期虽长，签下来往往能用几年。现在企业反复权衡买工具还是买模型用量，采购未必更快，签约几个月又可能想解约。与此同时，个人开发者尝试几款消费应用的成本降了。

立正：可是应用供给也在增长，大家的注意力有限。梁津晶：如果你只能从 TikTok 手里抢时间，竞争当然更激烈。我看好的是以前做不到、现在借助 AI 能解决的具体问题。我也观察到，用户比过去更愿意为看得见的 AI 用量付费。

Liang: Enterprise software used to reward a long sales cycle with years of retention. Now buyers debate whether to purchase tools or model usage, and they may want out a few months after signing. Meanwhile, it costs an individual developer less to try several consumer apps.

Lizheng: But supply is rising and attention is limited. Liang: If your app has to take time away from TikTok, competition is tougher. I’m interested in specific problems that couldn’t be solved before AI. I also see more willingness to pay for tangible AI usage.

## 25. 硬件、算力，以及从芯片到 token 的软件 [1:00:43](https://www.youtube.com/watch?v=LZlbXApG60E&t=3643s)

梁津晶：第二个方向是软硬件结合。中国团队靠近供应链，像 Plaud 这样的产品就把设备和软件服务结合起来。第三个是算力，从芯片、存储到资源整合，为企业自托管模型、为 Agent 寻找运行资源，都是我看到的需求。

立正：除了托管和推理服务，从芯片到产出 token 之间还有一层软件优化。怎样更好地利用现有硬件，我认为也有创业机会。

Liang: My second area is hardware paired with software. Teams in China are close to the supply chain. Plaud is one example of a device combined with a software service. The third is compute, from chips and storage to bringing resources together. I see demand for helping enterprises host their own models and finding capacity for agents.

Lizheng: Beyond hosting and serving, there’s software optimization between the chip and the token it produces. Getting more out of existing hardware looks like an opportunity to me, too.

## 26. 从线上下单到建筑工地，找通用工具够不到的环节 [1:03:08](https://www.youtube.com/watch?v=LZlbXApG60E&t=3788s)

立正：还有一种做法是直接接手一家传统公司，用 AI 改造服务。我买过一件东西，下单后转给另一家公司，等对方发邮件确认再发货，前后要一个月。中间明明有很多可以简化的环节。

梁津晶：做 AI 落地咨询要不断适应需求变化，客户这个月关心省钱，下个月可能又变了。传统行业确实还有机会。比如建筑工地的实际工作，离通用 AI 厂商设想的使用方式还很远。能把两者接起来，就能帮到人。

Lizheng: Another approach is to take over a traditional business and use AI to improve the service. I ordered an item online, the order went to another company, an email arrived for confirmation and only then did it ship. The whole thing could take a month. Several steps looked unnecessary.

Liang: AI consultants need to adapt as client priorities shift. This month it might be cost savings; next month it could be something else. Traditional industries do have opportunities. Consider the distance between the use case a general AI vendor designs for and what people actually do on a construction site. Closing that gap can be valuable.
