import type { Metadata } from "next";

import { FeaturesPage } from "@/components/layout/features-page";
import { featuresMetadata } from "@/lib/metadata";

export const metadata: Metadata = featuresMetadata("de");

export default function Features() {
  return <FeaturesPage lang="de" />;
}
