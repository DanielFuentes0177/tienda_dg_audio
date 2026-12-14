import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";
import { ScreensTemplate } from "@/components/templates/ScreensTemplate";
import { HubPageTemplate } from "@/components/templates/HubPageTemplate";
import { HUBS } from "@/content/hubs";
import { SERVICES, servicesInGroup } from "@/content/services";
import { serviceJsonLd, serviceMetadata } from "@/lib/seo/serviceSeo";
import { withPageTexts } from "@/lib/pageTexts";
import { pantallasLed } from "@/content/pages/pantallas-led";
import { iluminacion } from "@/content/pages/iluminacion";
import { HUB_SCENES, VISUALIZATION_PAGES } from "@/content/pages/visualizacion";
import { HUB_NAME, HUB_PATH } from "@/content/pages/visualizacion/shared";
import { SCREENS_LINK, SCREENS_RELATED_PATHS } from "@/content/site";

/** Parámetros estáticos de un grupo (/residencial-premium/[slug], etc.). */
export const serviceParams = (group: string) =>
  servicesInGroup(group).map((s) => ({ slug: s.path.split("/").pop() as string }));

export async function serviceMeta(group: string, slug: string): Promise<Metadata> {
  const path = `/${group}/${slug}`;
  const content = SERVICES[path];
  return content ? withPageTexts(path, serviceMetadata(content)) : {};
}

export function ServicePage({ group, slug }: { group: string; slug: string }) {
  const content = SERVICES[`/${group}/${slug}`];
  if (!content) notFound();
  const hub = content.breadcrumbs.length >= 2 ? content.breadcrumbs[content.breadcrumbs.length - 2] : undefined;
  const siblings = Object.values(SERVICES).filter((c) => c.path !== content.path && c.path.startsWith(`/${group}/`));
  const related = hub
    ? {
        title: "Otras soluciones de esta categoría",
        hubHref: hub.href,
        hubLabel: `Ver todas las soluciones de ${hub.name}`,
        items: [
          ...siblings.map((c) => ({ href: c.path, label: c.breadcrumbs[c.breadcrumbs.length - 1].name })),
          ...(SCREENS_RELATED_PATHS.includes(content.path) ? [SCREENS_LINK] : []),
        ],
      }
    : undefined;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(content)) }} />
      <ServicePageTemplate content={content} related={related} />
    </>
  );
}

export async function hubMeta(group: string): Promise<Metadata> {
  const content = HUBS[`/${group}`];
  return content ? withPageTexts(`/${group}`, serviceMetadata(content)) : {};
}

export function HubPage({ group }: { group: string }) {
  const content = HUBS[`/${group}`];
  if (!content) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(content)) }} />
      <HubPageTemplate content={content} />
    </>
  );
}

/** Soluciones transversales (fuera de los 4 grupos): pantallas y visualización, e iluminación. */
const STANDALONE = { ...VISUALIZATION_PAGES, "pantallas-led": pantallasLed, iluminacion } as Record<string, typeof pantallasLed>;
type StandaloneSlug = string;

export const standaloneMeta = async (slug: StandaloneSlug): Promise<Metadata> =>
  withPageTexts(STANDALONE[slug].path, serviceMetadata(STANDALONE[slug]));

export function StandalonePage({ slug }: { slug: StandaloneSlug }) {
  const content = STANDALONE[slug];
  // Las internas de Pantallas enlazan entre sí y con su página principal.
  const screenPages = [pantallasLed, ...Object.values(VISUALIZATION_PAGES)].filter((c) => c.path !== HUB_PATH);
  const related = screenPages.some((c) => c.path === content.path)
    ? {
        title: "Otras soluciones de visualización",
        hubHref: HUB_PATH,
        hubLabel: `Ver ${HUB_NAME}`,
        items: screenPages
          .filter((c) => c.path !== content.path)
          .map((c) => ({ href: c.path, label: c.breadcrumbs[c.breadcrumbs.length - 1].name })),
      }
    : undefined;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(content)) }} />
      {content.path === HUB_PATH ? (
        <ScreensTemplate content={content} scenes={HUB_SCENES} />
      ) : related ? (
        <ScreensTemplate content={content} related={related} />
      ) : (
        <ServicePageTemplate content={content} />
      )}
    </>
  );
}
