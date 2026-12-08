/**
 * /privacy-policy — 2026-12-08 照正式站 www.naslabtec.com 同步（IT 新增的页面）。
 * 结构与正式站一致：页头（kicker / 标题 / 副标 / 更新日期 / Contact Us）+ 九节正文。
 * 正文里的网址与邮箱自动变成可点链接。文案在 en.ts 的 PRIVACY_PAGE。
 */

import type { ReactNode } from "react";
import { PRIVACY_PAGE, ROUTES } from "../content/frozen";
import { Block, CtaLink, CtaRow, PageHead } from "../components/ui";

const LINK_RE = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;

function linkify(text: string): ReactNode[] {
  return text.split(LINK_RE).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noreferrer">
        {part}
      </a>
    ) : /^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(part) ? (
      <a key={i} href={`mailto:${part}`}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export default function PrivacyPolicy() {
  const P = PRIVACY_PAGE;
  return (
    <Block>
      <PageHead kicker={P.hero.kicker} title={P.hero.title} body={P.hero.subtitle}>
        <p className="xsec__p">{P.hero.lastUpdated}</p>
        <CtaRow>
          <CtaLink to={ROUTES.contact}>Contact Us</CtaLink>
        </CtaRow>
      </PageHead>

      {P.sections.map((section) => (
        <section className="xsec" key={section.title}>
          <h2 className="xsec__h">{section.title}</h2>
          {section.blocks.map((b, i) =>
            b.type === "h3" ? (
              <h3 className="scenario__title" key={i}>
                {b.text}
              </h3>
            ) : b.type === "ul" ? (
              <ul className="bullets" key={i}>
                {b.items.map((item) => (
                  <li key={item}>{linkify(item)}</li>
                ))}
              </ul>
            ) : (
              <p className="xsec__p" key={i}>
                {linkify(b.text)}
              </p>
            ),
          )}
        </section>
      ))}
    </Block>
  );
}
