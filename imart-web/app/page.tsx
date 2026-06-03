import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Marquee from "@/components/Marquee";
import TaglineBanner from "@/components/TaglineBanner";
import ImageBanner from "@/components/ImageBanner";
import Collection from "@/components/Collection";
import Drops from "@/components/Drops";
import Countdown from "@/components/Countdown";
import Feature from "@/components/Feature";
import Spotlight from "@/components/Spotlight";
import Legacy from "@/components/Legacy";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />

      <div className="border-y border-line bg-bg-2/50 py-5">
        <Marquee
          items={[
            "ARGENTINA", "BRAZIL", "FRANCE", "GERMANY",
            "SPAIN", "PORTUGAL", "ENGLAND", "NETHERLANDS",
          ]}
          duration={32}
        />
      </div>

      <Section>
        <TaglineBanner lead="FORGED FOR" highlight="CHAMPIONS," trail="BUILT FOR THE TERRACES" />
      </Section>

      <Section>
        <Collection />
      </Section>

      <Section>
        <ImageBanner
          image="/img/spotlight-locker.png"
          lead="STITCHED IN PASSION,"
          highlight="BUILT TO ENDURE"
        />
      </Section>

      <Section>
        <Drops />
      </Section>

      <div className="border-y border-line bg-bg-2/50 py-5">
        <Marquee
          items={[
            "WHOLESALE PRICING", "CARTON READY", "GLOBAL FREIGHT",
            "MATCH-GRADE FABRIC", "FAST DISPATCH", "DEEP STOCK",
          ]}
          duration={28}
          reverse
        />
      </div>

      <Section>
        <Countdown />
      </Section>

      <Section>
        <Feature />
      </Section>

      <Section>
        <Spotlight />
      </Section>

      <Section>
        <Legacy />
      </Section>

      <Section>
        <CTA />
      </Section>

      <Footer />
    </main>
  );
}
