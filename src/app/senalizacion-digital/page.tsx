import type { Metadata } from "next";
import { StandalonePage, standaloneMeta } from "@/lib/services";

export const revalidate = 3600;

export const generateMetadata = (): Promise<Metadata> => standaloneMeta("senalizacion-digital");

export default function Page() {
  return <StandalonePage slug="senalizacion-digital" />;
}
