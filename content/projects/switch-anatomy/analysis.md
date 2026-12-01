---
title: "Switch 三代解剖架构拆解：纯代码 71 部件等轴测引擎与三幕形态演进时间轴"
summary: "解析 switch-anatomy 如何利用零外部贴图的等轴测 3D 矢量管线建模 71 个内部精密部件、自动校验多视角遮挡，并将同一份几何资产同时编译为单文件交互图鉴与 16 秒变形短片。"
readingMinutes: 5
---

## 一、 一源双出：交互图鉴 × 演进短片

项目将底层几何定义与呈现层彻底解耦：

1. **纯代码参数化硬件建模（`object/geometry.mjs`）**：使用 `kit/iso-kit.mjs`、`kit/lathe.mjs`（车削旋成体）与 `kit/tube.mjs`（管道/排线）定义全部 **71 个部件** 及其爆炸展开行程与延迟曲线（`explodeValues`）；
2. **自包含单文件交互图鉴（`index.html` / `object/figure-light.html`）**：通过 `object/build.mjs` 将旋转索引与轻量渲染运行时直接内联成单个约 500 KB 的静态 HTML，可在任意浏览器离线零依赖拖动旋转与拆解；
3. **16 秒三代演进有声短片（`motion/timeline.mjs`）**：复用同一套模型，通过关键帧插值与无头浏览器渲染导出带原创合成 BGM（`motion/make-bgm.mjs`）的 `switch-evolution-reveal.mp4`。

---

## 二、 16 秒三幕演进编排

| 幕次 | 时间段 | 演进与镜头重点 |
| --- | --- | --- |
| **Act 1 · 初代 Switch (2017)** | `0.0s – 3.8s` | 经典红蓝 Joy-Con 翻滚入场、滑轨卡扣声效与 `WILD LANDS` 屏幕特写 |
| **Morph 1 · 扫描线切换** | `3.8s – 4.7s` | 横向扫描线划过，机身无缝过渡为白色 7.0 英寸 **Switch OLED (2021)** |
| **Act 2 · Switch OLED** | `4.7s – 7.2s` | `TURBO KART` 画面与背部宽幅金属支架展开展示 |
| **Morph 2 · 360° 磁吸旋转变形** | `7.2s – 8.3s` | 360° 疾速旋转演进为曜石黑 + 青/珊瑚磁吸导轨 **Switch 2 (2025)** |
| **Act 3 · 71 部件全拆解** | `8.3s – 16.0s` | 磁吸 Joy-Con 分离、游戏卡带弹出、71 部件分层爆炸展开与回弹合拢定格 |

---

## 三、 严格几何审计机制（`kit/audit.mjs`）

为了让等轴测技术插画在任意旋转角度下都没有破面与穿插，`npm run check` 会自动在 5 个代表视角下运行 `scan-apart.mjs`，验证每一层零件在合拢与爆炸行程中的排序与边界一致性。
