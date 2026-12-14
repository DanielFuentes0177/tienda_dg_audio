import React from "react";
import "@/styles/service-page.css";
import "@/styles/service-page-overrides.css";
import { CinemaHero } from "@/components/organisms/screens/CinemaHero";
import { SolutionsStage } from "@/components/organisms/screens/SolutionsStage";
import { Closing, Decide, Guide, Manifesto, Wall } from "@/components/organisms/screens/CinemaSections";
import { RelatedServices, type RelatedServicesProps } from "@/components/organisms/service/RelatedServices";
import { ServiceContactContainer } from "@/components/containers/ServiceContactContainer";
import { ServicePageEffects } from "@/components/containers/ServicePageEffects";
import { whatsappUrl } from "@/lib/whatsapp";
import type { ServiceImage, ServicePageContent } from "@/types/service.types";

interface ScreensTemplateProps {
  content: ServicePageContent;
  /** Escenas de la pantalla gigante; por defecto, las aplicaciones de la página. */
  scenes?: { label: string; image: ServiceImage }[];
  related?: RelatedServicesProps;
}

/** Template "cine" de las páginas de Pantallas: compone el contenido tipado, sin datos propios. */
export const ScreensTemplate = ({ content, scenes, related }: ScreensTemplateProps) => {
  const quote = whatsappUrl(content.hero.ctaMessage);
  return (
    <div>
      <link rel="stylesheet" href="/assets/font-awesome.min.css" precedence="default" />
      <CinemaHero
        key={content.path}
        kicker={content.hero.kicker}
        title={content.hero.title}
        text={content.hero.paragraphs.join(" ")}
        ctaLabel={content.hero.ctaLabel}
        ctaHref={quote}
        moreHref={content.landings ? "#soluciones-visualizacion" : "#opciones"}
        moreLabel={content.landings ? "Ver soluciones ↓" : "Ver opciones ↓"}
        scenes={scenes ?? content.areas.items}
      />
      {content.landings && <SolutionsStage data={content.landings} />}
      <Manifesto intro={content.intro} />
      {content.extra && <Guide extra={content.extra} />}
      <Decide problem={content.problem} tables={content.tables} />
      <Wall areas={content.areas} includes={content.includes} />
      <Closing process={content.process} differentiator={content.differentiator} faq={content.faq} ctaHref={quote} ctaLabel={content.hero.ctaLabel} />
      <div className="svc">
        {related && <RelatedServices {...related} />}
        <ServiceContactContainer contact={content.contact} whatsappMessage={content.hero.ctaMessage} />
        <ServicePageEffects />
      </div>
    </div>
  );
};
