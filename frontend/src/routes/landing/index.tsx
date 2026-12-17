import HeaderLanding from "./components/header";
import HeroLanding from "./components/hero";
import FeaturesLanding from "./components/features";
import FooterLanding from "./components/footer";

export default function LandingPage() {
  return (
    <>
      <HeaderLanding />
      <main>
        <HeroLanding />
        <FeaturesLanding />
      </main>
      <FooterLanding />
    </>
  );
}
