# 期末速成

[打开课程目录](https://tyeah-kaixin.github.io/modian/)

| 课程 | 闯关模式 | 全部展示 | 总复习 |
| --- | --- | --- | --- |
| 模拟电子技术 | [逐节练习](analog/index.html?mode=challenge) | [七章讲义](analog/index.html?mode=all) | [考前复习](analog/review.html) |
| 信号与系统 | [逐节练习](signals/index.html?mode=challenge) | [四章讲义](signals/index.html?mode=all) | [考前复习](signals/review.html) |

每章一个页面，闯关模式按知识点逐节解锁。全部展示模式可以直接跳到任意例题。两者的学习进度分别保存在当前浏览器中。

信号与系统按[速成课](https://www.bilibili.com/video/BV1xFCaYLEpu/)的分集与教学画面整理。时域对应 P1–5，频域对应 P6–9，复频域对应 P10–13，采样与恢复对应 P14–16。练习为课程模拟题。

## 增加课程

1. 在根目录新建独立课程文件夹，放入封面 `cover.svg`、首章 `index.html`、后续各章 `chapter2.html` 等文件，以及 `review.html`。
2. 在 `catalog.js` 的 `courses` 数组增加课程目录名、标题、章数、封面底色和简介。每章按六个知识点计算。
3. 页面中的换课链接指向 `../index.html`。使用独立的进度键，包含课程、章节和学习模式。发布前检查两种模式、手机显示和章节跳转。

根目录的旧章节和总复习页面用于兼容早期模电分享链接。下载后可解压并打开根目录的 `index.html`。
