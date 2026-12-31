"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { modelPath, type LoadBankModel } from "@/lib/models";

/** A model in the list. One without a headline has no details yet. */
export type ModelOverview = LoadBankModel & {
  headline?: string;
  summary?: string;
  stats?: { value: string; label: string }[];
  points?: string[];
  image?: { src: string; width: number; height: number; alt: string };
};

export default function ModelTabs({ models }: { models: ModelOverview[] }) {
  const [active, setActive] = useState(models[0].slug);

  /** Arrow, Home and End keys move through the list, as in any tab list. */
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = models.findIndex((m) => m.slug === active);
    const last = models.length - 1;
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActive(models[next].slug);
    document.getElementById(`tab-${models[next].slug}`)?.focus();
  };

  return (
    <div className="explorer">
      <div className="explorer__list" role="tablist" aria-label="Load bank models" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {models.map((model) => (
          <button
            key={model.slug}
            type="button"
            role="tab"
            id={`tab-${model.slug}`}
            aria-selected={active === model.slug}
            aria-controls={`panel-${model.slug}`}
            tabIndex={active === model.slug ? 0 : -1}
            className="explorer__tab"
            onClick={() => setActive(model.slug)}
          >
            {model.name}
            {!model.headline && <span className="explorer__soon">Soon</span>}
          </button>
        ))}
      </div>

      {models.map((model) => (
        <div
          key={model.slug}
          role="tabpanel"
          id={`panel-${model.slug}`}
          aria-labelledby={`tab-${model.slug}`}
          hidden={active !== model.slug}
          className={`explorer__panel${model.headline ? "" : " explorer__panel--soon"}`}
        >
          {model.headline ? <Overview model={model} /> : <ComingSoon model={model} />}
        </div>
      ))}
    </div>
  );
}

function Overview({ model }: { model: ModelOverview }) {
  return (
    <>
      <div className={`explorer__intro${model.image ? "" : " explorer__intro--wide"}`}>
        <div>
          <h3 className="explorer__name">{model.name}</h3>
          <p className="explorer__headline">{model.headline}</p>
          <p className="explorer__summary">{model.summary}</p>
          <ul className="explorer__points">
            {model.points?.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link href={modelPath(model.slug)} className="btn btn-primary btn-md">
            View full details
          </Link>
        </div>
        {model.image && (
          <div className="explorer__image">
            <Image {...model.image} alt={model.image.alt} sizes="(max-width: 900px) 90vw, 480px" />
          </div>
        )}
      </div>

      <dl className="explorer__stats">
        {model.stats?.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function ComingSoon({ model }: { model: ModelOverview }) {
  return (
    <div className="explorer__teaser">
      <div>
        <p className="explorer__badge">
          <span aria-hidden="true" />
          Coming soon
        </p>
        <h3 className="explorer__name">{model.name}</h3>
        <p className="explorer__summary">
          Details for this model are on the way. Contact us to ask about availability.
        </p>
        <Link href="/contact" className="btn btn-primary btn-md">
          Contact us
        </Link>
      </div>
    </div>
  );
}
