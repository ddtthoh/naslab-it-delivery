/**
 * /press-releases 的新闻条目 —— 2026-12-08 建(sss 批准 workplan「All recommended」)。
 *
 * - title 一律照媒体原文,一个字都不改、不翻译(不属于冻结文案,也不进语种字典)。
 * - 每条只留一个「最权威」链接,选法与备选链接见
 *   website-redesign/press-release-tab/WORKPLAN-20261208.md。
 * - date 用「链接页面上显示的日期」(ISO),页面按当前语种自动格式化。
 * - cover 放 public/img/press/,16:9。新做封面的规格见
 *   ~/.claude/skills/naslab-brand/references/news-card-covers.md。
 * - 列表顺序无所谓,页面按日期新→旧排,同日按 order 小的在前。
 *
 * 2026-12-08 sss 定版式 C(最新一条做横幅大卡 + Published on 媒体条)并补齐卡片。
 * 2026-12-08 晚 sss 改口:Fabian 任命那条放 Yahoo 版(#5)——「我们只是写任命,也没有说马上上任」。
 *   搜狐中文版(#6)是同一件事,一事一卡,不放。
 * 封面一律用我们自己 Higgsfield 做过、官网已在用的图(sss:「有合适的就用原本网站已经有的,不要浪费 credit」),
 *   不用真人照片,同一页不重复。来源逐张写在下面每条的注释里。
 * 2026-12-08 深夜 sss 定规则:「我的第一个excel不是有5个新闻了吗?第二个excel不是有三个了吗??……
 *   第二个excel不同标题内容一样也没关系只要标题不一样就上」→ 两份 Excel 里标题不同的新闻各上一张卡,
 *   内容一样也上。补 #6 搜狐、#10 Ncore X 7/31、#11 programminginsider;再补 #12 第二篇 7/28 Ncore X(sss:「也上」)。共 12 张。
 *   2026-12-09 sss 定「拿掉」#11 programminginsider:全网只有这 1 个网址、原文留着 [Date] 占位符,
 *   且与 #4 MarketersMedia(Ncore 3.0 上线)同一件事。卡片与跑马灯条目一并移除 → 11 张卡、23 家媒体。
 * placeholder: true = 临时封面(目前没有)。
 */

export type PressLang = "en" | "zh" | "ko" | "th";

export type PressItem = {
  /** workplan 编号,方便对照 */
  id: string;
  title: string;
  outlet: string;
  url: string;
  date: string;
  lang: PressLang;
  cover: string;
  /** 同日排序用,小的在前(同日先排英文标题,再看 order) */
  order?: number;
  /** 临时封面:借官网现有配图,等 sss 批 credit 后换成新做的封面 */
  placeholder?: boolean;
};

export const PRESS_ITEMS: PressItem[] = [
  {
    id: "13",
    // 2026-12-18 sss 批「先出补卡方案」→ A。Excel 2026-12 报告 06 表(泰文 AUM 稿)。
    // 标题照 EIN 原稿 h1,去掉开头不可见的软连字符 U+00AD。泰国本地站会先弹机器人验证页,所以链 EIN 原稿。
    title: "NASLAB มีมูลค่าสินทรัพย์ภายใต้การบริหาร (AUM) ทะลุ 20 ล้านดอลลาร์สหรัฐ",
    outlet: "EIN Presswire",
    url: "https://www.einpresswire.com/article/962853582/naslab-aum-20",
    date: "2026-12-16",
    lang: "th",
    // 借官网 strategy-success.jpg(山顶插 NASLAB 旗):里程碑
    cover: "/img/press/13-thailand-aum.jpg",
  },
  {
    id: "14",
    // Excel 2026-12 报告 07 表。同一篇另发搜狐手机版、CSDN 博客,一事一卡只放东方财富。
    title: "NASLAB杭州技术研讨会成功举办，约400名与会者共话数字化技术创新",
    outlet: "东方财富",
    url: "https://caifuhao.eastmoney.com/news/20261214172420451862240",
    date: "2026-12-14",
    lang: "zh",
    // 借官网 strategy-intelligence.jpg(玻璃罩金色大脑):智能计算/技术研讨
    cover: "/img/press/14-hangzhou-seminar.jpg",
  },
  {
    id: "08",
    title:
      "Naslab Celebrates Its Community at Ncore Seminars in China, Germany and South Korea",
    outlet: "openPR",
    url: "https://www.openpr.com/news/4708975/naslab-celebrates-its-community-at-ncore-seminars-in-china",
    date: "2026-12-07",
    lang: "en",
    // 借官网首页地球主视觉海报(_masters/earth-spin-poster-24fps-replaced-20260724.jpg):全球社群网络
    cover: "/img/press/08-seminars-global.jpg",
  },
  {
    id: "09",
    title: "나스랩, 운용자산 2,230만 달러 달성…한국 Ncore 커뮤니티에 주목",
    outlet: "The National Law Review",
    url: "https://natlawreview.com/press-releases/naseulaeb-unyongjasan-2230man-dalleo-dalseonghangug-ncore-keomyunitie-jumog",
    date: "2026-12-07",
    lang: "ko",
    // 借官网 strategy-growth.jpg(金币上的金树):资产规模增长
    cover: "/img/press/09-korea-aum.jpg",
  },
  {
    id: "07",
    title:
      "Amid Crypto Selloff, NASLAB Tops $20 Million AUM as Ncore Trade Executions Rise Nearly 13-Fold",
    outlet: "openPR",
    url: "https://www.openpr.com/news/4701301/amid-crypto-selloff-naslab-tops-20-million-aum-as-ncore-trade",
    date: "2026-11-26",
    lang: "en",
    cover: "/img/press/07-aum-selloff.jpg",
  },
  {
    id: "06",
    title: "Naslab 宣布高层人事任命，Fabian Vossberg 获任首席执行官",
    outlet: "Sohu",
    url: "https://www.sohu.com/a/1102021279_121461892",
    date: "2026-11-16",
    lang: "zh",
    // Excel A 表03。#5 Yahoo 那件事的中文稿(sss:标题不同就上)。
    // 借官网 strategy-vision.jpg(刻 NASLAB 的望远镜望向夜色城市):新领导层的远景
    cover: "/img/press/06-ceo-appointment-zh.jpg",
  },
  {
    id: "05",
    title: "Naslab Appoints Fabian Vossberg as CEO to Lead Its Next Phase of Global Growth",
    outlet: "Yahoo Finance",
    url: "https://finance.yahoo.com/technology/articles/naslab-appoints-fabian-vossberg-ceo-201000143.html",
    date: "2026-11-11",
    lang: "en",
    // 借官网 home-strategic-direction.jpg(指向地平线日出的金针):带领下一阶段
    cover: "/img/press/05-ceo-appointment.jpg",
  },
  {
    id: "04",
    title:
      "Naslab Announces Official Launch of Ncore 3.0, Advancing Automated Trading Infrastructure for Digital Asset Markets",
    outlet: "MarketersMedia",
    url: "https://news.marketersmedia.com/naslab-announces-official-launch-of-ncore-30-advancing-automated-trading-infrastructure-for-digital-asset-markets/89200128",
    date: "2026-08-09",
    lang: "en",
    cover: "/img/press/04-ncore3-launch.jpg",
  },
  {
    id: "10",
    title:
      "Nastech Global Reports Steady Progress on Ncore X Development, with CEX-based Triangular Arbitrage Module Planned for Initial Rollout",
    outlet: "MarketersMedia",
    url: "https://news.marketersmedia.com/nastech-global-reports-steady-progress-on-ncore-x-development-with-cex-based-triangular-arbitrage-module-planned-for-initial-rollout/89199364",
    date: "2026-07-31",
    lang: "en",
    // Excel B 表1(7/31 版)。标题照原页大小写(「CEX-based」小写 b、Development 后有逗号);
    // 页面 datePublished 2026-07-31(正文 dateline 写 July 30)。
    // 借官网 ncorex-cex-cex.jpg(两座 CEX 金库之间的金色通道):CEX 三角套利
    cover: "/img/press/10-ncorex-steady-progress.jpg",
  },
  {
    id: "03",
    title:
      "Nastech Global Advances Ncore X Development, with Initial Rollout Focused on CEX Triangular Arbitrage",
    outlet: "StreetInsider",
    url: "https://www.streetinsider.com/Pinion+Newswire/Nastech+Global+Advances+Ncore+X+Development%2C+with+Initial+Rollout+Focused+on+CEX+Triangular+Arbitrage/26826494.html",
    date: "2026-07-28",
    lang: "en",
    // 文章自带的图就是官网 Ncore X 主视觉(public/img/ncorex-hero.jpg)
    cover: "/img/press/03-ncorex-progress.jpg",
  },
  {
    id: "12",
    title:
      "Nastech Global Moves Forward with Ncore X Development, Preparing CEX Triangular Arbitrage Module for First-Stage Rollout",
    outlet: "StreetInsider",
    url: "https://www.streetinsider.com/Pinion+Newswire/Nastech+Global+Moves+Forward+with+Ncore+X+Development%2C+Preparing+CEX+Triangular+Arbitrage+Module+for+First-Stage+Rollout/26826804.html",
    date: "2026-07-28",
    lang: "en",
    // 7/28 第二篇(sss:「也上」)。同日排在 #3 之后。
    // 借官网 ncorex-arbitrage-concept.jpg(NCORE X 字样上的三角套利网络)
    cover: "/img/press/12-ncorex-moves-forward.jpg",
    order: 1,
  },
  {
    id: "02",
    title: "Naslab Announces Technical Testing Phase for Ncore 3.0 Upgrade",
    outlet: "TechBullion",
    url: "https://techbullion.com/naslab-announces-technical-testing-phase-for-ncore-3-0-upgrade/",
    date: "2026-06-30",
    lang: "en",
    // 借官网 ncore-features.jpg(拆解开的 Ncore 引擎):技术测试阶段
    cover: "/img/press/02-ncore3-testing.jpg",
  },
  {
    id: "01",
    title:
      "Naslab Reserve International Launches Ncore Trading Bot to Support Global Financial Markets",
    outlet: "Benzinga",
    url: "https://www.benzinga.com/pressreleases/25/07/g46222923/naslab-reserve-international-launches-ncore-trading-bot-to-support-global-financial-markets",
    date: "2025-07-02",
    lang: "en",
    // 借官网 strategy-global.jpg(金色世界地图连线):全球金融市场
    cover: "/img/press/01-nri-launch.jpg",
  },
];

/* ------------------------------------------------------------------ */
/* 「Published on」跑马灯                                               */
/* ------------------------------------------------------------------ */

/**
 * 跑马灯的媒体清单 —— 换媒体只改这一处,顺序与字体由代码自动处理。
 *
 * 2026-12-08 夜 sss:「published on 我希望你可以在 excel 里面直接选 20 大的媒体,有一些内容同样的
 *   也无所谓,然后让他们在 loop 的 effect,但是每一篇新闻都至少要有一个。」
 * 同晚加码:「一定要加上 1 个中文 sohu 的那个……我要有多点外语的……全部外语都打散」。
 * 来源:press-release-tab/research/TOP20-MEDIA-20261208.md 末尾 JSON(23 家,另一会话核实过)
 *   + Programming Insider(#11 那篇)= 24 家。韩国媒体 0 家(Excel 里像韩媒的都是 EIN 自动站,不用)。
 * - name 照媒体自己的写法(搜狐、新浪香港),lang 是媒体语言;英文按资料顺序 = 大牌在前。
 * - card = 对应哪张卡(research 文件里的旧编号,仅供核对「每篇至少一家」;新卡对照见 WORKPLAN)。
 * 🔴 只用品牌字体把媒体名「排」出来,不下载、不使用任何媒体的真 logo 图档。
 */
export type PressTickerOutlet = {
  /** 媒体自己写的名字,原文字照写;跑马灯显示这个 */
  name: string;
  /** 英文名(滑鼠停留时的提示;name 本身是英文就省略) */
  name_en?: string;
  /** 媒体语言:en / zh / id …;不写 = en。决定打散顺序与中日韩后备字体 */
  lang?: string;
  /** 那篇文章的语言(跟媒体语言不同时才写,例:NLR 刊的是韩文稿) */
  article_lang?: string;
  url: string;
  /** 媒体网域(仅供核对) */
  domain?: string;
  /** 对应哪张卡(仅供核对) */
  card?: number;
};

export const PRESS_TICKER: PressTickerOutlet[] = [
  {
    name: "Yahoo Finance",
    lang: "en",
    domain: "finance.yahoo.com",
    card: 5,
    url: "https://finance.yahoo.com/technology/articles/naslab-appoints-fabian-vossberg-ceo-201000143.html",
  },
  {
    name: "搜狐",
    name_en: "Sohu",
    lang: "zh",
    domain: "sohu.com",
    card: 5,
    url: "https://www.sohu.com/a/1102021279_121461892",
  },
  {
    name: "新浪香港",
    name_en: "Sina Hong Kong",
    lang: "zh",
    article_lang: "en",
    domain: "portal.sina.com.hk",
    card: 1,
    url: "https://portal.sina.com.hk/finance/finance-globenewswire/globenewswire/2025/07/02/1230175/naslab-reserve-international-launches-ncore-trading-bot-to-support-global-financial-markets/",
  },
  {
    name: "Benzinga",
    lang: "en",
    domain: "benzinga.com",
    card: 1,
    url: "https://www.benzinga.com/pressreleases/25/07/g46222923/naslab-reserve-international-launches-ncore-trading-bot-to-support-global-financial-markets",
  },
  {
    name: "The Manila Times",
    lang: "en",
    domain: "manilatimes.net",
    card: 1,
    url: "https://www.manilatimes.net/2025/07/02/tmt-newswire/globenewswire/naslab-reserve-international-launches-ncore-trading-bot-to-support-global-financial-markets/2142756",
  },
  {
    name: "VOI",
    lang: "id",
    domain: "voi.id",
    card: 1,
    url: "https://voi.id/teknologi/489497/ucapkan-selamat-tinggal-pada-metode-lama-ncore-bot-dari-naslab-reserve-siap-mengubah-pengalaman-anda",
  },
  {
    name: "The National Law Review",
    lang: "en",
    article_lang: "ko",
    domain: "natlawreview.com",
    card: 9,
    url: "https://natlawreview.com/press-releases/naseulaeb-unyongjasan-2230man-dalleo-dalseonghangug-ncore-keomyunitie-jumog",
  },
  {
    name: "StreetInsider",
    lang: "en",
    domain: "streetinsider.com",
    card: 3,
    url: "https://www.streetinsider.com/Pinion+Newswire/Nastech+Global+Advances+Ncore+X+Development%2C+with+Initial+Rollout+Focused+on+CEX+Triangular+Arbitrage/26826494.html",
  },
  {
    name: "ERA.ID",
    lang: "id",
    domain: "era.id",
    card: 1,
    url: "https://era.id/lounge/178511/ucapkan-selamat-tinggal-pada-metode-lama-ncore-bot-dari-naslab-reserve-siap-mengubah-pengalaman-anda",
  },
  {
    name: "Digital Journal",
    lang: "en",
    domain: "digitaljournal.com",
    card: 5,
    url: "https://www.digitaljournal.com/pr/news/access-newswire/naslab-appoints-fabian-vossberg-ceo-1706840812.html",
  },
  {
    name: "TechBullion",
    lang: "en",
    domain: "techbullion.com",
    card: 2,
    url: "https://techbullion.com/naslab-announces-technical-testing-phase-for-ncore-3-0-upgrade/",
  },
  {
    name: "WBOC TV",
    lang: "en",
    domain: "wboc.com",
    card: 7,
    url: "https://www.wboc.com/online_features/press_releases/amid-crypto-selloff-naslab-tops-20-million-aum-as-ncore-trade-executions-rise-nearly-13/article_d731e353-72f8-5e19-8cc0-670eee351ff5.html",
  },
  {
    name: "Killeen Daily Herald",
    lang: "en",
    domain: "kdhnews.com",
    card: 7,
    url: "https://kdhnews.com/online_features/press_releases/amid-crypto-selloff-naslab-tops-20-million-aum-as-ncore-trade-executions-rise-nearly-13/article_78d88d79-9c3f-5bdf-97c3-8137e42e2fee.html",
  },
  {
    name: "openPR",
    lang: "en",
    domain: "openpr.com",
    card: 8,
    url: "https://www.openpr.com/news/4708975/naslab-celebrates-its-community-at-ncore-seminars-in-china",
  },
  {
    // 2026-12-18 sss 定方案 A:泰、韩各加 2 家 EIN 网络站(名字像本地媒体,实为 EIN 自动站;sss 知情后仍选加)
    name: "东方财富",
    name_en: "Eastmoney",
    lang: "zh",
    domain: "caifuhao.eastmoney.com",
    card: 14,
    url: "https://caifuhao.eastmoney.com/news/20261214172420451862240",
  },
  {
    name: "The Thailand Journal",
    lang: "en",
    article_lang: "th",
    domain: "thethailandjournal.com",
    card: 13,
    url: "https://www.thethailandjournal.com/article/962853582-naslab-aum-20",
  },
  {
    name: "Bangkok Daily Press",
    lang: "en",
    article_lang: "th",
    domain: "bangkokdailypress.com",
    card: 13,
    url: "https://www.bangkokdailypress.com/article/962853582-naslab-aum-20",
  },
  {
    name: "South Korea Business Ledger",
    lang: "en",
    article_lang: "ko",
    domain: "southkoreabusinessledger.com",
    card: 9,
    url: "https://www.southkoreabusinessledger.com/article/961081650-2-230-ncore",
  },
  {
    name: "Seoul Daily Journal",
    lang: "en",
    article_lang: "ko",
    domain: "seouldailyjournal.com",
    card: 9,
    url: "https://www.seouldailyjournal.com/article/961081650-2-230-ncore",
  },
  {
    name: "EIN Presswire",
    lang: "en",
    article_lang: "ko",
    domain: "einpresswire.com",
    card: 9,
    url: "https://www.einpresswire.com/article/961081650/2-230-ncore",
  },
  {
    name: "The Chronicle-Journal",
    lang: "en",
    domain: "markets.chroniclejournal.com",
    card: 3,
    url: "https://markets.chroniclejournal.com/chroniclejournal/news/article/marketersmedia-2026-7-31-nastech-global-reports-steady-progress-on-ncore-x-development-with-cex-based-triangular-arbitrage-module-planned-for-initial-rollout",
  },
  {
    name: "myMotherLode.com",
    lang: "en",
    domain: "money.mymotherlode.com",
    card: 4,
    url: "https://money.mymotherlode.com/clarkebroadcasting.mymotherlode/news/article/marketersmedia-2026-8-9-naslab-announces-official-launch-of-ncore-30-advancing-automated-trading-infrastructure-for-digital-asset-markets",
  },
  {
    name: "NewsBlaze",
    lang: "en",
    domain: "lifestyle.newsblaze.com",
    card: 8,
    url: "https://lifestyle.newsblaze.com/story/1010953/naslab-celebrates-its-community-at-ncore-seminars-in-china-germany-and-south-korea/",
  },
  {
    name: "Eagle Country",
    lang: "en",
    domain: "lifestyle.myeaglecountry.com",
    card: 8,
    url: "https://lifestyle.myeaglecountry.com/story/618336/naslab-celebrates-its-community-at-ncore-seminars-in-china-germany-and-south-korea/",
  },
  {
    name: "The Evening Leader",
    lang: "en",
    domain: "business.theeveningleader.com",
    card: 5,
    url: "https://business.theeveningleader.com/theeveningleader/article/accwirecq-2026-11-11-naslab-appoints-fabian-vossberg-as-ceo-to-lead-its-next-phase-of-global-growth",
  },
  {
    name: "Valley City Times-Record",
    lang: "en",
    domain: "business.times-online.com",
    card: 4,
    url: "https://business.times-online.com/times-online/news/article/marketersmedia-2026-8-9-naslab-announces-official-launch-of-ncore-30-advancing-automated-trading-infrastructure-for-digital-asset-markets",
  },
  {
    name: "Carroll County Mirror-Democrat",
    lang: "en",
    domain: "mycarrollcountynews.com",
    card: 7,
    url: "https://www.mycarrollcountynews.com/online_features/press_releases/article_1d3254d5-7641-5ed3-ad94-7da3ad0c5934.html",
  },
  {
    name: "MarketersMedia",
    lang: "en",
    domain: "news.marketersmedia.com",
    card: 4,
    url: "https://news.marketersmedia.com/naslab-announces-official-launch-of-ncore-30-advancing-automated-trading-infrastructure-for-digital-asset-markets/89200128",
  },
];

/* ------------------------------------------------------------------ */
/* 跑马灯顺序:外语打散(sss:「全部外语都打散」)                         */
/* ------------------------------------------------------------------ */

const isEnglish = (o: PressTickerOutlet) => (o.lang ?? "en").toLowerCase().startsWith("en");
const langKey = (o: PressTickerOutlet) => (o.lang ?? "en").toLowerCase().split("-")[0];

/**
 * 外语名彼此的先后:同一种语言尽量不连着(含「最后一个接回第一个」)。
 * 做得到时(最多的那种语言 ≤ 外语总数的一半)保证不连着;做不到时(例:韩 3 + 中 1)
 * 就让那种语言在序列里尽量均匀分开。同一语言内照资料顺序。
 */
function orderForeign(foreign: PressTickerOutlet[]): PressTickerOutlet[] {
  if (!foreign.length) return [];
  const groups = new Map<string, PressTickerOutlet[]>();
  for (const o of foreign) {
    const k = langKey(o);
    const g = groups.get(k);
    if (g) g.push(o);
    else groups.set(k, [o]);
  }
  const sorted = [...groups.values()].sort((a, b) => b.length - a.length);
  const m = foreign.length;
  if (sorted[0].length <= Math.floor(m / 2)) {
    // 先填偶数位、再填奇数位 → 相邻两位一定来自不同语言(环状也成立)
    const flat = sorted.flat();
    const out = new Array<PressTickerOutlet>(m);
    let i = 0;
    for (let p = 0; p < m; p += 2) out[p] = flat[i++];
    for (let p = 1; p < m; p += 2) out[p] = flat[i++];
    return out;
  }
  // 做不到完全不连:每种语言按「理想位置」(k + 0.5) / 该语言数量 排,大的语言先
  return sorted
    .flatMap((g, gi) => g.map((o, k) => ({ o, f: (k + 0.5) / g.length, gi })))
    .sort((a, b) => a.f - b.f || a.gi - b.gi)
    .map((x) => x.o);
}

/** 把 minor 均匀插进 major:第 i 个放在 floor((i + 0.5) × 总数 / minor 数)。位置 0 永远是 major。 */
function spreadEvenly<T>(major: T[], minor: T[]): T[] {
  const n = major.length + minor.length;
  const slots = new Set(minor.map((_, i) => Math.floor(((i + 0.5) * n) / minor.length)));
  const out: T[] = [];
  let a = 0;
  let b = 0;
  for (let p = 0; p < n; p++) out.push(slots.has(p) ? minor[b++] : major[a++]);
  return out;
}

/**
 * 跑马灯最终顺序(纯资料驱动,换清单不用改这里):
 * - 英文媒体照资料顺序(资料里最大牌的放最前),第一个名字永远是英文第一名;
 * - 外语媒体均匀插在英文之间:两个外语名不相邻、同一语言不相邻,
 *   跑马灯接回开头的地方(清单最后 → 清单第一个)也一样;
 * - 外语比英文还多时(不太会发生)改成把英文均匀插进外语里,至少同一语言尽量不相邻。
 */
export function orderTickerOutlets(list: PressTickerOutlet[]): PressTickerOutlet[] {
  const en = list.filter(isEnglish);
  const foreign = orderForeign(list.filter((o) => !isEnglish(o)));
  if (!foreign.length) return en;
  if (!en.length) return foreign;
  return foreign.length * 2 <= en.length + foreign.length
    ? spreadEvenly(en, foreign)
    : spreadEvenly(foreign, en);
}

/* 「Published on」小标 2026-12-09 已搬进 en.ts 的 PRESS_PAGE.publishedOn(13 语种同步)。 */
