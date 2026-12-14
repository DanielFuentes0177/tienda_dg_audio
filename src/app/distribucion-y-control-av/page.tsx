import type { Metadata } from "next";
import { StandalonePage, standaloneMeta } from "@/lib/services";

export const revalidate = 3600;

export const generateMetadata = (): Promise<Metadata> => standaloneMeta("distribucion-y-control-av");

export default function Page() {
  return <StandalonePage slug="distribucion-y-control-av" />;
}
