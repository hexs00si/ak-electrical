import BrandMarqueStripe from "@/components/common/brandmarquestripe";
import HeroCarousel from "@/components/sections/home/HeroCarousel";
import HomeAboutUs from "@/components/sections/home/HomeAboutUs";
import HomeContactUs from "@/components/sections/home/HomeContactUs";
import HomeFAQ from "@/components/sections/home/HomeFAQ";
import HomeProducts from "@/components/sections/home/HomeProducts";
import HomeServices from "@/components/sections/home/HomeServices";
import HomeTestimonials from "@/components/sections/home/HomeTestimonials";

const page = () => {
  return (
    <main>
      <HeroCarousel />
      <BrandMarqueStripe />
      <HomeAboutUs />
      <HomeServices />
      <HomeProducts />
      <HomeTestimonials />
      <HomeFAQ />
      <HomeContactUs />
    </main>
  );
};

export default page;
