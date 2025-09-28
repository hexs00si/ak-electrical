import { seoMetadata } from "@/data/seoMetadata";

export const metadata = {
  title: seoMetadata.products["decorative-lighting"].title,
  description: seoMetadata.products["decorative-lighting"].description,
  keywords: seoMetadata.products["decorative-lighting"].keywords,
  openGraph: {
    title: seoMetadata.products["decorative-lighting"].title,
    description: seoMetadata.products["decorative-lighting"].description,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/products/decorative-lighting`,
  },
};

import ComingSoon from "@/components/common/ComingSoon";

export default function DecorativeLightingPage() {
  return (
    <ComingSoon
      title="Decorative Lighting"
      subtitle="Beautiful designs coming your way!"
      description="We're curating an exclusive collection of premium decorative lighting fixtures that will transform your space. Stay tuned for elegant chandeliers, modern pendant lights, and artistic wall sconces."
      backLink="/products"
      backText="Back to Products"
    />
  );
}
