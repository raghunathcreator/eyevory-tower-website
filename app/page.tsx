import Header from "../components/Header";
import Hero from "../components/Hero";
import LogoStrip from "../components/LogoStrip";
import TrackRecord from "../components/TrackRecord";
import FeaturedWork from "../components/FeaturedWork";
import Services from "../components/Services";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div className="first-screen">
          <Hero />
          <LogoStrip />
        </div>
        <TrackRecord />
        <FeaturedWork />
        <Services />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
