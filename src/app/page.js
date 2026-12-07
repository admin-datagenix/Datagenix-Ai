import HashScroll from "@/Components/corporate/HashScroll";
import CorporateHero from "@/Components/Home/CorporateHero";
import CorporateIntro from "@/Components/Home/CorporateIntro";
import CorporateSolutions from "@/Components/Home/CorporateSolutions";
import CorporateBenefits from "@/Components/Home/CorporateBenefits";
import CorporateImpact from "@/Components/Home/CorporateImpact";
import CorporateAwards from "@/Components/Home/CorporateAwards";
import CorporateCTA from "@/Components/Home/CorporateCTA";
import CorporateTestimonials from "@/Components/Home/CorporateTestimonials";
import CorporateContact from "@/Components/Home/CorporateContact";

export default function HomePage() {
  return (
    <>
      <HashScroll />
      <CorporateHero />
      <CorporateIntro />
      <CorporateSolutions />
      <CorporateBenefits />
      <CorporateImpact />
      <CorporateAwards />
      <CorporateCTA />
      <CorporateTestimonials />
      <CorporateContact />
    </>
  );
}