import type { Inline, InlinePart, PageSeo, ServiceImage } from "./service.types";

export interface Course {
  icon: string | null;
  image: ServiceImage;
  title: string;
  text: string;
  topics: string[];
  badge?: string;
  ctaLabel: string;
  ctaMessage: string;
}

export interface CoursesBlock {
  eyebrow: string;
  title: Inline;
  subtitle: string;
  items: Course[];
}

export interface CalendarContent {
  year: number;
  /** 1 = enero */
  month: number;
  monthLabel: string;
  /** Empiezan en lunes. */
  weekdays: string[];
  from: number;
  to: number;
  legend: string;
  summary: string;
  note: string;
}

export interface BookingContent {
  eyebrow: string;
  title: string;
  text: string;
  steps: { title: string; text: string }[];
  calendar: CalendarContent;
  ctaLabel: string;
}

export interface CoursesPageContent {
  path: string;
  seo: PageSeo;
  breadcrumbs: { name: string; href: string }[];
  jsonLd: Record<string, unknown>[];
  comingSoon: string;
  hero: { kicker: string; title: InlinePart[]; text: string; image: ServiceImage; ctaLabel: string };
  courses: CoursesBlock;
  booking: BookingContent;
  faq: { title: string; items: { question: string; answer: string }[] };
  ctaMessage: string;
}
