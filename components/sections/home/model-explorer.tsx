import ModelTabs, { type ModelOverview } from "@/components/sections/home/model-tabs";
import type { BrochureModel } from "@/components/sections/models/brochure-datasheet";
import { P1200 } from "@/components/sections/models/p1200";
import { P300 } from "@/components/sections/models/p300";
import { P600 } from "@/components/sections/models/p600";
import { SectionHeading } from "@/components/ui";
import { ALL_MODELS } from "@/lib/models";

type Details = Omit<ModelOverview, "slug" | "name">;

/** Overview of a brochure model, taken from the same data as its full page. */
const fromBrochure = (model: BrochureModel, summary: string, points: string[]): Details => ({
  headline: model.intro[0],
  summary,
  stats: model.stats.slice(0, 4),
  points,
  image: {
    src: `/images/${model.name.toLowerCase()}/control-panel.webp`,
    width: model.panelSize[0],
    height: model.panelSize[1],
    alt: `${model.name} control panel`,
  },
});

/** Models with published details. Any model missing here shows as "coming soon". */
const DETAILS: Record<string, Details> = {
  p100: {
    headline: "100 kW of Portable Load Testing from 120 to 480 V",
    summary:
      "Portable resistive load bank for precision testing of generators, UPS systems and power infrastructure, with full load-step control.",
    stats: [
      { value: "100 kW", label: "Max Capacity" },
      { value: "120–480 V", label: "Voltage Range" },
      { value: "1Ph | 3Ph", label: "Phase Support" },
      { value: "3000 CFM", label: "Airflow" },
    ],
    points: ["Four switch-selected load steps", "Twelve built-in cooling fans", "USB data logging"],
    image: {
      src: "/images/p100/intake-side.webp",
      width: 689,
      height: 876,
      alt: "TestWatt P100 portable load bank",
    },
  },
  p300: {
    ...fromBrochure(
      P300,
      "Dual-voltage resistive load bank that selects 240 or 480 V automatically, for generators, UPS systems and data centers.",
      ["Eight load steps, 5 kW resolution", "7-inch touchscreen and toggle switches", "Manual and automatic modes"],
    ),
    // No picture in the home page overview.
    image: undefined,
  },
  p600: {
    ...fromBrochure(
      P600,
      "Dual-voltage resistive load bank that selects 240 or 480 V automatically, for generators, UPS systems and data centers.",
      ["Eight load steps, 5 kW resolution", "7-inch touchscreen and toggle switches", "Outdoor portable design"],
    ),
    image: {
      src: "/images/p600/dimensions-views.webp",
      width: 1295,
      height: 851,
      alt: "P600 side and front view drawing",
    },
  },
  p1200: {
    ...fromBrochure(
      P1200,
      "Stationary resistive load bank with vertical exhaust, for testing generators, UPS systems and data center power.",
      ["Eight load steps, 50 kW resolution", "15 HP blower, 18,000 CFM", "Outdoor stationary design"],
    ),
    // No picture in the home page overview.
    image: undefined,
  },
  software: {
    headline: "One Platform for Your Load Bank Fleet",
    summary:
      "LabVIEW-based software that controls load banks from different manufacturers on a Windows PC, laptop or tablet.",
    stats: [
      { value: "250", label: "Max Load Banks" },
      { value: "Modbus", label: "Communication" },
      { value: "Windows", label: "Platform" },
      { value: "PDF / Excel", label: "Reports" },
    ],
    points: ["Built-in generator and data center tests", "You own the development files", "Works with installed controls"],
    image: { src: "/images/software/units.webp", width: 2165, height: 1355, alt: "Units screen showing four load banks" },
  },
};

export default function ModelExplorer() {
  const models: ModelOverview[] = ALL_MODELS.map((model) => ({ ...model, ...DETAILS[model.slug] }));

  return (
    <section id="models" className="section section--grey" aria-labelledby="models-heading">
      <div className="container">
        <SectionHeading
          kicker="Our range"
          heading={<span id="models-heading">Load bank models</span>}
          body="Choose a model to see its overview."
          className="section-heading--mb-sm"
        />
        <ModelTabs models={models} />
      </div>
    </section>
  );
}
