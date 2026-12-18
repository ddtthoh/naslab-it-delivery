# NASLAB 官网更新包 · 2026-12-18（Ncore 3.0 修正 ＋ News 新闻页）

> 📌 主要看图：`标注图-官网更新包-20261218.png`。本文是同内容的文字版。对照基准 = 你们现在线上的 www.naslabtec.com。

## 一句话
1. **12-08 的 Ncore 2.0 修正还没上线**：12-18 复查线上仍是旧档 `assets/index-B5yL1B2_.js`，14 个语种依旧显示 Ncore 2.0，`ncore3-hero.*` 服务器上不存在。
2. **这一包 = 12-08 全部修正 ＋ 新的 News 新闻页**。直接装这一包，**不用再装 12-08 那包**。

你们加的 Corporate Information、`/privacy-policy`、About 页 Leadership transition、JSON-LD、favicon 都在源码里，这包照样有。`robots.txt` / `sitemap.xml` 不在包里，不会被覆盖。

## A · Ncore 2.0 → 3.0（14 个语种）
细节见 12-08 标注图（附件）。共 9 项：首页第 3 屏、`/ncore/basic` 顶部与中段图、`/ncore/trading` 顶部、`/ncore/features` 顶部与最底一段、`/ncore/trends` 11 个标签、非英文版两块变回英文、Basic 小卡「Live · v2.0」→「Live」。

## B · 新增 News 新闻页（14 个语种）
- 顶栏新增 **News**（Contact Us 前面；手机在汉堡菜单里）→ `/press-releases`
- 页脚 COMPANY 栏末尾加「Press Releases」
- 顶栏多了 News，所以宽度 1010px 以下改用汉堡菜单（原本 900px），免得登录钮被挤出画面
- 页面：「Published on」跑马灯（28 家媒体名，自动滚动）＋ 13 张新闻卡（新→旧，点卡＝新分页打开媒体原文）
- 网址：英文 `/press-releases`，其他 `/<语种>/press-releases`（zh ja ko th vi id hi ar fa tr de es it）
- 新路由跟其他页一样走 SPA 回落到 `index.html`，不用改服务器设定
- 建议（可选）：`sitemap.xml` 加上 14 个 `/press-releases` 网址

## 部署（两种选一种）
### A. 整包覆盖（建议）
Releases 下载 `v2026.12.18` 的 `naslab-website.zip`（268 个档），解压覆盖站点根目录 → 清一次 CDN 缓存。以后改官网请以交付仓库 `website/` 的源码为底。

### B. 增量
| 动作 | 路径 |
|---|---|
| 覆盖 | `index.html`（⚠️ 一定要换，它指向新的 JS/CSS） |
| 新增 | `assets/index-6Nbhq3gB.js`、`assets/index-Cb-OFU2i.css` |
| 新增 | `img/press/`（14 张） |
| 覆盖 | `font/` 中日韩 12 个档：`zh-display-jianren`、`zh-body-notosanssc`、`ja-display-notoserifjp`、`ja-body-notosansjp`、`ko-display-notoserifkr`、`ko-body-notosanskr`（各 .woff + .woff2） |
| 新增 | `img/ncore3-hero.jpg`、`video/ncore3-hero.mp4`、`video/ncore3-hero-poster.jpg` |
| 覆盖 | `img/ncore-trading.jpg`、`video/ncore-trading.mp4`、`video/ncore-trading-poster.jpg` |
| 覆盖 | `img/ncore-features.jpg`、`video/ncore-features.mp4`、`video/ncore-features-poster.jpg` |
| 覆盖 | `img/ncore-execution-order.jpg`、`video/ncore-execution-order.mp4` |

## 上线后验收
**A**：首页第 3 屏写 Ncore 3.0、圆盘刻 NCORE 3.0；`/ncore/trends` 11 个都是 NCORE 3.0 ADVANTAGE；`/ncore/basic` 小卡写「Live」；`/zh/` 首页第 3 屏是中文；页脚地址和 `/privacy-policy` 仍在。
**B**：顶栏有 News，点进去 13 张卡、最上面是 16 DEC 2026 泰文那张；跑马灯在滚；点卡＝新分页开原文；`/zh/press-releases` 页面是中文；手机汉堡菜单有 News、卡片一排 2 张、不会横向滚动。
