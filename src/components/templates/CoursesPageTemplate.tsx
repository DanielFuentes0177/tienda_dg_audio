import React from "react";
import "@/styles/service-page.css";
import "@/styles/service-page-overrides.css";
import { RichText } from "@/components/atoms/RichText";
import { ComingSoonBanner } from "@/components/molecules/ComingSoonBanner";
import { HomeCourses } from "@/components/organisms/home/HomeCourses";
import { BookingPreview } from "@/components/organisms/courses/BookingPreview";
import { ServicePageEffects } from "@/components/containers/ServicePageEffects";
import { whatsappUrl } from "@/lib/whatsapp";
import type { CoursesPageContent } from "@/types/courses.types";
import styles from "./CoursesPageTemplate.module.css";

export const CoursesPageTemplate = ({ content }: { content: CoursesPageContent }) => {
  const notify = whatsappUrl(content.ctaMessage);
  const { hero, faq } = content;
  return (
    <div className="svc">
      <link rel="stylesheet" href="/assets/font-awesome.min.css" precedence="default" />
      <noscript>
        <style>{`.svc .reveal, .svc .reveal-lux { opacity: 1 !important; transform: none !important; }`}</style>
      </noscript>
      <div>
        <section className={`hero ${styles.hero}`} style={{ backgroundImage: `linear-gradient(rgba(8,8,10,0.72), rgba(8,8,10,0.86)), url('${hero.image.src}')` }}>
          <div className={`container ${styles.heroInner}`}>
            <span className={styles.kicker}>{hero.kicker}</span>
            <h1 className={styles.title}><RichText parts={hero.title} /></h1>
            <p className={styles.text}>{hero.text}</p>
            <a className="btn btn-primary btn-large" href={notify} target="_blank" rel="noopener noreferrer">{hero.ctaLabel}</a>
          </div>
        </section>
        <ComingSoonBanner text={content.comingSoon} />
        <HomeCourses data={content.courses} />
        <BookingPreview data={content.booking} ctaHref={notify} />
        <section className="section section-light">
          <div className={`container ${styles.faq}`}>
            <h2 className="section-title">{faq.title}</h2>
            {faq.items.map((f) => (
              <details key={f.question} className={styles.item}>
                <summary className={styles.question}>{f.question}</summary>
                <p className={styles.answer}>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <ServicePageEffects />
    </div>
  );
};
