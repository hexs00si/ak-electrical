import BrandMarqueStripe from "@/components/common/brandmarquestripe";
import HeroCarousel from "@/components/sections/home/HeroCarousel";
import HomeAboutUs from "@/components/sections/home/HomeAboutUs";
import HomeContactUs from "@/components/sections/home/HomeContactUs";
import HomeProducts from "@/components/sections/home/HomeOurProducts";
import HomePromotionalReelSection from "@/components/sections/home/HomePromotionalReelSection";
import HomeTestimonials from "@/components/sections/home/HomeTestimonials";
import HomeWhoWeServe from "@/components/sections/home/HomeWhoWeServe";
import HomeWhyChooseUs from "@/components/sections/home/HomeWhyChooseUs";
import { seoMetadata, structuredData } from "@/data/seoMetadata";

export const metadata = {
  title: seoMetadata.homepage.title,
  description: seoMetadata.homepage.description,
  keywords: seoMetadata.homepage.keywords,
  openGraph: {
    title: seoMetadata.homepage.openGraph.title,
    description: seoMetadata.homepage.openGraph.description,
    images: [
      {
        url: seoMetadata.homepage.openGraph.images[0],
        width: 1200,
        height: 630,
        alt: "AK Electricals - Premium Electrical Solutions in Mohali",
      },
    ],
  },
  alternates: {
    canonical: seoMetadata.site.url,
  },
};

const page = () => {
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.localBusiness),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.organization),
        }}
      />

      <main>
        <HeroCarousel />
        <BrandMarqueStripe />
        <HomeAboutUs />
        <HomePromotionalReelSection />
        <HomeProducts />
        <HomeWhyChooseUs />
        <HomeWhoWeServe />
        <HomeTestimonials />
        <HomeContactUs />
      </main>
    </>
  );
};

export default page;
