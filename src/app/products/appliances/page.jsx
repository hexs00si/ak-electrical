import GenericProductsPage from "@/components/pages/GenericProductsPage";
import { seoMetadata, structuredData } from "@/data/seoMetadata";

export const metadata = {
  title: seoMetadata.products.appliances.title,
  description: seoMetadata.products.appliances.description,
  keywords: seoMetadata.products.appliances.keywords,
  openGraph: {
    title: seoMetadata.products.appliances.title,
    description: seoMetadata.products.appliances.description,
    images: ["/assets/fans/5.png"],
  },
  alternates: {
    canonical: `${seoMetadata.site.url}/products/appliances`,
  },
};

export default function AppliancesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.productCategories.appliances),
        }}
      />
      <GenericProductsPage categoryKey="appliances" />
    </>
  );
}
