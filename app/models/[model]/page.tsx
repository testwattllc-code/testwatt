import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import P100Datasheet from "@/components/sections/home/p100-datasheet";
import BrochureDatasheet from "@/components/sections/models/brochure-datasheet";
import ModelHero from "@/components/sections/models/model-hero";
import { P1200 } from "@/components/sections/models/p1200";
import { P300 } from "@/components/sections/models/p300";
import { P600 } from "@/components/sections/models/p600";
import SoftwareDatasheet from "@/components/sections/models/software-datasheet";
import { Button } from "@/components/ui";
import { ALL_MODELS, modelPath } from "@/lib/models";

export const dynamicParams = false;

/** Models with published details; any other model shows a "coming soon" page. */
const DATASHEETS: Record<string, { headline: string; description: string; content: ReactNode }> = {
  p100: {
    headline: "100 kW of portable load testing from 120 to 480 V",
    description: "TestWatt P100 100 kW portable resistive load bank: specifications, load steps and dimensions.",
    content: <P100Datasheet />,
  },
  p300: {
    headline: P300.intro[0],
    description: "TestWatt P300 300 kW dual-voltage (240/480 VAC) resistive load bank: features, load steps and specifications.",
    content: <BrochureDatasheet model={P300} />,
  },
  p600: {
    headline: P600.intro[0],
    description: "TestWatt P600 600 kW dual-voltage (240/480 VAC) resistive load bank: features, load steps, specifications and dimensions.",
    content: <BrochureDatasheet model={P600} />,
  },
  p1200: {
    headline: P1200.intro[0],
    description: "TestWatt P1200 1,200 kW resistive load bank at 480 VAC: features, load steps and specifications.",
    content: <BrochureDatasheet model={P1200} />,
  },
  software: {
    headline: "One platform for your load bank fleet",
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
  if (datasheet) {
    return (
      <>
        <ModelHero eyebrow={model.slug === "software" ? "Load bank control software" : `${model.name} load bank`} title={datasheet.headline} />
        {datasheet.content}
      </>
    );
  }

  return (
    <>
      <ModelHero eyebrow="Coming soon" title={model.name} />
      <section className="section section--grey">
        <div className="container">
          <p className="model-soon__text">Details for this model are on the way. Contact us to ask about availability.</p>
          <Button to="/contact">Contact us</Button>
        </div>
      </section>
    </>
  );
}
