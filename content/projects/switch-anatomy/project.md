---
id: "15"
slug: "switch-anatomy"
title: "Nintendo Switch 三代演进解剖 · 3-Gen Anatomy"
subtitle: "纯代码等轴测 3D 矢量拆解图鉴 · Switch (2017) → OLED (2021) → Switch 2 (2025) · 71 部件交互爆炸视图与 16 秒演进短片"
date: "2026-11-29"
tags:
  - "等轴测3D"
  - "硬件解剖"
  - "SVG/Canvas"
  - "程序化几何"
  - "Nintendo Switch"
  - "交互图鉴"
summary: "纯代码程序化构建的 Nintendo Switch 三代主机演进交互式解剖图鉴与 16 秒演进短片：完整建模 2017 初代红蓝、2021 白色 OLED 与 2025 曜石黑磁吸 Switch 2 共 71 个内部精密部件，支持站内实时拖拽旋转、三代形态切换与爆炸拆解滑块。"
featured: true
repo: "https://github.com/N0tANTi/switch-anatomy"
demo: "https://n0tanti.github.io/switch-anatomy/"
demoTag: "ISOMETRIC 3D ANATOMY · 71-PART TEARDOWN"
demoControls: "拖拽画面自由旋转三维视角 · 拖动滑块平滑展开/合拢 71 个内部硬件部件 · 支持切换三代机身形态与 Joy-Con/支架/卡带互动"
runCommand: "git clone https://github.com/N0tANTi/switch-anatomy.git && cd switch-anatomy && npm install && npm run figure"
downloads:
  - "16 秒三代演进有声短片 MP4 (10.7MB)|https://github.com/N0tANTi/switch-anatomy/releases/download/v1.0.0/switch-evolution-reveal.mp4"
  - "GitHub Release v1.0.0|https://github.com/N0tANTi/switch-anatomy/releases/tag/v1.0.0"
preview: "./previews/switch-anatomy-cover.jpg"
license: "MIT License"
palette:
  - "#1E2229"
  - "#00C3E3"
  - "#FF4554"
  - "#F3EFE6"
sourceMap:
  - "Interactive Figure|单文件自包含 71 部件交互式解剖图鉴网页|index.html, object/figure-light.html, object/live.js"
  - "Procedural CAD|Switch / OLED / Switch 2 三代机身、磁吸 Joy-Con、散热管、主板与电池 71 部件纯代码建模|object/geometry.mjs, object/scene.mjs, object/build.mjs"
  - "Evolution Film|16 秒三幕演进时间轴（扫描线变形 + 360° 磁吸旋转变形）、合成 BGM 与渲染封包|motion/timeline.mjs, motion/build.mjs, motion/make-bgm.mjs, motion/render.mjs, motion/encode.mjs"
  - "Isometric 3D Kit|等轴测投影、车削/管状实体生成、实时旋转排序与遮挡审计内核|kit/iso-kit.mjs, kit/turn.mjs, kit/turn-build.mjs, kit/lathe.mjs, kit/tube.mjs, kit/audit.mjs"
---

《Nintendo Switch 三代演进解剖（3-Gen Anatomy）》是一份以 **工业制图蓝图美学** 与 **纯代码等轴测 3D 矢量引擎** 打造的交互式硬件解剖作品。

全机 71 个精密零件（液晶/OLED 面板、导热铜管与涡轮风扇、Tegra 主板、锂电池、宽幅金属支架、游戏卡带以及三代 Joy-Con 滑轨/磁吸结构）全部由 `object/geometry.mjs` 用代码参数化生成并经过严格几何遮挡审计。站内可直接拖拽旋转、拉动爆炸滑块逐层透视内部结构，亦可下载观看 16 秒三代连贯变形短片（`2017 Switch → 2021 OLED → 2025 Switch 2`）。
