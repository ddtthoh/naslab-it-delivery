/**
 * /press-releases —— 2026-12-08 新增(sss 批准 workplan「All recommended」;只在本机预览)。
 *
 * 版式(2026-12-08 夜 sss:「有点太大个了,我比较希望小一点,一排有 5-10 个那种,
 * 然后一面可以看到好几排」;「published on … 让他们在 loop 的 effect」):
 *   页头(kicker / 标题 / 副标,跟导航对齐)
 *   → 加宽区(比正文栏宽,最宽 1328px):
 *       「Published on」媒体名跑马灯(无缝循环,滑鼠移上 / 键盘聚焦时暂停)
 *       → 小卡网格:桌面一排 5 张(2026-12-08 sss:「电脑5个」),平板 3–4 张,手机 2 张(sss:「一排 2 张」)。
 * 小卡 = 16:9 缩图 + 媒体名 + 标题(最多 3 行)+ 日期 / 语言(非英文才标)/ ↗。
 * 整张卡是一个外链,新分页打开原文。不写摘要(避免新写事实)。
 *
 * 文字全在代码里(可编辑母版铁律):界面字(含「Published on」)在 en.ts 的 PRESS_PAGE,
 * 13 语种在 locales/*.json(2026-12-09 sss 批准);新闻条目与跑马灯媒体在 press-releases.ts。
 */

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { PRESS_PAGE } from "../content/frozen";
import { LANG } from "../content/i18n";
import {
  PRESS_ITEMS,
  PRESS_TICKER,
  orderTickerOutlets,
  type PressItem,
  type PressTickerOutlet,
} from "../content/press-releases";
import { Block, PageHead } from "../components/ui";
import "../styles/press.css";

/**
 * 日期用哪个 Intl 语种码。波斯文默认伊朗历(۱۶ آذر ۱۴۰۵)、泰文默认佛历(2569),
 * 但全站其余地方都写 2026 —— 2026-12-09 sss 批准这两种改西历 + 阿拉伯数字。其余语种照默认。
 */
const DATE_LOCALE: Partial<Record<string, string>> = {
  en: "en-GB",
  fa: "fa-u-ca-gregory-nu-latn",
  th: "th-u-ca-gregory-nu-latn",
};

/** 日期按当前语种格式化(英文 → 26 Nov 2026);语种不认得就退回英文。 */
function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  const opts: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  };
  try {
    return new Intl.DateTimeFormat(DATE_LOCALE[LANG] ?? LANG, opts).format(d);
  } catch {
    return new Intl.DateTimeFormat("en-GB", opts).format(d);
  }
}

/** 新 → 旧;同一天先放英文标题那条,再看 order。 */
function sortNewestFirst(items: PressItem[]): PressItem[] {
  return [...items].sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      Number(b.lang === "en") - Number(a.lang === "en") ||
      (a.order ?? 0) - (b.order ?? 0),
  );
}

/**
 * 媒体名(卡片上那一行小字)用哪个 lang。名字是拉丁字母写的(Sohu、The National Law Review…)
 * 就标 en —— 否则在土耳其文页面会套土耳其大写规则,i 变成带点的 İ(「THE NATİONAL」)。
 * 以后若有用原文书写的媒体名(例:搜狐),就跟着文章语言走。2026-12-09 sss 批准。
 */
function outletLang(item: PressItem): string {
  return /^[\x00-\x7F]*$/.test(item.outlet) ? "en" : item.lang;
}

/**
 * 小卡。标题最多 3 行,完整标题放在 title 属性(滑鼠停留可看全)。
 * 标题与媒体名加 dir="auto":在阿拉伯文 / 波斯文页面,英文、韩文、中文标题仍由左到右排,
 * 截断的「…」落在右边(不加时会跟着页面变成右到左,「…」跑到左边)。2026-12-09 sss 批准。
 */
function PressCard({ item }: { item: PressItem }) {
  const P = PRESS_PAGE;
  return (
    <a
      className="press-card"
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      title={item.title}
    >
      <div className="press-card__media">
        <img
          className="press-card__img"
          src={item.cover}
          alt=""
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="press-card__text">
        <p className="press-card__outlet" lang={outletLang(item)} dir="auto">
          {item.outlet}
        </p>
        <h2 className="press-card__title" lang={item.lang} dir="auto">
          {item.title}
        </h2>
        <div className="press-card__foot">
          <time className="press-card__date" dateTime={item.date}>
            {formatDate(item.date)}
          </time>
          {item.lang !== "en" ? (
            <span className="press-card__lang">{P.languages[item.lang]}</span>
          ) : null}
          <span className="press-card__arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>
    </a>
  );
}

/** 中日韩字(含夹在中间的空格)一段一段包起来,只缩放这些字;夹在名字里的拉丁字母保持 Cormorant 原大小。 */
const CJK_RUN =
  /[\u1100-\u11ff\u2e80-\u303f\u3040-\u30ff\u3130-\u318f\u3400-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]+(?:\s+[\u1100-\u11ff\u2e80-\u303f\u3040-\u30ff\u3130-\u318f\u3400-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]+)*/g;

function outletLabel(name: string) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of name.matchAll(CJK_RUN)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(name.slice(last, at));
    parts.push(
      <span className="press-ticker__cjk" key={at}>
        {m[0]}
      </span>,
    );
    last = at + m[0].length;
  }
  if (last < name.length) parts.push(name.slice(last));
  return parts.length ? parts : name;
}

/**
 * 「Published on」跑马灯。
 * 做法:同一串媒体名复制 2k 份排成一条,整条往左移 50%(= k 份)再接回起点 → 无缝。
 * k 由实际宽度算(一份不够铺满可视区就多放几份),所以媒体清单换成 20 家也不用改这里。
 * 第一份是「真的」(可点、可 Tab、读屏会读);其余复制品 aria-hidden、不能 Tab。
 * 速度:一份清单走完约 40–60 秒;滑鼠移上或键盘聚焦时暂停;
 * 系统开了「减少动态效果」就不跑、直接换行排好(见 press.css)。
 * 名字照媒体原文写(搜狐、한국경제…),标 lang → press.css 给中日韩配衬线系统字当后备。
 * 顺序由 orderTickerOutlets() 决定:外语均匀打散、同语言不相邻(含接回开头处)。
 */
function PublishedOnTicker({ outlets }: { outlets: PressTickerOutlet[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [reps, setReps] = useState(1);
  const [cycle, setCycle] = useState(45);

  useLayoutEffect(() => {
    const vp = viewportRef.current;
    const list = listRef.current;
    if (!vp || !list) return;
    const measure = () => {
      const lw = list.getBoundingClientRect().width;
      const vw = vp.getBoundingClientRect().width;
      if (!lw || !vw) return;
      setReps(Math.max(1, Math.ceil(vw / lw)));
      setCycle(Math.min(60, Math.max(40, lw / 45)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    ro.observe(list);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [outlets]);

  const copies = reps * 2;
  const trackStyle = { "--ticker-dur": `${(cycle * reps).toFixed(2)}s` } as CSSProperties;

  return (
    <div className="press-ticker">
      <p className="press-ticker__label">{PRESS_PAGE.publishedOn}</p>
      <div className="press-ticker__viewport" ref={viewportRef}>
        <div className="press-ticker__track" style={trackStyle}>
          {Array.from({ length: copies }, (_, i) => (
            <ul
              key={i}
              ref={i === 0 ? listRef : undefined}
              className={`press-ticker__list${i > 0 ? " is-dup" : ""}`}
              aria-hidden={i > 0 ? true : undefined}
            >
              {outlets.map((o) => {
                const lang = o.lang ?? "en";
                const hint = o.name_en && o.name_en !== o.name ? o.name_en : undefined;
                return (
                  <li className="press-ticker__item" key={o.name}>
                    <a
                      className="press-ticker__name"
                      href={o.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      lang={lang}
                      title={hint}
                      tabIndex={i > 0 ? -1 : undefined}
                    >
                      {outletLabel(o.name)}
                    </a>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 跑马灯最终顺序(外语均匀打散),资料不变就只算一次 */
const TICKER_ORDERED = orderTickerOutlets(PRESS_TICKER);

export default function PressReleases() {
  const P = PRESS_PAGE;
  const items = sortNewestFirst(PRESS_ITEMS);

  return (
    <Block>
      <PageHead kicker={P.kicker} title={P.title} body={P.subtitle} />
      <div className="press-wide">
        <PublishedOnTicker outlets={TICKER_ORDERED} />
        <div className="press-grid">
          {items.map((item) => (
            <PressCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </Block>
  );
}
