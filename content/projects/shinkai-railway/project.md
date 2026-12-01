---
id: "16"
slug: "shinkai-railway"
title: "海风丘 · 新海诚海滨电车纸艺微缩"
subtitle: "Three.js 立体折纸微缩场景（Umikaze-ga-oka）· 正午/黄昏/逢魔/蓝调四阶段光影 · 原创毛毡钢琴与竖琴配乐"
date: "2026-11-29"
tags:
  - "Three.js"
  - "纸艺微缩"
  - "新海诚光影"
  - "WebAudio"
  - "程序化动画"
  - "定格短片"
summary: "以镰仓/江之岛海滨铁道为灵感打造的纯代码 Three.js 立体折纸微缩场景与 20 秒定格短片：从平面纸张波浪式折起海滨斜坡、平交道、江之电双节列车、无人车站、朱红鸟居与积雨云墙，历经夏日正午、金色黄昏、逢魔时刻直至蓝调夜景亮灯。"
featured: true
repo: "https://github.com/N0tANTi/shinkai-railway"
demo: "https://n0tanti.github.io/shinkai-railway/"
demoTag: "THREE.JS PAPERCRAFT · SHINKAI COASTAL RAILWAY"
demoControls: "点击画面开启原创毛毡钢琴与竖琴 Web Audio 配乐 · 20 秒连续单镜运镜展示立体折纸展开、江之电过道口与四阶段新海诚光影演进"
runCommand: "git clone https://github.com/N0tANTi/shinkai-railway.git && cd shinkai-railway && python -m http.server 8000"
downloads:
  - "20 秒 1080×1920 30fps 定格成片 MP4 (44.9MB)|https://github.com/N0tANTi/shinkai-railway/releases/download/v1.0.0/shinkai-coastal-railway-v2.mp4"
  - "GitHub Release v1.0.0|https://github.com/N0tANTi/shinkai-railway/releases/tag/v1.0.0"
preview: "./previews/shinkai-railway-cover.jpg"
license: "MIT License (Papercraft Kit)"
palette:
  - "#2F7DB5"
  - "#3A7A5C"
  - "#E8A2B2"
  - "#FFC864"
sourceMap:
  - "Scene & Camera|20 秒四阶段新海诚光影演进、连续运镜与立体折纸展开编排|scene.js, index.html"
  - "Papercraft Models|平交道、江之电双节列车、无人海滨车站、朱红鸟居、灯塔与主角纸偶|pieces.js"
  - "Original Score|D 大调/B 小调 96 BPM 毛毡钢琴、竖琴与暮色铃音原创 20 秒乐谱|score.js"
  - "Papercraft Engine|立体纸艺 2D/3D 折纸几何、运动连续性、生态粒子与 Web Audio 合成引擎|harness.js, papercraft/lib/paperkit-2d.js, papercraft/lib/paperkit-3d.js, papercraft/lib/paper-life.js, papercraft/lib/paper-motion.js, papercraft/lib/paper-music.js, papercraft/lib/paper-sound.js"
---

《海风丘（Umikaze-ga-oka）》是一部基于开源纸艺引擎 [papercraft](https://github.com/xikhar/papercraft)（MIT）纯代码打造的 **新海诚风格日本海滨电车立体折纸微缩场景**，同时支持浏览器实时播放与 1080×1920 高清竖屏定格成片下载。

作品采用冷白哑光卡纸材质与手绘墨线，开场由平面纸图沿波浪曲线逐层立起：穿着校服的主角纸偶走下海滨斜坡，在红灯闪烁的铁道平交道前驻足等待双节江之电列车掠过，随后走向俯瞰太平洋的无人海滨车站。20 秒连续单镜横跨 **夏日正午 → 金色黄昏 → 逢魔时刻 → 蓝调夜景** 四重光影，伴随纯代码合成的毛毡钢琴、竖琴与暮色铃音原声配乐。
