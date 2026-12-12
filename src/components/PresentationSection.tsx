import { SectionWrapper } from "./ui/SectionWrapper";
import { PresentationViewer } from "./PresentationViewer";

export function PresentationSection() {
  return (
    <SectionWrapper
      id="presentation-viewer"
      sectionNumber="05"
      eyebrow="Conference Deck"
      title="Interactive Nine-Slide Presentation Viewer"
      subtitle="All nine IEEE SILCON 2026 presentation slides with conference branding, Paper ID 28, manual keyboard arrow navigation, speaker notes, and full-screen presentation mode."
    >
      <PresentationViewer mode="embedded" />
    </SectionWrapper>
  );
}

