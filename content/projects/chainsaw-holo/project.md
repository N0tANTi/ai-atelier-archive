---
id: "17"
slug: "chainsaw-holo"
title: "电锯人全息闪卡 · CSM HOLO"
subtitle: "WebGL2 + CSS 3D + Web Audio 电锯人全息收藏闪卡与波奇塔锡纸拆包 · 拉环点火锯包 · 4 种实时全息工艺"
date: "2026-11-30"
tags:
  - "WebGL2"
  - "GLSL着色器"
  - "CSS 3D"
  - "WebAudio"
  - "全息闪卡"
  - "物理交互"
summary: "零第三方前端依赖的电锯人全息收藏闪卡与波奇塔 3D 锡纸拆包体验：拉动波奇塔尾巴三角拉环触发棘轮蓄力与二冲程电锯轰鸣，炽热锯头沿封口自左向右锯飞铝箔并爆闪出卡；内置 8 张 Series 01 闪卡、智能 4 通道材质图、4 种可切换全息工艺与 3D 工艺拆解视图。"
featured: true
repo: "https://github.com/N0tANTi/chainsaw-holo"
demo: "https://n0tanti.github.io/chainsaw-holo/"
demoTag: "WEBGL2 + CSS 3D · HOLOGRAPHIC COLLECTOR PACK"
demoControls: "拽动波奇塔右侧三角拉环蓄力点火锯开铝箔（或直接拖拽顶部撕口慢撕）· 每包抽 5 张保底 UR/SP · 点击任意卡牌进入 WebGL2 单卡鉴赏并切换碎钻/丝绸/激光/拉丝工艺与 3D 拆解"
runCommand: "git clone https://github.com/N0tANTi/chainsaw-holo.git && cd chainsaw-holo && npm start"
preview: "./previews/chainsaw-holo-cover.jpg"
license: "Open Source Fan Tech Demo"
palette:
  - "#FF6A1A"
  - "#C81E32"
  - "#F6F1E7"
  - "#1B2436"
sourceMap:
  - "App Entry & Styles|主界面、明亮摄影棚视觉、6 色卡包皮肤与极简 UI|index.html, src/main.js, src/styles.css"
  - "Foil Pack & Physics|240Hz 子步进弹簧物理、波奇塔拉环锯包、96 段锯齿撕线与 12 片卷曲银箔|src/pack.js, src/pochita.js"
  - "WebGL2 Holo Engine|4 通道材质贴图着色器（景深视差/箔区/烫金/线稿微浮雕）、4 种全息工艺与流麻微闪夹层|src/holo.js, src/cards.js"
  - "Synth Audio|纯 Web Audio 实时合成拉绳棘轮、二冲程电锯轰鸣、撕箔声与 UR/SP 抽卡和弦|src/audio.js"
  - "Assets & Tools|8 张 Series 01 原画与 4 通道材质图及 1080p60 演示录制脚本|assets/, scripts/"
---

《电锯人全息闪卡（CSM HOLO）》是一套 **零第三方前端依赖** 的浏览器端 3D 锡纸拆包与实时全息闪卡引擎，完全基于原生 **WebGL2 GLSL + CSS 3D + SVG + Canvas 2D + Web Audio API** 构建。

除了经典手撕顶部铝箔外，作品将原作经典设定融入拆包交互——**拽动波奇塔右侧三角拉环** 触发机械棘轮声与火星蓄力，松手后二冲程电锯引擎轰鸣启动，炽热锯头沿封口高速锯飞铝箔并伴随十字光刃爆闪出 5 张闪卡（每包保底 UR/SP）。每张卡均可点击进入单卡鉴赏，自由切换「碎钻 / 丝绸 / 激光 / 拉丝」四种全息工艺与 10 层物理厚边 3D 工艺拆解。
