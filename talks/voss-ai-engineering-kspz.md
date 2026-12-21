# AI 写了代码，工程师还要做什么？ (AI Writes the Code. So What's Left for Engineers?)

- Speaker: Laurie Voss · Arize AI
- Source: [AI Engineer · YouTube](https://www.youtube.com/watch?v=kspZP5BgkEU)
- Published: 2026-10-24
- Added: 2026-12-20
- Duration: 27:09
- Category: AI & Agents, 工程与效率
- Tags: engineering, ai-agents, code-review, product-engineering

## AI 导览

当 AI 让写代码的成本趋近于零，工程瓶颈并不会消失，只会按约束理论一路向下游转移——最终卡住所有团队的，是弄清用户真实需求、把隐性判断写成规格与评测的「产品工程」能力。

**作者背景与立场**：Laurie Voss 曾联合创办 JavaScript 包管理平台 npm，目前在 AI 可观测性与评测平台 Arize AI 负责开发者关系。他兼具资深工程管理者与 AI 评测厂商布道者的双重背景，运用约束理论推演编程成本归零后的瓶颈迁移，指出规格定义、用户洞察与系统评测将成为核心竞争力。这一判断逻辑清晰且贴近软件工程演进，但读者也可留意其对「评测成为核心瓶颈」的强调与所在公司 Arize AI 的业务方向存在天然契合。

- **代码产量暴涨 8 倍，交付却只快了三成**：数据表明启用自主编码 Agent 后代码量激增 **741%**，但端到端交付仅提速约 **30%**；人类审码超过每小时 **450 行**准确率便断崖下滑，而 4 款 AI 审码工具审同一批 146 份 PR 标出 617 行问题竟无一行完全重叠，盲目取消人工审查已导致真实团队系统返工。
- **「测试通过」不等于「维护者愿意合并」**：Cognition 评估显示，改动按测试看通过率达 **80%**，换成仓库维护者判断是否合并则骤降至 **54%**；真正昂贵的是藏在维护者脑中的架构取舍与历史上下文——而像 Cursor Bugbot 积累 4.4 万条点踩规则那样，凡能低成本沉淀为规格、Rubrics 与 Evals 的判断，自动化边界就会继续前移。
- **偶然复杂性消解后，谁写规格谁就在编程**：借 Fred Brooks 区分，Agent 抹平的是语法与工具的偶然复杂性，却替代不了走进面包店弄清「跟踪订单」究竟意味着什么的本质复杂性；产品与工程正重新合流为 **Product Engineer**，贴近客户的前线部署工程师（FDE）岗位 9 个月暴增 **800%**（均薪约 24 万美元）。
- **初级工程师学徒制断层迫在眉睫**：过去靠清晰工单与 Code Review 传帮带的入门练手位被 Agent 接管，美国 **22–25 岁**开发者就业指数较峰值回落 **19%** 而 41–49 岁继续上升；团队必须重构新人培养路径（如去业务现场写规格说明），并把人工审查集中到影响面最大的核心代码与生产环境验证上。

阅读提示：第 4–9 节的约束理论与审码实证数据极有说服力，第 12–25 节从「本质复杂性」推导出 Product Engineer 的崛起与新人断层危机，第 28–29 节给出周一即可执行的审查优先级方案。

_由 Gemini Neon (High) 生成_

## 1. AI 写了代码，工程师还要做什么？ [0:00](https://www.youtube.com/watch?v=kspZP5BgkEU&t=0s)

Laurie Voss 曾联合创办 npm，如今在 Arize AI 负责开发者关系。他关心的是编程智能体将怎样改变自己的职业：假如写代码的成本几乎降到零，工程师还靠什么创造价值？

Laurie Voss co-founded npm and now leads developer relations at Arize AI. He wants to know what coding agents are doing to his own profession. If the cost of writing code approaches zero, where will engineers add value?

## 2. 变化不限于开发 AI 产品的人 [0:30](https://www.youtube.com/watch?v=kspZP5BgkEU&t=30s)

三年前，swyx 在《AI 工程师的崛起》中提出，想把 AI 产品交到用户手里，需要能做工程的人。此后，公司开始招聘 AI 工程师。Voss 认为，这个判断还可以再往前走一步：即使你做的产品和 AI 毫无关系，岗位也在发生变化。

Three years ago, swyx argued in “The Rise of the AI Engineer” that shipping AI products takes engineers, not just researchers. Companies began hiring for that role. Voss thinks the change goes further. It reaches engineers even on teams whose products have nothing to do with AI.

## 3. 代码生成加速，交付却卡在下一道工序 [1:19](https://www.youtube.com/watch?v=kspZP5BgkEU&t=79s)

用智能体写代码仍要付 token 费，但和过去投入的工时相比，成本近乎为零。代码写完以后的工作却没有同时变便宜。眼下改动都在等人审查；即使审查也能跟上智能体的速度，队伍还会排到下一道工序。

Voss 想把这条队伍一路追下去：哪一步最难交给智能体？如果那就是人今后的工作，我们今天又在教新人做什么？

Tokens still cost money, but generating code is almost free compared with the engineering time it used to take. Nothing downstream got cheaper overnight. Changes now queue up for review. Even if reviewers catch up with agents, the queue will form somewhere else.

Voss follows that queue to ask two questions. Which step will be hardest to delegate to agents? And if that is where people will spend their time, are we teaching new engineers to do it?

## 4. 代码量达到原来的约八倍，交付只快了三成 [3:04](https://www.youtube.com/watch?v=kspZP5BgkEU&t=184s)

Voss 引用的数据显示，启用自主编程智能体后，开发者写出的代码量增加了 741%，交付速度却只提高了约 30%。三成的提升很可观，但两个数字之间的落差说明，代码产量已经很难代表交付能力。

他用思科与 SmartBear 合作的一项早期研究解释这道瓶颈：审查速度超过每小时约 450 行，找问题的能力便明显下降。照这个速度，一份一万行的 diff 就要花二十多个小时认真审读。谁真给每次这么大的改动留出了这些时间？

Voss cites a 741% increase in code output after developers adopted autonomous coding agents, against roughly a 30% improvement in shipping speed. A 30% gain is substantial. The gap shows why counting lines is such a poor way to tell how much faster a team delivers.

An earlier Cisco and SmartBear study helps explain the bottleneck. Reviewers’ ability to spot problems dropped sharply above about 450 lines an hour. At that pace, a 10,000-line diff takes more than 20 hours of focused reading. Who sets that much time aside for each large change?

## 5. 代码看似可信，验证它仍然很贵 [4:23](https://www.youtube.com/watch?v=kspZP5BgkEU&t=263s)

生成一段看起来靠谱的代码已经很便宜，判断它值不值得信任却依然昂贵。面对涌来的改动，最直接的办法就是让机器也来做审查。

Producing plausible code has become cheap. Deciding whether to trust it is still expensive. Faced with a flood of changes, the obvious move is to put machines to work on review as well.

## 6. 四个工具审同一批 PR，没有一行被全部标记 [4:39](https://www.youtube.com/watch?v=kspZP5BgkEU&t=279s)

Voss 说，GitHub 上已有超过五分之一的代码审查由 Copilot 承担，团队甚至可以给它批准权。可在他引用的一次对比中，四个 AI 工具审查同一批 146 份 PR，一共标出了 617 行代码，没有一行被四个工具同时标出。每个工具都找到了真问题，但只跑一个就可能漏掉其他工具会发现的缺陷。

Voss says Copilot already handles more than one in five reviews on GitHub and can even be given approval authority. Yet when four AI tools reviewed the same 146 pull requests, they flagged 617 lines, with no single line flagged by all four. Each found real issues, but relying on just one means missing defects the others might see.

## 7. 取消人工审查之后 [5:50](https://www.youtube.com/watch?v=kspZP5BgkEU&t=350s)

多跑一个审查工具或许能补上盲点，直接取消审查则是另一回事。Dexter Horthy 试了半年，最后告诉听众，有些系统不得不推倒重来。Voss 也提到，Anthropic 曾复盘过同时逃过人工和机器审查的缺陷。

A second reviewer may cover blind spots. Skipping review altogether is a different experiment. After six months of advocating that approach, Dexter Horthy reported having to replace entire systems. Voss also points to an Anthropic postmortem on bugs that slipped past both people and machines.

## 8. 测试通过，维护者就会合并吗？ [6:46](https://www.youtube.com/watch?v=kspZP5BgkEU&t=406s)

Cognition 换了个问题来评估同一批改动：如果你负责维护这个仓库，会合并这份 PR 吗？幻灯片上，按测试结果判断的通过率是 80%，换成维护者评判就只有 54%。Voss 口述比较时把前一个数字说成了 87%，两处给出的合并率相同。

维护者还会考虑代码风格、潜在副作用、外部系统的约束和过去为什么这么做。这里面有些知识只存在于维护者的记忆里。智能体看得到仓库，却未必知道团队凭什么判断一份改动足够好。

Cognition asked a different question about the same changes: if you maintained this repository, would you merge this pull request? The slide shows an 80% pass rate on tests versus 54% under maintainer review. Voss says 87% for the first figure when speaking, but gives the same 54% merge rate.

Maintainers consider style, side effects, dependencies on external systems and the history behind earlier decisions. Some of that history exists only in their heads. An agent can see the repository without knowing what the team considers good enough to ship.

## 9. 约束理论：瓶颈只会转移 [8:02](https://www.youtube.com/watch?v=kspZP5BgkEU&t=482s)

Eliyahu Goldratt 在 1984 年的小说《目标》里讲了一座工厂的故事。想提高整条生产线的吞吐量，得先找到限制它的那道工序。让上游机器再快一点，只会让更多半成品堆在瓶颈前。

解除一道约束，下一道就会显现。假设机器审查终于足够可靠，下一批排队的改动会卡在哪里？

In his 1984 novel The Goal, Eliyahu Goldratt tells the story of a factory. To increase throughput, find the operation that limits the whole line. Speeding up a machine upstream simply piles up more unfinished work at the constraint.

Remove that constraint and another one becomes visible. Suppose automated review finally becomes reliable. Where will all those newly approved changes start piling up?

## 10. 假设运维和安全也能逐步自动化 [9:00](https://www.youtube.com/watch?v=kspZP5BgkEU&t=540s)

Voss 猜测，下一步卡住团队的会是部署与扩容，再往后是大规模运行时的安全和隐私。人们已经积累了大量解决这些问题的经验，他因此押注，许多做法终究能写下来交给智能体。他给出的时间尺度是五到十年；未来一年，他主要期待代码审查取得进展。

这个推演还有一个前提：人们对软件的需求几乎没有上限。理发店、银行和政府部门的网站难用，往往是因为把它们做好太贵，能做的人又忙着别的项目。成本降下来，过去不值得做的改进就有人愿意做了。

Voss expects deployment and scaling to be next, followed by security and privacy at scale. Because people have accumulated so much experience solving these problems, he bets that many practices can eventually be made explicit enough for agents. He puts this on a five-to-ten-year horizon. Over the next year he mainly expects progress in review.

The argument also assumes almost unlimited demand for software. A hairdresser, a bank or a government office may have a terrible website simply because improving it is expensive and the people who could help are busy elsewhere. Lower the cost and previously uneconomic improvements become worth making.

## 11. 哪些工作最先交给智能体？ [11:21](https://www.youtube.com/watch?v=kspZP5BgkEU&t=681s)

按 Voss 的判断，写代码的成本已经大幅下降，审查与维护紧随其后，部署和扩容可能再晚一些。更难交出去的是决定做什么、怎样才算做好，以及怎样让人用起来愉快。

In Voss’s ordering, implementation costs have already collapsed. Review and maintenance follow, with deployment and scaling further out. The harder tasks to hand off are deciding what to build, defining success and making the result delightful.

## 12. “我要跟踪订单”还算不上一份需求 [11:53](https://www.youtube.com/watch?v=kspZP5BgkEU&t=713s)

顾客说“我要跟踪订单”，市面上有成千上万套软件符合这句话。面包店、汽配店和大型制造厂需要的却是三套完全不同的工作流程。这家店究竟怎样运转、什么事情不能出错，这些知识在店主脑子里，没写进模型权重。想知道就得去找店主谈。

Thousands of products can “track orders.” A bakery, an auto parts store and a large manufacturer mean entirely different things by those words. The details of this particular shop and what must go right are in the owner’s head, not the model’s weights. To find out, talk to the owner.

## 13. 产品判断很难直接复用 [12:58](https://www.youtube.com/watch?v=kspZP5BgkEU&t=778s)

即便是日历和约时间这两个相邻场景，判断产品好不好用的标准也大不相同。往通用工具里塞满配置项，仍可能满足不了某个具体的人。Voss 认为，描述问题并定义解决标准，会是未来十年持续存在的瓶颈。

Even a calendar and a scheduling tool, close as they sound, succeed by different criteria. A general-purpose product can have endless configuration options and still fail the person trying to use it. Voss bets that specifying the problem and defining success will remain the bottleneck for the next decade.

## 14. 工具消解了偶然复杂性，问题本身还在 [13:53](https://www.youtube.com/watch?v=kspZP5BgkEU&t=833s)

Fred Brooks 在《没有银弹》中把软件的难处分为两类。语言、语法和工具带来的是偶然复杂性（accidental complexity）；要弄清业务究竟怎样运转、什么才算解决问题，则属于本质复杂性（essential complexity）。前一类工作快了八倍，整项工作未必跟着快八倍。

In “No Silver Bullet,” Fred Brooks distinguished the accidental complexity of languages, syntax and tools from the essential complexity of the problem itself. Understanding how a business works and what would count as a solution belongs to the latter. Speeding up the former eightfold need not speed up the whole job eightfold.

## 15. 谁写规格说明，谁就在编程 [14:28](https://www.youtube.com/watch?v=kspZP5BgkEU&t=868s)

OpenAI 的 Sean Grove 把代码称为规格说明（spec）的有损投影。按这个说法，把意图和验收条件写清楚的人就在编程，无论名片上印的是工程师、产品经理、立法者还是市场人员。

OpenAI’s Sean Grove describes code as a lossy projection of a specification. In that view, whoever spells out the intent and the acceptance criteria is programming, whether their job title says engineer, product manager, legislator or marketer.

## 16. 把维护者脑中的判断变成可验证的标准 [15:01](https://www.youtube.com/watch?v=kspZP5BgkEU&t=901s)

一件事只要能低成本验证，模型开发者就能围绕它反复训练。Cognition 尝试把“值得合并”的隐含条件写进基准；据 Voss 介绍，Cursor 的 Bugbot 把团队点踩的反馈转成规则，演讲时已积累约 4.4 万条。一旦经验能被明确记录，自动化的边界又会向前挪。

Once a result is cheap to verify, model builders can train against that signal repeatedly. Cognition tried to capture what makes a change mergeable in a benchmark. Voss says Cursor’s Bugbot had accumulated about 44,000 rules by turning teams’ negative feedback into guidance. Each time tacit judgment becomes explicit, the boundary of automation moves.

## 17. 产品决策与实现之间能少几次交接？ [16:00](https://www.youtube.com/watch?v=kspZP5BgkEU&t=960s)

吴恩达提到，有团队一度希望产品经理人数达到工程师的两倍。他给出的另一个方向是让岗位靠得更近：同一个人若懂用户、能决定做什么，又能直接把它做出来，就省去了几次交接。

Andrew Ng described a team that wanted two product managers per engineer. His alternative was to bring the roles closer together. Someone who understands users, decides what to build and can build it directly can skip several handoffs.

## 18. 产品经理和工程师，重新走向同一个岗位 [16:33](https://www.youtube.com/watch?v=kspZP5BgkEU&t=993s)

20 世纪 60 年代，系统分析师的工作是去和业务人员谈，找出他们真正要解决的问题。后来，了解需求和实现软件分别成了产品经理与工程师的职责。Voss 认为，随着实现成本下降，这两份工作又有了合在一起的理由。

In the 1960s, systems analysts talked to people running the business to find out what problem needed solving. Discovery and implementation later became separate responsibilities for product managers and engineers. Voss sees a reason for those jobs to converge again as implementation gets cheaper.

## 19. 产品工程师负责发现需求、定义标准并交付 [16:56](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1016s)

Voss 把这个岗位叫作产品工程师（product engineer）：弄清人们需要什么，说明怎样才算做好，再把产品交出去，具体代码可以让智能体写。Gergely Orosz 在 2019 年把产品意识视为工程师的加分项；在 Voss 看来，以后连刚入行的人也得练这项本领。

Voss calls this role the product engineer: discover what people need, define what good looks like and ship the product, with agents doing the typing. In 2019 Gergely Orosz described product sense as a valuable extra for engineers. Voss expects even new entrants to need it.

## 20. 企业已经在为贴近客户的工程能力付费 [17:50](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1070s)

他拿深入客户现场工作的前线部署工程师（forward deployed engineer）举例：据他引用的招聘数据，2025 年的九个月里，这类职位的招聘信息增长了 800%，平均薪酬约为 24 万美元。岗位名称还没统一，企业已经愿意为这类经验付钱。

Forward deployed engineers, who work closely with customers, are one example. Voss cites an 800% increase in postings for these roles over nine months in 2025 and average compensation of about $240,000. Employers are paying for the skill set even if they have yet to agree on a title.

## 21. 当软件开发不再等同于编程 [18:40](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1120s)

如果把写程序交给智能体，发现问题、判断取舍和交付结果仍然是软件开发。Voss 也提醒听众，他的预测可能有偏见：人很容易相信别人的工作都能自动化，唯独自己最擅长、最享受的那部分不能。他恰好就喜欢把问题想清楚。

If an agent writes the program, discovering the problem, making trade-offs and delivering a solution still count as software development. Voss acknowledges a bias in his prediction: it is tempting to believe every job can be automated except the part you enjoy and do well. His favorite part happens to be figuring out the problem.

## 22. 初级工程师过去靠什么入行？ [19:45](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1185s)

过去，团队给新人一张写得很清楚的工单，等他们交上代码，再逐条解释哪里做得不好。今天，工程师把同样的任务和反馈交给了编程智能体。练手的机会就这样消失了，能独立面对客户的资深工程师却不会凭空出现。

Voss 展示的美国软件开发者就业曲线以 2022 年 10 月为基期。2023 年前后，各年龄组开始分岔：22 至 25 岁群体的就业指数一度从峰值回落 19%，41 至 49 岁群体则继续上升。团队仍然看重经验，可如果新人连第一份工作都拿不到，下一批有经验的人从哪儿来？

Teams used to hand a junior developer a carefully specified ticket, wait for the code and explain what needed changing. Today engineers give the same assignment and feedback to a coding agent. A training opportunity disappears, but experienced engineers who can work independently with customers do not appear out of thin air.

Voss shows US software developer employment indexed to October 2022. The age groups diverge around 2023: employment for 22-to-25-year-olds falls as much as 19% from its peak while employment for the 41-to-49 group continues to climb. Teams still prize experience, but where will the next cohort come from if newcomers cannot get a first job?

## 23. 代码审查曾是一种学徒制 [21:21](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1281s)

代码审查过去还有一项隐形功能：资深同事借着具体改动，把自己的判断教给新人。要培养能独立做产品决策的工程师，不能再指望这种传帮带自然发生。

Review had a hidden function: a senior colleague could use a concrete change to teach a newcomer how to exercise judgment. Teams can no longer count on that apprenticeship happening incidentally if they want engineers who can make product decisions independently.

## 24. 现有培养项目能带出多少人？ [21:42](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1302s)

Voss 估计，Google 的助理产品经理（APM）项目每年培养约 50 人，算上其他公司的类似项目也只有约一千人。他认为至少需要这个规模的十倍。

Voss estimates that Google’s Associate Product Manager program trains about 50 people a year and that comparable programs together produce only about a thousand. He thinks demand calls for at least ten times that scale.

## 25. 让新人去面包店待一周，回来写一份规格说明 [22:21](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1341s)

大学教数据结构，训练营教 React。Voss 想给新人布置另一份作业：去面包店待一周，回来写一份能指导开发的规格说明。看店主怎样接单、追问哪里容易出错，再把观察转成验收条件，这些都需要练习。

据他介绍，IBM 已经在重新设计入门岗位，让新人更早接触客户、练习写规格。工程负责人也得想清楚，自己的团队能提供什么样的训练。

Universities teach data structures and boot camps teach React. Voss would set a different assignment: spend a week with a baker and come back with a specification. Observing how orders come in, asking where things go wrong and turning those observations into acceptance criteria all take practice.

Voss points to IBM’s redesign of entry-level roles around customer conversations and specifications. Engineering leaders need to decide what comparable training their own teams can offer.

## 26. 热爱编程手艺的人，会喜欢下一份工作吗？ [22:57](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1377s)

有些人入行，是因为喜欢干净的抽象、终于揪出顽固 bug 的快感，或是让机器精确执行指令。他们并不想采访面包师。Voss 承认，这些人未必会喜欢新工作。也有人真正迷恋的是敲下第一行代码前的那一刻：突然想通了怎样把眼前的问题变成一套可重复运行的系统。这种创造的乐趣还在。

Some people came for elegant abstractions, the satisfaction of finally cracking a difficult bug or the pleasure of giving a machine precise instructions. They did not sign up to interview bakers. Voss concedes that they may dislike the new job. Others may love the moment just before typing, when they see how to turn a problem into a repeatable system. That creative moment remains.

## 27. 转型的代价和十年后的职业前景 [24:18](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1458s)

家具厂出现后，木工手艺也没有消失。编译器、框架和开源软件都曾省掉大量手写代码的工作，开发者的队伍却扩大了。Voss 预计这次转型会很艰难，但十年后，行业可能容纳更多人，薪酬大体相当，工作内容则更接近产品工程。

Woodworking survived the furniture factory. Compilers, frameworks and open source each eliminated a generation of manual work, yet the profession grew. Voss expects a painful transition, but his ten-year bet is on a larger field with similar pay and jobs that look more like product engineering.

## 28. 先圈出出错时影响面最大的代码 [25:07](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1507s)

Voss 建议先列出一旦出错就会波及大片系统或大量用户的代码，把人工审查的精力留给这些地方。对于容易验证的工作，先想办法自动判断结果好坏，再把这套检查和任务一起交给智能体。

把团队里最有经验的人凭直觉做出的判断，写进规格说明、评分标准（rubrics）和评测（evals）。产品工程师要把“我知道什么样才算对”变成别人也能执行的标准。

Voss recommends identifying code with a large blast radius and concentrating human review there. For work that is cheap to verify, first design an automated way to judge the result. Then give the agent both the job and the check.

Put the judgment of experienced colleagues into specifications, rubrics and evaluations. A product engineer turns “I know what good looks like” into criteria someone else can apply.

## 29. 生产环境才是最后一位审查者 [26:08](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1568s)

代码量增加 741% 并不是目标。该量的是团队实际交付了多少，审查意见中有多少让人改了代码，以及“测试通过”和“维护者愿意合并”之间还差多远。合并之后，还要看软件在真实环境中的表现；让另一个模型按标准检查这些运行结果，也是一种评测。

A 741% increase in code was never the goal. Measure what shipped, how often review comments led to changes and the gap between passing tests and earning a maintainer’s approval. After the merge, watch how the software behaves in production. Having another model grade that behavior against criteria is one form of evaluation.

## 30. 当模型负责构建，人要对什么负责？ [26:38](https://www.youtube.com/watch?v=kspZP5BgkEU&t=1598s)

当模型负责构建，工程师仍要弄清用户需要什么，把好坏的标准写清楚，最后交付人们愿意用的东西。

When models do the building, engineers still have to discover what people need, spell out what good means and deliver something people want to use.
