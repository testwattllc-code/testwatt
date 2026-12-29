/** Load bank models listed in the header "Models" menu; each one has its own page at /models/<slug>. */
export type LoadBankModel = { slug: string; name: string };

export const ALL_MODELS: LoadBankModel[] = [
  ...["P100", "P300", "P600", "P1200", "P2000", "P3000", "P4000", "P5000"].map((name) => ({
    slug: name.toLowerCase(),
    name,
  })),
  { slug: "800vdc-load-banks", name: "800VDC Load Banks" },
  { slug: "liquid-cooled-load-banks", name: "Liquid Cooled Load Banks" },
  { slug: "medium-voltage-load-banks", name: "Medium Voltage Load Banks" },
  { slug: "software", name: "Software" },
];

export const modelPath = (slug: string) => `/models/${slug}`;
