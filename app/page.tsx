import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import VideoSection from "@/components/VideoSection";
import LuminoSimulationSlot from "@/components/LuminoSimulationSlot";
import HowIWorkSection from "@/components/HowIWorkSection";
import Plan90DaysSection from "@/components/Plan90DaysSection";
import RequirementsMatchSection from "@/components/RequirementsMatchSection";
import ShowroomCaseStudySection from "@/components/ShowroomCaseStudySection";
import ToolsTechSection from "@/components/ToolsTechSection";
import GuideTakeawaysSection from "@/components/GuideTakeawaysSection";
import AfterLaunchSection from "@/components/AfterLaunchSection";
import ConsoleHello from "@/components/quest/ConsoleHello";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";
import { MotionProvider, MotionReveal } from "@/components/MotionReveal";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#090909]">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <MotionReveal>
            <VideoSection />
          </MotionReveal>
          <LuminoSimulationSlot />
          <MotionReveal>
            <HowIWorkSection />
          </MotionReveal>
          <MotionReveal>
            <AfterLaunchSection />
          </MotionReveal>
          <MotionReveal>
            <Plan90DaysSection />
          </MotionReveal>
          <MotionReveal>
            <GuideTakeawaysSection />
          </MotionReveal>
          <MotionReveal>
            <RequirementsMatchSection />
          </MotionReveal>
          <MotionReveal>
            <ShowroomCaseStudySection />
          </MotionReveal>
          <MotionReveal>
            <ToolsTechSection />
          </MotionReveal>
          <ContactSection />
        </main>
        <SiteFooter />
        <ConsoleHello />
      </div>
    </MotionProvider>
  );
}
