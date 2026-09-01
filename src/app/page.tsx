import { HeroMonitor } from "@/components/hero-monitor";
import { AboutSection } from "@/components/about-section";
import { StorySection } from "@/components/story-section";
import { StackSection } from "@/components/stack-section";
import { WorkSection } from "@/components/work-section";
import { ExperienceSection } from "@/components/experience-section";
import { ContactSection } from "@/components/contact-section";
import { Marquee } from "@/components/marquee";
import { profile } from "@/content/profile";
import { SystemCore } from "@/components/system-core";

export default function HomePage() {
  return (
    <main id="main">
      <SystemCore />
      <HeroMonitor tagline={profile.tagline} location={profile.location} />
      <AboutSection />
      <StorySection />
      <StackSection />
      <Marquee items={profile.titles} />
      <WorkSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
