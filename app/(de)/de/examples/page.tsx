import type { Metadata } from "next";

import { ExamplesPage } from "@/components/layout/examples-page";
import { examplesMetadata } from "@/lib/metadata";

export const metadata: Metadata = examplesMetadata("de");

export default function Examples() {
  return <ExamplesPage lang="de" />;
}
