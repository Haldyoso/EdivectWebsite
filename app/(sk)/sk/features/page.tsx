import type { Metadata } from "next";

import { FeaturesPage } from "@/components/layout/features-page";
import { featuresMetadata } from "@/lib/metadata";

export const metadata: Metadata = featuresMetadata("sk");

export default function Features() {
  return <FeaturesPage lang="sk" />;
}
