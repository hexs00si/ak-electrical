import GenericProductsPage from "@/components/pages/GenericProductsPage";
import { seoMetadata, structuredData } from "@/data/seoMetadata";

export const metadata = {
  title: seoMetadata.products.wires.title,
  description: seoMetadata.products.wires.description,
  keywords: seoMetadata.products.wires.keywords,
  openGraph: {
    title: seoMetadata.products.wires.title,
    description: seoMetadata.products.wires.description,
    images: ["/assets/wires/w1.png"],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/products/wires`,
  },
};

export default function WiresPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.productCategories.wires),
        }}
      />
      <GenericProductsPage categoryKey="wires" />
    </>
  );
}
