import { seoMetadata } from "@/data/seoMetadata";
import AboutPageClient from "./AboutPageClient";

export const metadata = {
  title: seoMetadata.about.title,
  description: seoMetadata.about.description,
  keywords: seoMetadata.about.keywords,
  openGraph: {
    title: seoMetadata.about.title,
    description: seoMetadata.about.description,
    images: ["/assets/hero/3.png"],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/about`,
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
