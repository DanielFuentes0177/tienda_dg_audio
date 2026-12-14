import React from "react";
import Image from "next/image";
import { Icon, WHATSAPP_ICON } from "@/components/atoms/Icon";
import { RichText } from "@/components/atoms/RichText";
import type { ServicePageContent } from "@/types/service.types";
import styles from "./CinemaSections.module.css";

type C = ServicePageContent;

const Header = ({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: React.ReactNode }) => (
  <header className={styles.header}>
    <span className={styles.eyebrow}>{eyebrow}</span>
    <h2 className={styles.heading}>{title}</h2>
    {sub && <p className={styles.sub}>{sub}</p>}
  </header>
);

/** Frase grande + foto y beneficios. */
export const Manifesto = ({ intro }: { intro: C["intro"] }) => (
  <section className={styles.section} id="opciones">
    <div className={`${styles.wrap} ${styles.reveal}`}>
      <span className={styles.eyebrow}>{intro.eyebrow}</span>
      <h2 className={styles.manifesto}><RichText parts={intro.title} /></h2>
      <div className={styles.columns}>
        {intro.paragraphs.map((p, i) => <p key={i}><RichText parts={p} /></p>)}
      </div>
    </div>
    <figure className={`${styles.panorama} ${styles.reveal}`}>
      <Image src={intro.image.src} alt={intro.image.alt} width={intro.image.width} height={intro.image.height} />
    </figure>
    <ul className={`${styles.wrap} ${styles.four}`}>
      {intro.benefits.map((b) => (
        <li key={b.title} className={`${styles.card} ${styles.reveal}`}>
          <span className={styles.icon}><Icon name={b.icon} /></span>
          <h3>{b.title}</h3>
          <p>{b.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

/** Antes de comprar + tabla comparativa. */
export const Decide = ({ problem, tables }: { problem: C["problem"]; tables: C["tables"] }) => (
  <section className={`${styles.section} ${styles.raised}`}>
    <Header eyebrow={problem.eyebrow} title={<RichText parts={problem.title} />} sub={problem.paragraphs.map((p, i) => <React.Fragment key={i}>{i > 0 && " "}<RichText parts={p} /></React.Fragment>)} />
    <ul className={`${styles.wrap} ${styles.three}`}>
      {problem.cards.map((c) => (
        <li key={c.title} className={`${styles.card} ${styles.reveal}`}>
          <span className={styles.icon}><Icon name={c.icon} /></span>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
    {tables?.map((t) => (
      <div key={t.title} className={`${styles.tableBlock} ${styles.reveal}`}>
        <h2 className={styles.tableTitle}>{t.title}</h2>
        <p className={styles.sub}>{t.subtitle}</p>
        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {t.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>{t.note}</p>
      </div>
    ))}
  </section>
);

/** Usos más pedidos (texto de apoyo para buscadores y para decidir). */
export const Guide = ({ extra }: { extra: NonNullable<C["extra"]> }) => (
  <section className={styles.section}>
    <Header eyebrow={extra.eyebrow} title={<RichText parts={extra.title} />} sub={<RichText parts={extra.subtitle} />} />
    <ul className={`${styles.wrap} ${styles.four}`}>
      {extra.items.map((c) => (
        <li key={c.title} className={`${styles.card} ${styles.reveal}`}>
          <span className={styles.icon}><Icon name={c.icon} /></span>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

/** Mosaico de aplicaciones y alcance. */
export const Wall = ({ areas, includes }: { areas: C["areas"]; includes: C["includes"] }) => (
  <section className={styles.section}>
    <Header eyebrow={areas.eyebrow} title={<RichText parts={areas.title} />} sub={<RichText parts={areas.subtitle} />} />
    <ul className={`${styles.mosaic} ${areas.items.length === 4 ? styles.pairs : ""}`}>
      {areas.items.map((a) => (
        <li key={a.label} className={styles.reveal}>
          <Image src={a.image.src} alt={a.image.alt} width={a.image.width} height={a.image.height} />
          <span>{a.label}</span>
        </li>
      ))}
    </ul>
    <div className={styles.gap} />
    <Header eyebrow={includes.eyebrow} title={<RichText parts={includes.title} />} sub={<RichText parts={includes.subtitle} />} />
    <ul className={`${styles.wrap} ${styles.three}`}>
      {includes.items.map((c) => (
        <li key={c.title} className={`${styles.card} ${styles.reveal}`}>
          <span className={styles.icon}><Icon name={c.icon} /></span>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

/** Proceso, diferenciador, preguntas y llamada final. */
export const Closing = ({ process, differentiator, faq, ctaHref, ctaLabel }: { process: C["process"]; differentiator: C["differentiator"]; faq: C["faq"]; ctaHref: string; ctaLabel: string }) => (
  <>
    {process && (
      <section className={`${styles.section} ${styles.raised}`} id="proceso">
        <Header eyebrow={process.eyebrow} title={<RichText parts={process.title} />} sub={<RichText parts={process.subtitle} />} />
        <ol className={`${styles.wrap} ${styles.timeline}`}>
          {process.steps.map((s, i) => (
            <li key={s.title} className={styles.reveal}>
              <span className={styles.step}>{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className={styles.quote}>{process.quote}</p>
      </section>
    )}
    <section className={styles.section}>
      <div className={`${styles.wrap} ${styles.split} ${styles.reveal}`}>
        <div className={styles.card}>
          <span className={styles.eyebrow}>{differentiator.dark.eyebrow}</span>
          <h2><RichText parts={differentiator.dark.title} /></h2>
          {differentiator.dark.paragraphs.map((p, i) => <p key={i}><RichText parts={p} /></p>)}
        </div>
        <div className={`${styles.card} ${styles.gold}`}>
          <span className={styles.eyebrow}>{differentiator.gold.eyebrow}</span>
          <h2><RichText parts={differentiator.gold.title} /></h2>
          <ul>{differentiator.gold.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
    <section className={`${styles.section} ${styles.raised}`}>
      <Header eyebrow={faq.eyebrow} title={<RichText parts={faq.title} />} sub={<RichText parts={faq.subtitle} />} />
      <div className={styles.faq}>
        {faq.items.map((f) => (
          <details key={f.question}>
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
      <p className={styles.final}>
        <a href={ctaHref} target="_blank" rel="noopener noreferrer"><Icon name={WHATSAPP_ICON} /> {process?.ctaLabel ?? ctaLabel}</a>
      </p>
    </section>
  </>
);
