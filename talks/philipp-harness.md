# 我删掉了 90% 的 Agent Harness，结果反而更好 (I Deleted 90% of My Harness)

- Speaker: Philipp Schmid · Google DeepMind
- Source: [AI Engineer · YouTube](https://www.youtube.com/watch?v=AnUH-wLTizU)
- Published: 2026-12-07
- Added: 2026-12-20
- Duration: 15:59
- Category: AI & Agents, 工程与效率
- Tags: ai-agents, engineering

## AI 导览

随着推理与编码模型持续「吞噬」脚手架，把 16 个专用工具与 12k 系统提示词删到只剩单个 Bash 工具后，强模型反而以 1/3 的调用轮次和近一半的 Token 成本完成同样任务。

**作者背景与立场**：Philipp Schmid 任职于 Google DeepMind，负责 Gemini API 与 Agent 生态布道，本场演讲同时包含对 Gemini 4 Carbon 与 Gemini Decision 1 等自家新模型的发布演示。立足前沿基础模型厂商的视角，他力推「删繁就简、让更强模型吞噬复杂脚手架」的极简架构，这与模型实验室普遍认为价值向底层模型收敛的行业判断高度一致。其实验数据对避免过度工程很有警示意义，但在强调权限审计、低成本小模型或强合规的生产环境中，脚手架的取舍仍需因地制宜。

- **给模型一台电脑，而非零碎工具箱**：单一 Bash 工具 + 文件系统即可原生承接长耗时后台日志、CLI 递归 Subagent 与 Markdown 记忆/规划，系统提示词从 12.4k Token 压缩至 574 Token。
- **单看准确率会掩盖脚手架摩擦账单**：在 DeepSWE 等评测中，复杂工具链与纯 Bash 准确率几乎持平，但前者因被迫逐轮编辑多烧近 2 倍成本；2027 年的核心评测指标必须是**每解决一任务的 Token 效率**。
- **Bash 红利随模型变强呈非线性放大**：较弱模型（Gemini 3.5 Flash）换纯 Bash 几乎零收益（仍按单步工具思维跑 21 轮），而强模型（Gemini 4 Carbon）会在单次调用内用 `rg` 精准检索 + 内联 Python 一次改完多文件并连跑测试，把 19 次调用压缩到 6 次。
- **Bash 之后的下一站是 Code Mode**：提供单一 `exec(code)` 工具执行 TypeScript/Python 调用带类型定义的 MCP，既能在单轮编排数十次 API 调用只回传摘要，又比原始 Shell 字符串更易做安全审计与权限代理。

阅读提示：第 9–10 节的成本/轮次数据和第 12–20 节的两代模型轨迹并排对比最见真章；每逢新旗舰模型发布，都值得按第 22 节的建议做一次「删工具减法实验」。

_由 Gemini Neon (High) 生成_

## 1. 半年高强度发布：从 5 月 Google I/O 到 11 月 [0:20](https://www.youtube.com/watch?v=AnUH-wLTizU&t=20s)

回顾 Google DeepMind 过去半年的节奏：5 月是 Google I/O，今天是 11 月 11 日，我们几乎每隔几周就会发布新模型。

昨天我们开放了 Gemini 4 Carbon（Google AI Ultra 订阅用户可在 Antigravity、Gemini App 和 AI Studio 中使用）。Carbon 在 Cursor Bench 和 Perplexity 基准上都排第一，Google 内部也已重度使用。

If we look at what we've been doing at Google DeepMind over the last six months: in May we had Google I/O, and today is November 11. We've been shipping relentlessly—essentially releasing new models every few weeks.

Yesterday we made Gemini 4 Carbon available. If you're a Google AI Ultra subscriber, you can use it in Antigravity, the Gemini app, and AI Studio. Carbon is #1 on the Cursor Bench eval and #1 on the Perplexity benchmark, and internally at Google we've already been using it heavily.

## 2. 今日发布：Gemini Decisions API 与 Decision 1 [1:20](https://www.youtube.com/watch?v=AnUH-wLTizU&t=80s)

更让人兴奋的是，大约一小时前我们发布了 Gemini Decisions API 及首个决策模型 Gemini Decision 1（定位类似 Jev）。

它原生支持所有 Gemini 多模态输入（文本、音频、图像、视频、PDF），单次请求最多可并行回答 1,000 个有界问题；含网络开销的端到端延迟仅 150–250 ms，定价为每百万 Token 0.10 美元。

Even more exciting: roughly an hour ago we launched the Gemini Decisions API with our new Gemini Decision 1 model—a similar model to Jev.

It supports all existing Gemini inputs natively (text, audio, images, video, and PDFs) and lets you ask up to 1,000 bounded questions in a single request. Average end-to-end latency including network overhead is 150–250 ms, at $0.10 per 1M tokens.

## 3. 通往同一奖励的两条路径：10 轮工具调用 vs 2 轮 Bash [2:46](https://www.youtube.com/watch?v=AnUH-wLTizU&t=166s)

模型是如何学会做 Agent 工作的？在后训练（Post-training）阶段，我们给模型任务、工具集、计算环境和最终的验证器（Verifier），模型自行尝试调用工具，仅凭验证器的奖励分数更新权重——并没有人规定它必须用哪套工具。

看同一代码仓库修改的两条路径：路径 A 使用专用文件工具（read_file、edit_file），需要约 10 轮对话、消耗约 60k 输入 Token；路径 B 只用一段内联 Bash 脚本加最终回复，仅需 2 轮、约 7k Token——效果完全一样，Token 消耗却差了近 10 倍。

So how do models get good at agentic work? In post-training, we have a task, a model with a set of tools, a compute environment, and a verifier at the end. The model tries different tools to solve the task, and we update the model based on the verifier's score—nobody tells the model which tools to use; it only receives reward feedback.

Look at two paths to the exact same result: Path A uses dedicated filesystem tools (read_file, edit_file) and takes roughly 10 turns (~60k input tokens). Path B uses a single inline Bash script plus the final answer—just 2 turns (~7k tokens), around 10x fewer tokens for the exact same repository change.

## 4. 我的实验：模型到底还需要多少 Harness？ [3:02](https://www.youtube.com/watch?v=AnUH-wLTizU&t=182s)

我自己的习惯是每隔大约半年从零重写一次 Coding Agent Harness，不断拷问自己：完成同样任务，这套脚手架到底还剩多少是刚需，哪些已经沦为多余的开销？

In my own experiment, roughly every six months I rebuild a coding agent harness from scratch and ask: how much of the harness do I really need to solve the same tasks, and what is just overhead that the model no longer needs?

## 5. 2025 年的典型 Coding Agent：约 16 个工具与满屏规则 [3:25](https://www.youtube.com/watch?v=AnUH-wLTizU&t=205s)

回看 2025 年的典型 Coding Agent：通常挂着 10 到 20 个工具（专门的文件编辑、规划、待办清单工具），系统提示词里塞满繁琐规则（甚至明令禁止在 Bash 里用 find/grep，强迫模型走专用工具）。这套方案当时确实有效，但时代已经变了。

Look at a typical coding agent harness from 2025: roughly 10 to 20 tools—dedicated tools for file editing, planning, to-do lists—plus a long list of system prompt rules telling the model what to do and what not to do (even forbidding find/grep in Bash in favor of dedicated tools). That worked, of course, but a lot has changed since then.

## 6. 四次从零重构：每一次，模型都在吞掉一层脚手架 [4:00](https://www.youtube.com/watch?v=AnUH-wLTizU&t=240s)

大约两年前我的第一次实验还算不上 Agent，而是硬编码步骤的工作流（当年 RAG 很火：规划 → 检索 → 反思 → 生成）。随后出现了挂满细粒度工具的早期 ReAct Agent，再到 2025 年 10–20 个工具的 Coding Agent。

而在最近这次重构里，我尝试只给 Agent 留一个工具——结果非常令人振奋。

My first rebuild roughly two years ago wasn't really an agent—it was a fixed workflow with predefined steps (RAG applications were popular: planner, search, reflection, then answer). Next came early ReAct agents with fine-grained tools for every action, followed by 2025 coding agents with 10–20 tools.

In my latest rebuild, I wanted to see what happens if I give my agent only one tool—and the outcome was pretty exciting.

## 7. 单工具 Agent：给模型一台电脑，而不是工具箱 [4:33](https://www.youtube.com/watch?v=AnUH-wLTizU&t=273s)

这个单工具 Agent 的运转方式与普通 Agent 无异，区别在于它只有一个工具：Bash——相当于给模型一台沙盒电脑，而非一个塞满零碎工具的工具箱。每次调用在干净的子 Shell 中运行，支持命令参数、面向用户的简短描述，以及异步超时阈值。

当命令运行超过阈值（例如启动 Web 开发服务器或长耗时构建）时，工具调用会自动返回并交给模型一个本地文件句柄，方便它稍后检查进程状态。

This 1-tool agent works like any other agent, except its only tool is Bash—giving the model a sandboxed computer instead of a toolbox. Each call runs in a clean subshell with a command argument, a short user-facing description, and an async timeout parameter.

If a command runs longer than the wait threshold (e.g. a dev server or long build), the tool call resolves and returns a local file handle so the model can inspect the running process later.

## 8. 仅靠 Bash 与文件系统，搞定后台任务、子 Agent 与记忆 [5:20](https://www.youtube.com/watch?v=AnUH-wLTizU&t=320s)

这一个 Bash 工具几乎覆盖了过去所有专用工具的场景：长耗时任务前台启动、超时自动转后台并流式写日志，模型通过文件句柄随时查日志；只要 Agent 本身是 CLI，就能用 Bash 递归调用自己，省掉专门的 Subagent 工具；有了文件系统，规划和记忆直接写 Markdown 文件即可，无需专用 Planning 或 Memory 工具。

That single Bash tool covers almost everything we used dedicated tools for: long-running work starts in the foreground and automatically moves to the background with a file handle so the model can read streamed logs; if the agent is a CLI, it can invoke itself via Bash instead of needing a separate subagent tool; and with the filesystem available, the model can track plans and memory in Markdown files without dedicated planning or memory tools.

## 9. 系统提示词瘦身：每个点代表发送前要读的 100 Tokens [6:10](https://www.youtube.com/watch?v=AnUH-wLTizU&t=370s)

系统提示词的演进轨迹完全一样。图中每个圆点代表模型在看到你的问题前必须先读的 100 个 Token：2025 年中期的 16 工具 Agent 每次请求要带 12.4k Token 的指令和工具定义，而我 2026 年的单工具 Agent 只要 574 个 Token。

问题同样直击要害：过去那些教模型怎么干活的指令，现在有多少已经内化进模型本身了？

System prompts evolved the same way as tools. Every dot here is roughly 100 tokens the model reads before your prompt. Mid-2025 coding agents sent massive instruction blocks (12.4k tokens) on every single request, compared to 574 tokens in my 2026 one-tool agent.

The same question applies: how much of that guidance do we still need to provide, and how much is already part of the model?

## 10. 同一模型、同一任务：47 次模型调用 vs 18 次 [7:05](https://www.youtube.com/watch?v=AnUH-wLTizU&t=425s)

为了量化脚手架到底是助力还是阻力，我在多套 Harness 上跑了系统评测。这是 Gemini 4 Carbon 在 DeepSWE 任务上对比「结构化工具（读/写/搜/grep）」与「纯 Bash」的轨迹。

结构化工具前期确实能并行读文件，但一旦进入改代码阶段，就退化回每轮只做一次编辑——最终耗费 47 次模型调用、4.2M Token，而纯 Bash 仅用 18 次调用、1.7M Token 就通过了测试。

To find out how much of the harness helps versus gets in the way, I ran evaluations across multiple harnesses and toolsets. Here is a DeepSWE eval task run with Gemini 4 Carbon comparing structured tools (read, write, search, grep) against Bash-only.

The structured-tool run reads files in parallel at the start, but once code edits begin it falls back into making one edit per turn—taking 47 model calls and 4.2M tokens versus 18 calls and 1.7M tokens with Bash alone.

## 11. 四套 Harness 横评：准确率相差无几，成本差近 2 倍 [8:40](https://www.youtube.com/watch?v=AnUH-wLTizU&t=520s)

把范围扩大到我自建的约 350 个任务评测集（涵盖编程、知识工作与终端操作），固定使用 Gemini 4 Argon 横评 4 套 Harness：纯 Bash、Bash + view_media（因为 `cat screenshot.png` 只会吐出撑爆上下文的二进制乱码，必须补一个看图工具），以及两套结构化文件工具框架。

如果只看 Score 准确率，四者几乎难分伯仲（单次运行下的微小差距很可能是噪声）。但一看单任务 Token、缓存命中率和单任务美元成本，差距立刻显现：Bash + view_media 比复杂多工具框架便宜近 2 倍——只盯准确率根本发现不了这笔隐性账单。

At broader scale, I tested four agent harnesses across my own eval set of ~350 coding, knowledge-work, and terminal tasks using Gemini 4 Argon: Bash-only, Bash + view_media (because `cat screenshot.png` returns raw binary that fills context without letting the model see the image), and two structured-tool harnesses.

Looking only at the score column, all four land within a few points (one run per task, so small gaps may just be noise). The real difference shows up in tokens per task, cache hit rate, and dollars per task: Bash + view_media was nearly 2x cheaper than the heavier multi-tool harnesses—something you would completely miss if you only looked at accuracy.

## 12. 实战 Demo：在 Pi 框架上对比默认工具与纯 Bash [9:14](https://www.youtube.com/watch?v=AnUH-wLTizU&t=554s)

为了直观演示，我用配置工具极简的 Pi Harness 录了四组对比：用同一个重构需求（将计费参数 `amount` 改名为 `amount_cents` 并更新所有调用方与测试），分别测试半年前的 Gemini 3.5 Flash 和最新的 Gemini 4 Carbon，各自跑一遍 Pi 默认工具和纯 Bash。

To show this in action, I recorded a four-way demo using the Pi harness, which makes it trivial to configure which tools an agent gets. I ran the exact same billing-parameter rename prompt (`amount` → `amount_cents`) across Gemini 3.5 Flash and Gemini 4 Carbon—each with Pi's default tools versus Bash-only.

## 13. 3.5 Flash 用 Bash 逐步探索计费代码库 [9:44](https://www.youtube.com/watch?v=AnUH-wLTizU&t=584s)

受限于 20 分钟演讲时长，我把录屏做了加速。画面中 3.5 Flash 正在用 Bash 探索计费代码库——查找调用点、跑检查、逐个阅读计费服务和支付客户端源码，还没开始动手修改。

Because we only have ~20 minutes, I recorded and sped up the runs. Here 3.5 Flash explores the billing codebase with Bash—finding callers, running checks, and reading the billing service and payment client step by step before making any edits.

## 14. Demo 结果对比与 3.5 Flash 纯 Bash 执行轨迹 [10:12](https://www.youtube.com/watch?v=AnUH-wLTizU&t=612s)

四组运行全部通过测试，对比极其鲜明：对 3.5 Flash 而言，换成纯 Bash 几乎没有收益——模型调用次数（22 次）、工具调用次数（21 次）和 Token 总量（约 113k）几乎一模一样。它只是把原来的逐轮操作翻译成了 `cat` 读文件、单文件脚本改代码和 git 命令。

All four runs passed, and the contrast is clear: with 3.5 Flash, switching from default tools to Bash-only barely changed anything—same number of model calls (22), same tool calls (21), and roughly the same tokens (~113k). In the Bash trace, Flash just used `cat` to read files, inline scripts for individual edits, and git commands one turn at a time.

## 15. 3.5 Flash + 默认结构化工具的执行轨迹 [10:28](https://www.youtube.com/watch?v=AnUH-wLTizU&t=628s)

对比 3.5 Flash 使用默认工具的轨迹，模式完全一致：逐个 read_file、分 4 次调用 edit 工具、再跑 shell 检查，同样是 22 次模型调用和 21 次工具调用。

Looking at 3.5 Flash with default tools, it followed the exact same step-by-step pattern: separate read_file calls, four separate edit calls, and shell checks—22 model calls and 21 tool calls.

## 16. 4 Carbon + 默认结构化工具：并行读取但仍需 19 次工具调用 [10:34](https://www.youtube.com/watch?v=AnUH-wLTizU&t=634s)

再看 Gemini 4 Carbon 配合默认工具：模型调用已经直接砍半（10 次 vs 22 次），因为它能把多次读取和多次编辑分别打包并行，但依然发起了 19 次独立工具调用，消耗 65.3k Token。

Now look at Gemini 4 Carbon with default tools: it already cuts model calls in half (10 vs. 22) by batching reads and edits in parallel, though it still issues 19 individual tool calls and 65.3k tokens.

## 17. 4 Carbon + 纯 Bash：骤降至 6 次工具调用与 28.9k Tokens [10:53](https://www.youtube.com/watch?v=AnUH-wLTizU&t=653s)

真正精彩的转折出现在 Gemini 4 Carbon + 纯 Bash：工具调用和模型调用双双断崖式下降——从 19 次工具调用、65.3k Token 锐减至仅 6 次工具调用、28.9k Token。

Where it gets really interesting is Gemini 4 Carbon with Bash only: both tool calls and model calls drop dramatically—down to 6 tool calls and 28.9k tokens instead of 19 tool calls and 65.3k tokens.

## 18. 展开 Bash 步骤：一段 Python 脚本一次性改完多文件 [11:02](https://www.youtube.com/watch?v=AnUH-wLTizU&t=662s)

点开这次 Bash 调用就能看到原因：Carbon 不再一轮轮调编辑工具，而是直接写了一段内联 Python 脚本，一口气改完所有调用方与测试文件，随后顺手检查 diff 并连跑 Ruff、Pyright 和 pytest。

Expanding that Bash step shows why: instead of calling multiple edit tools turn by turn, Carbon writes a single inline Python script to update the callers and tests across files in one go, then checks the diff and runs Ruff, Pyright, and pytest.

## 19. 为何强模型更吃 Bash 红利：单次调用串联更多命令 [11:11](https://www.youtube.com/watch?v=AnUH-wLTizU&t=671s)

为什么 Bash 在 Carbon 上红利巨大？模型推理和编程能力越强，越能在单次 Bash 调用中串联更多命令——Carbon 平均每次调用串联 2.2–3.7 条命令，而 3.5 Flash 只有 1.3–1.8 条。在 6 项对比任务中，Carbon 纯 Bash 最高省下 3 倍 Token。

Why does Bash pay off so much more with Carbon? As models gain stronger reasoning and coding capability, Bash lets them chain more commands inside a single call—2.2 to 3.7 commands per Bash call for Carbon versus 1.3 to 1.8 for 3.5 Flash. Across six tasks, Carbon used up to 3x fewer tokens with Bash-only than with default tools.

## 20. 轨迹并排对比：Carbon 链式批处理 vs Flash 逐轮步进 [12:18](https://www.youtube.com/watch?v=AnUH-wLTizU&t=738s)

把执行轨迹并排放在一起一目了然：一方面，同样是 Carbon，默认工具需要在第 2、3、4 轮分批并行调用，而 Bash 直接把全部改动压进一段 Python 脚本。

另一方面，同样用纯 Bash 对比两代模型：3.5 Flash 依然把 Bash 当单步工具用（21 次调用、112.7k Token）；Carbon 则先用 ripgrep 精准定位修改点（避免整文件读取），再用一段 Python 一次性落盘（6 次调用、28.9k Token），读写两端双重省 Token。

Comparing the execution traces side by side makes this obvious. First, Carbon with default tools batches parallel calls across turns 2, 3, and 4, whereas Carbon with Bash collapses the edits into a single inline Python script.

Second, holding Bash constant and comparing models: 3.5 Flash still treats Bash as a single-command-per-turn interface (21 Bash calls, 112.7k tokens), whereas Carbon uses ripgrep to locate exact targets without reading full files and then applies all edits in one Python command (6 Bash calls, 28.9k tokens).

## 21. 核心结论：模型将继续吞噬 Harness，2027 拼的是单任务 Token 效率 [13:14](https://www.youtube.com/watch?v=AnUH-wLTizU&t=794s)

结论很明确：模型会持续「吞噬」Harness，2027 年的核心指标将是「每解决一个任务消耗多少 Token」。即便是同一套纯 Bash 脚手架，从 Argon 升级到 Carbon 也直接减少了 34% 的单任务 Token。

只看准确率会掩盖脚手架的摩擦成本——如今的模型足够聪明，哪怕 Harness 很别扭它也能绕路做对，但代价是白白多烧轮次和 Token。把 Token 效率与准确率并列评测至关重要。

The takeaway: models will keep eating the harness, and 2027 will be much more about tokens per solved task. Even between Argon and Carbon on the same harness, the stronger model used 34% fewer tokens per task.

Accuracy alone hides harness friction—capable models will work around a complex harness and still pass, but they burn extra turns and tokens doing it. Measuring token efficiency alongside accuracy is essential.

## 22. Bash 之后是什么？Code Mode：单工具直接执行代码 + 结构化 MCP [13:56](https://www.youtube.com/watch?v=AnUH-wLTizU&t=836s)

Bash 之后是什么？半年后我再做这次重构实验时，正在兴起的趋势是 Code Mode：不再拼 Shell 命令，而是提供单一的 `exec(code)` 工具，让模型直接提交 TypeScript 或 Python 代码，调用支持结构化输出的 MCP 服务器。

带类型定义的 MCP 返回值让脚本能在单轮内连续编排几十次 API 调用（只把最终摘要吐回模型上下文）；同时，TypeScript 抽象层远比原始 Bash 字符串更容易做安全审计、权限拦截和人工确认代理。

最后一条建议：在模型淘汰你的代码之前，先主动删掉它——给模型一台电脑，而不是工具箱。每当新模型发布，不妨大胆做一次减法实验：拆掉整套 Harness 只留一个工具，亲手对比轮次、Token 和成本。

What comes after Bash? When I run this rebuild again in six months, the emerging trend is Code Mode: instead of shelling out to Bash, the model submits TypeScript or Python directly to a single `exec(code)` tool backed by MCP servers with structured outputs.

Typed MCP responses let a single script chain dozens of API calls while returning only the final summary to model context, and a TypeScript proxy layer makes security auditing and permissions far cleaner than parsing raw Bash strings.

My closing advice: build to delete your code before the model does—give your model a computer, not a toolbox. Whenever a new model ships, test removing your harness down to one tool and compare turns, tokens, and cost.
