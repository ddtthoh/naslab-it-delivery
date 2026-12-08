# NASLAB 官网 · Ncore 2.0 残留修正（14 个语种全部受影响 · 2026-12-08）

> 📌 **主要看这张图**：Release `v2026.12.08` 的附件 **`naslab-ncore3-restore-20261208@2x.png`** —— 8 处位置（＋顺带 1 处）、现在 vs 应该、要改的档、怎么部署、怎么验收，全在图里。本文只是同内容的文字版。
> **对照基准 = 你们现在线上的 www.naslabtec.com。**

## 一句话

线上**全部 14 个语种**都有 7 个地方退回了旧的 **Ncore 2.0**（4 处文字 + 4 组刻着 NCORE 2.0 的图片／影片），Ncore 3.0 主视觉的 3 个档在服务器上不存在。**非英文版另外有 2 块内容变回了英文**（第 8 项）。另外顺带修了 1 处我们自己 8 月漏改的小字（第 9 项）。看起来是这次加公司地址和隐私政策页时，用到了 2026-08-10 以前的旧档。

你们这次新加的 **Corporate Information**（页脚注册地址）、**/privacy-policy**、About 页 **Leadership transition**、**JSON-LD**、**favicon** —— 我们已逐字搬进源码，修正包里都有，覆盖后不会消失。`robots.txt` / `sitemap.xml` 不在包里，不会被覆盖。

## 8 处（1–7 以英文版为例，其他 13 个语种同一位置同样有问题）

| # | 位置 | 现在（错） | 应该是 |
|---|---|---|---|
| 1 | 首页第 3 屏 `/` | 小标题／大标题写 Ncore 2.0；主视觉 `ncore-basic-hero.jpg` + `ncore2-hero.mp4`（刻 NCORE 2.0） | Ncore 3.0；主视觉 `ncore3-hero.jpg` + `ncore3-hero.mp4` + `ncore3-hero-poster.jpg`（刻 NCORE 3.0）；区块 id `#ncore-3` |
| 2 | `/ncore/basic` 顶部主视觉 | 同上旧 2.0 主视觉 | 同上 3.0 主视觉 |
| 3 | `/ncore/basic` 中段图 | `ncore-execution-order` 旧档（刻 NCORE 2.0） | 新档（只刻 NCORE），同名覆盖 |
| 4 | `/ncore/trading` 顶部图 | `ncore-trading` 旧档（刻 NCORE 2.0） | 新档（只刻 NCORE），同名覆盖 |
| 5 | `/ncore/features` 顶部 | 小标题 Ncore 2.0；`ncore-features` 旧档 | 小标题 Ncore 3.0；新档，同名覆盖 |
| 6 | `/ncore/features` 最底下 | 多一段「By incorporating these powerful features, Ncore 2.0 provides…」 | 整段删除（3.0 版已拿掉） |
| 7 | `/ncore/trends` 每条标签 ×11 | NCORE 2.0 ADVANTAGE | NCORE 3.0 ADVANTAGE |
| 8 | **只有非英文版**：首页第 3 屏、`/ncore/basic` 两张数据小卡（MEMPOOL STREAM／TRADING LOGIC） | 显示英文（首页那块还写 Ncore 2.0），13 个语种全部这样 | 显示各语种翻译（例：中文「MEMPOOL 实时流／交易逻辑」，首页写 Ncore 3.0） |
| 9 | `/ncore/basic` TRADING LOGIC 小卡右上角（**顺带，我们 8 月漏改的**） | Live · v2.0（14 个语种） | Live（各语种翻译：实时、En vivo、Canlı…） |

## 部署：两种选一种

### A. 整包覆盖（建议，跟上次同样流程）
到 Releases 下载 `v2026.12.08` 的 `naslab-website.zip`，解压覆盖站点根目录 → 完成。SPA 回落配置沿用原来的。
源码已同步到交付仓库 `website/`（含你们这次的新增），**以后请从这份改**，避免再退回 2.0。

### B. 增量覆盖（赶时间用）
| 动作 | 路径 |
|---|---|
| 覆盖 | `index.html` |
| 新增 | `assets/index-DYfC6g4f.js`（CSS 不变，与你们线上同一个档） |
| 新增 | `img/ncore3-hero.jpg`、`video/ncore3-hero.mp4`、`video/ncore3-hero-poster.jpg` |
| 覆盖 | `img/ncore-trading.jpg`、`video/ncore-trading.mp4`、`video/ncore-trading-poster.jpg` |
| 覆盖 | `img/ncore-features.jpg`、`video/ncore-features.mp4`、`video/ncore-features-poster.jpg` |
| 覆盖 | `img/ncore-execution-order.jpg`、`video/ncore-execution-order.mp4` |

⚠️ `index.html` 必须一起换（它指向新的 JS 档名）。图片是同名覆盖，换完清一次 CDN 缓存。

## 上线后 30 秒验收
1. 首页第 3 屏写 **Ncore 3.0**，主视觉是刻 NCORE 3.0 的圆盘
2. `/ncore/features` 顶部小标题 Ncore 3.0、齿轮只刻 NCORE、最底下没有「By incorporating…」那段
3. `/ncore/trends` 11 个标签都是 NCORE 3.0 ADVANTAGE
4. 页脚 Corporate Information 和 `/privacy-policy` 仍在
5. 中文版 `/zh/` 首页第 3 屏是中文、写 Ncore 3.0；`/zh/ncore/basic` 两张数据小卡是中文

## 我们这边已做的自检
`tsc -b` + `vite build` 零报错 ｜ 14 个语种 × 5 个 Ncore 页逐页渲染比对 ｜ 8 个图片／影片已确认是 3.0 版（与 2.0 旧档不同）｜ 第 9 项 14 个语种逐页确认只显示「Live」（或各语种翻译）｜ zip 档案清单与 `v2026.11.12` 相同，只差 JS／CSS 档名 + 新增 `img/naslab-fav.png` ｜ 交付仓库 `website/` 源码 = 这次 zip 的源码
