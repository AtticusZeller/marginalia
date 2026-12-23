# 后现代机器人学：智能体大模型重塑研究版图之后，我们还剩下什么？ (Postmodern robotics)

- Speaker: Leslie Pack Kaelbling
- Source: [MIT CSAIL LIS Blog](https://lis.csail.mit.edu/blog/2026-11-postmodern-robotics/)
- Published: 2026-11-23
- Added: 2026-12-23
- Duration: 约 9 分钟阅读
- Category: AI & Agents
- Tags: robotics, ai-agents, embodied-ai, research

## AI 导览

Kaelbling 认为，从零样本演示走向实用的通用机器人，关键在于设计能调用现有工具、兼顾实时响应与安全的认知架构。

**作者背景与立场**：Leslie Pack Kaelbling 是麻省理工学院教授，与 Tomás Lozano-Pérez 共同领导计算机科学与人工智能实验室（CSAIL）的学习与智能系统组（LIS）。她是将部分可观测马尔可夫决策过程（POMDP）用于机器人决策、发展分层任务与运动规划（TAMP）的先驱之一。从这一结构化决策视角出发，她评估端到端策略和基础模型时，尤其关注机器人如何在信息不全时把高层目标转化为可执行的动作。

- **少样本适配与零样本泛化**：跨机器人预训练能减少视觉语言动作模型（VLA）适应新工序所需的示范。零样本泛化（ZSG）的要求更高：没有针对该任务的数据，机器人也能推断该怎么做。
- **工具让推理落到动作上**：智能体大模型（ALM）能用常识拆解任务，写代码调用运动规划器，再根据物理仿真结果修改代码。作者把这种反复计算的能力排在具身数据之前。
- **何时付出计算成本**：直接控制（direct control）让 ALM 逐步观察、决策和调用控制器；预编码（pre-coding）让它先写出闭环策略。后者依赖准确的仿真，只有程序能在新场景中复用，才能分摊前期计算成本。
- **多时间尺度的控制**：机器人可以慢慢整理记忆，却得在水烧开时及时关火。作者主张让多个进程异步运行，按紧迫程度分配算力，并在断网或失去定位时保留基本操作能力。

阅读提示：对照第 4、5 节读：桌面演示能说明机器人做成了什么，却不能单独说明哪种训练数据最重要。要检验作者对数据和工具的排序，可以追问：分别减少具身数据、撤掉仿真器后，陌生任务的成功率和耗时会怎样变化？

_由 GPT-6.3 Astra 生成_

## 1. 引子：脚下的研究版图正在迅速剧变

机器人学的知识版图正在学术界与工业界研究者脚下飞速改变。许多长期被视为基础性、乃至几乎无解的难题，似乎正日复一日地被 `Astra` 和 `Opus` 等**智能体大模型（Agentic LLMs）**攻克。我们还剩下哪些工作可做？

我打算先梳理一组术语，再谈谈我对这波突然进步背后原因的思考，最后列出一些我认为依然开放且重要的研究问题。

The intellectual landscape in robotics is changing, quickly, out from under both academic and industry researchers. Problems long thought to be foundational or nearly impossible seem to be falling daily to agentic LLMs like Astra and Opus. What remains for us to do?

I want to start by establishing some terminology, then talk about some ideas about what is behind this sudden progress, and end by outlining a list of research problems that I believe remain open and important.

## 2. 什么是“模型”？一份机器人与 AI 术语表

我们身边的模型“动物园”越来越庞杂，“模型”这个词因缺乏具体指代而几乎失去意义；但我们又迫切需要清晰地交流。以下是一份可供参考的术语表：

- **神经网络模型（Neural network model, NN）**：某种通常通过梯度下降拟合数据的参数化计算图。
- **语言模型（Language model, LLM）**：将输入 token 序列映射到输出 token 序列的神经网络，可能还具备通过读写自身中间 token 流（常被称为“思考 / thinking”）来增加递归计算能力的功能。
- **智能体大模型（Agentic LLM, ALM）**：拥有一组可供调用的计算机程序（称为“工具 / tools”）的 LLM；它会在思考过程中决定何时调用工具，并利用返回结果指导后续思考。
- **视觉语言模型（Vision language model, VLM）**：整合语言与图像处理的 LLM，现在也常被称为多模态大模型（MLLM）；尽管并非必然如此，但大多数 ALM 同时也是多模态的。
- **世界模型（World model, WM）**：即机器人学过去常说的“转移模型（transition model）”；它是一个将世界状态的某种表示和动作描述（可能是语言，也可能是底层指令）映射到下一个世界状态或一系列未来状态的神经网络。
- **视频世界模型（Video world model）**：输出图像序列的世界模型。
- **视觉-语言-动作模型（Vision-language-action model, VLA）**：被扩展用于生成机器人控制指令的 VLM；也被称为大行为模型（Large Behavior Model, LBM），尽管 LBM 不一定需要具备以语言为条件的能力。
- **世界动作模型（World action model, WAM）**：VLA 与 WM（原文写作 WAM）的结合体，能够同时预测下一个状态并生成机器人控制指令。

The zoo of models around us is expanding and the word has become all but useless due to a lack of specificity. Yet we have a serious need to be clear in our communication. Here is one potential glossary:

- Neural network model (NN): some parametric computation graph generally fit to data using gradient descent
- Language model (LLM): a NN that maps input token sequences to output token sequences, possibly augmented with the ability to add recursive computational power by writing and reading its own intermediate token streams (often called “thinking”)
- Agentic LLM (ALM): an LLM that has a set of computer programs, called tools, that it can call; it decides to call them during the thinking process and uses their results to inform further thinking
- Vision language model (VLM): an LLM that integrates language and image processing; now often called an MLLM (multimodal LLM); although it needn’t be the case, most ALMs are also multi-modal
- World model (WM): what robotics people used to call a “transition model”; it’s a NN that maps from some representation of the world state and an action description (possibly in language, possibly low-level) into the next world state or a sequence of them
- Video world model: a world model that produces image sequences
- Vision-language-action model (VLA): a VLM that has been extended to produce robot control commands; also called a large behavior model (LBM) although LBMs do not necessarily have the ability to condition on language
- World action model (WAM): a combined VLA and WAM, which produces both predicted next states and robot control commands

## 3. 不同生态位，该选用哪类模型？

答案关键取决于你面对的是什么问题。机器人学中不同的“生态位（niches）”需要截然不同的解法——从工厂里高度具体的单一工序，到仓储或家庭配送中更灵活的操作，再到充当通用的医院护工或家庭管家，跨度极大。

**已知生态位（Known niche）**：对于边界已知且相对狭窄的应用场景，我们有两条基本路线。一条是采集将观测映射到动作的专家演示，用于对 LBM 或 VLA 进行监督训练（即**行为克隆 / behavior cloning**），通常以一个 VLM 作为“骨干网络（backbone）”（也就是已经擅长理解图像与语言的固定预训练网络）。另一条是为该领域构建仿真器，再利用强化学习（RL）寻找策略，通常形式是一个将视觉观测映射到机器人动作的神经网络。当然，这两条路线还可以衍生出许多变体、组合与细微差别。

**为泛化而预训练（Pretraining for generality）**：在特定环境下采集特定任务的专家演示成本极高，而从基础骨干网络直接训练 VLA 往往需要海量数据。缓解这一困难的方法之一，是利用来自多种机器人、在高度多变的环境中执行各种任务的庞大数据来预训练 VLA。预训练得到的模型未必擅长其中任何一项具体工作，但它可以作为极好的起点，让我们能用少得多的数据为新生态位训练出鲁棒的模型。

**“零样本”泛化（“Zero-shot” generality, ZSG）**：科幻作品中智能机器人的愿景并不依赖海量数据学习。相反，人们期待机器人从部署之初就拥有（至少）人类水平的物理与认知智能，从而随时随地胜任几乎任何事情。这种能力被称为“zero-shot”（一个从单样本学习“one-shot”衍生出来的别扭逆构词），它其实就是指在没有任何*特定任务数据*的情况下推断该做什么。如今，LLM 和 ALM 在绝大多数基于文本的人类交互领域已经展现出惊人的零样本泛化能力，而 ALM 也开始在真实的机器人问题上展现这一点。

**部署期间的学习（Learning during deployment）**：通常来说，我们希望任何部署在真实世界中的机器人都能从错误中学习、适应环境变化，甚至可以被人类教导。实现这种“终身学习（lifelong learning）”的机制至今尚未取得重大突破，主要原因在于很难对神经网络模型做局部的、增量式的修改。然而，LLM 却拥有惊人的**上下文学习（in-context learning, ICL）**能力：即根据作为输入序列一部分提供的数据，动态调整自身的理解与行为。最近，VLA 也被扩展为能够在长历史动作与观测序列上执行 ICL。此外，LLM 还可以把总结出的结论写入文本文件供日后读取，这往往比把学习结果编码进神经网络权重更高效、也更具通用性。这些能力对于通用智能机器人至关重要。

The answer is that it depends critically on what your problem is. Different “niches” in robotics require very different solutions, ranging from very specific jobs inside a factory, to more flexible operations in warehousing or home delivery, to serving as a general-purpose hospital orderly or household butler.

*Known niche*: For an application with a known, relatively narrow, niche, we have two basic strategies. One is to collect expert demonstrations, mapping observations to actions, and use them for supervised training (“behavior cloning”) of an LBM or VLA, typically starting with a VLM “backbone” (that is, a fixed pretrained network that is already good at understanding images and language). The other is to build a simulator for the domain and use reinforcement-learning to find a policy, usually in the form of a NN mapping visual observations to robot actions. Of course, there are a lot of variations, combinations and nuances possible.

*Pretraining for generality*: Expert demonstrations of a specific task in particular circumstances are very costly to acquire, and training a VLA from a basic backbone can require a very large amount of data. One way to reduce this difficulty is to pretrain a VLA from a very large amount of data from a variety of robots doing a wide variety of tasks in highly variable circumstances. The model resulting from this pretraining won’t necessarily be very good at any of these jobs, but it can serve as a great starting point, so that it’s possible to train a robust model for a new niche from much less data.

*“Zero-shot” generality (ZSG)*: The science-fiction vision of intelligent robots doesn’t involve learning from large amounts of data. Rather, the robot is expected to have (at least) human-level physical and cognitive intelligence from the beginning of its deployment, and therefore be ready to do almost anything almost anywhere. This capacity is called “zero-shot” in an awkward retronym derived from the idea of “one-shot” learning from a single example; it means simply inferring what to do without any *task-specific* data. LLMs and ALMs now have incredible zero-shot generality in most text-based domains of human interaction and ALMs are starting to demonstrate it in real robotics problems, as well.

*Learning during deployment*: Generally, we would like any deployed robot to be able to learn from its mistakes, adapt to environmental changes, and even be teachable. Mechanisms for such “lifelong learning” have not yet had major success, generally because it is difficult to make local, incremental changes to a neural network model. However, LLMs have an astonishing ability to do “in-context learning” (ICL): that is, modify their understanding and behavior from data that is provided to them as part of their input sequence. Recently, VLAs have been extended to perform ICL on a long history of actions and observations, as well. LLMs can store their conclusions in text files for later consumption, which can be more efficient and general than storing the result of learning in neural network weights. These capabilities are critical for generally intelligent robots.

## 4. 为什么 ALM 在零样本泛化机器人上如此出色？

VLA 和 LBM 正在取得长足进展，并在各类真实机器人应用中展现出前景——它们能够基于相对少量的数据做后训练（post-train），生成鲁棒且高效的策略。但它们在零样本泛化（ZSG）上并不那么强，而且我认为有充分理由说明，仅靠这条路线本身无法带给我们真正的 ZSG 机器人。

过去一年里，ALM 取得了巨大飞跃，在数学、编程和科学问题上展现出超越人类的能力。2026 年夏天，`GPT6-Astra` 发布；不久之后，一系列视频展示了它在 ZSG 机器人操作问题上令人震惊的表现。在没有任何专用数据或专门指令的情况下，只需给它一张桌面场景的相机视角和一条任务指令，它就能完成出人意料的各类任务——从多步物体重排，到操纵塑料垃圾袋这类非抓握交互（non-prehensile interaction）。

为什么会这样？下面我按自己心目中的重要性顺序，列出四个促成因素：

- **知识（Knowledge）**：现代 ALM 在整个互联网上训练过，在某种意义上“知道”全部人类知识。它们理解什么是橡皮擦，掌握基础物理的形式化模型，也能预测人类的意图与偏好。
- **递归计算（Recursive computation）**：智能体语言模型明确地运行在计算的世界中。它们可以自己写代码、调用其他计算机程序、再利用返回结果编写新程序，如此往复。这种能力使它们能够制定长视野（long-horizon）计划——无论是思考还是行动——并立即调用手边可用的任何计算工具。
- **机器人学工具（Robotics tools）**：过去 75 年里，机器人学者在各类机器人难题上取得了巨大推进，并将这些成果固化在了软件工具中——从高带宽电机控制器、运动学模型，到运动规划器和强化学习算法。当 ALM 拿到这些工具时，能发挥出惊人的效果。特别是有了物理仿真器之后，ALM 就能像用语言解释器调试普通代码一样调试机器人代码。
- **具身数据（Embodied data）**：据报道，Astra 的训练中用到了大量图像序列数据，以及一部分将图像与机器人动作关联起来的真实数据（针对相对标准的机器人操作问题）。这些数据与解析知识相结合，促成了深得多的空间理解，为 ZSG 做出了实质性贡献。

VLAs and LBMs are making great strides and show promise for a wide variety of real robot applications, with the ability to post-train on relatively small amounts of data and generate robust, efficient policies. They are not so strong at zero-shot generality, and I believe there are reasons why such an approach cannot, on its own, give us ZSG robots.

In the past year, ALMs have made enormous strides, demonstrating super-human abilities at math, coding, and science problems. In summer 2026, GPT6-Astra was released, and shortly thereafter came a series of videos showing its astonishing performance on ZSG robot-manipulation problems. With no specialized data or instruction, given a camera view of a tabletop scene and an instruction, it can carry out a surprising range of problems, ranging from multi-step object rearrangement to non-prehensile interaction such as manipulating plastic trash bags.

Why might this be? Below I outline four contributing factors, in the order of my own view of their importance.

- *Knowledge*: Modern ALMs have been trained on the whole internet and in some sense “know” all of human knowledge. They understand what an eraser is, know formal models of basic physics, and can predict human purposes and preferences.
- *Recursive computation*: Agentic LMs operate explicitly in the world of computation. They can write their own code, call other computer programs, use those results to write other programs, etc. This capacity lets them make long-horizon plans, for both thinking and acting as well as to immediately leverage any computational tools they have access to.
- *Robotics tools*: for the past 75 years, roboticists have been making great headway on problems of robotics and have codified these developments in software tools, ranging from high-bandwidth motor controllers to kinematics models to motion planners to reinforcement-learning algorithms. ALMs, when given these tools, leverage them to great effect. In particular, given a physical simulator, an ALM can debug robot code just as it can debug regular code using a language interpreter.
- *Embodied data*: a large amount of image-sequence data as well as some actual data that connects images to robot actions for relatively standard robot manipulation problems was reportedly used in training Astra. This data, along with analytical knowledge, has combined to enable much deeper spatial understanding which is a substantial contribution to ZSG.

## 5. 我们还剩下什么工作？架构、工具与部署约束

从近期演示中看到的 ZSG 曙光，到真正有用、通用的机器人，中间还有很长的距离。我不认为机器人数据是缩短这一距离的关键。我认为真正核心的要素是：**架构、工具和部署约束**。

机器人的“认知架构（cognitive architecture）”是一组通常被理解为并行运行、且可能处于不同速率的计算模块，覆盖范围从感觉运动控制器一直到最抽象的规划与思考。目前将 ALM 部署到机器人上的方式往往归为以下两种结构之一：

- **直接控制（Direct control）**：ALM 充当机器人认知过程的主循环——接收指令、进行观测、计算、调用电机控制器、再次观测，直到达成既定目标。
- **预编码（Pre-coding）**：给 ALM 一条指令，让它编写一个以计算机程序形式存在的策略，该策略在闭环中运行以在现实世界中完成指令；要让这种方式奏效，ALM 需要接入一个相当准确的仿真器，并且需要工具或训练来完成 **real to sim** 处理以实例化该仿真器。

这两种方法都存在一个令人担忧的严重问题：计算速度。目前，两种方式都可能需要许多分钟乃至数小时才能解决它们的问题。在预编码模式下，计算成本或许可以摊销到生成程序的多次执行中，但必须小心确保该程序足够通用，能够在新环境中复用。

展望未来，我们需要设计更丰富的认知架构，包含：

- **多时间尺度的异步并行计算过程**：例如构建和巩固记忆，以及监控并响应物理世界的动态变化（交通、沸腾的锅、警报声）等等。
- **计算资源理性（computational resource rationality）**：能够灵活、动态地将计算注意力分配到当前周围世界与决策问题中最关键的方面，在高度动态的世界里最大限度地利用智能体必然有限的计算预算。

ALM 可用的计算工具集，对其最终的通用性与有效性有着巨大影响。将某些专用但常见的计算“缓存”在代码库和预训练神经网络中，远比强迫 ALM 一遍又一遍地缓慢、昂贵且容易出错地重新发明它们要高效得多。具体而言，我认为我们需要重点设计和构建以下工具：

- 为人物、地点与物体构建并维护持久记忆的工具
- 在面对关于世界和目标的显著不确定性时，能够理性行事的工具
- 在世界动态带来时间约束的情况下，进行规划与推理的工具

最后，我们需要能够安全、务实地把 ZSG 机器人部署到现实世界中。目前在底层机器人安全性方面已有不少理论和实践工作，在高层推理安全性方面也有一些研究。但一个架构设计本身应当附带某些形式（即便是非绝对的）的安全保证，确保机器人与周围世界的安全交互。如何为一套多进程、且大部分由学习构成的复杂系统提供任何形式的性能保证，是一个关键的研究问题。此外，在许多场景下，我们需要机器人在断联时仍能继续运行——比如脱离救援操作员、丢失 GPS 或断开互联网等。此类系统可能需要具备缓存本地模型，并在紧急情况下回退到基础操作的能力。

因此，机器人学当前的进步速度固然令人惊叹，但仍有大量难题等待我们去搞清楚！

There is a long distance between the glimmers of ZSG in the recent demonstrations and a truly useful, general robot. I don’t think that robot data is the key to reducing this distance. I think the crucial ingredients are architecture, tools, and deployment constraints.

The “cognitive architecture” of a robot is a set of computational modules, usually understood to be running in parallel, possibly at different rates, ranging from sensorimotor controllers to the most abstract planning and thought. Current deployments of ALMs on robots tend to fall into one of two structures:

- Direct control: The ALM is the main loop of the robot’s cognitive process, taking instructions, making observations, computing, calling motor controllers, re-observing, until the goal it was given is achieved.
- Pre-coding: The ALM is given an instruction and is charged with producing a policy in the form of a computer program that will run in closed loop and achieve that instruction in the world; for this to be effective, the ALM needs access to a reasonably accurate simulator and needs tools or training to be able to do “real to sim” processing to instantiate the simulator.

A serious concern about both of these approaches is computation speed. Currently, both approaches can take many minutes or even a few hours to solve their problem. In the pre-coding model, the computational work may be amortized over multiple executions of the resulting program, but care needs to be taken to ensure that the program is sufficiently general to be re-used in new circumstances.

Going forward, we need to design richer cognitive architectures, with

- asynchronous parallel computational processes at multiple time scales: for example, building and consolidating memories, monitoring and reacting to dynamic aspects of the physical world (traffic, a boiling pot, an alarm), etc.
- computational resource rationality: being able to flexibly and dynamically allocate computational attention to the currently most critical aspects of the world around us and our decision problems, making the most of what is necessarily a limited budget of computation available to the agent in a highly dynamic world

The computational toolset available to an ALM has an enormous impact on the ALM’s ultimate generality and effectiveness. It is much more efficient to “cache” some special purpose but common computations in code libraries and pretrained NNs than to force the ALM to reinvent them, slowly, expensively and perhaps buggily, time after time. In particular, I think we need to focus on designing and building tools for:

- Building and maintaining persistent memories about people, places, and things
- Behaving rationally in the face of significant uncertainty about the world and the objective
- Planning and reasoning when there are time-constraints due to the world’s dynamics

Finally, we need to be able to deploy ZSG robots in the world, safely and practically. There is theoretical and practical work on low-level robot safety and some on the safety of high-level reasoning. But an architecture design should come with some forms of (non-absolute) guarantees on the robot’s safe interaction with the world around it. How to provide any kind of performance guarantee for a multi-process, largely learned system is a critical research question. In addition, there are many cases in which we will need robots to continue operating when they are disconnected: from rescue operators, from GPS, from the internet, etc. Such systems may need to be able to cache local models and revert to basic operations in an emergency.

So, the current pace of improvement in robotics is amazing but there is still a lot for us to figure out!

## 6. 附言与致谢

本文略去了对硬件进步的讨论：它们绝对至关重要，但我在这个领域没有专长，所以留给他人去谈。

这篇文章受 Yuyao Liu 启发而写，也深受与 Yuyao、Jiayuan Mao、David Hsu、Weirui Ye 和 Tomas Lozano-Perez 交流的滋养。文中所有错误均由我本人负责，所有文字亦均由我本人亲笔撰写。

I have omitted a discussion of hardware improvements: they are absolutely crucial, but I have no expertise in that area so I’ll let others speak to that.

I was inspired to write this by Yuyao Liu and strongly informed by conversations with Yuyao, Jiayuan Mao, David Hsu, Weirui Ye, and Tomas Lozano-Perez. All errors are my own. All words are also my own.
