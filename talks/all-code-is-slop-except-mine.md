# 除了我写的，所有代码都是垃圾：如何把 AI 产出的 Slop 炼成黄金 (All Code Is Slop (Except Mine))

- Speaker: Lauren Tan (Potato / poteto) · SpaceXSI
- Source: [AI Engineer CODE 2026 · btbytes](https://shared.btbytes.com/2026/all-code-is-slop-except-mine.html)
- Published: 2026-11-11
- Added: 2026-12-20
- Duration: 16:55
- Category: AI & Agents, 工程与效率
- Tags: ai-agents, code-quality, verification, engineering

## AI 导览

把 AI 产出的 Slop 炼成黄金，靠的不是多写 `AGENTS.md` 或直接上「软件工厂」，而是按倒金字塔先夯实确定性代码约束与验证底座——当内循环默认产出高质量代码，单月 11,000 PR 与 0.5% 回滚率才会水到渠成。

**作者背景与立场**：Lauren Tan（网名 Potato）是 SpaceXSI 负责 Grok Bot 的工程负责人，也是其自研客户端框架 Dune 的主要设计者。她的经验来自资源充裕、拥有高度代码库控制权的高产 AI 工程团队，天然偏向「用确定性工程约束、定制框架与形式化验证替代口头提示」的强纪律路线。这套做法在可控的新架构和大型高频迭代团队中成效显著，但迁移到历史包袱重或人力有限的传统代码库时，落地门槛往往高于演讲中的理想状态。

- **信任倒金字塔，能进代码就别写自然语言**：底层用架构、类型、Lint 与单测锁死正确路径，中层用运行时与形式化验证检查不变量，顶层只留极薄的规则/Skill；每次纠正 Agent 都应沉淀为确定性检查，避免坏模式像杂草一样被后续 Agent 复制蔓延。
- **把「需要分寸感」的逃生舱全部封死**：SpaceXSI 在自研框架 Dune 中直接禁用业务代码里的 `useEffect`，用 `electron-renderer` / `electron-main` 目录硬隔离加依赖图分析杜绝跨线程引用，甚至禁用 **99% 的代码注释**——防止 Agent 写红字借口为 `setTimeout` 等补丁辩护，改用清晰 Lint 报错倒逼根因修复。
- **进入验证黄金时代，Code Review 收缩为审验证产物**：引入 Feature Map（共享功能词表）+ 自定义 CLI 跑 CDP 运行时验证，并用 **TLA+** 测跨端通知流程、**Lean** 证明虚拟化列表无闪烁、**Bombadil** 做 UI 性质测试、`statechart` 可视化状态机；如今重度用户将约 **70% 的 Token** 投入验证，审 PR 转为审视频、截图与形式化结果。
- **先修内循环，再建外循环软件工厂**：夯实底座后，Grok Bot 团队实现 227 人单月交付 **11,000 个 PR**、日更稳定版、回滚率稳降至 **~0.5%** 且 Electron 性能不降反升；外循环可在每次发版后自动拉起 Cursor 云端项目做全量 Fuzz 并自动合并修复 PR。

阅读提示：全篇最精华的实操案例集中在第 10–26 节（倒金字塔、禁 `useEffect` 与禁注释逻辑）和第 27–36 节（TLA+/Lean/Bombadil 验证体系），第 38–49 节给出了落地后的生产数据与外循环编排。

_由 Gemini Neon (High) 生成_

## 1. 开场：我是 SpaceXSI 的 Potato（Lauren）

大家好。不确定你们能不能看到我的幻灯片，我叫 Potato，也叫 Lauren，很高兴今天能和大家聊聊。或许我们可以给帮我搞定笔记本电脑的技术团队一点热烈掌声。

[掌声]

好，我这边还没看到……啊，出来了。好的，再自我介绍一下，我叫 Potato，在 SpaceXSI 负责 Grok Bot。

Hello everyone. I don't know if you can see my slides, but my name is Potato, also known as Lauren, and I'm very excited to chat with all of you today. Maybe you can get a big round of applause for our tech team helping me with my laptop.

[applause]

Good. I don't see it. Ah, there you go. All right, so again, my name is Potato. I work on Grok Bot at SpaceXSI.

## 2. 你觉得别人的代码都是垃圾（Slop）吗？

能不能快速举个手？在座有多少人曾经看着别人写的代码，心里想着「这全都是垃圾（slop）」？

And can I just get a quick show of hands? How many of you have ever looked at code that somebody else wrote and thought, that's all slop?

## 3. 今天我想说服你：Slop 也能炼成黄金

[笑声] 嗯，我也这么想过。但今天我想说服你，你能把这些垃圾（slop）变成黄金。

[laughter] Well, I have too, but today I'm going to convince you that you can turn that slop into gold.

## 4. 点石成金：演讲核心承诺

[笑声] 嗯，我也这么想过。但今天我想说服你，你能把这些垃圾（slop）变成黄金。

[laughter] Well, I have too, but today I'm going to convince you that you can turn that slop into gold.

## 5. 单月向生产环境交付 3,000 个 PR

于是上个月我干了件疯狂的事：我向生产环境交付了 3,000 个 Pull Request。在智能体（Agents）出现之前，我们从不真正关心提交数量，除了极少数异类。

And so I did something crazy last month, and I shipped 3,000 pull requests to production. Now, before agents, we never really cared about volume, except for the outliers.

## 6. 人人都可成为「代码机器」：新 Meta 是保质提速

在我上一家公司，我们管这种人叫「代码机器（coding machines）」——比如著名的 Brett Taylor，他曾在一个周末重写了整个 Google Maps，生产力高得离谱。而现在有了智能体，任何人都可以成为代码机器。

我的核心论点是：软件工程师的工作——也就是当下做软件工程师的 **meta**——在于想办法在**大幅提升生产力**的同时，**保持甚至提高代码质量**。

And at my previous company, we called these people coding machines: people like Brett Taylor, who famously rewrote all of Google Maps in a weekend, just an insanely productive engineer. And well, with agents, anyone can now be a coding machine.

And my thesis is that the job of a software engineer, the meta of being a software engineer, is figuring out how to maintain or even improve the quality of your code while massively increasing your productivity.

## 7. 比「软件工厂」更底层的词：信任（Trust）

为了实现这一点，有些人喜欢称之为「软件工厂（software factory）」。但我喜欢把它讲得简单点：我认为这一切的核心就是**信任（trust）**。

To get there, some people like to call this a software factory. But I like to keep it simple, and I think of it as all about trust.

## 8. 不是盲目信任，而是投资于智能体的运行环境

这不是盲目信任，而是投资于你的智能体运行环境（agents' environment），让你可以确信智能体会做出正确的事。当然，走到这一步需要投入大量精力。我花了整整六个月，才做到一个月交付上千个 PR——而且很多还是在我睡觉时完成的。但这完全做得到，而且你花的时间会比我短得多。下面我们就聊聊，如何从低信任环境走向高信任环境。

Not blind trust, but investing in your agents' environment so you can trust that your agents are going to do the right thing. Now, it takes quite a lot of effort to get there. And it took me six months to get to a point where I could ship thousands of pull requests, a lot of them in my sleep, but it's certainly possible, and it will take you much less time than I did. So let's start by talking about how we move from a low-trust environment to a high-trust one.

## 9. 从低信任环境走向高信任环境

这不是盲目信任，而是投资于你的智能体运行环境（agents' environment），让你可以确信智能体会做出正确的事。当然，走到这一步需要投入大量精力。我花了整整六个月，才做到一个月交付上千个 PR——而且很多还是在我睡觉时完成的。但这完全做得到，而且你花的时间会比我短得多。下面我们就聊聊，如何从低信任环境走向高信任环境。

Not blind trust, but investing in your agents' environment so you can trust that your agents are going to do the right thing. Now, it takes quite a lot of effort to get there. And it took me six months to get to a point where I could ship thousands of pull requests, a lot of them in my sleep, but it's certainly possible, and it will take you much less time than I did. So let's start by talking about how we move from a low-trust environment to a high-trust one.

## 10. 倒金字塔：时间应该花在智能体环境的哪一层？

这张倒金字塔，展示了我如何思考应该把时间花在智能体环境的哪一层。

So this inverse pyramid is how I think about where to spend time on your agents' environment.

## 11. 底部两层是确定性的：代码架构与静态检查

前两层是**确定性的（deterministic）**，也就是用代码本身来约束：比如良好的 API 设计、架构、重构，或者 Lint 规则、类型系统（type systems）、编译器以及各种测试。你可以把这两层结合起来，限制智能体的操作空间，迫使它们默认就做正确的事。

The first two layers are deterministic, so using your code itself: things like good API design, architecture, refactoring, or using lint rules, type systems, compilers, or different kinds of testing. And you can use both of these layers together to constrain what agents can do and force them to do the right thing by default.

## 12. 中间层是验证：运行时与形式化验证检查不变量

**验证（verification）**——包括运行时验证（runtime verification）和形式化验证（formal verification）——是极好的叠加工具，能用来发现 Bug、检查你希望系统始终维持的性质与**不变量（invariants）**，也能帮你确认智能体是否真正理解了你的目标和意图。

Verification, both runtime and formal, are great tools to layer on to find bugs and check properties and the invariants in your system that you want to hold true, and also help you check whether or not the agent understood your goals and your intent.

## 13. 最顶层只需少量自然语言：规则、技能与 AGENTS.md

最后，才是在顶层叠加少量自然语言文本（prose）：比如规则、Skills、`AGENTS.md`，用来处理那些确实需要人类判断力的事项。

And then finally, you want to layer with a little bit of prose: things like rules, skills, AGENTS.md, things that require judgment.

## 14. 代码库是最大输入：能写进代码就别写进 AGENTS.md

先从代码库说起。智能体根据输入生成输出，因此输入的质量至关重要——而你的代码库恰恰是最大的输入之一。所以每当你纠正智能体时，先想想能不能把它变成一个**确定性检查（deterministic check）**，而不是往规则文件或 `AGENTS.md` 里再塞一行字。因为一旦落进代码里，它的可复现性高得多，也更值得你信任。

But let's start with your codebase. Agents generate their outputs based on their inputs, and so the quality of the input really matters. And it just so happens that your codebase is one of the largest inputs. So whenever you're correcting your agent, think about how you can make that a deterministic check instead of adding another line to your rules or your AGENTS.md, because it's far more reproducible when it's in code, and it lets you trust it more.

## 15. 像打理花园一样维护代码库：从每天 3 个 PR 到 300 个

我喜欢用「花园」来类比代码库。过去代码是几个 PR 几个 PR 慢慢进来的——我还记得 2024 年去上班时，审阅同事写的 3 个 PR，而今天这个数字更接近 **300 个**。

所以现在每个工程师背后都站着一支由成百上千个智能体组成的团队，代码以极快的速度持续涌入，几乎像一条连续的溪流，也几乎像有机体一样鲜活生长。

And the analogy that I like to use is that your codebase is kind of like a garden. Code used to arrive a few pull requests at a time. And I remember going into work in 2024 and reviewing the three pull requests that my colleagues wrote, and today that number is more like 300.

So every engineer is now a team of hundreds or even thousands of agents, and code is arriving so rapidly that it almost feels like a continuous stream, and it almost feels organic, like a living thing.

## 16. 架构约束是混凝土底座，新代码围绕它生长

在这个类比里，你的代码库、你施加的约束和搭建的护栏，就像是混凝土底座，智能体新写的代码会围绕它生长出来——就像图里这栋建筑一样。

And in this analogy, your codebase, the constraints that you impose, the guardrails that you put up, are the concrete foundations that the new code that your agents write grows around, just like the building in this picture.

## 17. 坏模式会像杂草一样被智能体复制蔓延

因此从很多方面看，软件工程师的工作正在变得像园艺。因为代码是智能体最大的输入，任何临时变通（workarounds）、反模式（anti-patterns）、废弃代码和技术债，都很可能被下一个智能体直接照抄——毕竟它看起来就像是代码库里的既定规范。这就好比花园里长了杂草或害虫，不知不觉就会蔓延得到处都是。

And so in many ways, the job of being a software engineer is kind of becoming like gardening, because code is the biggest input for agents. It means that any workarounds, anti-patterns, deprecated code, tech debt, is now likely to be just copied by the next agent, since it looks like the established pattern in your codebase. And it's like you have some weeds or pests growing in your garden, and then they spread everywhere before you know it.

## 18. 让代码库尽可能一尘不染，再看几个真实案例

所以你需要让代码库尽可能干净整洁，确保智能体永远在复制好的东西。好，我们来看几个真实案例。

So you want to make your codebase as pristine as possible so that agents are always copying the good stuff. All right, let's look at some real examples.

## 19. 案例一：Dune —— 为 Grok Bot 打造的有机架构框架

Dune 是我们为 Grok Bot 创建的客户端框架，用来落地「有机架构（organic architecture）」这个理念。它在技术本身上其实没那么花哨，你可以把 Dune 理解成 Electron 应用里的 Next.js。Dune 真正有趣的地方在于，它内置了大量约束和 Lint 规则，把我们多年来做桌面应用的教训都编码了进去。

So Dune is a client framework that we created for Grok Bot to implement this idea for organic architecture. It's not really that interesting technically. You can think of Dune as kind of like Next.js for Electron apps. But the interesting part of Dune is that it has a lot of constraints and lint rules that we've encoded, a lot of the lessons that we've learned building desktop applications.

## 20. 直接禁用 useEffect：需要微妙技巧的 API 最易产出 Slop

其中一条教训是：**任何需要微妙分寸才能用好的东西，往往都会产出垃圾代码（slop）**。最经典的例子就是 React 里的 `useEffect`，对吧？它确实有适用场景，但也经常被滥用。有人开玩笑说，用好 `useEffect` 需要拿个博士学位。换句话说，它非常需要分寸感，而智能体并不擅长这个。

所以我们的解法很干脆：在业务代码里直接**禁用**它，只允许在 Dune API 内部的少数地方使用。这样一来，这个问题就被彻底根除了，我们再也不用在 Code Review 里抓它了。

And one such lesson is that anything that requires nuance to use well often leads to slop. Your classic example is useEffect in React, right? It has its use cases, but it's often misused. Some people joke that you need a PhD to use useEffect. In other words, it really requires a lot of nuance to use well, and agents are not good at using it.

So our solution has been to just ban it in product code, and it's really only allowed in some places inside of Dune APIs. And effectively this problem has now been categorically eliminated, and we never need to catch that during code review again.

## 21. 通过目录结构提供上下文：Cursor 曾遭遇的线程混引

另一个很有趣的模式是「通过目录结构提供上下文（context through directory structure）」。我们在 Cursor（一个 Electron 应用）里见过一种反模式：智能体经常把主线程（main-thread）代码引入到渲染线程（renderer thread）中，结果导致长任务（long tasks）和界面卡顿（jank）。

Another interesting pattern that we use is context through directory structure. So one anti-pattern that we saw with Cursor, which is an Electron app, is that agents would often import main-thread code into the renderer thread, which would cause long tasks and jank.

## 22. electron-renderer 与 electron-main 硬隔离

所以在 Grok Bot 和 Dune 里，我们把它做成了非常直白的约定：顶层直接设两个目录，字面意思就叫 `electron-renderer` 和 `electron-main`，然后通过依赖图分析器（dependency graph analyzer）和 Lint 规则严禁二者互相引用。设置这些 Lint 规则其实很简单，但它意味着我们在 Code Review 里又少了一件需要操心和审查的事。

So in Grok Bot and in Dune, we've made this very, very conventional. We have these two top-level directories literally called electron-renderer and electron-main, and imports between them are forbidden or banned by our dependency graph analyzer and some lint rules. And again, these are simple lint rules to set up, but it means one less thing that we need to review and think about during code review.

## 23. 警惕智能体滥用 Markdown 与注释为偷懒辩护

我发现的另一件让人意外的事是：智能体会把 Markdown（文档、代码注释、规则、Skills）当成写借口的地方，用来解释为什么自己没有做正确的事。或者——不知道你们有没有遇到过——它们会对你做的一次小小纠正过度反应（over-rotate），把它当成一条永远不能打破的铁律。下面再看一个来自 Cursor 的例子。

And then one more surprising thing that I've seen is agents using markdown, so things like documentation, code comments, rules, or skills, and they use this as a place to write down their justifications for not doing the right thing. Or, I don't know if you've ever seen this, but they'll over-rotate on some small correction that you made, and they treat it like a hard rule that can never be broken ever again. And here's another example from Cursor.

## 24. 指令式定时器引发 GC 抖动，红字注释让错误疯狂扩散

智能体特别喜欢用指令式定时器，比如 `setTimeout`、`requestAnimationFrame`、`requestIdleCallback`。它们把这些当成快速补丁（quick fixes），去掩盖 VS Code 指令式风格与 React 声明式风格之间的架构冲突。结果是，我们的架构选择同时拖垮了客户端性能和智能体表现。

如果你做过 JavaScript 性能优化就知道，大量快速创建又销毁的定时器会引发频繁的重度垃圾回收（major GC），导致严重延迟和卡顿。而最糟糕的是，智能体还写了一大堆代码注释（就像图中红字那样），解释为什么这个快速补丁是合理的。不知不觉间，定时器蔓延得到处都是，应用性能一落千丈。

So agents really loved using imperative timers, so things like setTimeout, requestAnimationFrame, requestIdleCallback. And they were using these as quick fixes because they were really patching over an architecture clash between VS Code's imperative style and React's declarative style. So our choice of architecture actually made both the client and the agent performance much worse.

And if you've ever done any performance work in JavaScript, you'll know that when you have tons of timers being rapidly created and destroyed, it causes a lot of major garbage collection, which causes a lot of lag and jank. But the worst part is that agents wrote a lot of code comments, like you can see in red here, explaining why this quick fix was justified, and before you know it, we had timers spreading everywhere and the performance of the app really suffered.

## 25. Grok Bot 禁用 99% 的注释：用报错信息倒逼根因修复

到了 Grok Bot，我们吸取了这个教训，决定直接**禁用 99% 的注释**。因为注释极易过时，人类本来也懒得看那些垃圾注释，而且它还会给智能体留一个「逃生舱（escape hatch）」，在遇到困难时给自己找借口不做正确的事。

注释最致命的问题在于**不可强制执行（not enforceable）**。看似好意——「我提醒下一个智能体别这么干」——其实根本无法信任。所以在 Grok Bot 和 Dune 中，我们现在用 Lint 规则给出非常清晰、有帮助的报错信息，直接告诉智能体去修复**根因（root cause）**，而不是在外面打补丁。

Now in Grok Bot, we learned our lesson there and we decided to just ban 99% of comments, because they go stale easily. Humans just really don't bother reading the comment slop anyway. And again, it gives an agent an escape hatch to justify not doing the right thing because it's hard.

And the worst part about comments, though, is that they're not enforceable. So what seems well-intentioned, like I'm going to tell the next agent not to do something, never ends up actually being anything that you can trust. So in Grok Bot and in Dune, we now have lint rules that give good and very helpful error messages telling the agent to fix the root cause, the real problem, rather than just patch around it.

## 26. 通用原则：每次纠偏都沉淀为检查，直到无需人工审 PR

所以我们的通用原则是：每当你纠正智能体一次，就把它变成一条确定性检查，或者思考如何通过更好的 API 设计、更好的架构从根本上消除这类问题。只要你坚持做足够多次，就会发现 Code Review 里要盯的东西越来越少。直到某一刻，你会意识到已经没什么可审的了，完全可以让智能体自动合并绝大多数 PR。

And so our general principle is that every time we correct our agents, it turns into one of these deterministic checks, or we think about how to categorically eliminate that problem in the code through better API design, through better architecture. And if you do this enough times, you'll find that you have just less things to look out for in code review. And at some point, you'll realize there's nothing left to review, and you can just let agents merge most of their own pull requests.

## 27. 验证（Verification）：Code Review 收缩为审阅验证产物

好，继续往下。**验证**也是提升智能体自主性、增强我们对产出信任度的关键一环。如今我们的 Code Review 流程，其实已经收缩成直接审阅**验证产物（verification artifacts）**：比如视频、截图、图表以及形式化验证结果。

All right, moving on. Verification is also a really big part of how we make our agents more autonomous and also increase our confidence and trust in their work. And our code review process has now really shrunk into looking at verification artifacts instead: things like videos, screenshots, diagrams, formal verification.

## 28. 运行时验证与 Feature Map：给智能体一套共享词表

最基础的例子是**运行时验证（runtime verification）**。说白了，就是让智能体能自己把代码跑起来，并使用人类开发者也在用的调试工具，比如 Chrome DevTools Protocol。

在我们的运行时验证 Skill 里，有一个叫 **feature map（功能地图）**的东西，本质上就是一份从用户视角出发的应用功能站点地图。有了它，当你说「左侧边栏里那个小玩意儿」时，智能体就再也不用瞎猜了。

And the most basic example of this is runtime verification, which is just a fancy way of saying giving your agent a way to run the code for itself and use debugging tools that human developers use as well, like the Chrome DevTools protocol.

In our runtime verification skills, we have this thing that we call a feature map, and that's basically kind of like a sitemap of all of the features that are available in your application from the user's point of view. And so with this, agents don't need to guess when you say, you know, "the thingy in the left sidebar."

## 29. 在 Skill 中封装自定义 CLI：省 Token 且可测试

它为我们提供了一套共享词汇（shared vocabulary）。同时，我们还在这些 Skill 里封装了自定义 CLI，让智能体每次都能直接复用现成的 CLI 和驱动器（driver）——既大幅节省 Token 消耗，本身又是可测试的。

It gives you some shared vocabulary, and we also make use of custom CLIs inside these skills so that agents can reuse the CLI and the driver every time, which cuts down on token usage and is also testable.

## 30. 形式化验证实践：用 TLA+ 查流程、用 Lean 证算法

最近我们也开始探索**形式化验证（formal verification）**。比如我们现在用 **TLA+** 对关键用户流程（如跨多设备、多平台的通知机制）做模型检测（model checking）；也用 **Lean** 来证明特定算法——比如我们自研了虚拟化列表库，就用 Lean 来验证它不会出现闪烁或抖动问题。

这套方法目前仍在实验中，但整体看起来非常有前景。我们已经借此抓到了不少 Bug。当然它绝不是银弹，我们只是把它当作智能体环境里的又一个工具、又一道防线。

And then recently we've also started looking at formal verification. So we now use TLA+ to do some model checking of major user flows, such as notifications across multiple devices and platforms. We use Lean as well for proving certain algorithms. For example, we wrote our own custom virtualization library, and we use Lean there to check that we don't have flickering or jittering problems.

And we're still experimenting with this approach. Overall it seems very promising. We've already found quite a few bugs with formal verification, but it's certainly not a silver bullet, and we're treating it as another tool, another layer in our agents' environment.

## 31. 用 Bombadil 做 UI 的基于性质测试（Property-Based Testing）

这段视频播得非常快，展示的是我们刚启动的另一个方向：针对 UI 的**基于性质测试（property-based testing）**。我们用了叫 **Bombadil** 的库，目前它也已经帮我们抓到了几个 UI Bug。

And then this is a very fast video, but another thing that we just started looking at is property-based testing as well for UIs. So we use this library called Bombadil. And this has also caught a few UI bugs for us already.

## 32. Cindy 的困惑：半年前因隐蔽 Bug 不敢信任智能体

好，拉远一点看。我看到过 Cindy 发的一条推文：六个月前，她说自己没办法信任智能体，因为总有一些极其隐蔽的 Bug 被混进来合并掉了。

Okay, so zooming out, I saw this tweet from Cindy, and six months ago she said that she was talking about not being able to trust her agents because of subtle bugs that were getting merged.

## 33. 半年后：她每天 70% 的 Token 都花在了验证上

她当时真正缺的，其实就是验证流程。而六个月后的今天，她说自己每天 **70% 的 Token** 都用在了验证上。这和我自己的观察完全吻合——我绝大部分的 Token 消耗也同样花在了验证上。

And really what was missing for her in being able to trust her agents was the verification process. And now six months later, she says that 70% of her daily tokens go into verification. And I'd say that that tracks with what I see as well, that most of my token usage goes to verification.

## 34. 这些技术其实都不算新鲜

如果仔细审视我们的流程，就会发现这里面没有哪一项技术是过去从未有过的新发明。

And if you really look closely at our process, none of these things here are new or novel techniques that we've never had before.

## 35. 软件测试与验证的黄金时代：智能体拉低了使用成本

它们只是优秀的软件工程工具，只是以前理解、编写和维护成本太高，贵到用不起。而智能体大幅压低了这个成本。我们真的正在进入**软件测试与验证的黄金时代**，因为智能体让我们能够以前所未有的深度和广度，以经济划算的方式测试一切。

These are just good software engineering tools, but ones that might have been prohibitively expensive to use before, as they were hard to understand or write or maintain. But agents drastically cut this cost down. And really, we're entering a golden age of software testing and verification because agents let us test everything to a much greater degree than used to be economical.

## 36. pstack 的 statechart 技能：从用户视角可视化状态机

形式化验证还能帮你更清晰地推演产品本来应该如何运作，以及智能体是否真的理解了你的意图和目标。我在自己的插件 **pstack（potato stack）**里写了一个叫 `statechart` 的新 Skill，用来从用户视角可视化状态机。把它和视频、截图放在一起审阅，我感觉轻松多了，效果非常好。不好意思闪到大家眼睛了。

好，下面我们来看看「应许之地」长什么样——做完所有这些投入之后，你会收获什么？

And then formal verification can also help you better reason about how your product should work and whether your agents really understand your intent and goals. I made this new skill called statechart in my plugin, pstack (potato stack), which helps you visualize state machines from the user's point of view. And I find this much easier to review alongside the videos and screenshots that we provide. And so that's been great. Sorry for the flashbang.

Okay, now let's look at what the promised land looks like. What do you get in return for all of this investment?

## 37. 走向「应许之地」：前期投入的真实回报

形式化验证还能帮你更清晰地推演产品本来应该如何运作，以及智能体是否真的理解了你的意图和目标。我在自己的插件 **pstack（potato stack）**里写了一个叫 `statechart` 的新 Skill，用来从用户视角可视化状态机。把它和视频、截图放在一起审阅，我感觉轻松多了，效果非常好。不好意思闪到大家眼睛了。

好，下面我们来看看「应许之地」长什么样——做完所有这些投入之后，你会收获什么？

And then formal verification can also help you better reason about how your product should work and whether your agents really understand your intent and goals. I made this new skill called statechart in my plugin, pstack (potato stack), which helps you visualize state machines from the user's point of view. And I find this much easier to review alongside the videos and screenshots that we provide. And so that's been great. Sorry for the flashbang.

Okay, now let's look at what the promised land looks like. What do you get in return for all of this investment?

## 38. Grok Bot 团队速度起飞：单月交付 11,000 个 PR

在 Grok Bot 团队，我们的研发速度正在起飞并持续加速。上个月，整个团队向生产环境交付了夸张的 **11,000 个 Pull Request**，这个数字简直疯狂。我们的客户端发版频率也大幅提升，现在差不多**每天都会切一个稳定版**。

So, on the Grok Bot team, our velocity is taking off and rapidly increasing. And last month, our team shipped a ridiculous 11,000 pull requests to production, which is a wild number. And our pace of releasing the client has also increased, and we cut a new stable version about once a day.

## 39. 每天发布一个稳定版：交付节奏全面提速

在 Grok Bot 团队，我们的研发速度正在起飞并持续加速。上个月，整个团队向生产环境交付了夸张的 **11,000 个 Pull Request**，这个数字简直疯狂。我们的客户端发版频率也大幅提升，现在差不多**每天都会切一个稳定版**。

So, on the Grok Bot team, our velocity is taking off and rapidly increasing. And last month, our team shipped a ridiculous 11,000 pull requests to production, which is a wild number. And our pace of releasing the client has also increased, and we cut a new stable version about once a day.

## 40. 227 人参与贡献：顺手贡献者也能安全落地

核心团队交付量大幅增长的同时，还有大量并不总是掌握完整上下文的临时或「顺手」贡献者（drive-by contributors）也在提交代码。十月份，大约有 **227 人**至少提交并贡献了一个 PR。

And then the core team is also shipping much more. And we also have a lot more casual or drive-by contributors who don't always have a lot of context, but they're also contributing. And in October we had about 227 people who contributed at least one pull request.

## 41. 高速并没有带来混乱：回滚率稳降至约 0.5%

看到速度飙升成这样，你心里可能在想：这不会变成一团糟吗？不会全都是垃圾代码（slop）吗？但实际上，被回滚（revert）的 PR 比例反而相对下降了，稳稳保持在 **0.5% 左右**。

So despite this velocity accelerating, you might be thinking to yourself, isn't this going to be chaos? Isn't this going to be a bunch of slop? But actually, the number of PRs that get reverted has actually gotten lower on a relative basis and is steady at about half a percent.

## 42. 性能不降反升：仍是 Electron，但快过多数 Agent UI

不过我认为这套发版节奏和 PR 规模最令人惊艳的一点在于：Grok Bot 的性能不仅保持稳定，而且相比刚发布时在多个维度上都**变快了**——启动、打字输入、新建对话、切换对话，全都更快了。别忘了 Grok Bot 目前还是个 Electron 应用，客观上是有天花板的，对吧？但它的速度已经远超市面上很多其他 Agent UI 了。对于一个迭代如此凶猛、参与人数如此众多的 Electron 应用来说，我觉得这成绩相当不错。

But I think the really interesting thing about this shipping pace and this volume of pull requests is that the performance of Grok Bot has stayed not just stable, but has improved on multiple dimensions compared to when we launched. So startup, typing, opening new chats, switching chats, all of this has gotten faster. And keep in mind Grok Bot is still an Electron app for now, so there is a ceiling, right? But it's already much faster than many other agent UIs out there. And for an Electron app with this high velocity and this many people contributing, I'd say that's pretty good.

## 43. 启动、输入、切会话全面提速的实证

不过我认为这套发版节奏和 PR 规模最令人惊艳的一点在于：Grok Bot 的性能不仅保持稳定，而且相比刚发布时在多个维度上都**变快了**——启动、打字输入、新建对话、切换对话，全都更快了。别忘了 Grok Bot 目前还是个 Electron 应用，客观上是有天花板的，对吧？但它的速度已经远超市面上很多其他 Agent UI 了。对于一个迭代如此凶猛、参与人数如此众多的 Electron 应用来说，我觉得这成绩相当不错。

But I think the really interesting thing about this shipping pace and this volume of pull requests is that the performance of Grok Bot has stayed not just stable, but has improved on multiple dimensions compared to when we launched. So startup, typing, opening new chats, switching chats, all of this has gotten faster. And keep in mind Grok Bot is still an Electron app for now, so there is a ceiling, right? But it's already much faster than many other agent UIs out there. And for an Electron app with this high velocity and this many people contributing, I'd say that's pretty good.

## 44. 先修代码库与验证，再谈搭建软件工厂

所以在你急着搭建软件工厂、把一切能自动化的东西都自动化之前，每当你纠正智能体时，请先试着去**改进代码库**。先写一条 Lint 规则防止新的反模式继续出现，然后把旧的坏模式也清理干净，最后确保你的验证体系足够扎实。

So before you jump into building out a software factory and automating everything that you can, whenever you correct your agent, try and do it by improving your codebase first. Start with a lint rule to prevent new occurrences of anti-patterns, and then clean up those old patterns as well, and then make sure that your verification story is really strong.

## 45. 如果内循环产出的是 Slop，自动化只会放大 Slop

这些工作本来就是自动化的前提。如果你的**内循环（inner loop）**产出的就是垃圾代码（slop），那么自动化这个循环只会生产出**更多垃圾**，逼着你往问题里砸进越来越昂贵的 Token。

A lot of this work is a prerequisite to automation anyway. And if your inner coding loop produces slop, then automating that loop just produces more slop, and you need to throw more and more and more tokens at the problem, which we all know is very expensive.

## 46. 夯实底座之后，搭建属于你的工厂水到渠成

而一旦你在代码库、静态分析、运行时验证和形式化验证上做好了这些投入，就会发现基于这套底座能做到的事情多得惊人，你也可以非常轻松地在上面搭起属于自己的软件工厂。

And once you've made these investments into code, into your codebase, static analysis, runtime and formal verification, you'll start to find that many things become possible with these foundations, and that you can really easily build your own factory on top of these foundations.

## 47. 地基已固，上层建筑自然生长

而一旦你在代码库、静态分析、运行时验证和形式化验证上做好了这些投入，就会发现基于这套底座能做到的事情多得惊人，你也可以非常轻松地在上面搭起属于自己的软件工厂。

And once you've made these investments into code, into your codebase, static analysis, runtime and formal verification, you'll start to find that many things become possible with these foundations, and that you can really easily build your own factory on top of these foundations.

## 48. 当内循环就绪：用 Grok Bot 编排外循环

等你准备好之后，Grok Bot 就是构建这套**外循环（outer loop）**的绝佳工具。

And when you're ready, Grok Bot is a great way to build that outer loop.

## 49. 每次发版自动拉起 Cursor 云端项目做 Fuzz 与自动合并

我们内置了海量连接器（connectors）和例程（routines），可以启动 Cursor 云端智能体与项目，让你编排成百上千个智能体。举个简单的例子：现在每当我们切一个新版本，Grok Bot 就会自动拉起一个新的 Cursor 项目，对整个应用、整个构建产物做**模糊测试（fuzz）**——像真实用户一样运行并使用它来找出 Bug。

然后它会针对找到的每一个 Bug 自动提修复 PR，并且直接**自动合并**——听起来很疯狂对吧？但之所以敢这么干，正是因为我们的代码库足够好，PR 默认就是高质量的，绝大多数合并进来的业务代码已经不再需要人工深度审阅了。

We have tons of connectors, routines that can kick off Cursor cloud agents and projects, which let you orchestrate hundreds or even thousands of agents. And as a quick example, whenever we cut a new release now, Grok Bot will automatically spin up a new Cursor project for us that will fuzz the entire application, the entire build, and it will find bugs by running the app and using it like a real user.

And then it's going to open fix PRs for each of those bugs that it finds, and it's going to auto-merge them, as crazy as that sounds. And that's because our codebase is good enough that pull requests tend to just be good by default. And most product code that we land no longer really requires deep human review.

## 50. 结语：扎实底座 + 有机架构 = Slop 变黄金

所以，当你拥有扎实的基础设施和良好的有机架构时，你就能把垃圾（slop）变成黄金，在毫不妥协质量的前提下实现高质量、高速度交付。我叫 Potato，也叫 Lauren，再次感谢大家听我的分享。

So when you have solid foundations and good organic architecture, you can turn slop into gold and you can ship with high quality, high velocity, without compromising on quality. My name is Potato, also known as Lauren. Thank you again for listening to my talk.
