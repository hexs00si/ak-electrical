import { seoMetadata } from "@/data/seoMetadata";
import ContactPageClient from "./ContactPageClient";

export const metadata = {
  title: seoMetadata.contact.title,
  description: seoMetadata.contact.description,
  keywords: seoMetadata.contact.keywords,
  openGraph: {
    title: seoMetadata.contact.title,
    description: seoMetadata.contact.description,
    images: ["/assets/hero/4.png"],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/contact`,
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
