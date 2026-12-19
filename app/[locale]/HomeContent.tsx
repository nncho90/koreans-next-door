"use client";

import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import Hero from "@/components/Hero";
import WrappedHero from "@/components/home/WrappedHero";
import MissionStory from "@/components/MissionStory";
import Events from "@/components/Events";
import ImpactCounter from "@/components/ImpactCounter";
import UpcomingEvents from "@/components/UpcomingEvents";
import ProofBand from "@/components/home/ProofBand";
import Testimonials from "@/components/Testimonials";
import Globe from "@/components/Globe";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import PhraseOfDay from "@/components/PhraseOfDay";
import SeoulSkyline from "@/components/SeoulSkyline/SeoulSkyline";
import type { PastEvent } from "@/app/api/luma/past/route";

type Props = { upcoming: PastEvent[] | null; past: PastEvent[] | null; showWrapped: boolean };

function PageContent({ upcoming, past, showWrapped }: Props) {
  // Home page section order: photo/video-forward layout
  return (
    <>
      <SharedNavbar />
      <main>
        {showWrapped && <WrappedHero />}
        <div id="meet-knd">
          <Hero />
        </div>
        <MissionStory />
        <Events />
        <ImpactCounter />
        <SeoulSkyline />
        <UpcomingEvents initialUpcoming={upcoming} initialPast={past} />
        <ProofBand />
        <Testimonials />
        <Globe />
        <FAQ />
        <Contact />
      </main>
      <PhraseOfDay />
      <SharedFooter />
    </>
  );
}

export default function Home(props: Props) {
  return <PageContent {...props} />;
}
