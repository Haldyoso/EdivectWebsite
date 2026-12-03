import type { Metadata } from "next";

import { ExamplesPage } from "@/components/layout/examples-page";
import { examplesMetadata } from "@/lib/metadata";

export const metadata: Metadata = examplesMetadata("sk");

export default function Examples() {
  return <ExamplesPage lang="sk" />;
}
