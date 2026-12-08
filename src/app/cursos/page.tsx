import type { Metadata } from "next";
import { CoursesPage, cursosMeta } from "@/lib/pages";

export const revalidate = 3600;

export const metadata: Metadata = cursosMeta();

export default function Page() {
  return <CoursesPage />;
}
