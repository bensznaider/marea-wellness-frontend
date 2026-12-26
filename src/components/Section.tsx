import type { SectionConfig } from "../config/types";
import DefaultSection from "./DefaultSection";
import SplitSection from "./SplitSection";

export default function Section({ config }: { config: SectionConfig }) {
  return config.type === "split" ? (
    <SplitSection {...config} />
  ) : (
    <DefaultSection {...config} />
  );
}
