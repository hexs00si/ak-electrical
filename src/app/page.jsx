import BrandMarqueStripe from "@/components/common/brandmarquestripe";
import HeroCarousel from "@/components/sections/home/HeroCarousel";
import HomeAboutUs from "@/components/sections/home/HomeAboutUs";
import HomeContactUs from "@/components/sections/home/HomeContactUs";
import HomeProducts from "@/components/sections/home/HomeOurProducts";
import HomePromotionalReelSection from "@/components/sections/home/HomePromotionalReelSection";
import HomeTestimonials from "@/components/sections/home/HomeTestimonials";
import HomeWhoWeServe from "@/components/sections/home/HomeWhoWeServe";
import HomeWhyChooseUs from "@/components/sections/home/HomeWhyChooseUs";

const page = () => {
  return (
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
  );
};

export default page;
