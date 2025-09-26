import GenericProductsPage from "@/components/pages/GenericProductsPage";
import { seoMetadata, structuredData } from "@/data/seoMetadata";

export const metadata = {
  title: seoMetadata.products.lighting.title,
  description: seoMetadata.products.lighting.description,
  keywords: seoMetadata.products.lighting.keywords,
  openGraph: {
    title: seoMetadata.products.lighting.title,
    description: seoMetadata.products.lighting.description,
    images: ["/assets/lights/5.png"],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/products/lighting`,
  },
};

export default function LightingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.productCategories.lighting),
        }}
      />
      <GenericProductsPage categoryKey="lighting" />
    </>
  );
}
