import GenericProductsPage from "@/components/pages/GenericProductsPage";
import { seoMetadata, structuredData } from "@/data/seoMetadata";

export const metadata = {
  title: seoMetadata.products.switches.title,
  description: seoMetadata.products.switches.description,
  keywords: seoMetadata.products.switches.keywords,
  openGraph: {
    title: seoMetadata.products.switches.title,
    description: seoMetadata.products.switches.description,
    images: ["/assets/switches/h1.png"],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/products/switches`,
  },
};

export default function SwitchesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.productCategories.switches),
        }}
      />
      <GenericProductsPage categoryKey="switches" />
    </>
  );
}
