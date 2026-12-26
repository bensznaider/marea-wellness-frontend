import Section from "../components/Section";
import type { RoutedSection } from "../utils/routes";

export default function SectionPage({ section }: { section: RoutedSection }) {
  return (
    <div className="page">
      <Section config={section} />
    </div>
  );
}
