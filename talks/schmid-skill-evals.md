# 没有评测，别急着发布 Agent Skill (Don't Ship Skills Without Evals — Philipp Schmid, Google DeepMind)

- Speaker: Philipp Schmid · Google DeepMind
- Source: [AI Engineer · YouTube](https://www.youtube.com/watch?v=0vphxNt4wyk)
- Published: 2026-07-14
- Added: 2026-12-20
- Duration: 21:45
- Category: AI & Agents, 工程与效率
- Tags: ai-agents, skills, evals, gemini

## AI 导览

没有评测就发布 Agent Skill，等于把一个可能悄悄拉低准确率的盲盒推给用户——只有靠触发测试、空话删减与开关消融实验，才能验证 Skill 到底是在帮忙还是在拖后腿。

**作者背景与立场**：Philipp Schmid 任职于 Google DeepMind，主要负责 Gemini API 与 Agent 开发者生态。他以模型平台一线工程实践者的立场，针对社区热衷编写各类 Agent Skill 却缺乏实证验证的现状，强调通过触发测试、精简提示与消融实验来量化真实收益。整套评测方法论本身具有较强的跨模型通用性，但案例重心偏向编程与工具型 Agent 的可测量指标，对难以自动评分的开放式任务则需结合人工验收。

- **精选 Skill 提分明显，但自动生成的 Skill 反而可能倒扣分**：SkillsBench 1.1 显示人工筛选的 Skill 让总体任务解决率从 **33.9% 升至 50.5%**（+16.6 个百分点），而 Agent 自动总结的 Skill 反使准确率下降 **8.1–11.5 个百分点**；篇幅上 **200–500 行**增益最高，超 1,000 行边际收益极低。
- **把渐进式披露用到极致，约一半失败出在触发层**：文件头 `description` 每轮常驻上下文，必须写清「能做什么、何时该用、哪些相近场景不该用」（仅重写描述就曾修好 7 个失败用例里的 5 个）；正文写明确指令而非背景散文，固定步骤直接写成脚本，并果断用 `no-op test` 删掉「代码要清晰」这类不改变行为的空话。
- **117 例实战架构：90% 正则毫秒断言 + LLM 评审兜底**：DeepMind 针对训练后才发布的 Gemini Interactions API 构建 117 题评测后，开启 Skill 使 Gemini 3.1 Pro 通过率从 **28.2% 跃升至 96.6%**（3.0 Pro 6.8%→93.2%，3.0 Flash 6.8%→89.7%）；仅用 JSON 用例集 + Python 运行器即可落地，SDK/模型 ID 用正则检查，语气与完整轨迹再交 LLM-as-a-judge。
- **评测结果而非路径，并在模型追上来时让 Skill 退休**：每次测试必须隔离干净工作区、重复跑 3–5 次并跨目标 Harness 验证；能力型 Skill 一旦在消融实验中不再提供增益就应果断移除，但评测集要永久保留以防未来能力退化。

阅读提示：第 6–7 节的数据足以打破「顺手让 Agent 生成 Skill」的惯性；想立刻动手落地，直接看第 9–16 节编写原则与第 17–24 节的最小评测脚手架和「周一三件事」。

_由 Gemini Neon (High) 生成_

## 1. 用 Skill 的人很多，谁给它写了评测？ [0:00](https://www.youtube.com/watch?v=0vphxNt4wyk&t=0s)

我在 Google DeepMind 做 Gemini API 和 Agent。先请用编程 Agent 的人举手，再请使用 Skill 的人举手。最后一个问题：谁给自己的 Skill 写了评测？这次举手的人少多了。今天我们就来补上这一步。

I work on the Gemini API and agents at Google DeepMind. Raise your hand if you use coding agents. Now, who uses skills? One more question: who has evals for those skills? A lot fewer hands went up that time. Let’s fix that.

## 2. 试两次都对，为什么还不能上线？ [0:48](https://www.youtube.com/watch?v=0vphxNt4wyk&t=48s)

SkillsBench 从约 6,300 个代码仓库索引了 4.7 万多个不同的 Skill，几乎都没有测试。很多人手动跑两次，看着没问题就发布。糟糕的 Skill 往往不会报错，只会悄悄拉低输出质量。

Agent 的行为有随机性。一次任务失败，究竟是 Skill 写错了，还是任务超出了模型能力？光凭感觉很难分辨。

SkillsBench indexed over 47,000 distinct skills across roughly 6,300 repositories. Almost none had tests. People often try a skill twice and ship it. Bad skills don’t usually crash; they quietly degrade the output.

Agents are nondeterministic. When a task fails, is the skill bad, or is the task too hard for the model? A couple of manual runs won’t tell you.

## 3. 开发者能手动补救，顾客只会说“我要退款” [1:22](https://www.youtube.com/watch?v=0vphxNt4wyk&t=82s)

自己用 Claude Code、Cursor 或 Antigravity 时，你知道装了哪些 Skill。要它用 Gemini API 写功能，发现它没读那份说明，你可以叫停、换个问法，或者直接用斜杠命令点名。

给客户做产品时，用户根本不知道后台有 Skill。他只会说“帮我退款”，不会说“请调用退款 Skill”。能否从日常用语里判断该加载什么，就成了产品可靠性的一部分。

When you use Claude Code, Cursor or Antigravity, you know which skills are installed. Ask for a Gemini API feature and you’ll notice if the agent misses the relevant skill. You can stop it, rephrase the request or use a slash command.

A customer doesn’t know there are skills behind your application. They’ll say, “Help me get a refund,” not “Invoke the refund skill.” Recognizing the need from ordinary language is part of the product’s reliability.

## 4. 一个目录，三层按需加载的信息 [2:26](https://www.youtube.com/watch?v=0vphxNt4wyk&t=146s)

一个 Skill 是可以纳入版本管理的目录，核心文件叫 SKILL.md，还可以附带脚本、参考文档和素材。关键在渐进式披露（progressive disclosure）：模型先看到文件头里的名称和描述，据此判断是否需要它；触发后才读正文；遇到具体问题，再深入相应的参考文件或调用脚本。

A skill is a versionable directory containing SKILL.md and optional scripts, references and assets. It works through progressive disclosure. First the model sees the name and description in the frontmatter and decides whether the skill applies. On activation it reads the body. Only then, if necessary, does it open a particular reference or run a script.

## 5. 补能力的 Skill 可能过期，团队偏好却要长期保护 [3:06](https://www.youtube.com/watch?v=0vphxNt4wyk&t=186s)

能力型 Skill 帮模型完成眼下还做不稳定的任务，比如追查日志、创建 React 应用。模型进步后，这些说明可能就能删掉。评测会告诉你时机到了没有。

偏好型 Skill 记录团队的工作流程、设计语言和内部约定。基础模型很难凭训练知道你公司的具体选择。这时评测要保护的是换了 Agent 或模型之后，团队的约定还会不会被遵守。

Capability skills teach a model something it can’t yet do consistently, such as tracing logs or setting up a React app. As models improve, those instructions may become unnecessary. Evals tell you when.

Preference skills capture your team’s workflows, design language and conventions. A foundation model is unlikely to learn the particulars of your company from training. Here the job of an eval is to protect those preferences as you change agents or models.

## 6. SkillsBench：精选 Skill 让任务解决率提高 16.6 个百分点 [4:14](https://www.youtube.com/watch?v=0vphxNt4wyk&t=254s)

Skill 有用吗？SkillsBench 1.1 把多种开放和闭源模型放到不同的 Agent 运行环境里，测试编程和日常办公任务。幻灯片上的总体任务解决率从没有 Skill 时的 33.9% 升到使用人工编写、筛选的 Skill 后的 50.5%，相差 16.6 个百分点。这是这组任务的平均结果，具体组合之间还有差别。

Do skills work? SkillsBench 1.1 evaluated open and closed models in different agent harnesses on coding and productivity tasks. Across this benchmark, curated human-written skills raised the resolution rate from 33.9 percent to 50.5 percent, a gain of 16.6 percentage points. The size of the gain varied by configuration.

## 7. 自动生成的 Skill 也可能拖后腿 [4:48](https://www.youtube.com/watch?v=0vphxNt4wyk&t=288s)

让编程 Agent 把刚完成的工作总结成 Skill 太容易了。扫一眼，好像都写到了，于是直接收下。可在图中几组对照里，模型自己生成的 Skill 反而让准确率下降了 8.1 到 11.5 个百分点。

长度也值得检查。这里增益最高的是 200 到 500 行这一组，超过 1,000 行时增益已经很小。如果你的 SKILL.md 超过 500 行，回去看看哪些细节可以移出去。

It’s easy to ask a coding agent to turn what it just did into a skill. The file looks about right, so we accept it. In the comparisons on this slide, however, self-generated skills reduced accuracy by 8.1 to 11.5 percentage points.

Check the length, too. The largest lift here came from the 200–500-line group. Above 1,000 lines the gain was tiny. If your SKILL.md runs past 500 lines, look at what you could move out.

## 8. 创建 PR 这类工作，可以让用户明确触发 [5:36](https://www.youtube.com/watch?v=0vphxNt4wyk&t=336s)

模型可以根据描述判断要不要读取 Skill，用户也可以主动点名。第二种方式常被低估。像创建 PR、把文档部署到预览环境，我很清楚什么时候需要这些流程，不必每次都让模型考虑它们。

面向普通客户的 Agent 往往没有这条捷径。接下来重点看模型自行触发时，怎样写说明、怎样验证。

A model can choose a skill from its description, or a user can invoke it explicitly. We underestimate the second option. I know when I want to open a pull request or stage documentation. I don’t need the model weighing those workflows on every turn.

Customer-facing agents often lack that shortcut. We’ll focus on writing and testing skills that the model must select on its own.

## 9. 先改描述：说清能做什么、何时该用 [6:36](https://www.youtube.com/watch?v=0vphxNt4wyk&t=396s)

对自动触发的 Skill，文件头里的 description 可能是系统给模型的全部线索。写“处理文档”太宽泛。改成“创建、编辑和分析 .docx 文件，适用于修订、批注、排版或提取文字”，模型才知道边界在哪里。

描述太弱，既会在该用时漏掉，也会抢走无关任务。我们有一组评测，光是重写描述，就修好了七个失败用例里的五个。

For a model-invoked skill, the frontmatter description may be all the model sees before making its choice. “Helps with documents” is vague. “Create, edit and analyze .docx files; use for tracked changes, comments, formatting or text extraction” gives it a boundary.

A weak description can miss relevant requests or hijack unrelated ones. In one evaluation, rewriting the description alone fixed five of seven failures.

## 10. 把背景介绍改成能执行的指令 [7:22](https://www.youtube.com/watch?v=0vphxNt4wyk&t=442s)

“Interactions API 能自动处理会话状态，因此推荐用于多轮聊天。”这句话给了背景，却把该怎么做留给模型猜。在我们这个例子里，可以直接写：“聊天功能使用 client.interactions.create()，不要调用旧的 generate_content 接口。”再补上原因，方便模型在没见过的边界情况里做判断。

“The Interactions API is recommended for multi-turn chat because it handles session state” gives the model background but leaves it to infer the action. For our example, say, “Use client.interactions.create() for chat. Don’t use the legacy generate_content API.” Give the reason as well so the model can generalize to unfamiliar cases.

## 11. 每轮都要付的 token，尽量少花 [7:50](https://www.youtube.com/watch?v=0vphxNt4wyk&t=470s)

描述每一轮都在上下文里，哪怕只有一两百个 token，调用多了也要付出代价。正文则是每次触发都得读。把两者都写得精练，为解决问题留出空间。

比如一份多云部署 Skill，可以在正文交代如何选择目标平台，把 AWS、Google Cloud 和 Azure 的操作分别写进参考文件。部署到哪一家，再读哪一份。

The description sits in context on every turn. Even a hundred or two hundred tokens add up. The body is read whenever the skill fires. Keep both concise so there’s room for the actual problem.

For a multi-cloud deployment skill, explain how to choose a target in the body. Put the AWS, Google Cloud and Azure procedures in separate references. Read only the one for the destination you’re deploying to.

## 12. 需要逐步照做的流程，交给脚本 [9:02](https://www.youtube.com/watch?v=0vphxNt4wyk&t=542s)

如果第一步、第二步、第三步永远不变，就写个脚本，让模型去执行它。把固定操作交给模型逐项推理，既浪费 token，也让执行更不稳定。

需要判断时，告诉模型目标和约束就够了。比如把 config.json 里的数据库端口改成 5432，确保文件仍能解析，开 PR 前跑测试。没必要指定它先读哪一行、再改哪一行。

If steps one, two and three never change, write a script and have the model run it. Spending tokens to reason through a fixed routine buys very little.

Where judgment matters, give the goal and constraints. Change the database port in config.json to 5432, make sure the file still parses and run the tests before opening a PR. You don’t have to dictate the order in which the model reads and edits lines.

## 13. 反例要测相近却不该触发的请求 [9:54](https://www.youtube.com/watch?v=0vphxNt4wyk&t=594s)

写“用于 Web 开发”，模型在处理 Angular 项目时也可能加载一份 React 指南。把适用范围收窄到 React 组件，并说明纯 HTML、CSS 或 Python 后端任务不用它。评测既要数该触发却没触发的次数，也要看它误接管了多少任务。

“Use for web development” could load a React guide while the agent is working on Angular. Narrow it to React components and make clear that plain HTML, CSS or backend Python tasks don’t need it. Measure false activations as well as missed ones.

## 14. 用十到二十条真实请求起步 [10:34](https://www.youtube.com/watch?v=0vphxNt4wyk&t=634s)

写 Skill 的时候就开始测。我喜欢先放五条应该触发的常见请求，再放五条不该触发的相近请求。手上有生产轨迹，就补几条真实用户遇到过的边界情况。十到二十条足够开始迭代。以后用户每报一个问题，就留下一条能复现它的回归用例。

Test as you write. I like to start with five typical prompts that should activate the skill and five similar ones that shouldn’t. If you have production traces, add examples of edge cases real users encountered. Ten to twenty prompts are enough to start iterating. Turn each subsequent user report into a lasting regression case.

## 15. 删掉一句话，Agent 的行为变了吗？ [11:02](https://www.youtube.com/watch?v=0vphxNt4wyk&t=662s)

Matt Pocock 提醒我们，自动生成的 Skill 往往塞满了不起作用的指令，也就是 no-op。“做事仔细”“代码要清晰、质量要高”，本来就是我们对模型的期待。把这句话删了再跑评测，输出没变，就别让它继续消耗上下文、淹没真正重要的要求。

Matt Pocock points out how often generated skills contain no-ops: instructions that don’t alter behavior. “Be thorough” and “Write clean, high-quality code” describe what we expect anyway. Remove the line and rerun the eval. If the result doesn’t change, don’t keep paying for text that obscures the real instructions.

## 16. 基础模型追上来时，给 Skill 办退休 [11:46](https://www.youtube.com/watch?v=0vphxNt4wyk&t=706s)

模型会升级，运行环境和人的要求也会变。同一组评测要跑两遍，一遍启用 Skill，一遍禁用。如果模型不读它也能稳定做到同样好，就可以移除这份 Skill，省下上下文和维护成本。

Models improve, environments change and so do our expectations. Run the same evaluation with the skill enabled and disabled. If the model consistently performs just as well without reading it, retire the skill and save both context and maintenance work.

## 17. 用 117 个案例补上 Gemini 的 API 知识缺口 [12:22](https://www.youtube.com/watch?v=0vphxNt4wyk&t=742s)

Interactions API 的发布时间晚于这些 Gemini 模型的训练阶段。用户让模型写新接口的代码，它可能还在导入旧 SDK，或者选了过时的模型。我们把真实请求、合成案例和用户反馈整理成 117 道题，覆盖 Python 和 TypeScript 的聊天、流式输出、文档处理等场景。

在这组测试中，启用 Skill 后，Gemini 3.1 Pro 的通过率从 28.2% 升至 96.6%，Gemini 3.0 Pro 从 6.8% 升至 93.2%，Gemini 3.0 Flash 从 6.8% 升至 89.7%。

The Interactions API came out after these Gemini models were trained. Asked for code using the new interface, they might import an old SDK or pick an outdated model. We assembled 117 cases from real requests, synthetic examples and user feedback, covering chat, streaming, document processing and other tasks in Python and TypeScript.

On this suite, enabling the skill raised the pass rate from 28.2 to 96.6 percent for Gemini 3.1 Pro, from 6.8 to 93.2 percent for Gemini 3.0 Pro and from 6.8 to 89.7 percent for Gemini 3.0 Flash.

## 18. 一个 JSON 用例集，加一个 Python 运行器 [13:36](https://www.youtube.com/watch?v=0vphxNt4wyk&t=816s)

我们只用了两样东西。JSON 里每条用例写明用户请求、编程语言、是否应该触发（should_trigger）以及预期检查项（expected_checks）。比如生成 Gemini 调用代码应该触发，只读 CSV 画图就不应该。

再写一个小型 Python 脚本，逐条把请求交给 Gemini CLI，解析返回的结果，把生成的代码送去检查。

We needed two pieces. Each JSON case records the user prompt, programming language, whether the skill should trigger (should_trigger) and the expected checks (expected_checks). Generating Gemini code should activate the skill; reading a CSV and plotting a chart shouldn’t.

A small Python runner sends each prompt to the Gemini CLI, parses the response and passes the generated code to the checks.

## 19. SDK、模型名和调用方法，先用正则检查 [14:32](https://www.youtube.com/watch?v=0vphxNt4wyk&t=872s)

在这个案例里，大约九成检查可以靠正则表达式完成。先从 Markdown 回复里提取代码块，再核对 SDK 导入、模型 ID、方法名，以及有没有残留的旧写法。

把检查项 ID 映射到相应的校验函数。发布新模型时，只需更新有关模型 ID 的断言。检查本身毫秒级完成，也不用再付一次模型调用费。

About 90 percent of the checks in this example can use regular expressions. Extract the code blocks from the Markdown reply first. Then check SDK imports, model IDs, method names and any obsolete patterns.

Map each check ID to its validator. When a new model ships, update the assertions for model IDs. The checks themselves take milliseconds and don’t require another paid model call.

## 20. 需要判断语气或整体轨迹时，再请模型评分 [15:16](https://www.youtube.com/watch?v=0vphxNt4wyk&t=916s)

如果要判断设计质量、语气，或者通读一整条执行轨迹才能知道是否遵守要求，正则就不够用了。把原始请求、交付物和清楚的评分标准一起交给评审模型（LLM-as-a-judge），要求它按固定结构返回通过或失败，也可以附分数。再回头看失败样本，找出 Skill 该改的地方。

Regex falls short when you need to assess design quality, tone or compliance across a whole trace. Give a judge model the original request, the artifact and an explicit rubric. Ask for a structured pass or fail, optionally with a score. Inspect the failures to decide what needs to change in the skill.

## 21. 把评测和 Skill 放在一起，每次修改都跑 [15:42](https://www.youtube.com/watch?v=0vphxNt4wyk&t=942s)

在 Google DeepMind，我们把评测放在对应 Skill 旁边。幻灯片用 YAML 示意配置，内部实际格式不同。每次运行都创建干净的工作区，按用例放入文件，执行启动命令、安装依赖。

脚本可以检查轨迹中是否调用了某个命令或 CLI，复杂要求由模型评审。每次修改 Skill 都触发回归测试，比较启用和禁用时的效果。要合入变更，得拿出改进的证据或补上新的评测覆盖。

At Google DeepMind we keep evals alongside each skill. The YAML on this slide illustrates the setup; our internal format is different. Each run starts in a clean workspace with the files, startup commands and dependencies required for the case.

Scripts can inspect the trace for a command or CLI invocation. A model judges more complex requirements. Each skill change triggers regression tests and comparisons with and without the skill. A change needs evidence of improvement or new evaluation coverage before it goes in.

## 22. 评的是任务结果，不是第几轮打开了文件 [17:10](https://www.youtube.com/watch?v=0vphxNt4wyk&t=1030s)

在我们见过的失败里，约一半跟触发有关。用户写得很简短时，描述尤其关键。先改描述、把建议写成明确指令、补上反例，再从一小组真实请求往外扩。

诊断时可以看模型有没有读 Skill，但别把第一轮就读文件当成最终目标。它第五轮才加载，甚至根本没加载，只要交付结果满足要求，都值得记录。区分这两件事，才知道 Skill 有没有贡献。

Roughly half the failures we saw involved triggering. Descriptions matter especially when users give little detail. Start there, turn passive advice into directives, include negative examples and grow a small suite from real requests.

It’s useful to diagnose whether the model read a skill. But don’t make opening the file on turn one the goal. It might load it on turn five or finish without it. Record whether the result met the requirement separately from how the agent got there.

## 23. 隔离工作区，重复试跑，跨 Harness 验证 [18:38](https://www.youtube.com/watch?v=0vphxNt4wyk&t=1118s)

旧对话和上次运行留下的文件都可能泄露答案。每次从干净环境开始，同一个用例建议跑三到五次，分清“碰巧成功过一次”和“每次都能成功”。用户在哪些 Harness 上工作，就在哪些环境测，别把 Gemini 上的结果直接推到 Codex、Cursor 或 Claude Code。

即便后来删掉了 Skill，也留下评测。将来能力退化时，你会及时发现，再决定恢复 Skill 还是调整其他工具。

Old chats and files from earlier runs can leak the answer. Start clean and run each case three to five times. Succeeding once is different from succeeding consistently. Test the harnesses your users actually run; a result with Gemini doesn’t automatically carry over to Codex, Cursor or Claude Code.

Keep the eval even after you retire the skill. If performance slips, you’ll know when to bring it back or adjust another tool.

## 24. 周一就能做的三件事 [20:18](https://www.youtube.com/watch?v=0vphxNt4wyk&t=1218s)

找出最常用的一份 Skill，从执行记录里挑出五条测试请求，包含该触发和不该触发的情形。删掉不改变行为的空话，看看效果和成本怎么变。最后做一次消融实验（ablation test）：同样的请求，加载和不加载 Skill 各跑一遍。只有这样，你才知道它究竟帮了多少忙。

Pick your most-used skill and pull five test prompts from your traces, including positive and negative cases. Remove no-op instructions and see what happens to performance and cost. Finally, run an ablation test: use the same prompts with and without the skill. That’s how you find out what the skill actually contributes.
