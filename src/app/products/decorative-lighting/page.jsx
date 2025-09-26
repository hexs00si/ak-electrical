import GenericProductsPage from "@/components/pages/GenericProductsPage";
import { seoMetadata } from "@/data/seoMetadata";

export const metadata = {
  title: seoMetadata.products["decorative-lighting"].title,
  description: seoMetadata.products["decorative-lighting"].description,
  keywords: seoMetadata.products["decorative-lighting"].keywords,
  openGraph: {
    title: seoMetadata.products["decorative-lighting"].title,
    description: seoMetadata.products["decorative-lighting"].description,
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop"],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/products/decorative-lighting`,
  },
};

export default function DecorativeLightingPage() {
  return <GenericProductsPage categoryKey="decorative-lighting" />;
}
