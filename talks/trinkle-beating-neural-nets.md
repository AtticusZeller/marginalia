# 用代码击败神经网络 (Beating Neural Nets with Code)

- Speaker: Jiayi Weng
- Source: [n+e's blog](https://trinkle23897.github.io/beating-neural-nets/)
- Published: 2026-12-24
- Added: 2026-12-30
- Duration: 约 36 分钟阅读
- Category: AI & Agents
- Tags: machine-learning, ai-agents, reinforcement-learning, robotics

## AI 导览

神经网络或许只是人类智力稀缺时的权宜之计：作者用前沿编程智能体（6.3 Astra）通过启发式学习（HL）直接迭代程序代码，在不依赖神经网络与梯度下降的条件下在 ImageNet、CIFAR-100、Atari/MuJoCo、19×19 围棋与灵巧手转笔中交出可复现的强基线，并由此提出用第一代神经 AGI 合成可验证、快迭代的「Heuristic AGI」。

**作者背景与立场**：Jiayi Weng（翁家翌，网名 trinkle23897）本科毕业于清华大学、硕士毕业于卡内基梅隆大学，是深度强化学习框架 Tianshou 与高性能并行仿真引擎 EnvPool 的作者，现任 OpenAI 研究工程师，深度参与 ChatGPT、GPT-4/4o 与 o 系列等后训练和强化学习基础设施工作。深厚的 RL 评测与系统优化背景使他擅长用可复现的工程基准（如直接把 104 个 Atari 与 11 个 MuJoCo 启发式策略合入 EnvPool 1.4.0）检验大胆假说。阅读时需注意其叙事框架的隐含前提：虽然产出的运行期程序不含神经网络或梯度下降，但代码搜索与迭代高度依赖闭源前沿大模型（6.2/6.3 Astra max 档）的先验智能与多轮离线算力，本质上更接近将神经智能「编译」为专用程序；同时文中主要对标经典里程碑（AlexNet、ResNet-20、Pachi 500 等），对前沿深度模型与开放感知场景的差距仍留有较大外推空间。

- **纯代码配经典特征在 ImageNet 击败 AlexNet，但视觉泛化仍落后 CNN**：6.3 Astra 在禁止预训练特征与梯度下降后，自主选中 2012 年亚军路线（9 尺度 Fisher vector 加岭回归闭式解），并发明用 512 个相关类别得分对 Top-25 预测做二次复核的启发式机制；237 行推理代码与 62.18 MiB 权重在 ImageNet-1K 上拿到 66.0% Top-1（超过 AlexNet 的 56.5%，接近 ResNet-18 的 69.8%）。但同样套路迁移到 Fashion-MNIST、Omniglot、CamVid 分割与 NYU Depth V2 深度估计时，仍全面落后于从零训练的 CNN。
- **把代码本身纳入「模型」视野，在 CIFAR-100 逼近经典 ResNet**：作者指出代码与归纳偏置本质上也是模型的一部分。不依赖任何外部 import 与核岭回归，HL 写出的 1.62 MB C 语言规则分类器在 CIFAR-100 测试集达到 72.07% Top-1，超过 ResNet-20（69.06%）；保留训练图像并计算成对相似度的 79.93 MB 版本达到 79.66%（距带 dropout 的 Wide ResNet-28-10 仅差 1.49 个百分点，但完整测试内存峰值高达 41.2 GiB）。
- **控制与机器人任务中，代码策略成为零 token 开销的「条件反射」**：6.3 Astra 一次性为 EnvPool 1.4.0 写出 104 款 Atari 与 11 个 MuJoCo 启发式策略——Montezuma's Revenge 均分从半年前的 400 跃升至 389,348（57 款游戏对 Agent57 为 19 胜 1 平 37 负），11 项 MuJoCo 在相同 256 起点下对 Minari 神经策略取得 7 胜 1 平 3 负；在发布晚于模型截断期的宇树灵巧手转笔仿真中，HL 仅靠自由试探产出 365 字节的八姿态开环 Python 程序，接笔转满一分钟成功率达 89.2%，笔径加粗 10% 后仅用 1.3 秒重算握姿即拉回 90.1%。
- **把推理 token 投入「改写算法」远比「直接决策」杠杆更高**：6.3 Astra 直接下 19×19 围棋对阵 Pachi 500 仅 6 胜 26 负（综合约 920 Elo）；而让它用 300 轮迭代维护约 2,000 行 C++ 的 MCTS、棋型表与决策树自博弈棋手（每轮只看三个对手的胜率数字，不看棋谱），最终选定版在 34.9 MiB 权重下对 Pachi 500 胜率达 75.0%（384/512），对 GNU Go 10 为 54.5%，对 1-visit KataGo 为 12.5%，留出 Elo 升至约 1,290（对 Leela Zero 参照集达 1,364），且对弈时不再消耗任何 token。
- **以代码重构替代权重重训的 RSI 设想**：作者将预训练、缩放定律、RL 与蒸馏统一解释为「规则提取与表示压缩」，认为神经网络做递归自我改进（RSI）的瓶颈在于重训周期过长与难以局部修正；若由第一代神经 AGI 在离散程序空间中合成并维护 Heuristic AGI，原则上可通过「定位缺陷—改代码—跑回归测试」在秒级完成无灾难性遗忘的持续学习与形式化对齐核查。

阅读提示：建议正文与附录 A.4–A.7 对照精读。最具普适迁移价值的洞见在第 9–10 节与第 15 节：与其在运行时反复烧 token 做在线决策，不如把前沿模型的推理算力投入离线合成、仿真验证并缓存确定性代码策略。与此同时，文中的「无神经网络」边界与对比口径值得逐项审视——搜索阶段本身高度依赖 6.3 Astra 的先验能力，且附录坦承 Atari 存在开局与预处理协议差异、开发期参考攻略或模拟器内部信息，以及对 sticky actions（Montezuma 降至 15,973）和单像素舍入的极端敏感，MuJoCo 调优也借助了策略梯度与进化搜索，宇树基线原本亦非针对「先接笔再转」训练；结合这些边界，才能更准确评估 Heuristic AGI 假说的现实上限。

_由 Gemini Neon (High) 生成_

## 1. 引言

代码是人工智能最早的形式。我想它也将是最后的形式。

半年前，我在[《梯度之外的学习》](https://trinkle23897.github.io/learning-beyond-gradients/#en)（LBG）中[这样评价过 ImageNet](https://trinkle23897.github.io/learning-beyond-gradients/#en-section-6)。

“在我目前的认知范围内，我想不出哪个智能体能写出纯 Python 代码、不用神经网络去解决 ImageNet。”

半年后，6.3 Astra 把它写出来了。

它在 ImageNet 上取得了 66.0% 的 top-1 准确率，超过了 AlexNet 的 56.5%，离 ResNet-18 的 69.8% 还差不到 4 个百分点。这个分类器从训练到推理的整个过程，没有使用任何神经网络（NN）或梯度下降。

半年前我测到的究竟是什么？是启发式学习（Heuristic Learning，HL）的上限，还是当时手头 coding agent 的上限？再进一步，我们真的需要神经网络来实现通用人工智能（AGI）吗？

我的猜测是，神经网络可能只是通向 AGI 的一块垫脚石。一旦我们用神经网络造出了第一代 AGI，我觉得完全可以让它通过 Heuristic Learning，去构建一个完全不依赖神经网络的 Heuristic AGI。

听起来有点天方夜谭。虽然今天还做不到那一步，但我们现在已经可以让 6.3 Astra 写出一个 ImageNet 分类器，不用任何神经网络和梯度下降，就能轻松击败 AlexNet。

下面实验的全部代码均由 6.2 Astra 和 6.3 Astra 生成。两者我都开了 max 档，所以你今天就可以自己复现这些实验。

Code was the first form of artificial intelligence. I think it’ll be the last, too.

Six months ago, in [Learning Beyond Gradients](https://trinkle23897.github.io/learning-beyond-gradients/#en) (LBG), I [wrote this about ImageNet](https://trinkle23897.github.io/learning-beyond-gradients/#en-section-6).

“With what I know today, I cannot imagine an agent writing pure Python code, without a neural network, to solve ImageNet.”

Six months later, 6.3 Astra wrote it.

It got 66.0% top-1 accuracy on ImageNet, ahead of AlexNet at 56.5% and less than four percentage points shy of ResNet-18 at 69.8%. The classifier used no neural networks (NNs) or gradient descent at any point from training through inference.

What had I measured six months ago? The limits of Heuristic Learning (HL), or the limits of the coding agents I had at the time? For that matter, do we need neural networks to build artificial general intelligence (AGI)?

My guess is that neural networks may just be a stepping stone to AGI. Once we’ve built our first AGI with neural nets, I think we can have it use Heuristic Learning to build a Heuristic AGI that doesn’t rely on neural nets at all.

Sounds a bit far-fetched. We can’t do that yet, but we can already get 6.3 Astra to write an ImageNet classifier that handily beats AlexNet without using neural nets or gradient descent.

6.2 Astra and 6.3 Astra wrote all the code for the experiments below. I used the max setting for both, so you can reproduce these experiments yourself today.

## 2. 启发式学习（Heuristic Learning）

假如我让你写一个程序来玩[打砖块](https://trinkle23897.github.io/learning-beyond-gradients/#en-breakout)，你会从哪儿开始？

[打砖块游戏实录。球在撞上左侧墙壁弹回之前，挡板就已经开始向右移动了。](https://trinkle23897.github.io/beating-neural-nets/figures/breakout.mp4)

你可能会先让挡板追着球跑。玩了两局后，你就会发现不对劲：球马上就要撞墙反弹了，我干嘛还在追着它？我完全可以算出它会落在哪儿，提前过去等着。于是你改了几行代码，又玩了两局。

决定把挡板往哪儿移动的办法，就是你的 policy。这整个过程就叫[启发式学习（Heuristic Learning）](https://trinkle23897.github.io/learning-beyond-gradients/#en)。用梯度下降时，每一次更新修改的是神经网络的权重；用 HL 时，反馈可以来自任何形式的智能，每一次更新直接修改的是 policy 本身的代码。

Say I asked you to write a program to play [Breakout](https://trinkle23897.github.io/learning-beyond-gradients/#en-breakout). Where would you start?

[Breakout gameplay. The paddle heads right before the ball bounces off the left wall.](https://trinkle23897.github.io/beating-neural-nets/figures/breakout.mp4)

You might have the paddle chase the ball. A couple of games in, you’d notice something. The ball’s about to bounce off the wall. Why am I still chasing it? I could just work out where it’ll land and be there waiting. So you change a few lines of code and play a couple more games.

The way you decide where to move the paddle is your policy. That whole process is [Heuristic Learning](https://trinkle23897.github.io/learning-beyond-gradients/#en). With gradient descent, each update changes the weights of a neural network. With HL, the feedback can come from any form of intelligence. Each update changes the policy’s code directly.

## 3. 为什么不直接写代码？

[Vals AI](https://www.vals.ai/research/hand-built-language-model) 让 coding agent 写代码来构建一个神经网络去解决问题。我的第一反应是：为什么不直接写代码解决问题？为什么要绕一层神经网络？还有，为什么今天几乎所有做 AI 研究的人，都会下意识地以为有些问题只能用神经网络来解决？

我有时会觉得，神经网络只是人类智力稀缺条件下的权宜之计。

让一个人判断照片里有没有猫，可能只需要一秒钟。让他写一个能做到同样事情的程序，他可能要研究一辈子。

神经网络提供了一种极其经济地使用人类智力的方式。我们收集大量这样的判断，写一些高层代码，挑一个网络结构，剩下的交给梯度下降。核心想法就是用尽可能少的人类干预去拟合数据。

但如果我们在一个拥有无限人类智力的平行宇宙里生活呢？我可以找一百万个人、每人花一秒钟，帮我标注一百万张照片；也可以让那一百万人每人花一辈子，从不同的角度去研究怎么写出这个程序。前者是我们训练神经网络的方式，后者就是 HL。

我现在手头还没有一百万个研究科学家可用。不过多开几个 Codex 会话倒是挺容易的。我预计 Codex 提供的智能会指数级增长，HL 的成本也会以同样快的速度下降。终有一天，我觉得我们能用 HL 写出一个完全不需要神经网络的 Heuristic AGI。

[Vals AI](https://www.vals.ai/research/hand-built-language-model) had coding agents write code to build a neural net to solve a problem. My first thought was, why not just write code to solve the problem? Why bother with the neural net in the middle? And why do almost all of us doing AI research today instinctively assume that some problems can only be solved with neural nets?

I sometimes think neural networks are a workaround for the scarcity of human intelligence.

Ask someone whether there’s a cat in a photo. It might take them a second. Ask them to write a program that can do the same thing, and they might spend a lifetime on it.

Neural networks are an extraordinarily economical way to use human intelligence. We collect a lot of judgments like that, write some high-level code, pick an architecture, and leave the rest to gradient descent. The idea is to fit the data with as little human intervention as possible.

But what if we lived in a parallel universe with an unlimited supply of human intelligence? I could get a million photos labeled by asking a million people for a second apiece. Or I could ask each of those million people to spend a lifetime figuring out how to write that program, each from a different angle. The first is how we train neural nets. The second is HL.

I don’t have a million research scientists at my disposal yet. But it’s pretty easy to open a few more Codex sessions. I expect the intelligence I get from Codex to grow exponentially and the cost of HL to fall just as fast. Eventually, I think we’ll be able to use HL to write a Heuristic AGI that dispenses with neural nets altogether.

## 4. 一些证据

半年前在 LBG 里，我挑了两个例子来说明 Heuristic Learning 的局限性。我在 Montezuma’s Revenge 上折腾了很久，最高只打到 400 分。到了 ImageNet，我连从哪儿下手都不知道。半年过去了，我决定两个都再试一次。

Six months ago in LBG, I picked two examples to illustrate the limits of Heuristic Learning. I spent ages on Montezuma’s Revenge and topped out at 400. On ImageNet, I didn’t even know where to start. Six months later, I decided to give both another try.

## 5. 在 Atari 和 MuJoCo 上击败深度强化学习

让 [DQN](https://arxiv.org/abs/1312.5602) 学会玩 Atari 是 AI 史上的一座里程碑。

那时候我用 GPT-5.4 一个任务一个任务地硬啃。这次我直接让 6.3 Astra 一口气搞定了 [EnvPool 1.4.0](https://github.com/sail-sg/envpool/releases/tag/v1.4.0) 里的全部 [104 款 Atari 游戏](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/heuristic.py)和 [11 个 MuJoCo 任务](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py)。

在 [LBG](https://trinkle23897.github.io/learning-beyond-gradients/#en-montezuma) 中，我拿 Montezuma’s Revenge 来说明启发式方法的局限。当时最高打了 400 分，这次我的平均分是 389,348。在两次都测试过的 [57 款 Atari 游戏](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv)上，我拿今天的平均分对比半年前的最高分，结果是 53 胜 2 平 2 负。

**Atari 实验结果**

| Atari | [LBG 批量最高分](https://trinkle23897.github.io/learning-beyond-gradients/#en-atari57) | NN 均分 · [Agent57](https://proceedings.mlr.press/v119/badia20a.html) | [HL 均分（6.3 Astra）](https://github.com/sail-sg/envpool/pull/462#user-content-sota-scores) |
| :--- | ---: | ---: | ---: |
| Beam Rider | 4,834 | **300,509.80** | 122,030 |
| Breakout | 435 | 790.40 | **864** |
| Enduro | 138 | 2,367.71 | **2,372** |
| Pong | 21 | 20.67 | **21** |
| Q*bert | 29,525 | **580,328.14** | 146,528 |
| Seaquest | 760 | **999,997.63** | 632,103 |
| Space Invaders | 2,270 | 48,680.86 | **70,345** |
| Montezuma’s Revenge | 400 | 9,352.01 | **389,348** |

前七款游戏来自 [2013 年的 DQN 论文](https://arxiv.org/pdf/1312.5602#page=6)，最后一款是我自己加的。拿全部 57 款游戏的均分与 Agent57 对比，结果是 19 胜 1 平 37 负。

*LBG 栏报告的是批量运行中的最高分，不含单独的 Breakout 实验。Agent57 分数来自[论文附录](https://proceedings.mlr.press/v119/badia20a/badia20a-supp.pdf#page=16)。HL 使用灰度帧，每四帧决策一次；我在关闭 sticky actions、上限 108,000 帧的条件下，对每款游戏的 [31 个开局](https://trinkle23897.github.io/beating-neural-nets/results/atari-openings.csv)取了平均值。三列之间的开局条件和预处理方式存在差异。*

在相同的 31 个开局下，一个[直接根据原始 RGB 帧逐帧决策的 policy](https://github.com/sail-sg/envpool/pull/462#user-content-raw-scores) 在 Montezuma’s Revenge 上的平均分达到了 413,929。

在每个 MuJoCo 任务上，我都让 [Minari 的神经策略](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv)和启发式策略从[相同的 256 个起始状态](https://trinkle23897.github.io/beating-neural-nets/results/mujoco-episodes.csv)各跑一遍。按 11 个任务的平均回报计算，启发式策略取得了 7 胜 1 平 3 负。

**MuJoCo 实验结果**

| MuJoCo v5 | [LBG 均分](https://trinkle23897.github.io/learning-beyond-gradients/#en-ant-and-halfcheetah) | NN 均分 | [HL 均分（6.3 Astra）](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/README.md#gymnasium-mujoco) |
| :--- | ---: | ---: | ---: |
| [Ant](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L520) | 6,006 | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 5,829 | **6,573** |
| [HalfCheetah](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L683) | 11,837 | [TQC](https://proceedings.mlr.press/v119/kuznetsov20a.html) **17,634** | 14,720 |
| [Hopper](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L465) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) **4,108** | 3,794 |
| [Humanoid](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L39) | — | [TQC](https://proceedings.mlr.press/v119/kuznetsov20a.html) **10,370** | 9,717 |
| [HumanoidStandup](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L332) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 391,702 | **393,579** |
| [InvertedDoublePendulum](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L143) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 9,355.980 | **9,359.875** |
| [InvertedPendulum](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L131) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 1,000 | 1,000 |
| [Pusher](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L224) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) −24.847 | **−24.747** |
| [Reacher](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L158) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) −3.297 | **−3.290** |
| [Swimmer](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L193) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 316.08 | **378.99** |
| [Walker2d](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L807) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 6,956 | **7,406** |

LBG 只报告了 Ant 和 HalfCheetah 两项，每项是在线规划下跑五个回合的平均分。当时在 HalfCheetah 上我拿到 11,837；这次我去掉了额外的模拟器，policy 只看姿态和速度。我在[原来的五个起点](https://trinkle23897.github.io/learning-beyond-gradients/#en-halfcheetah-staged-tree-mpc)上[重新跑了一遍](https://trinkle23897.github.io/beating-neural-nets/results/halfcheetah.csv)，拿到 **14,921**。表里的 14,720 则是 256 个回合的平均值。

每个任务都有各自独立的 policy，调用方式完全一致：

```python
action = policy(obs, step)
```

这个 policy 只能看到公开的观测值和步数，它可以维护自己的历史状态，不能偷看 `env` 内部，从不调用神经网络，运行时也不消耗哪怕一个 token。

至少半年前我还在 Montezuma’s Revenge 上拿过 400 分。可到了 ImageNet，我当时连怎么下手都毫无头绪。

Getting [DQN](https://arxiv.org/abs/1312.5602) to play Atari was a landmark in AI.

Back then, I was grinding through these tasks one at a time with GPT-5.4. This time I asked 6.3 Astra to tackle all [104 Atari games](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/heuristic.py) and [11 MuJoCo tasks](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py) in [EnvPool 1.4.0](https://github.com/sail-sg/envpool/releases/tag/v1.4.0) in one go.

In [LBG](https://trinkle23897.github.io/learning-beyond-gradients/#en-montezuma), I used Montezuma’s Revenge to illustrate the limits of heuristics. My best score back then was 400. This time I averaged 389,348. On the [57 Atari games](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv) I tested both times, I put today’s average up against my previous best. 53 wins, 2 ties, 2 losses.

**Atari results**

| Atari | [LBG best in batch](https://trinkle23897.github.io/learning-beyond-gradients/#en-atari57) | NN mean · [Agent57](https://proceedings.mlr.press/v119/badia20a.html) | [HL mean (6.3 Astra)](https://github.com/sail-sg/envpool/pull/462#user-content-sota-scores) |
| :--- | ---: | ---: | ---: |
| Beam Rider | 4,834 | **300,509.80** | 122,030 |
| Breakout | 435 | 790.40 | **864** |
| Enduro | 138 | 2,367.71 | **2,372** |
| Pong | 21 | 20.67 | **21** |
| Q*bert | 29,525 | **580,328.14** | 146,528 |
| Seaquest | 760 | **999,997.63** | 632,103 |
| Space Invaders | 2,270 | 48,680.86 | **70,345** |
| Montezuma’s Revenge | 400 | 9,352.01 | **389,348** |

The first seven games come from the [2013 DQN paper](https://arxiv.org/pdf/1312.5602#page=6). I added the last one. Comparing mean scores with Agent57 across all 57 games, I got 19 wins, 1 tie and 37 losses.

*LBG reports the best score from the batch runs, excluding the separate Breakout experiment. Agent57 scores come from the [paper’s supplement](https://proceedings.mlr.press/v119/badia20a/badia20a-supp.pdf#page=16). HL uses grayscale frames and acts every four frames. I averaged [31 starts](https://trinkle23897.github.io/beating-neural-nets/results/atari-openings.csv) per game with sticky actions off and a limit of 108,000 frames. The opening conditions and preprocessing differ across the three columns.*

On the same 31 starts, a [policy that acts on every raw RGB frame](https://github.com/sail-sg/envpool/pull/462#user-content-raw-scores) averaged 413,929 on Montezuma’s Revenge.

For each MuJoCo task, I ran a [Minari neural policy](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv) and the heuristic from the [same 256 starting states](https://trinkle23897.github.io/beating-neural-nets/results/mujoco-episodes.csv). Going by mean return across the 11 tasks, the heuristics had 7 wins, 1 tie and 3 losses.

**MuJoCo results**

| MuJoCo v5 | [LBG mean](https://trinkle23897.github.io/learning-beyond-gradients/#en-ant-and-halfcheetah) | NN mean | [HL mean (6.3 Astra)](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/README.md#gymnasium-mujoco) |
| :--- | ---: | ---: | ---: |
| [Ant](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L520) | 6,006 | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 5,829 | **6,573** |
| [HalfCheetah](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L683) | 11,837 | [TQC](https://proceedings.mlr.press/v119/kuznetsov20a.html) **17,634** | 14,720 |
| [Hopper](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L465) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) **4,108** | 3,794 |
| [Humanoid](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L39) | — | [TQC](https://proceedings.mlr.press/v119/kuznetsov20a.html) **10,370** | 9,717 |
| [HumanoidStandup](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L332) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 391,702 | **393,579** |
| [InvertedDoublePendulum](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L143) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 9,355.980 | **9,359.875** |
| [InvertedPendulum](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L131) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 1,000 | 1,000 |
| [Pusher](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L224) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) −24.847 | **−24.747** |
| [Reacher](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L158) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) −3.297 | **−3.290** |
| [Swimmer](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L193) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 316.08 | **378.99** |
| [Walker2d](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L807) | — | [SAC](https://proceedings.mlr.press/v80/haarnoja18b.html) 6,956 | **7,406** |

LBG reported just Ant and HalfCheetah, each averaged over five episodes with online planning. On HalfCheetah I got 11,837 back then. This time I took out the extra simulator. The policy just looks at pose and velocity. I [ran it again](https://trinkle23897.github.io/beating-neural-nets/results/halfcheetah.csv) from [the original five starts](https://trinkle23897.github.io/learning-beyond-gradients/#en-halfcheetah-staged-tree-mpc) and got **14,921**. The 14,720 in the table is the average over 256 episodes.

Each task has its own policy. I call all of them the same way.

```python
action = policy(obs, step)
```

The policy sees the public observation and the step count. It can keep its own history. It can’t peek inside `env`, never calls a neural network and doesn’t use a single token at runtime.

At least I’d managed to score 400 points on Montezuma’s Revenge six months ago. With ImageNet, I didn’t even know where to start.

## 6. 不用神经网络击败 AlexNet

我开了两个全新会话，一个用 6.2 Astra，一个用 6.3 Astra。我让它们从零开始攻克 [ImageNet-1K](https://arxiv.org/abs/1409.0575)，尽可能提高 top-1 准确率。它们的程序哪怕在训练阶段也不能使用神经网络、预训练特征或梯度下降。具体用什么算法我交给它们自己决定。结果两者都不约而同地选择了用 [Fisher vector](https://link.springer.com/article/10.1007/s11263-013-0636-x) 提取特征，再用[岭回归（ridge regression）](https://homepages.math.uic.edu/~lreyzin/papers/ridge.pdf)做分类。

在 2012 年的 ImageNet 竞赛里，Fisher vector 到底走到了哪一步？我[查了一下](https://arxiv.org/pdf/1409.0575#page=18)。ISI 把 Fisher vector 和一个用 [passive-aggressive 算法](https://www.jmlr.org/papers/v7/crammer06a.html)训练的分类器配在一起，拿下了亚军，仅次于 [AlexNet](https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html)。不知怎么的，这两个神经网络竟想一块儿去了——给当年的亚军换个分类器，跟冠军再战一场。

我以 6.3 代码的一个早期版本为起点跑了两轮筛选。每一轮里，我把同样的代码交给四个全新的会话，按 16,000 张开发集图片上的 top-1 准确率比较它们的修改版本。第二轮的四个会话都从第一轮的优胜者出发。

我用完整的训练集重新训练了第二轮的优胜者，它在官方验证集上取得了 66.0% 的 top-1 准确率。我并没有花多少时间精调所有细节，我觉得 HL 还能做得好得多。

I opened two fresh sessions, one with 6.2 Astra and one with 6.3 Astra. I asked them to start from scratch on [ImageNet-1K](https://arxiv.org/abs/1409.0575) and get the highest top-1 accuracy they could. Their programs couldn’t use neural nets, pretrained features or gradient descent, even during training. I left the choice of algorithm up to them. Both picked [Fisher vectors](https://link.springer.com/article/10.1007/s11263-013-0636-x) to extract features and [ridge regression](https://homepages.math.uic.edu/~lreyzin/papers/ridge.pdf) for classification.

How far did Fisher vectors get you in the 2012 ImageNet competition? I [looked it up](https://arxiv.org/pdf/1409.0575#page=18). ISI paired Fisher vectors with a classifier trained using a [passive-aggressive algorithm](https://www.jmlr.org/papers/v7/crammer06a.html). It came in second, behind only [AlexNet](https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html). Somehow both neural nets had the same idea. Give the runner-up a different classifier and a rematch with the champion.

I ran two rounds of selection starting from an earlier version of 6.3’s code. In each round I gave the same code to four fresh sessions and compared their revisions by top-1 accuracy on 16,000 development images. All four sessions in round two started from the winner of round one.

I retrained the winner of round two on the full training set. It scored 66.0% top-1 on the official validation set. I didn’t spend much time tuning all the details. I think HL can do a lot better.

## 7. 6.3 Astra 写的 ImageNet 策略长什么样？

6.3 写出的推理代码只有 237 行 Python。它是怎么认出一只波斯猫的？

它把照片缩放到九种不同尺度，从像素算出颜色和边缘方向，再衡量这些图块与从训练集学到的 992 种常见模式之间的差异。这样就把一张照片变成了 239,072 个数字，也就是一个 Fisher vector。

对这些数字做加权求和，就得到了波斯猫的得分。权重从哪儿来？给训练集里每只波斯猫标 1，其他所有东西标 0。借助岭回归，我们可以直接一次性解出全部 1,000 个类别的权重，完全不需要梯度下降。以下是伪代码。

```python
# X holds features, Y labels
# D sets the penalty
W = solve(X.T @ X + D, X.T @ Y)
scores = x @ W  # new photo x
```

到这一步我们本来可以直接取前五名收工了。但 6.3 想出了一个巧妙的启发式方法，用来对前 25 名做二次复核。

假设波斯猫挤进了前 25 名。如果我把波斯猫自己的得分盖住，光看另外 512 个类别的得分，你还能认出它是波斯猫吗？

具体是哪 512 个类别？把训练集里所有波斯猫拿出来，看看它们平均在哪些其他类别上得分最高。

```python
# S holds training image scores
other = {}
for c in range(1000):
    mask = Y[:, c] == 1
    avg = S[mask].mean(0)
    avg[c] = -float("inf")
    _, other[c] = avg.topk(512)
```

我把波斯猫那一行打印了出来，排在前四位的是安哥拉兔、博美犬、京巴犬和仓鼠，直到第五位才终于出现一只猫。

那么，如果这张照片看起来很像一只兔子，波斯猫的得分应该调高还是调低？

假设真正的波斯猫往往在兔子和博美犬两项上都得高分，而误报往往只在兔子一项上得高分。下次如果两项都高，就给波斯猫加分；如果只有兔子高，就把波斯猫的得分拉低。

程序会同时综合这 512 个得分，判断当前模式更像是真正的波斯猫，还是过去见过的误报。调整完前 25 名之后，再从全部 1,000 个类别中选出前五名。

6.3 写的是用于复核预测的代码；而程序从 ImageNet 里自己学到的是：认波斯猫的时候，顺便看看有没有兔子很有帮助。

| ImageNet-1K | Top-1 | Top-5 | 权重（MiB） | H200 单图 p95（ms） |
| :--- | ---: | ---: | ---: | ---: |
| [AlexNet](https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) · [TorchVision](https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.alexnet.html) | 56.5% | 79.1% | 233.09 | 17.38 |
| HL (6.2 Astra) | 59.3% | 79.5% | 62.28 | 21.54 |
| HL (6.3 Astra) | 66.0% | 83.9% | 62.18 | 20.77 |
| [ResNet-18](https://arxiv.org/abs/1512.03385) · [TorchVision](https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.resnet18.html) | 69.8% | 89.1% | 44.66 | 20.98 |

两个 HL 策略在 top-1 和 top-5 上都击败了 AlexNet。

The inference code 6.3 wrote comes to 237 lines of Python. How does it recognize a Persian cat?

It resizes the photo to nine different scales, works out colors and edge directions from the pixels, then measures how the patches differ from 992 common patterns learned from the training set. That turns a photo into 239,072 numbers, or one Fisher vector.

A weighted sum of those numbers gives us the Persian cat score. Where do the weights come from? Give every Persian cat in the training set a 1 and everything else a 0. With ridge regression we can solve directly for the weights of all 1,000 classes at once, without gradient descent. Here’s the pseudocode.

```python
# X holds features, Y labels
# D sets the penalty
W = solve(X.T @ X + D, X.T @ Y)
scores = x @ W  # new photo x
```

We could take the top five and call it a day. But 6.3 came up with a neat heuristic for double-checking the top 25.

Say Persian cat makes the top 25. If I cover up its score, can you still tell it’s a Persian cat just by looking at the scores of 512 other classes?

Which 512? Take all the Persian cats in the training set and see which other classes score highest on average.

```python
# S holds training image scores
other = {}
for c in range(1000):
    mask = Y[:, c] == 1
    avg = S[mask].mean(0)
    avg[c] = -float("inf")
    _, other[c] = avg.topk(512)
```

I dumped the row for Persian cat. The first four entries were Angora rabbit, Pomeranian, Pekingese and hamster. I had to get to number five to find a cat.

So if the picture looks a lot like a rabbit, should the Persian cat score go up or down?

Suppose real Persian cats tend to score high on both rabbit and Pomeranian, while false alarms tend to score high on rabbit alone. Next time both scores are high, give Persian cat a boost. If only rabbit scores high, lower the Persian cat score.

The program uses all 512 scores together to decide whether the pattern looks more like a real Persian cat or a past false alarm. After adjusting the top 25, it picks the top five out of all 1,000 classes.

6.3 wrote the code for double-checking a prediction. The program learned from ImageNet that it helps to check for rabbits when you’re trying to spot a Persian cat.

| ImageNet-1K | Top-1 | Top-5 | Weights (MiB) | H200 single-image p95 (ms) |
| :--- | ---: | ---: | ---: | ---: |
| [AlexNet](https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) · [TorchVision](https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.alexnet.html) | 56.5% | 79.1% | 233.09 | 17.38 |
| HL (6.2 Astra) | 59.3% | 79.5% | 62.28 | 21.54 |
| HL (6.3 Astra) | 66.0% | 83.9% | 62.18 | 20.77 |
| [ResNet-18](https://arxiv.org/abs/1512.03385) · [TorchVision](https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.resnet18.html) | 69.8% | 89.1% | 44.66 | 20.98 |

Both HL policies beat AlexNet on both top-1 and top-5.

## 8. 在 ImageNet 之外也有效吗？

Fisher + ridge 会不会只是碰巧在 ImageNet 上好使的小花招？我在另外四个视觉任务上，把 6.3 的代码拿去跟卷积神经网络（CNN）比了一场。双方都在相同的数据上从零开始训练。

| 任务 | 指标 | Fisher + ridge | CNN |
| :--- | :--- | ---: | ---: |
| [Fashion-MNIST](https://github.com/zalandoresearch/fashion-mnist) · 服饰分类 | 准确率 ↑ | 93.61% | 94.77% |
| [Omniglot](https://github.com/brendenlake/omniglot) · 单样本字符识别（20 类） | 准确率 ↑ | 90.00% | 93.25% |
| [CamVid](https://mi.eng.cam.ac.uk/research/projects/VideoRec/CamVid/) · 街景分割（未见过的视频） | mIoU ↑ | 45.1 | 55.2 |
| [NYU Depth V2](https://cs.nyu.edu/~fergus/datasets/nyu_depth_v2.html) · 单目深度估计 | 单图平均 RMSE（m）↓ | 0.83 | 0.71 |

半年前，我把“我想不出”白纸黑字写了下来。这一次我来做个预测，大家可以记着来验货。

把 6.3 Astra 换成下一代模型，再从零开始跑一遍。我敢打赌，它写出来的策略会在 ImageNet-1K 上击败 TorchVision 里 69.8% top-1 的 ResNet-18，而且依然不用任何神经网络和梯度下降。我觉得它在其他视觉任务上也会击败 CNN。

Could Fisher + ridge be a trick that only works on ImageNet? I tested 6.3’s code against convolutional neural networks (CNNs) on four more vision tasks. Both sides trained from scratch on the same data.

| Task | Metric | Fisher + ridge | CNN |
| :--- | :--- | ---: | ---: |
| [Fashion-MNIST](https://github.com/zalandoresearch/fashion-mnist) · Clothing classification | Accuracy ↑ | 93.61% | 94.77% |
| [Omniglot](https://github.com/brendenlake/omniglot) · One-shot character recognition (20-way) | Accuracy ↑ | 90.00% | 93.25% |
| [CamVid](https://mi.eng.cam.ac.uk/research/projects/VideoRec/CamVid/) · Street segmentation (unseen video) | mIoU ↑ | 45.1 | 55.2 |
| [NYU Depth V2](https://cs.nyu.edu/~fergus/datasets/nyu_depth_v2.html) · Monocular depth | Mean per-image RMSE (m) ↓ | 0.83 | 0.71 |

Six months ago, I put “I cannot imagine” in writing. This time I’ll make a prediction you can hold me to.

Replace 6.3 Astra with the next generation and start from scratch again. My bet is that the resulting policy will beat TorchVision’s ResNet-18 at 69.8% top-1 on ImageNet-1K, still without neural networks or gradient descent. I think it’ll beat CNNs on other vision tasks too.

## 9. 用 2,000 行代码在围棋上击败“老师”

[AlphaGo](https://www.nature.com/articles/nature16961) 是 AI 史上的又一座里程碑。

我让 6.3 Astra（max）跟一个还不错的围棋引擎 [Pachi 500](https://pachi.or.cz/) 下了 32 盘 19×19 围棋。每一步我都把棋盘发给它，让它返回一个坐标。两天后，它的战绩是 6 胜 26 负。

那如果我让它从零写一个程序代替自己去下呢？结果更惨。第一个版本对阵同一个 Pachi 只赢了 512 盘里的 1 盘。

在 [AlphaGo Zero](https://www.nature.com/articles/nature24270) 里，神经网络承担两份工作：policy 告诉蒙特卡洛树搜索（MCTS）先探索哪些着法，value 估计当前局面下己方的胜率。程序用 MCTS 跟自己下棋，再用每一步的搜索结果和最终胜负来训练网络。

那如果我们保留 MCTS 和自博弈，只把神经网络抽掉，换成 HL 呢？

6.3 写出的启发式棋手，用局部棋型表和决策树给着法打分。为了判断局势，它会快速演练双方的后续着法，数出各自控制的地域。然后它把费劲搜索才悟出来的东西记住，下次就变成条件反射。比如在某种棋型下，程序一直给某一手打低分；可每次真正细算下来，它又挺喜欢这手棋。于是它就根据自博弈记录把这一手的分数调高。上回苦思冥想才找到的棋，这回第一个就考虑它。

这个启发式棋手只用自己的对局进行训练，没有神经网络，也没有梯度下降。每一轮结束时，它会分别跟 Pachi 500、GNU Go 10 和 KataGo S65M 各下 32 盘。而 6.3 收到的反馈仅仅是每个对手的一个胜率——这 96 盘棋里哪怕一手棋谱它都看不到。靠着这三个数字和自博弈记录，6.3 修改代码并决定保留哪个版本。

我给 6.2 Astra 发了同样的 prompt。两者都跑了 300 轮迭代。蓝线和橙线分别代表 6.3 和 6.2 写出的程序的胜率，紫色虚线代表 6.3 自己直接下棋的胜率。

[细线表示每轮 32 盘的胜率，粗线表示最近 10 轮的平均值。可先选择对手，再点击或悬停查看胜场数。](https://trinkle23897.github.io/beating-neural-nets/#en-go)

[AlphaGo](https://www.nature.com/articles/nature16961) was a landmark in AI.

I had 6.3 Astra (max) play 32 games of 19×19 Go against a decent Go engine, [Pachi 500](https://pachi.or.cz/). Every turn I sent it the board and asked for a coordinate. Two days later, it had six wins and 26 losses.

What if I had it write a program from scratch to play in its place? Even worse. The first version won just one game in 512 against the same Pachi.

In [AlphaGo Zero](https://www.nature.com/articles/nature24270), the neural net has two jobs. The policy tells Monte Carlo tree search (MCTS) which moves to explore first. The value estimates how likely the player is to win from the current position. The program plays itself using MCTS, then trains the network on the search results at each move and the eventual outcome of the game.

What if we kept MCTS and self-play, took out just the neural net, and tried HL?

The heuristic player 6.3 wrote scores moves with tables of local patterns and decision trees. To judge the position, it quickly plays out continuations for both sides and counts the area each controls. It remembers what it took all that searching to figure out. The next time, it’s a reflex. Say the program keeps giving a move a low score in a certain shape. Every time it actually reads out the position, though, it likes the move. So it uses its self-play records to bump up the score. The move it had to think so hard to find last time is now the first one it considers.

The heuristic player trains only on its own games, without a neural net or gradient descent. At the end of each round it plays 32 games apiece against Pachi 500, GNU Go 10 and KataGo S65M. All 6.3 gets back is one win rate per opponent. It never sees the moves from any of those 96 games. With those three numbers and the self-play records, 6.3 edits the code and decides which version to keep.

I gave 6.2 Astra the same prompt. Both ran for 300 iterations. Blue and orange show the win rates of the programs written by 6.3 and 6.2. The dashed purple line shows 6.3 playing directly.

[Faint lines show 32-game rounds. Bold lines average the last 10 rounds. Pick an opponent, then tap or hover for wins.](https://trinkle23897.github.io/beating-neural-nets/#en-go)

## 10. 19×19 围棋的留出测试结果与 Elo 评分

6.3 写出的程序跟自己下了 36,000 盘棋。我选定要保留的版本，关掉 6.3，再跟 Pachi 下了 512 盘。这一次程序赢了 384 盘，胜率 75%。

连同 MCTS 在内，整个棋手大概 2,000 行 C++。它从自博弈中学到的东西全装在一个 34.9 MiB 的文件里，存着不同棋型的着法评分、应对上一手的着法，以及用来估算每个交叉点归属的决策树和查表。

那对其他对手的表现呢？选定最终版本后，我独立测试了两个棋手的初始版本和最终选定版本，每组对阵各下 512 盘。每个单元格显示的是胜率（胜场/总局数）。

| 19×19 棋手 | Pachi 500 | [GNU Go](https://www.gnu.org/software/gnugo/) 10 | [KataGo](https://github.com/lightvector/KataGo) S65M（1 visit） |
| :--- | ---: | ---: | ---: |
| 6.2 Astra · 初始版 | 0% (0/512) | 0% (0/512) | 0% (0/512) |
| 6.2 Astra · 选定版 | 15.6% (80/512) | 15.8% (81/512) | 0.6% (3/512) |
| 6.3 Astra · 初始版 | 0.2% (1/512) | 0.6% (3/512) | 0.2% (1/512) |
| 6.3 Astra · 选定版 | **75.0%** (384/512) | **54.5%** (279/512) | **12.5%** (64/512) |

折算成 Elo 是多少？我用了两个版本的 [Leela Zero](https://github.com/leela-zero/leela-zero) 给[三个对手定级](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-elo)，再由胜率反推出评分。综合三个对手来看，6.3 Astra 直接下棋大约是 920 Elo，而它写出来的程序在留出测试集上达到了大约 1,290 Elo。

[曲线基于最近 10 轮迭代计算，遇到全胜或全负时留空。图例显示选定策略的留出评分以及 6.3 Astra 直接下棋的评分。](https://trinkle23897.github.io/beating-neural-nets/#en-go-elo)

我敢打赌，用下一代模型从零跑 HL，不用 300 轮迭代就能得到一个对这三个对手胜率高得多的棋手，说不定甚至能达到 5000 Elo。

The 6.3 program played 36,000 games against itself. I picked the version to keep, switched 6.3 off, and played another 512 games against Pachi. This time the program won 384. That’s 75%.

Including MCTS, the player is about 2,000 lines of C++. What it learned from self-play fits in a 34.9 MiB file. It stores move scores for different shapes, how to answer the previous move, and trees and tables for estimating who will own each point.

How about the other opponents? Once the selections were final, I tested the first and selected versions of both players independently, 512 games per matchup. Each cell shows the win rate (wins/games).

| 19×19 player | Pachi 500 | [GNU Go](https://www.gnu.org/software/gnugo/) 10 | [KataGo](https://github.com/lightvector/KataGo) S65M (1 visit) |
| :--- | ---: | ---: | ---: |
| 6.2 Astra · Initial | 0% (0/512) | 0% (0/512) | 0% (0/512) |
| 6.2 Astra · Selected | 15.6% (80/512) | 15.8% (81/512) | 0.6% (3/512) |
| 6.3 Astra · Initial | 0.2% (1/512) | 0.6% (3/512) | 0.2% (1/512) |
| 6.3 Astra · Selected | **75.0%** (384/512) | **54.5%** (279/512) | **12.5%** (64/512) |

What does that work out to in Elo? I used two versions of [Leela Zero](https://github.com/leela-zero/leela-zero) to [rate the three opponents](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-elo), then worked backward from the win rates. Across all three, 6.3 Astra scored about 920 Elo playing directly. The program it wrote scored about 1,290 on the held-out test.

[Curves use the last 10 iterations, with gaps for all wins or all losses. The legend shows the selected policies’ held-out ratings and 6.3 Astra’s direct rating.](https://trinkle23897.github.io/beating-neural-nets/#en-go-elo)

I bet that with the next model running HL from scratch, we’ll get a player with much higher win rates against all three opponents in fewer than 300 iterations, maybe even a 5000 Elo player.

## 11. 一些想法

我翻回 [LBG](https://trinkle23897.github.io/learning-beyond-gradients/#en-section-6)，读到了本文开头引用那句话的前一句：

“它受限于代码所能表达的东西，尤其是在复杂感知和长程泛化上。”

仔细想想，我当初是怎么从“我想不出 coding agent 能写出来”跳到“代码表达不出来”的？据我所知，Python 这半年来也没变得更有表达力啊。

在 Atari 和 MuJoCo 上，只要环境足够简单、写 policy 的智能体又能好好利用反馈，有时光靠迭代代码，一小时就能打到满分。

ImageNet 说明，随着写代码的智能体越来越聪明，以前我觉得很难用启发式方法攻克的问题，现在也能开始解决了。

围棋则更有意思。当我把 6.3 Astra 的 token 花在直接选着法上时，它对阵 Pachi 赢了 18.75%；当我把同样的 token 花在改进围棋策略上时，我得到了一个对阵 Pachi 赢了 75%、而且下棋时一个 token 都不用花的程序。

那么，Heuristic Learning 到底能走多远？

I went back to [LBG](https://trinkle23897.github.io/learning-beyond-gradients/#en-section-6) and read the sentence right before the one I quoted at the top of this post.

“It is bounded by what code can express, especially in complex perception and long-horizon generalization.”

Come to think of it, how did I get from “I can’t imagine a coding agent writing this” to “code can’t express this”? As far as I can tell, Python hasn’t gotten any more expressive in the last six months.

On Atari and MuJoCo, when the environment was simple enough and the agent writing the policy made good use of the feedback, we could sometimes get to a perfect score in an hour just by iterating on the code.

ImageNet suggests that as the agents writing the code get smarter, we can start to solve problems I’d thought would be really hard to tackle with heuristics.

Go was more interesting. When I spent 6.3 Astra’s tokens on picking moves, it won 18.75% of its games against Pachi. When I spent them on improving a Go policy, I ended up with a program that won 75% of its games against Pachi and didn’t need a single token to play.

So how far can Heuristic Learning go?

## 12. Heuristic AGI

回到那个平行宇宙。

如果我手头真的有一百万个研究科学家，我干嘛只停在让计算机认猫这一步？

我能不能直接请他们想办法造出 AGI？

那个宇宙里的人可以挥霍无限的智力，在离散的程序空间里不断搜索，测试、修改、组合各种解决问题的办法。

我觉得那个宇宙里的人很有可能从零建起一座无比庞大的专家系统，不用一个神经网络就到达 AGI。我们不妨叫它 Heuristic AGI。

Back to that parallel universe.

If I really had a million research scientists at my disposal, why would I stop at getting a computer to recognize cats?

Could I just ask them to figure out how to build AGI?

People in that universe could spend as much intelligence as they wanted searching the discrete space of programs, testing, modifying, and combining different ways to solve a problem.

I think there’s a good chance people in that universe would build an enormous expert system from scratch and get to AGI without using a single neural network. Let’s call it Heuristic AGI.

## 13. 超越模型、神经网络与大语言模型

首先，到底什么是“模型”？

我报告说 ImageNet 分类器的模型大小是 62.2 MiB，围棋棋手是 34.9 MiB。假如我把分类器的某个权重、或者围棋里某种棋型的得分直接硬编码进代码里，我算是把模型变小了吗？如果我把所有决策树都展开成 if-else 语句呢？

所以，代码本身也是模型的一部分。CNN 虽然靠学习得到权重，但在训练开始前，我已经把一部分规则写进了网络结构里。我们通常把这类启发式叫做归纳偏置（inductive bias）。

如果我知道怎么把所有规则都写成代码，我就直接造出一个 Heuristic AGI 了。

现在反过来想。如果我们把一个 AGI 看作一个“掌握所有规则的程序”，那我们今天在机器学习里做的事情又该怎么看？

- 预训练（Pretraining）是从海量数据里提取规则，看能往神经网络里塞进多少条。
- 架构搜索（Architecture search）是在寻找一种更容易从数据中学到规则、并且在同等大小的网络里能装下更多规则的表示方式。
- 缩放定律（Scaling laws）让我好奇除了 loss 之外还有什么在随算力缩放。我的猜测是网络学到的规则数量。如果把规则数量对算力画图再放大看，我预计会看到阶梯状的曲线——只是规则实在太多，loss 曲线看起来才显得连续。
- 强化学习（RL）通过试错找到有用的规则，再把它们写进 policy。
- 蒸馏（Distillation）是把大模型学到的规则教给小模型。如果小模型的架构根本表达不出其中某些规则，就会存在怎么练都消不掉的误差。

我们还可以再推进一步，用同样的眼光看待 prompt、skill 和模型权重。比如我想让 Codex 每次改完代码都跑一遍测试，我可以把这条规则写在 prompt 里，也可以写进 skill，或者用 RL 练进模型权重里。三种情况下我期望看到的行为是一样的。

顺着这个思路想，对于一个成熟的 AGI 来说，“RL 即服务”（RL as a Service）就没什么道理了。它应该能从我为特定任务提供的上下文里自己推导出需要的规则。如果我给了同样的信息，却还得用 RL 微调它才知道该怎么做，那说明它还有一些规则没学会，离 AGI 还有距离。

另外，为什么神经网络还有那么大的压缩空间？我猜是因为如今的网络架构在表示规则时存在大量冗余。换了个架构，[SqueezeNet](https://arxiv.org/abs/1602.07360) 只用 1/50 的参数量就达到了和 AlexNet 差不多的准确率。最近，[Wenhao Chai](https://wenhaochai.com/blogs/swe-pretrain.html) 从零训练了一个只有几千万参数的模型，就已经能解出 SWE-bench Verified 上的几道题了。只要换一下架构，也许只用原来百分之几的参数就能表达同样的规则。

那如果我们干脆抛弃“必须是神经网络”这个限制呢？假如我们从零写一个程序，用 HL 不断测试和重构，直到找出表达这些规则的最短方式。原则上，我们就能得到智能的最小表示。它可能会出奇地小，而且功耗大概跟人脑差不多。

For starters, what’s a model?

I reported a model size of 62.2 MiB for the ImageNet classifier and 34.9 MiB for the Go player. Suppose I hardcode one of the classifier’s weights or the score for a particular Go shape. Did I just make the model smaller? What if I turn all the decision trees into if-else statements?

So the code is part of the model too. A CNN learns its weights, but I’ve already written some of the rules into the architecture before training even starts. We usually call this kind of heuristic an inductive bias.

If I knew how to write all the rules in code, I could just build a Heuristic AGI.

Now flip that around. If we think of an AGI as a program that knows all the rules, how does that change the way we look at what we’re doing in machine learning today?

- Pretraining extracts rules from a mountain of data and sees how many we can cram into a neural net.
- Architecture search looks for a way to represent those rules that makes them easier to learn from data and lets us fit more of them into a network of the same size.
- Scaling laws make me wonder what else scales with compute. My guess is the number of rules a network learns. If we plotted that count against compute and zoomed in, I’d expect to see a staircase. There are just so many rules that the loss curve looks continuous.
- RL finds useful rules by trial and error and writes them into the policy.
- Distillation teaches a smaller model the rules a larger model learned. If the smaller model’s architecture can’t express some of those rules, there’s an error you can’t train away.

We can take this a step further and look at prompts, skills, and model weights the same way. Say I want Codex to run the tests after every code change. I can put that rule in the prompt, write it into a skill, or use RL to train it into the model’s weights. I’d expect the same behavior in all three cases.

If you follow this line of reasoning, RL as a Service makes little sense for a mature AGI. It should be able to work out the rules it needs from the context I give it for a particular task. If I give the network the same information and still have to fine-tune it with RL before it knows what to do, I’d say it still has some rules left to learn. It’s some way off AGI.

And why is there still so much room to compress neural nets? My guess is that there’s a lot of redundancy in how today’s architectures represent a set of rules. With a different architecture, [SqueezeNet](https://arxiv.org/abs/1602.07360) got about the same accuracy as AlexNet with just 1/50 as many parameters. More recently, [Wenhao Chai](https://wenhaochai.com/blogs/swe-pretrain.html) trained a model from scratch with just tens of millions of parameters, and it could already solve a few problems on SWE-bench Verified. A change in architecture might let us express the same rules with just a few percent of the original parameters.

What if we dropped the requirement that it be a neural net at all? Suppose we wrote a program from scratch and used HL to keep testing and refactoring it until we found the shortest way to express those rules. In principle, we’d have a minimal representation of intelligence. It might be surprisingly small and run on about as much power as the human brain.

## 14. 1.62 MB 的 CIFAR-100 分类器

受到 [Dmitry](https://x.com/DmitryRybin1/status/2136751578006909082) 的启发，我用 HL 写了一个 [CIFAR-100](https://www.cs.toronto.edu/~kriz/cifar.html) 分类器。不依赖任何 import，也不用核岭回归，仅用 [1.62 MB](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100/no-imports#results-without-reference-photos) 的代码和学到的规则就拿到了 72.07% 的测试集 top-1 准确率，超过了 [ResNet-20](https://arxiv.org/pdf/1910.10699#page=6) 的 69.06%。另一个保留了训练图片的版本体积为 [79.93 MB](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100/no-imports#results-that-require-the-training-photos)，取得了 79.66%，离 2016 年带 dropout 的 [Wide ResNet-28-10](https://arxiv.org/pdf/1605.07146#page=10) 只差 1.49 个百分点。

[CIFAR-100（SVG）](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/published.svg)

**CIFAR-100 实验结果**

| [CIFAR-100](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-cifar100) | 验证集 Top-1 | 测试集 Top-1 |
| :--- | ---: | ---: |
| HL · [758 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/python/triples.py) | 12.30% | 11.90% |
| HL · [1,696 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/wasm/predict.c) | 21.88% | 21.85% |
| HL · [4,079 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/python/patches.py) | 31.36% | 31.99% |
| HL · [16,380 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/python/cooccur.py) | 42.24% | 43.47% |
| HL · [21,192 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/pairs.s) | 48.12% | 50.09% |
| HL · [69,240 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/pairs.s) | 54.44% | 56.96% |
| [ResNet-20](https://arxiv.org/pdf/1910.10699#page=6) | — | 69.06% |
| HL · [1,624,148 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/rules.c) | 72.02% | 72.07% |
| [ResNet-164](https://arxiv.org/pdf/1603.05027#page=10) · Pre-activation | — | 75.67% |
| HL · [79,925,292 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/photos.c) | 79.32% | 79.66% |
| [Wide ResNet-28-10](https://arxiv.org/pdf/1605.07146#page=10) · Dropout | — | 81.15% |
| [Wide ResNet-28-10](https://arxiv.org/pdf/2010.01412#page=6) · AutoAugment + SAM | — | 87.2% |
| [PyramidNet + ShakeDrop](https://arxiv.org/pdf/2010.01412#page=6) · AutoAugment + SAM | — | 89.7% |

保存训练图片的版本在验证集上占 71,921,900 字节，在测试集上占 79,925,292 字节。

Inspired by [Dmitry](https://x.com/DmitryRybin1/status/2136751578006909082), I used HL to write a [CIFAR-100](https://www.cs.toronto.edu/~kriz/cifar.html) classifier. With no imports or kernel ridge regression, [1.62 MB](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100/no-imports#results-without-reference-photos) of code and learned rules got 72.07% top-1 test accuracy, beating [ResNet-20](https://arxiv.org/pdf/1910.10699#page=6)’s 69.06%. A version that keeps the training images took [79.93 MB](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100/no-imports#results-that-require-the-training-photos) and got 79.66%, just 1.49 percentage points shy of [Wide ResNet-28-10 with dropout](https://arxiv.org/pdf/1605.07146#page=10) from 2016.

[CIFAR-100 (SVG)](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/published.svg)

**CIFAR-100 results**

| [CIFAR-100](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-cifar100) | Val Top-1 | Test Top-1 |
| :--- | ---: | ---: |
| HL · [758 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/python/triples.py) | 12.30% | 11.90% |
| HL · [1,696 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/wasm/predict.c) | 21.88% | 21.85% |
| HL · [4,079 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/python/patches.py) | 31.36% | 31.99% |
| HL · [16,380 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/python/cooccur.py) | 42.24% | 43.47% |
| HL · [21,192 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/pairs.s) | 48.12% | 50.09% |
| HL · [69,240 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/pairs.s) | 54.44% | 56.96% |
| [ResNet-20](https://arxiv.org/pdf/1910.10699#page=6) | — | 69.06% |
| HL · [1,624,148 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/rules.c) | 72.02% | 72.07% |
| [ResNet-164](https://arxiv.org/pdf/1603.05027#page=10) · Pre-activation | — | 75.67% |
| HL · [79,925,292 B](https://github.com/Trinkle23897/beating-neural-nets/blob/main/cifar100/no-imports/native/photos.c) | 79.32% | 79.66% |
| [Wide ResNet-28-10](https://arxiv.org/pdf/1605.07146#page=10) · Dropout | — | 81.15% |
| [Wide ResNet-28-10](https://arxiv.org/pdf/2010.01412#page=6) · AutoAugment + SAM | — | 87.2% |
| [PyramidNet + ShakeDrop](https://arxiv.org/pdf/2010.01412#page=6) · AutoAugment + SAM | — | 89.7% |

The version that stores training images takes 71,921,900 bytes for validation and 79,925,292 bytes for the test.

## 15. 机器人

半年前我在 [LBG](https://trinkle23897.github.io/learning-beyond-gradients/#en-section-6) 里提出，机器人可以通过分层 HL 积累经验，再定期把这些经验训练回神经网络。现在想来，如果我手里已经有一段能完美解决问题的代码，干嘛还要去训练一个神经网络去近似它呢？机器人完全可以用 HL 当场写出一个 policy；下次再遇到同样的问题，直接复用就行。它就是一个能省下智力的缓存。

上面那 11 个 MuJoCo 任务，我们全都能用 HL 写代码解决。随着前沿模型越来越聪明，今天要花一小时写的控制器，明天可能只要一分钟；再过一代，也许一秒钟就能写出更好的。

假设这真的行得通。一台机器人看到一段台阶高低不平的楼梯。在走过去的十秒钟里，它现场写一个 policy 并在模拟器里试跑几次。刚看到楼梯时它还不会爬，等走到楼梯跟前它就已经会了。下次再看到类似的楼梯，直接复用这个 policy 就行。

从这个角度看，所谓条件反射，可能就是智力的一层缓存。

*12 月 28 日更新。* 本文发布四天后，[宇树宣布开源其转笔环境](https://x.com/UnitreeRobotics/status/2137506962111955271)。[6.3 Astra](https://help.openai.com/en/articles/9624314-model-release-notes) 发布得更早，所以我不用担心它在预训练时见过[宇树的代码](https://github.com/unitreerobotics/unitree_dex5s_pen_spin)。

我只给了智能体一个宇树的仿真机械手去自由试探，没给任何人类演示，也没给仓库里的奖励函数。用 HL，我得到了 [365 字节的 Python 代码](https://trinkle23897.github.io/beating-neural-nets/unitree/365b.py)，能接住下落的笔并持续转上一分钟，成功率达 [89.2%](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-unitree)。它甚至还具备一定的泛化能力：我把笔加粗了 10%，同样的代码依然有 85% 的成功率。我把先前一次转笔的轨迹喂给脚本，**1.3 秒**内它就算出了[一套新的握姿](https://trinkle23897.github.io/beating-neural-nets/unitree/365b-thick.py)，把成功率又拉回了 90%。

[一只机械手接住下落的笔，并在八个姿态之间循环以保持转动。红色字符标出了笔加粗 10% 时发生变化的关节角度。](https://trinkle23897.github.io/beating-neural-nets/figures/pen-spin.mp4?v=11)

Six months ago, I suggested in [LBG](https://trinkle23897.github.io/learning-beyond-gradients/#en-section-6) that a robot could accumulate experience through hierarchical HL, then periodically train that experience back into a neural network. Now, if I already have a piece of code that solves the problem perfectly well, why would I go train a neural net to approximate it? The robot could use HL to write a policy on the fly. If it runs into the same problem again, it can reuse the solution. It’s a cache that saves intelligence.

We could write code with HL to solve all 11 MuJoCo tasks above. As frontier models get smarter, a controller that takes an hour to write today might take a minute. A generation later, it might take a second to write a better one.

Suppose that works. A robot sees a flight of stairs with uneven steps. In the ten seconds it takes to walk over, it writes a policy and tries it a few times in a simulator. When it first saw the stairs, it didn’t know how to climb them. By the time it gets there, it does. Next time it sees a similar staircase, it can just reuse the policy.

Seen this way, a reflex might just be a cache for intelligence.

*Dec 28 update.* Four days after I published this post, [Unitree announced it was open-sourcing its pen-spinning environment](https://x.com/UnitreeRobotics/status/2137506962111955271). [6.3 Astra](https://help.openai.com/en/articles/9624314-model-release-notes) came out even earlier, so I’m not worried about it having seen [Unitree’s code](https://github.com/unitreerobotics/unitree_dex5s_pen_spin) during pretraining.

All I gave the agent was Unitree’s simulated hand to play with. No human demos or rewards from the repo. With HL, I got [365 bytes of Python](https://trinkle23897.github.io/beating-neural-nets/unitree/365b.py) to catch a falling pen and spin it for a minute [89.2% of the time](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-unitree). It even generalized a bit. I made the pen 10% thicker and the same code still worked 85% of the time. I fed the script the trajectory from an earlier spin. In **1.3 seconds**, it worked out [a new grip](https://trinkle23897.github.io/beating-neural-nets/unitree/365b-thick.py) that brought the success rate back up to 90%.

[A robotic hand catches a falling pen and cycles through eight poses to keep it spinning. Red characters show which joint angles change for a 10% thicker pen.](https://trinkle23897.github.io/beating-neural-nets/figures/pen-spin.mp4?v=11)

## 16. 我们走对 RSI 的路了吗？

我说的[递归自我改进（RSI）](https://www.sciencedirect.com/science/article/pii/S0065245808604180)，是指 AI 自己去寻找更好的架构和算法来改进自己。假如我们造出了第一代 AGI，让它去做研究、造出第二代，那么第二代还会是神经网络吗？

我觉得用神经网络做 RSI 最大的问题在于每次迭代周期太长。你发现一个问题、收集数据、跑实验、验证想法是否奏效，然后再把它扩展到前沿模型规模。这一整套流程不可能在几秒钟内完成，有些想法甚至要重跑一整次预训练才能验证。

而换作 Heuristic AGI，原则上我可以直接查看处理该问题的代码，修掉出错的那部分，再跑个回归测试。有时整个迭代只要几秒钟。它还能天然支持不会灾难性遗忘的持续学习——我只修改想要修的行为，并用测试确认其他所有地方仍像原来一样正常工作。

如果能形式化刻画 Heuristic AGI 的行为，我就能解释它为什么这么做，并检查它是否遵守了我定的规则，这应该会让对齐变得更容易。

当然，我们也有可能一路都用神经网络走下去。从一个简单的 [Transformer](https://arxiv.org/abs/1706.03762) 出发，不停地做架构搜索，架构变得越来越复杂、从数据里提取规则的效率也越来越高。也许到最后，架构本身已经编码了太多规则，以至于随机初始化、完全不用训练就能工作——那时候，我们不就是亲手造了一个无比庞大的 Heuristic AGI 吗？

前面在琢磨 Heuristic AGI 是否可行时，我幻想了一个拥有无限人类智力的平行宇宙。可如果我们真把神经网络练到了 AGI，能同时投入研究的副本数量，基本上就只取决于我们有多少算力。算力足够的话，这就非常接近那个平行宇宙了。

那为什么不让第一代神经 AGI 从零替我们造一个 Heuristic AGI 呢？只要这步走通了，从那以后我们就能用代码去改进代码了。

今天神经网络依然是通往 AGI 的最好办法，仅仅是因为我们还没有造出 AGI。

By [recursive self-improvement (RSI)](https://www.sciencedirect.com/science/article/pii/S0065245808604180), I mean AI finding better architectures and algorithms to improve itself. Suppose we’ve built the first generation of AGI and we ask it to do the research to build the second. Will the second generation still be a neural network?

My biggest problem with using neural nets for RSI is how long each iteration takes. You find a problem, collect data, run experiments, see if your idea works, then scale it up to a frontier model. There’s no way to do all that in a few seconds. Some ideas take a whole new pretraining run just to test.

With a Heuristic AGI, in principle I could look at the code that handles the problem, fix the part that’s wrong, and run a regression test. Sometimes that whole iteration might take a few seconds. It could also support continual learning without catastrophic forgetting. I’d change just the behavior I wanted to fix and use tests to check that everything else still worked as before.

If I could formalize how a Heuristic AGI behaves, I could explain why it did something and check whether it followed the rules I gave it, which should make it easier to align.

Of course, we might stick with neural nets all the way. Start with a simple [Transformer](https://arxiv.org/abs/1706.03762) and keep doing architecture search. The architecture gets more complex and more efficient at extracting rules from data. Maybe the architecture itself eventually encodes so many rules that the thing works at random initialization, with no training at all. Haven’t we just built one enormous Heuristic AGI by hand?

Earlier, when I was trying to work out whether Heuristic AGI was feasible, I imagined a parallel universe with an unlimited supply of human intelligence. But if we actually train a neural net to the point of AGI, the number of copies I can put to work on research at the same time will pretty much depend on how much compute I have. With enough compute, I’d have a pretty good approximation of that parallel universe.

So why not have the first neural AGI build us a Heuristic AGI from scratch? If that works, we can use code to improve code from then on.

Neural networks are the best way to build AGI today because we don’t have AGI yet.

## 17. 免责声明

以上均为我的个人观点，不代表雇主立场。本文与任何特定公司项目、产品计划或内部工作无关。

These are my personal views. They do not represent my employer’s position. This article is unrelated to any specific company project, product plan, or internal work.

## 18. 致谢

这里的许多想法都源于与 [Siping Wang](https://github.com/wangsiping97) 的日常讨论。谢谢 Siping。

感谢 [Tairan He](https://tairanhe.com/)、[Chenyang Zhao](https://zhaochenyang20.github.io/Chayenne/)、[Zhezheng Luo](https://www.linkedin.com/in/zhezheng-luo-707394231)、[Jiashuo Liu](https://ljsthu.github.io/) 和 [Cheng Lu](https://luchengthu.github.io/) 提供的反馈。

Many of the ideas here grew out of everyday conversations with [Siping Wang](https://github.com/wangsiping97). Thank you, Siping.

Thanks to [Tairan He](https://tairanhe.com/), [Chenyang Zhao](https://zhaochenyang20.github.io/Chayenne/), [Zhezheng Luo](https://www.linkedin.com/in/zhezheng-luo-707394231), [Jiashuo Liu](https://ljsthu.github.io/), and [Cheng Lu](https://luchengthu.github.io/) for the feedback.

## 19. 引用

如需在 LaTeX 中引用本文，可以使用以下 BibTeX 条目。

```bibtex
@misc{weng2026beating_neural_networks_with_code,
  title = {{Beating Neural Nets with Code}},
  author = {Weng, Jiayi},
  year = {2026},
  month = dec,
  howpublished = {\url{https://trinkle23897.github.io/beating-neural-nets/}},
  note = {Blog post}
}
```

To cite this post in LaTeX, you can use the following BibTeX entry.

```bibtex
@misc{weng2026beating_neural_networks_with_code,
  title = {{Beating Neural Nets with Code}},
  author = {Weng, Jiayi},
  year = {2026},
  month = dec,
  howpublished = {\url{https://trinkle23897.github.io/beating-neural-nets/}},
  note = {Blog post}
}
```

## 20. 附录：实验复现

你可以在一台笔记本电脑上核对 ImageNet 和 CIFAR-100 的分数，并回放全部 6,144 盘围棋测试对局。[代码仓库](https://github.com/Trinkle23897/beating-neural-nets)中包含了代码、权重和实验记录。

可以先看 [Atari](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv)、[MuJoCo](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv)、[另外四个视觉任务](https://trinkle23897.github.io/beating-neural-nets/four-cv-tasks/scores.csv)、[CIFAR-100](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/predictions.csv.gz) 以及[围棋](https://trinkle23897.github.io/beating-neural-nets/results/go.csv)的数据。单张 ImageNet 预测结果和围棋棋谱链接见下文。

You can check the ImageNet and CIFAR-100 scores and replay all 6,144 Go test games on a laptop. The [repository](https://github.com/Trinkle23897/beating-neural-nets) includes the code, weights and experiment records.

Start with the data for [Atari](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv), [MuJoCo](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv), [four more vision tasks](https://trinkle23897.github.io/beating-neural-nets/four-cv-tasks/scores.csv), [CIFAR-100](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/predictions.csv.gz) and [Go](https://trinkle23897.github.io/beating-neural-nets/results/go.csv). Individual ImageNet predictions and Go game records are linked below.

## 21. A.1 Prompt 与 skill

如果要让 Astra 写一个新程序，请为每个字母分别开启一个独立会话。6.3 Astra 从零写出了最初的 ImageNet 分类器；Z 赢下了第一轮并成为第二轮的起点；U 赢下了第二轮，也就是文中取得 66.0% 的版本。

| 实验 | Prompt | Skill | 其他输入 |
| :--- | :--- | :--- | :--- |
| ImageNet 6.2 Astra · 59.3% | [从零开始](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.2/prompt.txt) | 无 | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.2/task.md) |
| ImageNet 6.3 Astra · Seed | [从零开始](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/seed.md) | [原版](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/original/explore-policy/SKILL.md) | [完整 LBG](https://raw.githubusercontent.com/Trinkle23897/learning-beyond-gradients/01505855120ba5fe801fc0f701b42b7c4594ff81/learning-beyond-gradient.md) |
| 6.3 Astra · 第一轮 | [W, Z](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/base.md) / [X, Y](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/extended.md) | [原版](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/original/explore-policy/SKILL.md) | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/round-1/task.md) · [LBG 节选](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/lbg.md) |
| 6.3 Astra · 第二轮 | [S, T](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/base.md) | [原版](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/original/explore-policy/SKILL.md) | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/round-2/task.md) · [LBG 节选](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/lbg.md) |
| 6.3 Astra · 第二轮 | [R, U](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/revised.md) | [修订版](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/revised/explore-policy/SKILL.md) | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/round-2/task.md) · [LBG 节选](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/lbg.md) |
| 转笔 · 独立运行 | [初始 prompt](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/prompt.txt) · [后续指令](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/followup.txt) | 无任务专用 skill | [Task](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/TASK.md) · [模拟器](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/arena.py) · [环境搭建](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-unitree) |
| 19×19 围棋 · 两个版本 | [从零开始](https://trinkle23897.github.io/beating-neural-nets/prompts/go/prompt.txt) | [skill.md](https://trinkle23897.github.io/beating-neural-nets/prompts/go/skill.md) | [API.md](https://trinkle23897.github.io/beating-neural-nets/prompts/go/API.md) |

围棋 prompt、全部 skill 以及 LBG 阅读材料都是原始中文输入。较长的 ImageNet prompt 和任务文件保留了搜索指令、约束条件与交付要求，移除了机器和调度细节。围棋 API 描述了公开的运行器。环境配置见 [ImageNet](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-imagenet) 和[围棋](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-go)。重新搜索可能会得到不同的程序；如需核对已公布的分数，请[检查记录的结果](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-verify)。

To have Astra write a new program, start a separate session for each letter. 6.3 Astra wrote the initial ImageNet classifier from scratch. Z won the first round and became the starting point for the second. U won the second round and scored 66.0% in the article.

| Experiment | Prompt | Skill | Other inputs |
| :--- | :--- | :--- | :--- |
| ImageNet 6.2 Astra · 59.3% | [From scratch](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.2/prompt.txt) | None | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.2/task.md) |
| ImageNet 6.3 Astra · Seed | [From scratch](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/seed.md) | [Original](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/original/explore-policy/SKILL.md) | [Full LBG](https://raw.githubusercontent.com/Trinkle23897/learning-beyond-gradients/01505855120ba5fe801fc0f701b42b7c4594ff81/learning-beyond-gradient.md) |
| 6.3 Astra · Round 1 | [W, Z](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/base.md) / [X, Y](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/extended.md) | [Original](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/original/explore-policy/SKILL.md) | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/round-1/task.md) · [LBG excerpt](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/lbg.md) |
| 6.3 Astra · Round 2 | [S, T](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/base.md) | [Original](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/original/explore-policy/SKILL.md) | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/round-2/task.md) · [LBG excerpt](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/lbg.md) |
| 6.3 Astra · Round 2 | [R, U](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/revised.md) | [Revised](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/revised/explore-policy/SKILL.md) | [task.md](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/round-2/task.md) · [LBG excerpt](https://trinkle23897.github.io/beating-neural-nets/prompts/imagenet/6.3/lbg.md) |
| Pen spinning · Independent run | [Initial prompt](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/prompt.txt) · [Follow-up](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/followup.txt) | No task-specific skill | [Task](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/TASK.md) · [Simulator](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/arena.py) · [Setup](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-unitree) |
| 19×19 Go · Both versions | [From scratch](https://trinkle23897.github.io/beating-neural-nets/prompts/go/prompt.txt) | [skill.md](https://trinkle23897.github.io/beating-neural-nets/prompts/go/skill.md) | [API.md](https://trinkle23897.github.io/beating-neural-nets/prompts/go/API.md) |

The Go prompt, all skills and the LBG readings are the original Chinese inputs. The longer ImageNet prompts and task files retain the search instructions, constraints and deliverables with machine and scheduling details removed. The Go API describes the public runner. See [ImageNet](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-imagenet) and [Go](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-go) for the setup. A new search can produce a different program. To verify the published scores, [check the recorded results](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-verify).

## 22. A.2 获取代码与权重

[代码仓库](https://github.com/Trinkle23897/beating-neural-nets)使用 [Git LFS](https://git-lfs.com/) 管理权重、预测数组和自博弈训练数据。请先安装 Git 和 Git LFS。仓库在私有期间需要访问权限。

```sh
git lfs install
git clone https://github.com/Trinkle23897/beating-neural-nets.git
cd beating-neural-nets
git lfs pull
```

如果只想核对文中报告的数字，可以在 clone 命令前加上 `GIT_LFS_SKIP_SMUDGE=1` 并跳过最后一行。之后需要模型时再运行 `git lfs pull`。

请在仓库根目录运行以下命令。使用 Linux、Bash 和 Python 3.12，并为每个实验准备独立环境。数据集、游戏 ROM 和第三方引擎需自行准备。

The [repository](https://github.com/Trinkle23897/beating-neural-nets) uses [Git LFS](https://git-lfs.com/) for weights, prediction arrays and self-play training data. Install Git and Git LFS first. Access is required while the repository is private.

```sh
git lfs install
git clone https://github.com/Trinkle23897/beating-neural-nets.git
cd beating-neural-nets
git lfs pull
```

To check just the reported numbers, prefix the clone command with `GIT_LFS_SKIP_SMUDGE=1` and skip the last line. Run `git lfs pull` later when you need the models.

Run the commands below from the repository root. Use Linux, Bash and Python 3.12 with separate environments for each experiment. Supply your own datasets, game ROMs and third-party engines.

## 23. A.3 在笔记本上核对结果

前两条命令只依赖 Python 标准库。第二条会检查着法合法性，并独立计分验证已完成的对局。安装 NumPy 和 Matplotlib 后可重新绘制图表。

```sh
python3 verify.py
python3 go/replay.py
python3 -m pip install numpy matplotlib
python3 figures/plot.py
```

验证脚本会从各款游戏重新计算 [Atari 57](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv) 均分并与 LBG、Agent57 对比，也会从 [2,816 个回合](https://trinkle23897.github.io/beating-neural-nets/results/mujoco-episodes.csv)重新计算 [11 项 MuJoCo 对比结果](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv)。它会核对早期 CIFAR-100 KRR 脚本的体积与校验和，并统计每张图片的预测结果。此外还会重新计算 ImageNet 准确率与单图延迟，读取四个视觉任务的汇总数据，并核对[围棋结果](https://trinkle23897.github.io/beating-neural-nets/results/go.csv)中的每个数据点和分母。拉取 LFS 文件后可直接从预测结果验证全部四个视觉任务。绘图脚本会在 `runs/` 下生成三张图。

The first two commands use only the Python standard library. The second checks the legality of the moves and independently scores completed games. Install NumPy and Matplotlib to redraw the plots.

```sh
python3 verify.py
python3 go/replay.py
python3 -m pip install numpy matplotlib
python3 figures/plot.py
```

The verifier recomputes [Atari 57](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv) means from the individual games, compares them with LBG and Agent57, and recomputes the [11 MuJoCo comparisons](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv) from [2,816 episodes](https://trinkle23897.github.io/beating-neural-nets/results/mujoco-episodes.csv). It checks the earlier CIFAR-100 KRR scripts against their sizes and checksums and tallies the predictions for each image. It also recomputes ImageNet accuracy and latency per image, reads the four CV tasks from their summary, and checks every point and denominator in the [Go results](https://trinkle23897.github.io/beating-neural-nets/results/go.csv). Pull the LFS files to verify all four CV tasks directly from the predictions. The plot script writes three figures to `runs/`.

## 24. A.4 Atari 与 MuJoCo

[EnvPool](https://arxiv.org/abs/2206.10558) [1.4.0](https://pypi.org/project/envpool/1.4.0/) 内置了本文使用的 [104 个 Atari 策略](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/heuristic.py)和 [11 个 MuJoCo 策略](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py)。每个策略都可以记住自己的历史状态，运行时只接收公开的观测值和步数。LBG 当时使用的是 [EnvPool 1.1.1](https://github.com/Trinkle23897/learning-beyond-gradients/blob/720eee2ea26ab72183c0f3614bd97439c0879b75/README.md?plain=1#L88)。

[EnvPool](https://arxiv.org/abs/2206.10558) [1.4.0](https://pypi.org/project/envpool/1.4.0/) ships the [104 Atari policies](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/heuristic.py) and [11 MuJoCo policies](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py) used here. Each policy can remember its own history and receives only the public observation and step count at runtime. LBG used [EnvPool 1.1.1](https://github.com/Trinkle23897/learning-beyond-gradients/blob/720eee2ea26ab72183c0f3614bd97439c0879b75/README.md?plain=1#L88).

## 25. Atari

```sh
python3 -m pip install envpool==1.4.0 numpy==2.2.6 gymnasium==1.2.3 ale-py==0.11.2 opencv-python-headless==4.12.0.88
python3 env/atari.py Breakout --noops 0
python3 env/atari.py DoubleDunk
python3 env/atari.py all57
```

该脚本会从 `envpool.atari.heuristic` 加载玩家，由 Gymnasium 和 ALE 负责重置与计分。

Breakout 在零等待下得分 864；Double Dunk 在 31 个开局下的平均分约为 23.4。[Breakout 视频片段](https://trinkle23897.github.io/beating-neural-nets/figures/breakout.mp4)来自[同一个玩家](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/_paddle.py#L169)在默认重置（随机种子 743563，一帧 FIRE）下打出的 864 分对局。

对于表格中的实验，离散控制器会等待 0 到 30 帧，不自动按 FIRE，且关闭 sticky actions。每四帧接收四张 84 × 84 灰度帧并执行一次动作。108,000 帧上限包含开局等待。LBG 报告的是批量运行中的最高分，Agent57 分数来自[论文附录](https://proceedings.mlr.press/v119/badia20a/badia20a-supp.pdf#page=16)。不同来源之间的开局与预处理协议有所差异。

[57 款游戏表格](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv)采用的是 [PR #462](https://github.com/sail-sg/envpool/pull/462#user-content-sota-scores) 中 NOOP 开局列下的离散摇杆均分。脚本会查询每个开局对应的种子。共有 104 个 NoFrameskip 玩家和 8 个 Raw 玩家，各测 31 个开局，[总计 3,472 局](https://trinkle23897.github.io/beating-neural-nets/results/atari-openings.csv)。参见[原始回合回报](https://github.com/sail-sg/envpool/pull/462#issuecomment-8087040439)和[计分所用版本](https://github.com/sail-sg/envpool/pull/462#user-content-score-versions)。部分开局在调优阶段也被使用过；部分策略在开发过程中参考过[游戏攻略或模拟器内部信息](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/atari_sources.md)。

运行 `python3 env/atari.py MontezumaRevenge` 可复现[灰度玩家](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/_pyramid.py#L34)（均分 389,348）；加上 `--raw` 则在每一张原始 RGB 帧上决策（均分 413,929）。在另一项[上限 400,000 帧、25% sticky actions 的独立测试](https://github.com/sail-sg/envpool/pull/462#user-content-montezuma-at-the-papers-time-limit)中，灰度玩家的均分为 15,973。

同一个 Centipede 策略最初均分为 91,188，换用 NumPy 2.3.5 重跑时为 94,979。即使输入画面完全相同，[OpenBLAS 内核](https://github.com/sail-sg/envpool/pull/462#user-content-across-machines)的差异也可能影响玩家的移动方向。表格采用的是 PR 中的测量值。

在零 NOOP 条件下，Seaquest 在 Linux x86-64 上得分 615,070，在 macOS arm64 上得分 569,800。在第 9,544 帧，潜艇边缘有一个像素在缩放后的灰度值正好是 161.5：Linux 上 OpenCV 返回 161，macOS 上返回 162。[仅在那一帧修改这一个像素](https://github.com/sail-sg/envpool/pull/462#issuecomment-8088625760)，就能在同一台 Linux 机器上复现两个分数——当玩家把敌方潜艇误认成己方潜艇时，反而多拿了 45,270 分。

```sh
python3 -m pip install envpool==1.4.0 numpy==2.2.6 gymnasium==1.2.3 ale-py==0.11.2 opencv-python-headless==4.12.0.88
python3 env/atari.py Breakout --noops 0
python3 env/atari.py DoubleDunk
python3 env/atari.py all57
```

The script loads the players from `envpool.atari.heuristic`. Gymnasium and ALE handle resets and scoring.

Breakout scores 864 with no wait. Double Dunk averages about 23.4 across 31 starts. The [Breakout clip](https://trinkle23897.github.io/beating-neural-nets/figures/breakout.mp4) comes from an 864-point game with [the same player](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/_paddle.py#L169) and a default reset (seed 743563, one frame of FIRE).

For the table, the discrete controller waits 0 through 30 frames with no automatic FIRE and no sticky actions. It takes one action every four frames given four 84 × 84 grayscale frames. The 108,000-frame cap includes the opening wait. LBG reported the best score in the batch run. Agent57 scores come from the [paper supplement](https://proceedings.mlr.press/v119/badia20a/badia20a-supp.pdf#page=16). The opening and preprocessing protocols differ across sources.

The [57-game table](https://trinkle23897.github.io/beating-neural-nets/results/atari57.csv) uses the discrete joystick means in the NOOP openings column of [PR #462](https://github.com/sail-sg/envpool/pull/462#user-content-sota-scores). The script looks up the seed for each opening. There are 31 starts for each of 104 NoFrameskip and eight Raw players, [3,472 games in all](https://trinkle23897.github.io/beating-neural-nets/results/atari-openings.csv). See the [original episode returns](https://github.com/sail-sg/envpool/pull/462#issuecomment-8087040439) and [revisions used for scoring](https://github.com/sail-sg/envpool/pull/462#user-content-score-versions). Some openings were also used during tuning. Some policies drew on [walkthroughs or emulator internals](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/atari_sources.md) during development.

Run `python3 env/atari.py MontezumaRevenge` for the [grayscale player](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/atari/_pyramid.py#L34) (mean 389,348). Add `--raw` for a decision on every RGB frame (mean 413,929). In a [separate test with a 400,000-frame cap and 25% sticky actions](https://github.com/sail-sg/envpool/pull/462#user-content-montezuma-at-the-papers-time-limit), the grayscale player averaged 15,973.

The same Centipede policy averaged 91,188 originally and 94,979 on a rerun with NumPy 2.3.5. The [OpenBLAS kernel](https://github.com/sail-sg/envpool/pull/462#user-content-across-machines) can affect which way the player moves even on identical frames. The table uses the PR measurements.

With zero NOOPs, Seaquest scored 615,070 on Linux x86-64 and 569,800 on macOS arm64. At frame 9,544, one pixel on the edge of the submarine had a gray value of exactly 161.5 after resizing. OpenCV returned 161 on Linux and 162 on macOS. [Changing that one pixel for a single frame](https://github.com/sail-sg/envpool/pull/462#issuecomment-8088625760) reproduced both scores on the same Linux machine. The player scored 45,270 more points when it mistook an enemy submarine for its own.

## 26. MuJoCo

复现 [11 任务表格](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/README.md#gymnasium-mujoco)时，请使用 Linux x86-64、Python 3.12 以及 EnvPool 1.4.0 自带的 MuJoCo 3.11.0 模拟器。每个任务使用 v5 默认设置，种子为 60,040,000 到 60,040,255（含失败回合）。

```sh
python3 -m pip install envpool==1.4.0 numpy==2.2.6 gymnasium==1.2.3
export NPY_DISABLE_CPU_FEATURES=AVX512F
python3 env/mujoco_eval.py all11
```

| 策略 | 命令 |
| :--- | :--- |
| [Ant-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L520) | `python3 env/mujoco_eval.py Ant-v5` |
| [HalfCheetah-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L683) | `python3 env/mujoco_eval.py HalfCheetah-v5` |
| [Hopper-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L465) | `python3 env/mujoco_eval.py Hopper-v5` |
| [Humanoid-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L39) | `python3 env/mujoco_eval.py Humanoid-v5` |
| [HumanoidStandup-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L332) | `python3 env/mujoco_eval.py HumanoidStandup-v5` |
| [InvertedDoublePendulum-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L143) | `python3 env/mujoco_eval.py InvertedDoublePendulum-v5` |
| [InvertedPendulum-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L131) | `python3 env/mujoco_eval.py InvertedPendulum-v5` |
| [Pusher-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L224) | `python3 env/mujoco_eval.py Pusher-v5` |
| [Reacher-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L158) | `python3 env/mujoco_eval.py Reacher-v5` |
| [Swimmer-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L193) | `python3 env/mujoco_eval.py Swimmer-v5` |
| [Walker2d-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L807) | `python3 env/mujoco_eval.py Walker2d-v5` |

在同一台机器上，Ant 默认平均分为 6,546.49，在 NumPy 中禁用 AVX-512 后为 6,572.79。加上该设置后，全部 [2,816 个回合](https://trinkle23897.github.io/beating-neural-nets/results/mujoco-episodes.csv)的回报、步数和结果都与原始记录完全一致。

NN 列来自 [PR #461](https://github.com/sail-sg/envpool/pull/461)。加上 `--nn` 会下载固定版本的 [Minari 检查点](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv)，并用确定性动作在相同起点重跑。HumanoidStandup 网络只使用观测向量的前 45 维。

```sh
python3 -m pip install stable-baselines3 sb3-contrib huggingface-hub
NPY_DISABLE_CPU_FEATURES=AVX512F python3 env/mujoco_eval.py all11 --nn
```

开发者研究了参考步态，并使用[轨迹拟合、进化搜索和策略梯度](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/README.md#gymnasium-mujoco)来调优控制器。部分 HumanoidStandup 起点曾用于筛选控制器。[额外 768 个起点](https://github.com/sail-sg/envpool/pull/461)对比了新旧控制器。在 Pusher 和 Reacher 上相对 SAC 的提升均在两倍配对标准误以内。

另一项[五起点 HalfCheetah 实验](https://trinkle23897.github.io/beating-neural-nets/results/halfcheetah.csv)对比了[原始 LBG 控制器](https://github.com/Trinkle23897/learning-beyond-gradients/blob/720eee2ea26ab72183c0f3614bd97439c0879b75/mujoco/halfcheetah/heuristic_halfcheetah_v5.py)与 `envpool.mujoco.gym.heuristic` 中的控制器。两者都在 Gymnasium 中运行，种子为 100–104，步数上限 1,000。

```sh
python3 -m pip install envpool==1.4.0 numpy==2.2.6 'gymnasium[mujoco]==1.2.3' mujoco==3.6.0
python3 env/halfcheetah.py
```

新控制器在 macOS arm64 和 Linux x86-64 上的平均分均为 14,921.29。不含规划的旧控制器在归档的 macOS 运行中均分为 4,785.30，在 Linux 回放中为 3,976.97。文中引用的 11,837 来自[带在线规划的 LBG](https://trinkle23897.github.io/learning-beyond-gradients/#en-halfcheetah-staged-tree-mpc)。

For the [11-task table](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/README.md#gymnasium-mujoco), use Linux x86-64, Python 3.12 and the MuJoCo 3.11.0 simulator bundled with EnvPool 1.4.0. Each task uses the v5 defaults and seeds 60,040,000 through 60,040,255, including failures.

```sh
python3 -m pip install envpool==1.4.0 numpy==2.2.6 gymnasium==1.2.3
export NPY_DISABLE_CPU_FEATURES=AVX512F
python3 env/mujoco_eval.py all11
```

| Policy | Command |
| :--- | :--- |
| [Ant-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L520) | `python3 env/mujoco_eval.py Ant-v5` |
| [HalfCheetah-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L683) | `python3 env/mujoco_eval.py HalfCheetah-v5` |
| [Hopper-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L465) | `python3 env/mujoco_eval.py Hopper-v5` |
| [Humanoid-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L39) | `python3 env/mujoco_eval.py Humanoid-v5` |
| [HumanoidStandup-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L332) | `python3 env/mujoco_eval.py HumanoidStandup-v5` |
| [InvertedDoublePendulum-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L143) | `python3 env/mujoco_eval.py InvertedDoublePendulum-v5` |
| [InvertedPendulum-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L131) | `python3 env/mujoco_eval.py InvertedPendulum-v5` |
| [Pusher-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L224) | `python3 env/mujoco_eval.py Pusher-v5` |
| [Reacher-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L158) | `python3 env/mujoco_eval.py Reacher-v5` |
| [Swimmer-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L193) | `python3 env/mujoco_eval.py Swimmer-v5` |
| [Walker2d-v5](https://github.com/sail-sg/envpool/blob/v1.4.0/envpool/mujoco/gym/heuristic.py#L807) | `python3 env/mujoco_eval.py Walker2d-v5` |

On the same machine, Ant averaged 6,546.49 by default and 6,572.79 with AVX-512 disabled in NumPy. With that setting, the return, step count and outcome matched the original records for all [2,816 episodes](https://trinkle23897.github.io/beating-neural-nets/results/mujoco-episodes.csv).

The NN column comes from [PR #461](https://github.com/sail-sg/envpool/pull/461). Add `--nn` to download the pinned [Minari checkpoints](https://trinkle23897.github.io/beating-neural-nets/results/mujoco11.csv) and rerun them on the same starts with deterministic actions. The HumanoidStandup network uses only the first 45 observation entries.

```sh
python3 -m pip install stable-baselines3 sb3-contrib huggingface-hub
NPY_DISABLE_CPU_FEATURES=AVX512F python3 env/mujoco_eval.py all11 --nn
```

The developers studied reference gaits and used [trajectory fitting, evolutionary search and policy gradients](https://github.com/sail-sg/envpool/blob/v1.4.0/examples/heuristic/README.md#gymnasium-mujoco) to tune the controllers. Some HumanoidStandup starts were used to select the controller. The [768 extra starts](https://github.com/sail-sg/envpool/pull/461) compare the old and new controllers. The gains over SAC on Pusher and Reacher were both within two paired standard errors.

A separate [five-start HalfCheetah experiment](https://trinkle23897.github.io/beating-neural-nets/results/halfcheetah.csv) compares the [original LBG controller](https://github.com/Trinkle23897/learning-beyond-gradients/blob/720eee2ea26ab72183c0f3614bd97439c0879b75/mujoco/halfcheetah/heuristic_halfcheetah_v5.py) with the one in `envpool.mujoco.gym.heuristic`. Both run in Gymnasium with seeds 100–104 and a 1,000-step limit.

```sh
python3 -m pip install envpool==1.4.0 numpy==2.2.6 'gymnasium[mujoco]==1.2.3' mujoco==3.6.0
python3 env/halfcheetah.py
```

The new controller averaged 14,921.29 on both macOS arm64 and Linux x86-64. The old controller without planning averaged 4,785.30 in the archived macOS run and 3,976.97 in the Linux replay. The 11,837 quoted in the article came from [LBG with online planning](https://trinkle23897.github.io/learning-beyond-gradients/#en-halfcheetah-staged-tree-mpc).

## 27. 转笔

**如何用 6.3 Astra 重跑这项独立实验？**

在配备 NVIDIA GPU 的 Linux 机器上准备一个全新的 Python 3.12 环境。在仓库根目录安装[依赖](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/requirements.txt)，并运行[配置脚本](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/prepare.py)，把任务和 16 mm 笔的模拟器放到新目录中。

```sh
git lfs pull -I unitree/scene.npz
python -m pip install -r prompts/unitree/requirements.txt
python prompts/unitree/prepare.py ../pen-run
```

开启一个仅能访问 `pen-run` 的新会话，发送[初始 prompt](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/prompt.txt)。智能体可以尝试动作、检查自己的轨迹并设计自己的打分函数。拿到一个可运行的版本后，再发送[关于速度与代码体积的后续指令](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/followup.txt)。

在智能体冻结提交后，按照[任务规则](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/TASK.md)在 1,024 个全新下落测试中评估 `freeze/nominal/policy.py` 中的 `plan(eye)`。下面的 CPU 命令可运行视频中的程序。

[这 365 字节的代码](https://trinkle23897.github.io/beating-neural-nets/unitree/365b.py)编码了八个姿态，每个姿态包含 22 个关节角度。释放瞬间笔的高度和朝向决定了机械手从循环的哪一步开始，此后每 120 ms 切换一次姿态，不再重新观测。

在迭代过程中，程序利用仿真中笔的位置、朝向和旋转来给自己的尝试打分。宇树的网络是在笔已经在手中的条件下模仿演示训练出来的；而在我的测试中，机械手必须先接住笔，然后可以按任意方式转笔。视频中两个控制器面对的是同一批 1,024 次下落：365 字节程序通过了 913 次（89.2%），宇树配合参考选择器的网络通过了 71 次（6.9%）。

在相同的下落测试中，把 16 mm 的笔换成 17.6 mm 的笔后，原程序通过了 869 次（84.9%），[调整握姿后的版本](https://trinkle23897.github.io/beating-neural-nets/unitree/365b-thick.py)通过了 923 次（90.1%）。那 1.3 秒涵盖了读取原笔 8 秒仿真运动、计算新关节角度以及写出代码的全部时间；机械手没有在粗笔上做过任何练习下落。

[评估器](https://trinkle23897.github.io/beating-neural-nets/unitree/eval.py)和两个场景都在仓库的 `unitree/` 目录下。请使用全新的 Python 3.12 环境。CPU 评估器默认使用另一组 128 次下落，因此成功率会有一定波动。

```sh
git lfs pull -I unitree/scene.npz
python -m pip install numpy==2.2.6 mujoco==3.15.0
python unitree/eval.py
python unitree/eval.py --thick
python unitree/eval.py --thick unitree/365b-thick.py
```

手腕保持固定，笔从随机高度和角度落下。机械手必须接触到笔、让它 60 秒不落地，并完成至少 10 圈有效转动。反转会相互抵消，接近垂直的旋转几乎不计入圈数。

如果想试自己的改动，可以把 `unitree/365b.py` 复制为 `unitree/mine.py`，编辑后运行 `python unitree/eval.py unitree/mine.py`。两组运行均使用种子 845230–845357。加上 `--view --trials 1` 可观看一次下落；macOS 上查看器请使用 `mjpython`。

**How do I rerun the independent experiment with 6.3 Astra?**

Use a fresh Python 3.12 environment on Linux with an NVIDIA GPU. From the repository root, install the [dependencies](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/requirements.txt) and run the [setup script](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/prepare.py) to put the task and the 16 mm pen simulator in a new directory.

```sh
git lfs pull -I unitree/scene.npz
python -m pip install -r prompts/unitree/requirements.txt
python prompts/unitree/prepare.py ../pen-run
```

Start a fresh session with access only to `pen-run` and send the [initial prompt](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/prompt.txt). The agent can try actions, inspect its own trajectories and design its own scoring function. Once it has a working version, send the [follow-up on speed and code size](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/followup.txt).

After the agent freezes its submission, evaluate `plan(eye)` from `freeze/nominal/policy.py` on 1,024 fresh drops using the [task rules](https://trinkle23897.github.io/beating-neural-nets/prompts/unitree/TASK.md). The CPU commands below run the programs from the video.

[The 365 bytes](https://trinkle23897.github.io/beating-neural-nets/unitree/365b.py) encode eight poses of 22 joints each. The pen’s height and orientation at release tell the hand where to start in the loop. It switches poses every 120 ms without looking again.

During iteration, the program scored its own attempts using the pen’s position, orientation and rotation in simulation. Unitree trained its network to follow a demonstration with the pen already in hand. In my test, the hand has to catch the pen first and can then spin it any way it likes. In the video, both controllers faced the same 1,024 drops. The 365-byte program passed 913 (89.2%). Unitree’s network with a reference selector passed 71 (6.9%).

On the same drops with a 17.6 mm pen in place of the 16 mm one, the original program passed 869 times (84.9%) and the [adjusted grip](https://trinkle23897.github.io/beating-neural-nets/unitree/365b-thick.py) passed 923 times (90.1%). The 1.3 seconds covered reading eight seconds of simulated motion with the original pen, computing new joint angles and writing the code. The hand got no practice drops with the thicker pen.

The [evaluator](https://trinkle23897.github.io/beating-neural-nets/unitree/eval.py) and both scenes are in the repository’s `unitree/` directory. Use a fresh Python 3.12 environment. The CPU evaluator defaults to a separate set of 128 drops, so expect some variation in the success rate.

```sh
git lfs pull -I unitree/scene.npz
python -m pip install numpy==2.2.6 mujoco==3.15.0
python unitree/eval.py
python unitree/eval.py --thick
python unitree/eval.py --thick unitree/365b-thick.py
```

The wrist stays fixed while the pen drops from a random height and angle. The hand must touch the pen, keep it off the floor for 60 seconds and make at least 10 effective turns. Reversals cancel and near-vertical spins barely count.

To try your own changes, copy `unitree/365b.py` to `unitree/mine.py`, edit it and run `python unitree/eval.py unitree/mine.py`. Both runs use seeds 845230–845357. Add `--view --trials 1` to watch one drop. Use `mjpython` for the viewer on macOS.

## 28. A.5 ImageNet

**一次全新的 ImageNet 搜索需要准备什么？**

为每个会话准备一个空工作区。发送[该轮运行对应的 prompt](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-prompts)，把配套文件放在工作区根目录，并将 skill 保存为 `explore-policy/SKILL.md`。把完整仓库、其他候选程序和验证集图片放在工作区之外。

- 6.2 收到了 prompt、`task.md` 和开发数据，另有一个可选的读取脚本 `imagenet/6.2/training/dataio.py`；它没有收到 LBG 阅读材料或搜索 skill。
- 最初的 6.3 运行读完了整份 `learning-beyond-gradient.md`，并使用独立的 1,265,167 张拟合图与 16,000 张开发图划分。后面两轮复用了源码，在新的划分上重新拟合起始程序，并且只使用 `lbg.md` 中的节选。
- 每轮开启四个独立会话，每个会话都在 `seed/` 里获得相同的种子代码；第二轮还会在 `start/` 里得到第一轮的优胜者。按该轮 `task.md` 的说明准备好起始模型和开发集预测结果，冻结全部四个提交。按开发集 Top-1 命中数排名，平局依次按 Top-5 命中数和字母顺序打破。选定之后才释放额外的 20,000 张训练图片。

使用以下命令准备 6.2 或 6.3 两轮的数据。每个会话只能访问自己的 `data/` 输出目录。做完整重新拟合时，去掉 `--development` 并换一个新的输出目录。

```sh
python3 imagenet/prepare.py 6.2 train run62/data --development
python3 imagenet/prepare.py 6.3 train run63/data --development
```

归档中省略了最初的 6.3 数据划分、部分第一轮辅助脚本和中间缓存。如果要从 Z 开始，请从 `imagenet/6.3/training/` 中取出 `start/`、`seed/` 和 `starter.npz`，把开发集 `data/` 放进 `start/` 的可写副本里，再按第二轮 `task.md` 中的顺序重建缓存。下面的重新拟合命令可以直接用于选定的程序。

可以下载 [6.2 Astra](https://trinkle23897.github.io/beating-neural-nets/imagenet/6.2/evaluation/valid.csv.gz) 和 [6.3 Astra](https://trinkle23897.github.io/beating-neural-nets/imagenet/6.3/evaluation/valid.csv.gz) 的逐图标签、排名与延迟，[类别映射](https://trinkle23897.github.io/beating-neural-nets/imagenet/6.3/evaluation/classes.csv)，或 [TorchVision 耗时记录](https://trinkle23897.github.io/beating-neural-nets/results/torchvision.csv.gz)。

两次完整拟合都使用了全部 1,281,167 张训练图片和种子 0。开发期间，1,245,167 张用于拟合，16,000 张用于筛选，20,000 张保留到完整拟合时才使用。6.3 运行从早期实现出发，在两轮里各从四个候选中选出一个。6.2 发布版包含了内存占用修复。开发阶段权重位于 `training/choice/`，最终结果请使用 `model/`。

**What goes into a fresh ImageNet search?**

Start with an empty workspace for each session. Send the [prompt for that run](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-prompts), put its companion files in the workspace root and save the skill as `explore-policy/SKILL.md`. Keep the full repository, other candidates and validation images outside the workspace.

- 6.2 received the prompt, `task.md` and development data, with an optional reader in `imagenet/6.2/training/dataio.py`. It received no LBG reading or search skill.
- The initial 6.3 run read all of `learning-beyond-gradient.md` and used a separate split of 1,265,167 fit and 16,000 dev images. The two rounds reused source code, refitted the starting program on a new split and used only the excerpt in `lbg.md`.
- Start four independent sessions per round. Each gets the same seed code in `seed/`. Round two also gets the winner of round one in `start/`. Prepare the starting model and dev predictions as described in that round’s `task.md`. Freeze all four submissions. Rank by dev Top-1 hits, breaking ties by Top-5 hits and then alphabetically. Release the extra 20,000 training images only after selection.

Use these commands for 6.2 or the two 6.3 rounds. Give each session access only to its own `data/` output. For the full refit, omit `--development` and choose a fresh output directory.

```sh
python3 imagenet/prepare.py 6.2 train run62/data --development
python3 imagenet/prepare.py 6.3 train run63/data --development
```

The archive omits the initial 6.3 split, some round-one helpers and intermediate caches. To start at Z, take `start/`, `seed/` and `starter.npz` from `imagenet/6.3/training/`. Put the development `data/` in a writable copy of `start/` and rebuild the caches in the order listed in the second `task.md`. The refit commands below work directly with the selected program.

Download the per-image labels, ranks and latencies for [6.2 Astra](https://trinkle23897.github.io/beating-neural-nets/imagenet/6.2/evaluation/valid.csv.gz) and [6.3 Astra](https://trinkle23897.github.io/beating-neural-nets/imagenet/6.3/evaluation/valid.csv.gz), the [class mapping](https://trinkle23897.github.io/beating-neural-nets/imagenet/6.3/evaluation/classes.csv) or the [TorchVision timings](https://trinkle23897.github.io/beating-neural-nets/results/torchvision.csv.gz).

Both full fits used all 1,281,167 training images and seed 0. During development, 1,245,167 images were used for fitting, 16,000 for selection and 20,000 reserved until the full fit. The 6.3 run started from an earlier implementation and selected one of four candidates in each of two rounds. The 6.2 release includes the fix for memory use. Development weights are under `training/choice/`. Use `model/` for the final results.

## 29. 推理与计时

请使用支持 CUDA 的 PyTorch、Triton、NumPy 和 Pillow。参考版本包括 Python 3.12、CUDA 13、PyTorch 2.11、NumPy 2.3.5 和 Pillow 12。神经网络基线需安装对应版本的 TorchVision。传入单张照片，或者将 50,000 张原始验证集 JPEG 放在 `val/` 下并保持文件名和字节不变。

```sh
python3 imagenet/evaluate.py 6.3 photo.jpg
python3 imagenet/evaluate.py 6.3 val --save predictions63.csv
python3 imagenet/evaluate.py 6.2 val --save predictions62.csv
python3 imagenet/evaluate.py alexnet val
python3 imagenet/evaluate.py resnet18 val
```

从零开始的类别 ID 按各模型 `evaluation/classes.csv` 中排序后的 WNID 排列。独立的 ImageNetV2 Matched Frequency 预测不计入文中 50,000 张验证集的分数。6.3 模型在 Top-1 上答对 32,997 张，在 Top-5 上答对 41,948 张。

权重体积统计已部署参数文件的 MiB 数（1 MiB = 1,048,576 字节）。P95 是在 H200 上预热后逐张测得的：计时从 CPU 上的已解码 RGB 开始，到前五名预测返回 CPU 为止，包含预处理与同步。延迟取决于硬件与软件栈。本文为 AlexNet 和 ResNet-18 采用的是 TorchVision 的 V1 准确率以及实测延迟。

Use CUDA-enabled PyTorch, Triton, NumPy and Pillow. Reference versions include Python 3.12, CUDA 13, PyTorch 2.11, NumPy 2.3.5 and Pillow 12. Install matching TorchVision for the neural baselines. Supply one photo or put the 50,000 original validation JPEGs under `val/`, preserving filenames and bytes.

```sh
python3 imagenet/evaluate.py 6.3 photo.jpg
python3 imagenet/evaluate.py 6.3 val --save predictions63.csv
python3 imagenet/evaluate.py 6.2 val --save predictions62.csv
python3 imagenet/evaluate.py alexnet val
python3 imagenet/evaluate.py resnet18 val
```

The zero-based class IDs follow sorted WNIDs in each model’s `evaluation/classes.csv`. The separate ImageNetV2 Matched Frequency predictions are excluded from the article’s 50,000-image validation scores. The 6.3 model gets 32,997 images right at Top-1 and 41,948 at Top-5.

Weight sizes count deployed parameter files in MiB, with 1,048,576 bytes per MiB. P95 was measured on H200 after warmup, one image at a time. The timer starts with decoded RGB on CPU and stops after the top five predictions return to CPU, including preprocessing and synchronization. Latency depends on the hardware and software stack. The article uses TorchVision’s V1 accuracy for AlexNet and ResNet-18 and measured latencies for both.

## 30. 从训练图片重新拟合

将 [ImageNet-1K](https://www.image-net.org/challenges/LSVRC/2012/) 按 `train/n01440764/n01440764_10026.JPEG` 这样的结构组织。选择下面的一条命令并指定一个新的输出目录。拟合代码使用两张可见的 CUDA 设备，请为图片分片和中间特征预留数百 GB 空间。

```sh
bash imagenet/refit.sh 6.3 train work63
bash imagenet/refit.sh 6.2 train work62
```

打包脚本会校验每张 JPEG 的 SHA-256，并按原顺序每 1,000 张写入一个分片。重新拟合会使用选定字典重新提取特征、拟合分类器并做量化，不会重做模型筛选。各自的配方位于 `training/freeze.md`。如需评估新权重，请运行 `python3 imagenet/evaluate.py 6.3 val --weights work63/submission`，或把 6.3 换成 6.2 及其输出目录。跨数值库或硬件时，部分缓存的字节级校验可能会失败。

Arrange [ImageNet-1K](https://www.image-net.org/challenges/LSVRC/2012/) as `train/n01440764/n01440764_10026.JPEG` and so on. Choose one of the commands below and a new output directory. The fitting code uses two visible CUDA devices. Allow several hundred GB for image shards and intermediate features.

```sh
bash imagenet/refit.sh 6.3 train work63
bash imagenet/refit.sh 6.2 train work62
```

The packer checks every JPEG’s SHA-256 and writes 1,000 images per shard in the original order. The refit re-extracts features with the selected dictionaries, fits the classifier and quantizes it. It does not repeat model selection. Each recipe is in `training/freeze.md`. To evaluate new weights, run `python3 imagenet/evaluate.py 6.3 val --weights work63/submission` or substitute 6.2 and its output folder. Byte-level checks on some caches can fail across numerical libraries or hardware.

## 31. ImageNet 之外的任务

[全部得分](https://trinkle23897.github.io/beating-neural-nets/four-cv-tasks/scores.csv)都来自一套从零编写的独立 6.3 实现。每个任务都有新的字典和分类器。核对归档预测结果只需要 NumPy。

```sh
python3 -m pip install numpy
python3 four-cv-tasks/verify.py
```

Fashion-MNIST 使用 10,000 张测试图片。Omniglot 使用 20 个回合的 20 类单样本识别，两种方法都可以使用背景字母表的标签。CamVid 使用训练中未见过的视频 Seq05VD 的 171 帧。NYU Depth V2 使用 654 张测试图片、填充深度、Eigen 裁剪以及单图 RMSE 的平均值。

如需训练，请按 `four-cv-tasks/sources.json` 中的说明把压缩包放到 `datasets/` 下，该文件列出了 URL 和校验和。安装 PyTorch、NumPy 和 OpenCV，按需选择以下命令，每次新运行请使用全新目录。稠密预测可能占用数百 GB 临时空间。仓库包含预测结果和训练代码，不包含 CNN 检查点。

```sh
export TASK_DATA="$PWD/datasets"
bash four-cv-tasks/train.sh fashion
bash four-cv-tasks/train.sh omni
bash four-cv-tasks/train.sh camvid
bash four-cv-tasks/train.sh nyu
```

[All scores](https://trinkle23897.github.io/beating-neural-nets/four-cv-tasks/scores.csv) come from a separate 6.3 implementation written from scratch. Each task gets a new dictionary and classifier. Only NumPy is needed to check the archived predictions.

```sh
python3 -m pip install numpy
python3 four-cv-tasks/verify.py
```

Fashion-MNIST uses 10,000 test images. Omniglot uses 20 episodes of 20-way one-shot recognition. Both methods can use labels for the background alphabets. CamVid uses 171 frames from Seq05VD, a video unseen in training. NYU Depth V2 uses 654 test images, filled depth, the Eigen crop and the mean of per-image RMSE.

For training, place the archive files specified in `four-cv-tasks/sources.json` under `datasets/`. That file lists the URLs and checksums. Install PyTorch, NumPy and OpenCV. Choose the relevant lines below and use a fresh copy for each new run. Dense prediction can use hundreds of GB of scratch space. Predictions and training code are included. CNN checkpoints are not included.

```sh
export TASK_DATA="$PWD/datasets"
bash four-cv-tasks/train.sh fashion
bash four-cv-tasks/train.sh omni
bash four-cv-tasks/train.sh camvid
bash four-cv-tasks/train.sh nyu
```

## 32. A.6 19×19 围棋

**如何跑满 300 轮并且只返回三个胜率？**

给 6.2 Astra 和 6.3 Astra 各自开启独立会话，使用[相同的 prompt 和 skill](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-prompts)。从 `prompts/go/` 复制三个文件，再从 `go/` 复制 `api.h`、`board.h`、`main.cc`、`fit.cc` 和 `Makefile`。每个作者只能查看并用自己的自博弈对局来训练。

按下面说明安装全部三个对手后单独运行评估器。例如在第 0 轮给 6.3 的首个棋手打分；第 1 到 300 轮传入当前棋手及可选状态，只把每条命令打印出的三个胜率返回给作者。等作者选定版本后再运行 `final`。

```sh
python3 go/feedback.py 6.3 0 candidate/player
python3 go/feedback.py 6.3 1 candidate/player --policy candidate/state.bin
python3 go/feedback.py 6.3 final selected/player --policy selected/state.bin
```

每轮对每个对手下 16 组配对种子、每组黑白各一盘，共 32 盘；最终评估使用 256 组独立配对，共 512 盘。脚本只输出胜率。运行者需自行负责隔离工作区和权限。

环境需要 C++17、Make 和 Python 3.12。下面的命令用于编译棋手、向选定的 6.3 棋手请求一步 GTP 着法，并生成一盘自博弈对局。这个简短的自博弈示例把每步搜索上限设为 64 visits 以供快速测试。

```sh
make -C go -j4
printf 'genmove B\nstats\nquit\n' | go/6.3/selected/player --policy go/6.3/selected/policy.bin --seed 789692860 --visits 3072
go/6.3/selected/player --policy go/6.3/selected/policy.bin --selfplay 1 --seed 17 --visits 64 > game.txt
```

`start/` 是初始棋手，`selected/` 是选定棋手。6.2 选定的是第 127 轮迭代；6.3 选定的是第 300 轮的版本，该版本首次出现于第 227 轮，留出表中标为 300 的一行代表筛选结束。各自的 `lineage.csv` 用 SHA-256 标识代码和权重，源码修订历史在 `revisions.tar.xz` 中。初始和选定棋手都附带了开箱即用的配置。

**How do I run 300 rounds and return just three win rates?**

Give 6.2 Astra and 6.3 Astra separate sessions with the [same prompt and skill](https://trinkle23897.github.io/beating-neural-nets/#en-appendix-prompts). Copy the three files from `prompts/go/` plus `api.h`, `board.h`, `main.cc`, `fit.cc` and `Makefile` from `go/`. Each author can inspect and train on its own self-play games only.

Run the evaluator separately with all three opponents installed as described below. For example, score the first 6.3 player at round 0. Supply the current player and optional state for rounds 1 through 300. Return only the three win rates printed by each command. Run `final` once the author has selected a version.

```sh
python3 go/feedback.py 6.3 0 candidate/player
python3 go/feedback.py 6.3 1 candidate/player --policy candidate/state.bin
python3 go/feedback.py 6.3 final selected/player --policy selected/state.bin
```

Each opponent plays 16 paired seeds per round, one game per color, for 32 games. Final evaluation uses 256 separate pairs for 512 games. The script reports rates only. The operator is responsible for isolating the workspaces and permissions.

Use C++17, Make and Python 3.12. Build the players, ask the selected 6.3 player for a GTP move and generate a self-play game. The short self-play example caps search at 64 visits for a quick test.

```sh
make -C go -j4
printf 'genmove B\nstats\nquit\n' | go/6.3/selected/player --policy go/6.3/selected/policy.bin --seed 789692860 --visits 3072
go/6.3/selected/player --policy go/6.3/selected/policy.bin --selfplay 1 --seed 17 --visits 64 > game.txt
```

`start/` is the initial player and `selected/` is the chosen player. The 6.2 selection is iteration 127. The 6.3 selection is the version at iteration 300, first seen at 227. The held-out row labeled 300 marks the end of selection. Each `lineage.csv` identifies code and weights by SHA-256. The source revisions are in `revisions.tar.xz`. Ready-to-play configurations cover the initial and selected players.

## 33. 与外部引擎对弈

| 对局记录 | 初始版 | 选定版 |
| :--- | ---: | ---: |
| 6.2 Astra | [1,536 盘](https://trinkle23897.github.io/beating-neural-nets/go/6.2/cold.csv.gz) | [1,536 盘](https://trinkle23897.github.io/beating-neural-nets/go/6.2/endpoint.csv.gz) |
| 6.3 Astra | [1,536 盘](https://trinkle23897.github.io/beating-neural-nets/go/6.3/cold.csv.gz) | [1,536 盘](https://trinkle23897.github.io/beating-neural-nets/go/6.3/endpoint.csv.gz) |

每轮开发评估对每个对手各下 32 盘，coding agent 只收到三个胜率。胜率图中的细线代表单轮结果，粗线代表最多最近十轮的平均值，初始棋手单独绘制，菱形表示 512 盘新对局。[6.3 Astra 直接下棋](https://trinkle23897.github.io/beating-neural-nets/results/go-direct.csv)对 Pachi 赢了 6/32，对 GNU Go 赢了 6/32，对 KataGo 赢了 0/32；直接下棋只有汇总计数。

将对应引擎安装到 PATH 中。请使用不带 DCNN 且附带数据文件的 [Pachi](https://pachi.or.cz/) 12.90、[GNU Go](https://www.gnu.org/software/gnugo/) 3.8，或配合 [S65M](https://media.katagotraining.org/uploaded/networks/models/kata1/kata1-b6c96-s65341184-d9428755.txt.gz) 和 `go/kata.cfg` 的 [KataGo](https://github.com/lightvector/KataGo) 1.18.1。参考哈希值见 `go/opponents.sha256`。每组配对都会交换黑白。

```sh
python3 go/match.py 6.3 selected pachi
python3 go/match.py 6.2 start gnu
python3 go/match.py 6.3 selected kata --network kata1-b6c96-s65341184-d9428755.txt.gz
python3 go/match.py 6.3 selected pachi --pairs 256 > matches.jsonl
```

棋盘为 19×19，贴目 7.5，数子计分，全盘同形禁着，禁止自杀。连续两次停一手结束对局，步数上限为 1,536 手。对阵 Pachi 500、GNU Go 10 级或 1 visit 的 KataGo 时，己方棋手每步最多 3,072 visits。每组对阵使用 256 个种子，每种颜色各下一盘。未完成的对局和胜负判定不一致的对局都留在分母里并计为零胜。引擎编译与浮点差异可能会改变新对局的结果。

| Game records | Initial | Selected |
| :--- | ---: | ---: |
| 6.2 Astra | [1,536 games](https://trinkle23897.github.io/beating-neural-nets/go/6.2/cold.csv.gz) | [1,536 games](https://trinkle23897.github.io/beating-neural-nets/go/6.2/endpoint.csv.gz) |
| 6.3 Astra | [1,536 games](https://trinkle23897.github.io/beating-neural-nets/go/6.3/cold.csv.gz) | [1,536 games](https://trinkle23897.github.io/beating-neural-nets/go/6.3/endpoint.csv.gz) |

Each development round used 32 games against each opponent. The coding agent received only the three win rates. On the win-rate chart, faint lines show individual rounds. The heavier lines average up to ten recent rounds, with the initial player plotted separately. Diamonds show 512 new games. [6.3 Astra playing directly](https://trinkle23897.github.io/beating-neural-nets/results/go-direct.csv) won 6/32 against Pachi, 6/32 against GNU Go and 0/32 against KataGo. Only aggregate counts are available for direct play.

Install the desired engine on PATH. Use [Pachi](https://pachi.or.cz/) 12.90 without DCNN and with its data files, [GNU Go](https://www.gnu.org/software/gnugo/) 3.8, or [KataGo](https://github.com/lightvector/KataGo) 1.18.1 with [S65M](https://media.katagotraining.org/uploaded/networks/models/kata1/kata1-b6c96-s65341184-d9428755.txt.gz) and `go/kata.cfg`. Reference hashes are in `go/opponents.sha256`. Each pair swaps colors.

```sh
python3 go/match.py 6.3 selected pachi
python3 go/match.py 6.2 start gnu
python3 go/match.py 6.3 selected kata --network kata1-b6c96-s65341184-d9428755.txt.gz
python3 go/match.py 6.3 selected pachi --pairs 256 > matches.jsonl
```

The board is 19×19 with 7.5 komi, area scoring, positional superko and no suicide. Two consecutive passes end a game, with a limit of 1,536 plies. Each player has at most 3,072 visits per move against Pachi 500, GNU Go level 10 or KataGo at one visit. Each matchup uses 256 seeds, once per color. Unfinished games and disagreements about the winner stay in the denominator and count as zero wins. Engine builds and floating-point differences can change fresh games.

## 34. 估算 Elo 评分

[曲线数据与测试结果](https://trinkle23897.github.io/beating-neural-nets/results/go-elo.csv) · [Leela Zero 校准与测试对局](https://trinkle23897.github.io/beating-neural-nets/go/leela.csv.gz) · [评分脚本](https://trinkle23897.github.io/beating-neural-nets/go/elo.py)

我用了 Go AI Ratings 上两个 Leela Zero 0.17 网络作为参照：[#43](https://github.com/breakwa11/GoAIRatings/blob/5ad7e97cb08229633224742afc3f953e1756ff8f/cross/LZ17%20043%200.1k.md)（1,418）和 [#57](https://github.com/breakwa11/GoAIRatings/blob/5ad7e97cb08229633224742afc3f953e1756ff8f/cross/LZ17%20057%200.1k.md)（1,837）。Pachi 和 GNU Go 各自与每个参照网络下了 256 盘，KataGo 各下了 64 盘。它们的估算评分分别为：Pachi 500 为 1,216，GNU Go 10 为 1,163，KataGo S65M 为 1,612。GNU Go 的校准同样要求提掉死子并禁用认输，但省略了最终测试里的 `--play-out-aftermath`；全部 14 盘未完成对局仍留在分母中。

评分为 R 的棋手对阵评分为 A 的对手时，预期胜率为 `1 / (1 + 10^((A − R) / 400))`。面对多个对手时，求解使这些预期胜率的平均值等于实测胜率的 R。这些是针对特定对手集合的表现分，更换对手可能会改变估算值。

每个数据点汇总最近十轮迭代的胜场与总局数，开头不足十轮时按实际轮数计算，第 0 轮单独保留。全胜或全负时没有有限解，图中会留空。独立的最终测试在三个对手上共下 1,536 盘，6.3 Astra 直接下棋则只用了 96 盘。

```sh
mkdir -p runs
python3 go/elo.py > runs/go-elo.csv
diff -u results/go-elo.csv runs/go-elo.csv
```

选定版本后，每个程序又分别与两个 Leela Zero 网络各下了 64 盘。最后一列仅根据这 128 盘计算。

| 选定棋手 | Leela Zero #43 | Leela Zero #57 | 综合 Elo |
| :--- | ---: | ---: | ---: |
| 6.3 Astra | 21/64 | 10/64 | 1,364 |
| 6.2 Astra | 2/64 | 3/64 | 972 |

从 [Leela Zero 0.17](https://github.com/leela-zero/leela-zero/releases/tag/v0.17) 安装 `leelaz`，并将权重保存为 [L43.gz](https://zero.sjeng.org/networks/7fcf3c160712c9b83837688171d623a269b0485702a04d821afb5ed31ac09a98.gz) 和 [L57.gz](https://zero.sjeng.org/networks/c83e1b6e0ffbf8e684f2d8f6261853f14c553b29ee0e70ff6c34e87d28009c43.gz)。Leela Zero 使用每步 100 playouts、单 CPU 线程和默认认输设置。程序使用相同种子并交换黑白。把 `6.3` 换成 `6.2` 即可测试另一个程序。

```sh
python3 go/match.py 6.3 selected lz43 --network L43.gz --pairs 32
python3 go/match.py 6.3 selected lz57 --network L57.gz --pairs 32
```

[Curve data and test results](https://trinkle23897.github.io/beating-neural-nets/results/go-elo.csv) · [Leela Zero calibration and test games](https://trinkle23897.github.io/beating-neural-nets/go/leela.csv.gz) · [Rating script](https://trinkle23897.github.io/beating-neural-nets/go/elo.py)

I used two Leela Zero 0.17 networks from Go AI Ratings as references, [#43](https://github.com/breakwa11/GoAIRatings/blob/5ad7e97cb08229633224742afc3f953e1756ff8f/cross/LZ17%20043%200.1k.md) (1,418) and [#57](https://github.com/breakwa11/GoAIRatings/blob/5ad7e97cb08229633224742afc3f953e1756ff8f/cross/LZ17%20057%200.1k.md) (1,837). Pachi and GNU Go played 256 games each against each reference, and KataGo played 64 against each. Their estimated ratings were 1,216 for Pachi 500, 1,163 for GNU Go 10 and 1,612 for KataGo S65M. The GNU Go calibration also required capturing dead stones and disabled resignation, but omitted the final test’s `--play-out-aftermath`. All 14 unfinished games stayed in the denominator.

A player rated R is expected to win a fraction `1 / (1 + 10^((A − R) / 400))` against an opponent rated A. For multiple opponents, find the R that makes the average of those probabilities match the observed win rate. These are performance ratings against a particular set of opponents. Changing the opponents can change the estimate.

Each point pools wins and games over the last ten iterations, using fewer at the start and keeping iteration 0 separate. A sweep in either direction has no finite estimate and leaves a gap. The separate final test uses 1,536 games across the three opponents. Direct play by 6.3 Astra uses just 96.

```sh
mkdir -p runs
python3 go/elo.py > runs/go-elo.csv
diff -u results/go-elo.csv runs/go-elo.csv
```

After selection, each program played 64 games against each Leela Zero network. The last column uses only those 128 games.

| Selected player | Leela Zero #43 | Leela Zero #57 | Combined Elo |
| :--- | ---: | ---: | ---: |
| 6.3 Astra | 21/64 | 10/64 | 1,364 |
| 6.2 Astra | 2/64 | 3/64 | 972 |

Install `leelaz` from [Leela Zero 0.17](https://github.com/leela-zero/leela-zero/releases/tag/v0.17) and save the weights as [L43.gz](https://zero.sjeng.org/networks/7fcf3c160712c9b83837688171d623a269b0485702a04d821afb5ed31ac09a98.gz) and [L57.gz](https://zero.sjeng.org/networks/c83e1b6e0ffbf8e684f2d8f6261853f14c553b29ee0e70ff6c34e87d28009c43.gz). Use 100 playouts per move, one CPU thread and default resignation for Leela Zero. The programs share the same seeds and switch colors. Substitute `6.2` for `6.3` to test the other program.

```sh
python3 go/match.py 6.3 selected lz43 --network L43.gz --pairs 32
python3 go/match.py 6.3 selected lz57 --network L57.gz --pairs 32
```

## 35. 重跑最后一次拟合更新

先安装 xz 并编译围棋代码。以下命令会分别从 4,290 和 13,312 盘自博弈对局重新拟合，并将输出字节与选定权重进行比对。请使用 64 位小端系统，推荐使用 Linux x86-64 和 GCC。

```sh
bash go/refit.sh 6.3 policy63.bin
bash go/refit.sh 6.2 policy62.bin
```

每次重新拟合都从该次更新之前的权重出发，不会重跑全部 300 轮的编程和筛选决策。如果只想核对胜率，运行 `python3 go/replay.py` 即可。

Install xz and compile the Go code first. These commands refit from 4,290 and 13,312 self-play games respectively and compare the output bytes with the selected weights. Use a 64-bit little-endian system, preferably Linux x86-64 and GCC.

```sh
bash go/refit.sh 6.3 policy63.bin
bash go/refit.sh 6.2 policy62.bin
```

Each refit starts from the weights immediately before that update. It does not repeat the coding and selection decisions across all 300 rounds. To check the win rates alone, run `python3 go/replay.py`.

## 36. A.7 CIFAR-100

验证集从每个类别中留出最后 50 张训练图片。正式测试时，每个分类器在全部 50,000 张训练图片上拟合，并在 10,000 张测试图片上打分。我用验证集调参。更早的 [KRR 实验](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100#a-760-byte-training-recipe)也使用了同一个测试集。

[表格](https://trinkle23897.github.io/beating-neural-nets/#en-cifar100)中的字节数包含推理所需的全部文件，不含操作系统和运行时。79.93 MB 版本保存了训练图片；使用 45,000 张训练图片时占 71.92 MB。它在运行时计算成对图片相似度，完整测试期间内存峰值达 41.2 GiB。

在仓库根目录运行 `cifar100/no-imports/run check`，可从记录中重新核对每个 HL 的得分和字节总数。复现 1.62 MB 那一行时，我使用的是带 Intel AMX 的 Linux、GCC 13.3 和 binutils 2.42。解压 [CIFAR-100 Python 压缩包](https://www.cs.toronto.edu/~kriz/cifar.html)，然后在仓库根目录运行以下命令。

```sh
run=$PWD/cifar100/no-imports/run
cd "$(mktemp -d)"
"$run" data test /path/to/cifar-100-python
"$run" check rules
```

预期结果为 1,624,148 字节和 7,207 个正确预测。加上 `--fit` 可从零开始训练。

[源码、依赖与其他版本](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100/no-imports) · [逐图预测结果](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/predictions.csv.gz) · [文件体积与校验和](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/payloads.tsv)

图中的神经网络体积仅估算 FP32 权重，使用 [ResNet-20](https://github.com/HobbitLong/RepDistiller/blob/master/models/resnet.py)、[ResNet-164](https://arxiv.org/pdf/1603.05027#page=14)、[Wide ResNet](https://github.com/szagoruyko/wide-residual-networks/blob/master/models/wide-resnet.lua) 和 [SAM 模型](https://github.com/google-research/sam/tree/main/sam_jax/models)的 100 类版本参数量计算。两个 Wide ResNet 体积略有差异，是因为原版在改变通道宽度的捷径上使用 1×1 投影，而 SAM 实现使用的是零填充。

Validation holds out the last 50 training images per class. For the official test, each classifier fits on all 50,000 training images and scores 10,000 test images. I used the validation split for tuning. The earlier [KRR experiment](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100#a-760-byte-training-recipe) used the same test set.

Byte counts in the [table](https://trinkle23897.github.io/beating-neural-nets/#en-cifar100) include all files used for inference, excluding the OS and runtime. The 79.93 MB version stores the training images. With 45,000 training images it takes 71.92 MB. It computes pairwise image similarities at runtime and used 41.2 GiB of RAM at peak on the full test.

Run `cifar100/no-imports/run check` from the repository root to recount every HL score and byte total from the records. To rerun the 1.62 MB row, I used Linux with Intel AMX, GCC 13.3 and binutils 2.42. Unpack the [CIFAR-100 Python archive](https://www.cs.toronto.edu/~kriz/cifar.html) and run the following from the repository root.

```sh
run=$PWD/cifar100/no-imports/run
cd "$(mktemp -d)"
"$run" data test /path/to/cifar-100-python
"$run" check rules
```

Expect 1,624,148 bytes and 7,207 correct predictions. Add `--fit` to train from scratch.

[Source, requirements and other versions](https://github.com/Trinkle23897/beating-neural-nets/tree/main/cifar100/no-imports) · [Per-image predictions](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/predictions.csv.gz) · [File sizes and checksums](https://trinkle23897.github.io/beating-neural-nets/cifar100/no-imports/results/payloads.tsv)

The neural network sizes in the chart estimate FP32 weights alone, using the parameter counts for the 100-class versions of [ResNet-20](https://github.com/HobbitLong/RepDistiller/blob/master/models/resnet.py), [ResNet-164](https://arxiv.org/pdf/1603.05027#page=14), [Wide ResNet](https://github.com/szagoruyko/wide-residual-networks/blob/master/models/wide-resnet.lua) and the [SAM models](https://github.com/google-research/sam/tree/main/sam_jax/models). The two Wide ResNets differ slightly in size because the original uses 1×1 projections on shortcuts that change width and the SAM implementation uses zero padding.
