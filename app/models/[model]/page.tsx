import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import P100Datasheet from "@/components/sections/home/p100-datasheet";
import BrochureDatasheet from "@/components/sections/models/brochure-datasheet";
import { P1200 } from "@/components/sections/models/p1200";
import { P300 } from "@/components/sections/models/p300";
import { P600 } from "@/components/sections/models/p600";
import SoftwareDatasheet from "@/components/sections/models/software-datasheet";
import { Button, SectionHeading } from "@/components/ui";
import { ALL_MODELS, modelPath } from "@/lib/models";

export const dynamicParams = false;

/** Models with published details; any other model shows a "coming soon" page. */
const DATASHEETS: Record<string, { description: string; content: ReactNode }> = {
  p100: {
    description: "TestWatt P100 100 kW portable resistive load bank: specifications, load steps and dimensions.",
    content: <P100Datasheet headingAs="h1" />,
  },
  p300: {
    description: "TestWatt P300 300 kW dual-voltage (240/480 VAC) resistive load bank: features, load steps and specifications.",
    content: <BrochureDatasheet model={P300} />,
  },
  p600: {
    description: "TestWatt P600 600 kW dual-voltage (240/480 VAC) resistive load bank: features, load steps, specifications and dimensions.",
    content: <BrochureDatasheet model={P600} />,
  },
  p1200: {
    description: "TestWatt P1200 1,200 kW resistive load bank at 480 VAC: features, load steps and specifications.",
    content: <BrochureDatasheet model={P1200} />,
  },
  software: {
    description: "TestWatt LabVIEW-based software to control load banks from different manufacturers on one platform.",
    content: <SoftwareDatasheet />,
  },
};

export function generateStaticParams() {
  return ALL_MODELS.map(({ slug }) => ({ model: slug }));
}

const findModel = (slug: string) => ALL_MODELS.find((m) => m.slug === slug);

export async function generateMetadata({ params }: PageProps<"/models/[model]">): Promise<Metadata> {
  const model = findModel((await params).model);
  if (!model) return {};

  const title = `${model.name} | TestWatt`;
  const description = DATASHEETS[model.slug]?.description ?? `${model.name} from TestWatt. Details coming soon.`;

  return { title, description, alternates: { canonical: modelPath(model.slug) } };
}

export default async function ModelPage({ params }: PageProps<"/models/[model]">) {
  const model = findModel((await params).model);
  if (!model) notFound();

  const datasheet = DATASHEETS[model.slug];
  if (datasheet) return datasheet.content;

  return (
    <section className="section section--grey model-soon">
      <div className="container">
        <SectionHeading
          as="h1"
          kicker="Coming soon"
          heading={model.name}
          body="Details for this model are on the way. Contact us to ask about availability."
          className="section-heading--mb-sm"
        />
        <Button to="/contact">Contact us</Button>
      </div>
    </section>
  );
}
