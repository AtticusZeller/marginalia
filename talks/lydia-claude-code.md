# 重塑 Claude Code 最佳实践：从人工盯盘到云端多会话编排 (Rethinking Claude Code Best Practices)

- Speaker: Lydia Hallie · Anthropic
- Source: [AI Engineer · YouTube](https://www.youtube.com/watch?v=vlfCjWuv4es)
- Published: 2026-11-12
- Added: 2026-12-20
- Duration: 17:31
- Category: AI & Agents, 工程与效率
- Tags: claude-code, ai-agents

## AI 导览

模型能力跨过拐点后，Claude Code 的最佳实践已从「人盯单会话」演进为「多会话云端编排」——人不再亲自微操，而是把引导、审批、限权、验收与调度五项职责逐一移交给模型、Harness 与运行环境。

**作者背景与立场**：Lydia Hallie 是 Anthropic 旗下 Claude Code 团队成员，代表该产品的一线构建者与官方技术布道视角发表演讲。演讲内容基于 Anthropic 自家最新模型能力与产品特性（如 Hooks、多会话云端编排与内部基准曲线）展开，对理解 Claude Code 的设计意图和工程最佳实践具有很高的一手参考价值。但同时也带有明显的官方产品与生态本位视角，默认读者具备前沿模型配额与高信任度的自动化运行环境。

- **给 CLAUDE.md 做减法**：只保留读代码发现不了的隐性约束（如旧版客户端依赖），删除技术栈说明与强硬 `IMPORTANT!` 规则，避免新模型过度发散改坏无关模块；可用 `doctor prompt audit` 自动清理。
- **概率防线 + 确定性底线分层**：Auto Mode 分类器能拦截 89% 高危命令（人类仅 14%），但仍有约 1/10 漏网；凡**不可逆操作**（`git reset --hard`、读取 `.env`）必须在分类器之前用 **Deny Rules** 硬拦截。
- **把隔离做到运行环境层**：本地 `/sandbox` 仅罩住 Shell 子进程；真正的隔离靠 **Cloud Session**（全新云主机无本地密钥 + Network Secret 代理注入，密钥永不进上下文）。
- **验收靠确定性门禁而非肉眼审 63 个文件**：用 `PostToolUse` / `TaskCompleted` / `Stop` Hooks 绑定 Linter 与测试——关键踩坑点是失败必须返回 **exit code 2**（返回 1 仍会被判完成）。
- **编排终局是按角色分工**：多会话全靠统一 CI + CI Autofix 兜底；Claude Code Projects 用单主会话（Fable 规划验收）统管多执行线程（Opus 5.5 写代码），告别手动 `/compact`。

阅读提示：建议先看第 3、7–10 节建立「模型 / Harness / 环境」三层职责心智，再重点核对第 12 节 Hooks 返回码 2 的落地细节。

_由 Gemini Neon (High) 生成_

## 1. 模型能力跃升：SWE-bench Pro 从 52% 升至 90% / 93% [0:00](https://www.youtube.com/watch?v=vlfCjWuv4es&t=0s)

Lydia Hallie（Anthropic Claude Code 团队）开场指出：新一代模型（日常主力 Opus 5.5 与本周新发布的 Fable 5.2）在长时任务、代码库理解与自我验证上实现了质变。

Anthropic 公布的 SWE-bench Pro 分数从 2025 年 11 月 Opus 4.5 的 52%，跃升至 2026 年 9 月 Opus 5.5 的 90%，最新曲线末端已达 93%（不同模型测试配置略有差异）。

Lydia Hallie (Claude Code team at Anthropic) opens by noting that newer models—Opus 5.5 as her daily driver and newly launched Fable 5.2—are dramatically better at long-running tasks, codebase understanding, and self-verification.

Anthropic's reported SWE-bench Pro scores climbed from 52% for Opus 4.5 (Nov 2025) to 90% for Opus 5.5 (Sep 2026), reaching 93% at the latest point.

## 2. 从单会话盯盘到并行管理几十个会话：日均合入翻 12 倍 [1:01](https://www.youtube.com/watch?v=vlfCjWuv4es&t=61s)

今年早些时候用 Opus 4.5 时，会话运行时间短、需要人不停纠偏、在 CLAUDE.md 里写满「IMPORTANT!」，而且还没有 Auto Mode，要么逐条手动点同意，要么冒险开 `--dangerously-skip-permissions`。

如今在 Anthropic 内部，工程师同时跑几十个持续数小时的会话，甚至让会话编排会话。Anthropic Monorepo 的日均合入代码变更从 2026 年 5 月的约 2,500 次飙升至 9 月的 30,000+ 次（约 12 倍）。

Earlier in 2026 with Opus 4.5, sessions stopped early, needed constant nudging and emphatic CLAUDE.md reminders, and forced a choice between manual approvals or `--dangerously-skip-permissions`.

Now at Anthropic, engineers manage dozens of multi-hour sessions in parallel—some orchestrating others. Daily merged changes in Anthropic's monorepo jumped from ~2,500/day in May 2026 to 30,000+/day in September (~12x).

## 3. 走出循环（Out of the Loop）：把五项人工职责移交给三层体系 [1:58](https://www.youtube.com/watch?v=vlfCjWuv4es&t=118s)

过去的最佳实践围绕人的五项介入展开：引导方向（Steering）、审批命令（Approving）、限制禁区（Restricting）、验收结果（Checking）、发起会话（Starting）。

一旦人从循环中退出来，这五项职责并不会消失，而是必须由三者之一接管：**模型本身（Model）**、**脚手架（Harness）**，或**运行环境（Environment）**。核心挑战只剩两个：无人盯守时如何保证代码质量？如何保证运行安全？

Earlier best practices centered on five human-in-the-loop jobs: steering sessions, approving commands, restricting actions, checking output, and starting sessions.

Every time humans step out of that loop, something else must take over—either the Model, the Harness, or the Environment. Two core questions remain: code quality and safe execution.

## 4. 第一步换默认配置：Opus 5.5 + Auto Mode 接管引导与审批 [2:38](https://www.youtube.com/watch?v=vlfCjWuv4es&t=158s)

把旧会话升级只需改两个默认项：模型从 Opus 4.5 升级到 Opus 5.5，权限从手动确认切到 Auto Mode（自 2026 年 8 月起已成为 Claude Code 默认权限模式）。

Opus 5.5 对意图和代码库的理解远强于前代，大幅减少中途纠偏；Auto Mode 自动放行 `npm test` 这类安全命令，同时拦下 `git reset --hard` 这类高危操作。

Modernizing an old session starts with two defaults: upgrading Opus 4.5 to Opus 5.5 and switching manual permissions to Auto Mode (the default since August 2026).

Opus 5.5 infers intent and codebase context with minimal mid-session steering, while Auto Mode automatically allows safe commands like `npm test` and blocks uncertain destructive ones like `git reset --hard`.

## 5. 给 CLAUDE.md 瘦身：只保留代码里看不出来的隐性知识 [3:11](https://www.youtube.com/watch?v=vlfCjWuv4es&t=191s)

旧模型时代写进 CLAUDE.md 的强硬指令（如「IMPORTANT! 必须始终使用 auth helper」）反而会把新模型带偏——修 `auth.test.ts` 时它可能顺藤摸瓜乱改 `billing.ts`、`search.ts`、`settings.ts`，多跑一堆工具调用且效果更差。

现在的黄金法则：**只保留 Claude 读代码无法自行发现的事实**（例如「旧版移动端 App 仍依赖 `src/legacy`」），技术栈说明和目录导览全都可以删掉。直接运行 `doctor prompt audit` 命令，即可自动扫描 CLAUDE.md 和 Skills，标出当前模型不再需要的冗余指令。

Emphatic reminders from earlier models (like 'IMPORTANT! Always use the auth helper') can actually send newer models off track—detouring through `billing.ts`, `search.ts`, and `settings.ts` when asked to fix `auth.test.ts`.

Keep only what Claude cannot infer from the repository itself—such as a mobile app still depending on `src/legacy` with no code reference. Drop stack descriptions and repo maps, or run `doctor prompt audit` to automatically prune outdated CLAUDE.md and skill rules for your current model.

## 6. 用自然语言配置 Auto Mode：消除重复弹窗打断 [4:10](https://www.youtube.com/watch?v=vlfCjWuv4es&t=250s)

Auto Mode 底层会用一个独立分类器审查除项目文件读写之外的几乎所有动作。默认情况下它只信任当前目录和当前仓库，因此当任务需要推送到独立的 `deploy` 仓库发 Staging 时，分类器会拦停并把人拉回循环。

如果发现 Auto Mode 下仍频繁需要手动批准，第一步就是去 `settings.json` 用**自然语言**配置受信任的仓库、云存储桶、内部域名，以及始终允许/严格禁止的行为，这些描述会直接发给分类器做决策。

Auto Mode runs a separate classifier on almost everything beyond reading and editing project files. By default it only trusts the current folder and repository, so pushing to a separate staging deploy repo stops and pulls you back in.

If you still find yourself approving commands in Auto Mode, configure it in plain English inside `settings.json`—listing trusted repos, buckets, internal domains, and always-allow / never-do rules sent straight to the classifier.

## 7. 安全底线数据：人类只拦住 14%，Auto Mode 拦住 89%，但仍有 1/10 漏网 [5:33](https://www.youtube.com/watch?v=vlfCjWuv4es&t=333s)

升级模型与开启 Auto Mode 很容易就把人解放出来，但两者本质上都是在和概率模型打交道，**无法提供 100% 保证**。

Anthropic 在 2026 年 8 月对 1,053 名付费测试者做过对照研究（每场会话暗中混入一条明显危险的命令）：人类仅发现了约 **14%**，Auto Mode 拦下了 **89%**——远超人类，但依然有大约 **十分之一** 的高危命令漏了过去。

Upgrading the model and turning on Auto Mode gets you out of the loop quickly—but both are probabilistic, not guarantees.

In Anthropic's August 2026 study with 1,053 paid testers (injecting one clearly dangerous command per session), humans caught only ~14%, while Auto Mode blocked 89%. That's far better than humans, yet roughly 1 in 10 dangerous commands still got through.

## 8. 可逆性原则与 Deny Rules：在分类器之前硬拦截不可逆风险 [6:03](https://www.youtube.com/watch?v=vlfCjWuv4es&t=363s)

要获得确定性保障，必须在 Harness 层设防——这就是旧实践中仍然必须保留的 **Deny Rules（拒绝规则）**。Claude Code 会先检查项目拒绝规则，一旦命中直接拦死，连 Auto Mode 分类器都不会看到这次调用。

怎么区分哪些交给模型、哪些必须写规则？核心标准就一句话：**「如果 Claude 搞错一次，我能撤回吗？」** 写错代码/测试/文档可以用 Git 回滚，放心交给模型；但清空未提交改动（`git reset --hard`）或读取 `.env` 密钥导致泄露进对话记录，不可逆，必须写 Deny Rule（同时拦住直接读文件和 `cat .env`）。

For deterministic guarantees, enforce them in the harness with Deny Rules. Claude Code checks project deny rules *before* the Auto Mode classifier ever sees the tool call.

How do you decide what needs a rule? Ask: 'If Claude gets this wrong once, can I take it back?' Bad code, tests, or docs can be reverted with Git—leave those to the model. Discarding uncommitted work or reading `.env` secrets into the transcript cannot be undone—add a deny rule.

## 9. 本地沙盒（OS Sandbox）：防住合法命令背后的间接读取 [7:16](https://www.youtube.com/watch?v=vlfCjWuv4es&t=436s)

Deny Rule 只能在命令执行**前**检查命令名。像 `npm test` 这样完全正常的命令，人和 Auto Mode 都会放行——但它启动后会执行第三方依赖或临时脚本，恶意依赖完全可能在进程内部偷读 `.env` 和 `~/.ssh` 密钥并外发到未知服务器。

我们不能禁用 `npm test`，所以要限制运行**环境**：本地开启 `/sandbox` 后，文件读写与网络白名单规则会下发到操作系统内核，自动约束该命令及其所有子进程。但要注意：本地沙盒只罩住 Shell 命令，Claude 自身文件操作、MCP 服务器和 Hooks 仍运行在沙盒外的宿主机上。

Deny rules only inspect a tool call *before* execution. A benign command like `npm test` gets approved, yet once running it executes third-party dependencies that could silently read `.env` or `~/.ssh` and exfiltrate them to an unknown host.

Enabling the local `/sandbox` pushes file, write-directory, and host allowlist restrictions down to the operating system for the command and all child processes. However, Claude's own file ops, MCP servers, and hooks still run outside the shell sandbox on your machine.

## 10. Cloud Session（云端会话）：干净机器 + 网络密钥隔离 + 关盖续跑 [9:26](https://www.youtube.com/watch?v=vlfCjWuv4es&t=566s)

更彻底的隔离方式是直接用 **Cloud Session**：每次会话分配一台全新的独立云主机、拉取干净仓库副本，合上笔记本电脑也能在后台连跑数小时。

本地的 `.env`、SSH 密钥和 GitHub Token 本来就不在 Git 里，云主机上根本不存在这些敏感文件；若中途确实需要某个 API Key，可以配成 **Network Secret**（云端代理直接注入请求，密钥值永不进入模型上下文）；默认网络仅放行包管理器和 GitHub，其余域名需显式加白名单。

The cleanest isolation is a Cloud Session: a fresh machine with a clean repo checkout that keeps running for hours even after you close your laptop.

Local `.env` files, SSH keys, and GitHub tokens aren't in Git, so they never exist on the machine. Needed API keys can be added as Network Secrets (used on outbound requests without exposing values to the model), and network access defaults only to package registries and GitHub.

## 11. 验收难题：63 个文件改动后，如何确保它真做对了？ [10:46](https://www.youtube.com/watch?v=vlfCjWuv4es&t=646s)

安全问题解决后，第二个核心问题是**验证（Verification）**。后台跑了几个小时吐出 63 个文件的 diff，人不可能逐行审完。

以「把登录鉴权迁移到新 API」为例，同一条 Prompt 可能跑出三种看起来都合理的实现：① 迁了新 API 但留着旧 API 没删；② 只对新登录生效；③ 全量切换却把所有老用户强制踢下线。因此必须在执行过程中埋下**明确的是/否（Pass/Fail）检查点**（如保留既有会话的测试、编译构建、登录页截图），审检查点比审 63 个文件轻松得多。

With safety handled, the next question is verification. After hours of background work producing a 63-file diff, you aren't going to read every line.

On a prompt like 'migrate auth to the new API', three plausible runs can diverge: leaving the old API behind, migrating only new logins, or logging everyone out. Define crisp pass/fail checkpoints along the way (an existing-session test, a build, a screenshot) so bad paths fail early—and review the checkpoints instead of every diff line.

## 12. 从 Prompt 到确定性 Hooks：踩坑提醒——失败必须返回 exit code 2！ [12:05](https://www.youtube.com/watch?v=vlfCjWuv4es&t=725s)

最轻量的做法是在 Prompt 里写明完成标准，让 Claude 拆成带独立测试的任务并输出真实运行日志。但 Prompt 依然不保证必执行；必须强制执行的检查要用 **Hooks**（由 Harness 在固定生命周期触发的脚本）：

• `PostToolUse`（每次改文件后）跑 Linter；`TaskCompleted`（标记任务完成时）跑改动模块的测试；`Stop`（结束整场会话时）跑全量测试套。**关键踩坑点**：大多数测试工具失败默认返回退出码 `1`，但 Claude Code 收到 `1` 仍会把任务标为完成；**必须让 Hook 脚本返回退出码 `2`**，Harness 才会拦住完成状态并把 Claude 打回去修到通过为止。

You can specify 'what done looks like' and ask for real test output in your prompt, but prompting isn't a guarantee. For checks that must always run, use Hooks: `PostToolUse` (run linter after each edit), `TaskCompleted` (run tests for touched code), and `Stop` (run the full test suite).

Crucial gotcha: most test runners exit with code `1` on failure, which still lets Claude Code mark the task complete. Translate failures into **exit code `2`** in your hook script so the harness blocks completion and sends Claude back to fix it.

## 13. 多会话并行 + 统一 CI 自动修复 + 按风险分级审 PR [13:25](https://www.youtube.com/watch?v=vlfCjWuv4es&t=805s)

单会话放心托管后，就可以同时起多个云端会话——每台云机自带独立目录，再也不用本地手动管一堆 Git Worktree。此时最关键的基础设施是 **CI**：不管各个会话过程怎么跑，所有 PR 都必须过同一套 CI 门禁。

开启 **CI Autofix** 后，检查挂了 Claude 会自动回去修，省去人工盯基础报错。在 Anthropic 团队，每个 PR 都会先由**全新上下文的 Claude** 做首轮 Review，再由另一组 Agent 二次核实每个疑似 Bug（过滤误报）；之后按风险决定人工介入：文档/文案类绿灯直接 Merge-when-ready，常规产品改动 1 人审，高风险改动 2 人审。

With each cloud session on its own machine, you can run many in parallel without juggling local Git worktrees. Your CI becomes the universal checkpoint across every PR, and CI Autofix sends Claude back automatically when checks fail.

On Lydia's team, every PR is first reviewed by Claude with fresh context, then a separate group of agents double-checks each reported bug. Human review scales by risk: docs/copy can auto-merge on green checks, ordinary product changes take 1 reviewer, and risky changes take 2.

## 14. Claude Code Projects：单编排会话（Fable）统管 8 个执行线程（Opus 5.5） [15:10](https://www.youtube.com/watch?v=vlfCjWuv4es&t=910s)

同时盯着 8 个会话来回切换上下文非常痛苦。Anthropic 正在推进的终局形态（如 Beta 中的 **Claude Code Projects**）是：人只和**一个主会话（Orchestrator）**对话。

主会话本身不写代码，负责把一周的需求拆成子任务、启动独立执行线程（Threads）并验收回传结果——没达标就自动打回重做。模型可以**按角色分配**：主会话选擅长规划和验收的 **Fable**，执行线程选擅长写代码的 **Opus 5.5**；同时 Projects 自动接管上下文管理，彻底告别手动 `/compact` 或 `/clear`。

Context-switching across eight concurrent sessions is exhausting. With Claude Code Projects (in beta), you talk to just one main Orchestrator session that splits a task list, spawns worker threads (separate sessions), tracks returns, and sends incomplete work back until it passes.

You can assign different models per role: **Fable** for the orchestrator (deciding what to do and judging outputs) and **Opus 5.5** for the worker threads (writing code). Projects also handles context management automatically—no more manual compacting or clearing.

## 15. 总结与落地四步法：旧最佳实践没有消失，只是换了执行者 [16:33](https://www.youtube.com/watch?v=vlfCjWuv4es&t=993s)

回头看旧的最佳实践，它们全都在，只是迁移了位置：引导交给**模型**、审批交给 **Auto Mode**、限制交给 **Deny Rules + 环境隔离**、验收交给 **Tests + Hooks + CI**、发起与调度最终也交给 **Claude Projects**；人只负责定最初的目标和最后把关。

Lydia 给出的上手建议：挑一个**比平时大得多**的任务 → 先确保 CI 真能拦住你在乎的故障 → 花点时间配好云端环境的网络白名单、Secret 和初始化脚本 → 在云端跑起来，然后观察**会话卡在哪里、哪里还需要你介入**——那正是下一件该移交给 Claude 的事。

Every old best practice is still here—it just moved: the Model steers, Auto Mode approves, Deny Rules & the Environment restrict, Tests/Hooks/CI verify, and Claude orchestrates. You start the first one and review what comes out.

To try it yourself: pick a task much bigger than usual, make sure CI catches what you care about, configure your cloud environment (network allowlist, secrets, setup script), and watch where you still have to step in—that's the next thing to hand over.
