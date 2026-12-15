# 期末速成

[打开课程目录](https://tyeah-kaixin.github.io/modian/)

| 课程 | 闯关模式 | 全部展示 | 总复习 |
| --- | --- | --- | --- |
| 模拟电子技术 | [逐节练习](analog/index.html?mode=challenge) | [七章讲义](analog/index.html?mode=all) | [考前复习](analog/review.html) |
| 信号与系统 | [逐节练习](signals/index.html?mode=challenge) | [四章讲义](signals/index.html?mode=all) | [考前复习](signals/review.html) |
| [数字电子技术](https://www.bilibili.com/video/BV1H4kwYHEu7/) | [逐节练习](digital/index.html?mode=challenge) | [5 章讲义](digital/index.html?mode=all) | [考前复习](digital/review.html) |
| [大学物理](https://www.bilibili.com/video/BV1VS411A75c/) | [逐节练习](physics/index.html?mode=challenge) | [10 章讲义](physics/index.html?mode=all) | [考前复习](physics/review.html) |
| [高等数学（上）](https://www.bilibili.com/video/BV1mN411r7VM/) | [逐节练习](calculus/index.html?mode=challenge) | [6 章讲义](calculus/index.html?mode=all) | [考前复习](calculus/review.html) |
| [线性代数](https://www.bilibili.com/video/BV1kW421F7U3/) | [逐节练习](linear/index.html?mode=challenge) | [6 章讲义](linear/index.html?mode=all) | [考前复习](linear/review.html) |
| [高等数学（下）](https://www.bilibili.com/video/BV16CNTesEFN/) | [逐节练习](calculus2/index.html?mode=challenge) | [6 章讲义](calculus2/index.html?mode=all) | [考前复习](calculus2/review.html) |
| [概率论与数理统计](https://www.bilibili.com/video/BV1VHev6yEyf/) | [逐节练习](probability/index.html?mode=challenge) | [6 章讲义](probability/index.html?mode=all) | [考前复习](probability/review.html) |
| [电路分析基础](https://www.bilibili.com/video/BV1xDCPYqEeA/) | [逐节练习](circuits/index.html?mode=challenge) | [7 章讲义](circuits/index.html?mode=all) | [考前复习](circuits/review.html) |
| [C 语言程序设计](https://www.bilibili.com/video/BV1e44y1z7RG/) | [逐节练习](c-language/index.html?mode=challenge) | [6 章讲义](c-language/index.html?mode=all) | [考前复习](c-language/review.html) |
| [自动控制原理](https://www.bilibili.com/video/BV1da4y1C7fJ/) | [逐节练习](control/index.html?mode=challenge) | [7 章讲义](control/index.html?mode=all) | [考前复习](control/review.html) |
| [数据结构](https://www.bilibili.com/video/BV1wQ4y1v7SF/) | [逐节练习](structures/index.html?mode=challenge) | [6 章讲义](structures/index.html?mode=all) | [考前复习](structures/review.html) |
| [离散数学](https://www.bilibili.com/video/BV18R2uB8EUy/) | [逐节练习](discrete/index.html?mode=challenge) | [6 章讲义](discrete/index.html?mode=all) | [考前复习](discrete/review.html) |
| [复变函数与积分变换](https://www.bilibili.com/video/BV13b4y1q7yg/) | [逐节练习](complex/index.html?mode=challenge) | [6 章讲义](complex/index.html?mode=all) | [考前复习](complex/review.html) |
| [理论力学](https://www.bilibili.com/video/BV1U6T7zeEAA/) | [逐节练习](mechanics/index.html?mode=challenge) | [7 章讲义](mechanics/index.html?mode=all) | [考前复习](mechanics/review.html) |
| [数字信号处理](https://www.bilibili.com/video/BV1T7VB6pEgU/) | [逐节练习](dsp/index.html?mode=challenge) | [7 章讲义](dsp/index.html?mode=all) | [考前复习](dsp/review.html) |

每章一个页面，闯关模式按知识点逐节解锁。全部展示模式可以直接跳到任意例题。两者的学习进度分别保存在当前浏览器中。

信号与系统按[速成课](https://www.bilibili.com/video/BV1xFCaYLEpu/)的分集与教学画面整理。时域对应 P1–5，频域对应 P6–9，复频域对应 P10–13，采样与恢复对应 P14–16。练习为课程模拟题。

新课程依据分集目录和抽样画面编写，例题、自测均为模拟题。大学物理按主题合并重复分集，高数的微分方程可按考试范围选学。

闯关模式下，小题答对解锁，大题看完步骤点「我看懂了」直接继续。章末大题和总复习综合题均选做。大题按常见题型编写，未按特定学校试卷校准。新课程在 topics 中设置 guide，原六门通过各自 guides.js 补充带练。

数据结构第 4–6 章、复变函数与积分变换第 4–6 章为补充讲义。五门新课按公开分集与抽样画面整理，模拟题为自主编写。每章含互动演示、六题自测及选做大题。

## 增加课程

交互逻辑及样式见 `shared/`。各门课程的正文、分集、题目和复习数据见各自的 `lessons/`。

1. 在根目录新建独立课程文件夹，放入封面 `cover.svg`、首章 `index.html`、后续各章 `chapter2.html` 等文件，以及 `review.html`。
2. 在 `catalog.js` 的 `courses` 数组增加课程目录名、标题、章数、简称（aliases）、封面底色和简介。每章按六个知识点计算。
3. 按现有章节页引入 shared/search.css、shared/search-index.js 和 shared/search.js。添加学科或修改讲义后，在仓库根目录运行 `node tools/build-search.mjs`，提交更新后的搜索索引。
4. 页面中的换课链接指向 `../index.html`。使用独立的进度键，包含课程、章节和学习模式。发布前检查两种模式、手机显示和章节跳转。

根目录的旧章节和总复习页面用于兼容早期模电分享链接。下载后可解压并打开根目录的 `index.html`。
