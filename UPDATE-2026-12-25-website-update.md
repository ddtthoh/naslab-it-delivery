# NASLAB 官网更新 · 2026-12-25（领导层 ＋ 公司信息）

> 📌 主要看图：Release `v2026.12.25.2` 附件的标注图。本文是同内容的文字版。对照基准 = 现在线上的 www.naslabtec.com（12-18 版）。
> 取代同一天稍早的 `v2026.12.25`，只装这一版就好。

## A · About 页领导层（14 个语种，`/about` 和 `/<语种>/about`）
1. 副标换新：「Fabian Vossberg leads Naslab as Chief Executive Officer.」（各语种有翻译）
2. 整段拿掉「Leadership transition」小节（内容已过期，请不要再加回来）
3. Peter Kovac 整张卡拿掉（照片、视频、文字）
4. Fabian：职称改 Chief Executive Officer；拿掉「Takes office January 2027」；引言和介绍换成现任版本
5. 版面：桌面左照片、右文字；手机照旧上下排
6. JSON-LD（Person）：`jobTitle` / `description` 改成 Chief Executive Officer

## B · 公司信息
7. 页脚（每一页、14 个语种）：整个「Corporate Information」栏拿掉（公司名＋注册地址），请不要再加回来
8. `/privacy-policy` 第一段：删掉「, a company incorporated under the laws of the Japan」，其余一字不动

## 部署
1. `git pull` → `cd website` → `npm ci` → `npm run build` → 把 `website/dist/` 全部内容覆盖站点根目录（备用：Release `v2026.12.25.2` 的 `naslab-website.zip`，内容一样）
2. **从服务器删掉 3 个旧档**（覆盖不会自动删）：
   - `/img/about-peter-kovac.jpg`
   - `/video/about-peter-kovac.mp4`
   - `/video/about-peter-kovac-poster.jpg`
3. 清一次 CDN 缓存（包含上面 3 个网址）

只换档的话：换 `index.html`，新增 `assets/index-DvhbvfLm.js`、`assets/index-e4SYggQI.css`，再做第 2、3 步。

## 上线后验收
- `/about` 只有 Fabian 一位，职称 CHIEF EXECUTIVE OFFICER，没有「Leadership transition」、没有「January 2027」
- `/zh/about` 职称是「首席执行官」；其他语种同样只有一位
- 任何一页的页脚都没有「Corporate Information」和地址
- `/privacy-policy` 第一段没有「laws of the Japan」
- 上面 3 个旧网址打不开原来的照片和视频
- News 页、Ncore 3.0 都跟现在一样
