---
title: "Copernicus Browser 正式支持简体中文啦！"
description: "欧盟哥白尼计划（Copernicus）在线卫星影像浏览平台 Copernicus Browser 现已正式上线简体中文界面，本文介绍其核心功能与我参与完成全站中文翻译的工作。"
pubDate: 2026-12-18
category: "开源贡献"
tags: ["Copernicus", "遥感", "GIS", "哨兵卫星", "本地化"]
image: /assets/blogs/copernicus-browser-zh/cover.png
---

# Copernicus Browser 正式支持简体中文啦！

分享一个好消息：欧盟哥白尼计划（Copernicus）旗下的在线地球观测平台 **Copernicus Browser 现已正式上线简体中文界面**！我参与完成了 Copernicus Browser 的全部中文翻译工作，非常开心看到新版本正式发布并面向全球用户开放。

对于刚接触遥感、地理信息科学（GIS）或卫星影像分析的同学和研究者来说，现在可以在熟悉的中文界面下更轻松地探索全球卫星数据。

## Copernicus Browser 是什么？

**Copernicus Browser** 是欧盟哥白尼计划（Copernicus Data Space Ecosystem）提供的官方在线地球观测数据浏览工具，访问地址为 [browser.dataspace.copernicus.eu](https://browser.dataspace.copernicus.eu/)。

过去想要查看某一地区的卫星影像，往往需要先下载体积庞大的原始遥感数据包，再配置本地软件进行拼接与渲染；而通过 Copernicus Browser，你可以**直接在浏览器中检索、可视化并分析全球卫星影像**，无需繁琐的前置下载与预处理。

## 它能做什么？

Copernicus Browser 将哥白尼计划的核心地球观测存档整合在同一个交互式界面中，主要支持以下功能：

- **浏览全球卫星影像**：自由缩放和定位全球任意区域，直观观察城市扩展、农田植被、水体变化与地表动态。
- **多星多源数据一站式访问**：完整收录 **Sentinel-1**（合成孔径雷达）、**Sentinel-2**（多光谱光学）、**Sentinel-3**、**Sentinel-5P**、**Sentinel-6** 等哨兵系列卫星数据，以及 Copernicus 贡献任务（光学、SAR 与 DEM）、Copernicus 土地监测服务（CLMS）和 Sentinel-1 / Sentinel-2 全球镶嵌数据。
- **按时间与云量筛选影像**：支持按单日或时间区间筛选影像、设置云量阈值，方便对比同一地区在不同季节或年份之间的变化。
- **多波段组合与可视化探索**：提供真彩色、假彩色、植被指数等多种预设与自定义波段组合方式，快速呈现地表的不同物理特征。
- **下载历史观测影像与瓦片数据**：支持导出哨兵卫星的历史观测影像及瓦片数据，便于后续在 GIS 软件或机器学习流程中开展进一步分析与处理。

## 中文界面翻译与上线效果

在遥感与地球观测领域，界面中涉及大量专业概念与操作项（如数据集级别 `L1C` / `L2A`、云量筛选、时间范围、图层可视化配置、收藏与对比工具、新手引导等）。在本次更新中，我参与完成了 Copernicus Browser 界面的全部简体中文翻译工作，力求在保持遥感术语准确性的同时，让中文交互表达自然顺畅。

![Copernicus Browser 语言菜单中已上线简体中文选项](/assets/blogs/copernicus-browser-zh/language-selector.png)

现在打开网页后，只需点击左上角的语言切换菜单，就能看到 **简体中文** 选项；切换后包括左侧可视化与搜索面板、数据集目录、欢迎引导以及工具栏提示在内都会完整呈现为中文界面。

## 如何快速上手体验？

1. 打开 [Copernicus Browser](https://browser.dataspace.copernicus.eu/)；
2. 点击页面左上角的语言菜单，选择 **简体中文**（显示为 `ZH`）；
3. 放大地图或通过右上角“前往地点”搜索感兴趣的位置，选择 **Sentinel-2 L2A** 等数据集并挑选日期，即可切换不同波段组合进行浏览与下载。

如果你也对遥感、卫星影像或地球观测感兴趣，欢迎亲自试试看！
