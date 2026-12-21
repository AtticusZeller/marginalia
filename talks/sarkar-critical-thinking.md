# 怎样用 AI 而不丢掉批判性思考 (How to Stop AI from Killing Your Critical Thinking | Advait Sarkar | TED)

- Speaker: Advait Sarkar · Microsoft Research
- Source: [TED · YouTube](https://www.youtube.com/watch?v=3lPnN8omdPA)
- Published: 2025-12-28
- Added: 2026-12-20
- Duration: 14:55
- Category: AI & Agents, 心理与成长
- Tags: ai, critical-thinking, creativity

## AI 导览

把起草与摘要全盘外包给 AI，会让知识工作者沦为自己思想的「中层经理」与「观光客」；真正能护住人类判断力的不是对话式代写框，而是保留原文接触并主动注入有益阻力的「思考工具」。

**作者背景与立场**：Advait Sarkar 是微软剑桥研究院「Tools for Thought（思考工具）」团队的人机交互（HCI）研究者，长期从认知心理学与界面设计角度研究知识工作者与 AI 的协作方式。与一味追求自动化提效的硅谷产品叙事不同，他立足人机交互研究传统，主张保留「有益阻力」以护住人类独立判断力，但同时也并非反 AI 立场，而是探索更克制的辅助界面。需要注意的是，片中展示的交互方案属于研究原型而非大规模验证过的商业产品，TED 演讲形式也会将复杂实证结果做高度凝练。

- **个人变快，群体却在同质化，批判性思考同步萎缩**：多组研究发现，借助 AI 后个体虽产出更快，但团队层面的创意多样性反而变窄（「翻来覆去都是那五个点子」）；知识工作者对 AI 越有信心、对自己越没把握，投入批判性思考的精力就越少。
- **琐事曾是判断力与记忆力的健身房**：新型写作障碍不再是面对白纸发愁，而是面对 AI 写满的页面拿不准自己同不同意；跳过原文只读摘要或直接代笔会削弱记忆与元认知，就像吃了「免于锻炼的药」却奇怪自己一动就喘。
- **无聊天框原型示范：视角切换 + 原文旁质疑（Provocations）**：微软剑桥研究院 Tools for Thought 团队的原型允许按任务视角（lens）拆读材料、在原文旁弹出挑刺式的 `provocations`、手动搭建可溯源轻量大纲、拖动调整段落长短与语气，并在关键处让 AI 专挑谬误与反例——有把握地拒绝一条建议，本身就证明反馈起了作用。
- **思考工具的三条设计原则**：保留人与原始材料的直接接触、在判断节点提供有益的阻力（productive friction）、帮人随时审视自身思路；归根结底，唯有独立想清问题，人才能决定自己要过怎样的生活。

阅读提示：前半部分（第 2–4 节）精准诊断「推理外包」的隐性代价，第 6–10 节通过 Clara 的完整案例具象化了无聊天框交互范式，做 AI 产品设计与交互的读者值得细看。

_由 Gemini Neon (High) 生成_

## 1. 我也用 AI 准备了这场关于独立思考的演讲 [0:00](https://www.youtube.com/watch?v=3lPnN8omdPA&t=0s)

今天我要谈独立思考。得先承认，我用 AI 帮自己想过这个问题。我知道这听起来有点讽刺。我找它可不是为了早点写完讲稿，而是想把它用作一种思考工具（tool for thought）。两者有什么不同？先看看今天的知识工作者怎样度过一天。

I’m here to talk about thinking for yourself. I must admit I used AI to help me think about it. The irony is not lost on me. I wasn’t trying to prepare this talk faster; I was using AI as a tool for thought. To see the difference, let’s follow a knowledge worker through a day at the office.

## 2. 写作障碍换了模样：对着 AI 的满页文字发呆 [0:40](https://www.youtube.com/watch?v=3lPnN8omdPA&t=40s)

收件箱塞满了，叫 AI 做个摘要。想不好怎么回，让它起草。要写报告，丢几份材料进去，初稿看着不错。以前写不出来，是盯着空白的纸发愁；现在是盯着 AI 写满的纸，拿不准自己同不同意。我成了专职给机器人意见盖章的人。

接下来是数据分析、演示文稿，还有个原型，干脆用自然语言让 AI 写代码。这一天略有夸张，却完全可能发生。欢迎来到把推理外包的时代。我们成了自己工作里的游客，路过一个个想法，却从未住进去。

My inbox is full. Let’s summarize it. I’m stuck on a reply, so let’s have AI write it. I need a report; I’ll drop in some resources and get a draft. Writer’s block used to mean staring at a blank page. Now I stare at a page AI filled for me and wonder whether I agree with it. I’ve become a professional validator of a robot’s opinions.

There’s data to analyze, a deck to make and a prototype to vibe-code. This slightly exaggerated day is entirely plausible. Welcome to the age of outsourced reason. We’ve become intellectual tourists in our own work. We visit ideas; we don’t inhabit them.

## 3. 一个人想得更快，一群人却更容易想到一处 [2:20](https://www.youtube.com/watch?v=3lPnN8omdPA&t=140s)

个人用助手能很快获得新点子，感觉创造力提高了。可把一群人的成果放在一起看，多项研究发现，用 AI 的组比独立工作的组提出的想法范围更窄。这个集体大脑有点无聊，翻来覆去都是那五个点子。

我们还调查了知识工作者。他们自述，用 AI 时投入批判性思考的精力更少。对 AI 越有信心、对自己越没把握，这个效应越明显。

An assistant can give each of us rapid access to new ideas. Yet across a group, studies find a narrower range of ideas among people working with AI than among those working manually. We’ve created a hive mind, but the hive is boring. It keeps suggesting the same five ideas.

In our survey, knowledge workers reported putting less effort into critical thinking when using AI. The effect was stronger when they had more confidence in AI and less confidence in themselves.

## 4. 把材料交出去，自己却当上了思绪的中层经理 [3:28](https://www.youtube.com/watch?v=3lPnN8omdPA&t=208s)

让 AI 代笔，人往往更难记住自己写了什么；只读摘要，记住的也比读原文少。还有元认知，也就是审视自己如何思考的能力。我得明确目标、拆解任务、判断生成式 AI 适不适用，再问自己有没有能力评估结果。这些判断原本穿插在直接处理材料的过程中，如今得另外安排。

琐事本来就是锻炼创造力、判断力和记忆力的机会，遇到真正棘手的工作时要靠这份积累。我们发明了让人免于锻炼的药，转身却在纳闷：怎么动不动就喘？

People remember less of what they write when AI does the writing, and less of a document when they read only a summary. Consider metacognition: thinking about your own thinking. What is my goal? How should I break down the task? Is generative AI appropriate? Can I judge the result? These judgments used to be woven into working directly with the material. Now we’re middle managers of our own thoughts.

Even mundane tasks exercise the creativity, judgment and memory we draw on when something exceptionally complex comes along. It’s as if we invented a cure for exercise and then wondered why we’re always out of breath.

## 5. 思考工具应该向人发问 [5:22](https://www.youtube.com/watch?v=3lPnN8omdPA&t=322s)

我希望 AI 敢于质疑我。一件好的思考工具让我更懂手上的工作，做得更好，找准该问的问题，还能探索没有现成流程可循的地方。

下面是我们在微软剑桥研究院 Tools for Thought 团队做的研究原型，还不是产品。我们正在试验不同的人机协作方式，看它们怎样帮助人思考。

I want AI to challenge us. A tool for thought helps us understand the job, do it better, ask the right questions and explore what we don’t yet know how to automate.

Here’s a live research prototype from our Tools for Thought team at Microsoft Research in Cambridge. It’s not a product. It’s one of several experiments in how different ways of working with AI might enhance human thought.

## 6. 同一份包装报告，换个视角再读 [6:36](https://www.youtube.com/watch?v=3lPnN8omdPA&t=396s)

假设 Clara 在一家销售瓶装饮料的公司工作。行业报告披露了消费者对可持续包装的偏好，同事们要她提出应对方案。她得弄清数据究竟说明了什么，以及这些发现对自家公司意味着什么。

她把会议记录、内部报告和行业报告放进工作区。报告旁边有按章节列出的小段概述，可以按任务切换视角（lens）。她选了消费者视角，打开第一节细读，摘录原话，随手记下自己的想法。

Clara works at a bottled beverage company. An industry report on consumer preferences for sustainable packaging has her colleagues asking how they should respond. She needs to understand the findings, the data behind them and how they fit her business.

She loads the meeting transcript, an internal report and the industry report. The overview offers compact representations of each section that we call lenses. Clara can change what they emphasize. She picks the consumer lens, reads the first section closely, highlights excerpts and takes notes.

## 7. 把 AI 的质疑和原文批注放在一起 [8:05](https://www.youtube.com/watch?v=3lPnN8omdPA&t=485s)

阅读时，Clara 在原文旁看到 AI 的评论和质疑。我们叫它们 provocations，目的是引人再想一步。有一条指出了潜在机会，她把它标出来，加上自己的批注。她依然亲自阅读，只是更清楚哪些地方值得停下来。

右侧的大纲由她动手搭建。结构很轻，能迅速勾勒论证走向，每个要点又能追溯到出处。

As Clara reads, AI-generated comments and critiques appear alongside the text. We call them provocations. One points out an opportunity; she highlights it and adds a note. She’s still reading for herself, but more strategically.

In the pane on the right she builds her own outline. It’s loose enough to sketch the flow of the argument while keeping her points closely connected to the source documents.

## 8. 有把握地拒绝建议，也说明反馈起了作用 [8:49](https://www.youtube.com/watch?v=3lPnN8omdPA&t=529s)

有了这份大纲，系统就能生成提案初稿。Clara 加一个小标题，就能得到相应的段落。这和上传几份材料、让 AI 直接写报告有个关键区别：界面操作很轻松，背后的判断却是她费心做出来的，里面有她的专业经验。

大纲里又出现一条质疑。她觉得提得好，却决定不在提案里处理。如果你对工作了解得足够深，能笃定地说出为什么不采纳，反馈就已经起了作用。

We can now generate a draft. Clara can add a heading to produce a paragraph. Her relationship to this text is very different from what it would be if she’d uploaded a few files and asked for a report. The interaction was easy; the thinking took effort. The draft reflects her judgment and professional expertise.

Another provocation appears in the outline. She finds it useful but decides she needn’t address it. If you understand your work well enough to confidently reject a suggestion, the feedback process is working.

## 9. 拖动段落改长短，写到关键处让 AI 提反例 [10:02](https://www.youtube.com/watch?v=3lPnN8omdPA&t=602s)

Clara 拖动段落就能调整长短。她想知道某段该写得更鼓舞人心，还是更务实，于是选中语气这个维度，预览几个版本再做决定。在关键处她亲自写，AI 不急着续写，而是指出可能的谬误，提出替代解释和反方论据。

整套界面找不到聊天框。Clara 不必跟一个模仿人的角色对话，计算机就在她需要的地方提供帮助。

Clara can resize a paragraph to change its length. Would an inspirational tone work better here, or a practical one? She selects that dimension, previews alternatives and chooses. At strategic points she writes. Instead of completing her thoughts, the tool flags fallacies and offers alternatives and counterarguments.

You won’t find a chat box anywhere in this interface. Clara doesn’t have to talk to a simulated person. Her computer quietly helps her where she’s working.

## 10. 保留与材料的接触，让阻力用在判断上 [11:13](https://www.youtube.com/watch?v=3lPnN8omdPA&t=673s)

Clara 可能写得更快，但重要的是，她亲自读过关键材料，决定了论证方向，也一直在留意反例和别的可能性。说这份文件是她写的，完全说得通。

我们的研究初步显示，这类工具有机会让人重新投入批判性思考，拓宽创意，并帮助人快速读写之后仍记得要点。设计上有三条原则：保留人和材料的直接接触，提供有益的阻力，帮人随时审视自己的思路。研究主要针对知识工作者，我认为这些原则也值得在教育、爱好和日常生活中试试。

Clara probably worked faster. She also read the crucial passages, made the decisions behind her argument and kept looking for alternatives. I think we can say she wrote this document herself.

Our early studies are promising. Tools like these can bring critical thinking back into a workflow, broaden creativity and help people remember what they read and write at speed. Three principles guide us: preserve direct engagement with the material, offer productive resistance and scaffold metacognition. We’ve mostly studied knowledge workers, but I think these ideas could extend to hobbies, everyday life and education.

## 11. 机器即使想得更好，我们还需要会思考吗？ [13:18](https://www.youtube.com/watch?v=3lPnN8omdPA&t=798s)

假如有一天 AI 比我们更擅长思考，为什么还要保护人的思考能力？一来，人也许仍有自己尚未意识到的独特长处。更重要的是，能独立想清楚一件事，才有能力决定自己要做什么、要过怎样的生活。

有了书和互联网，我们还需要记忆吗？有地图代劳，我们还需要辨路吗？现在的问题是，假如机器能替我们表达、哀悼、祈祷和爱，我们自己不会了，要不要紧？你更愿意拥有一种替你思考的工具，还是一种让你动脑的工具？

Suppose AI eventually thinks better than we do. Why protect human thought? There may be distinctively human strengths we haven’t even recognized. More importantly, thinking well is essential to our agency and our ability to flourish.

If books and the internet can remember for us, does it matter if we can’t? What about maps and navigation? What if machines could speak, grieve, pray or love for us? Would it matter if we couldn’t? What would you rather have: a tool that thinks for you, or a tool that makes you think?
