---
id: "14"
slug: "gameboy-anatomy"
title: "Game Boy DMG-01 解剖图鉴 · 经典灰 × 透明壳"
subtitle: "纯代码等轴测 3D 矢量拆解图鉴 · 1989 经典灰与 1995 透明壳双版本 · 93 部件 / 24 组件交互爆炸视图与 14 秒短片"
date: "2026-11-28"
tags:
  - "等轴测3D"
  - "硬件解剖"
  - "SVG/Canvas"
  - "程序化几何"
  - "Game Boy"
  - "交互图鉴"
summary: "以工业制图蓝图风纯代码建模的 Game Boy DMG-01 双版本交互解剖图鉴（93 个独立零件 / 24 组装配组件）：涵盖 1989 经典灰与 1995 Play It Loud 水晶透明壳双形态、点阵绿屏、双层主板、四节五号电池仓与卡带弹出机构，支持站内实时拖拽拆解与 14 秒变形短片下载。"
featured: true
repo: "https://github.com/N0tANTi/gameboy-anatomy"
demo: "https://n0tanti.github.io/gameboy-anatomy/"
demoTag: "ISOMETRIC 3D ANATOMY · 93-PART CLEAR TEARDOWN"
demoControls: "拖拽画面 360° 旋转 DMG-01 机身 · 拖动滑块逐层展开 93 个内部零件（液晶屏/双层 PCB/硅胶导电垫/4×AA 电池/卡带）· 自由切换经典灰与水晶透明壳版本"
runCommand: "git clone https://github.com/N0tANTi/gameboy-anatomy.git && cd gameboy-anatomy && npm install && npm run figure"
downloads:
  - "14 秒经典灰→透明壳双版本拆解短片 MP4 (15.0MB)|https://github.com/N0tANTi/gameboy-anatomy/releases/download/v1.0.0/gameboy-dual-reveal.mp4"
  - "GitHub Release v1.0.0|https://github.com/N0tANTi/gameboy-anatomy/releases/tag/v1.0.0"
preview: "./previews/gameboy-anatomy-cover.jpg"
license: "MIT License"
palette:
  - "#E8E3D5"
  - "#9BBC0F"
  - "#A62666"
  - "#2B4464"
sourceMap:
  - "Interactive Figure|单文件自包含 93 部件双版本交互式解剖图鉴网页|index.html, object/figure-light.html, object/live.js"
  - "93-Part Geometry|DMG-01 外壳、点阵 LCD、主/副双层 PCB、十字键/A-B 键、4×AA 电池与卡带建模|object/geometry.mjs, object/scene.mjs, object/build.mjs"
  - "Dual-Variant Film|14 秒经典灰→透明壳 360° 旋转变形短片、合成配乐与渲染脚本|motion/timeline.mjs, motion/build.mjs, motion/make-bgm.mjs, motion/render.mjs, motion/encode.mjs"
  - "Isometric 3D Kit|等轴测投影、旋成体与排线几何生成、深度排序与穿插审计引擎|kit/iso-kit.mjs, kit/turn.mjs, kit/turn-build.mjs, kit/lathe.mjs, kit/tube.mjs, kit/audit.mjs"
---

《Game Boy DMG-01 解剖图鉴》通过纯代码等轴测 3D 矢量管线，致敬并高精度复原了 1989 年初代掌机传奇 **Game Boy DMG-01**（经典灰）与 1995 年 **Clear Edition（水晶透明壳）** 两款标志性版本。

整机共拆解为 **93 个独立零件、24 组装配组件**：从正面点阵绿屏与品红 A/B 键、内部叠放的两块绿色 PCB 主板与铜色金属屏蔽罩，到背面可弹出的 Game Pak 卡带与 4 节五号电池仓全部纤毫毕现。在水晶透明壳模式下，即使合拢机身也能直接透视内部电路板与电池布局；在站内交互页中可随时拉动滑块完成全机 93 部件分层爆炸展示。
