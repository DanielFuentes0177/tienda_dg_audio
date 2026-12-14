import type { Metadata } from "next";
import { StandalonePage, standaloneMeta } from "@/lib/services";

export const revalidate = 3600;

export const generateMetadata = (): Promise<Metadata> => standaloneMeta("pantallas-lcd-profesionales");

export default function Page() {
  return <StandalonePage slug="pantallas-lcd-profesionales" />;
}
