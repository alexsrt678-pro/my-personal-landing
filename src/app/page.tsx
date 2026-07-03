import { AboutExpert } from "@/components/AboutExpert";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";
import { MeetingAgenda } from "@/components/MeetingAgenda";
import { PainBlock } from "@/components/PainBlock";
import { ShortScale } from "@/components/ShortScale";
import { TelegramBlock } from "@/components/TelegramBlock";
import { ToolStory } from "@/components/ToolStory";
import { WhatGetsVisible } from "@/components/WhatGetsVisible";
import { ENABLE_PREMIUM_THEME } from "@/lib/featureFlags";

export default function Home() {
  return (
    <main>
      <div className={ENABLE_PREMIUM_THEME ? "premium-theme-v1" : undefined}>
        <Hero />
        <PainBlock />
        <ToolStory />
        <WhatGetsVisible />
        <MeetingAgenda />
        <ShortScale />
        <AboutExpert />
        <TelegramBlock />
        <LeadForm />
        <Footer />
      </div>
    </main>
  );
}
