/** Top banner shared by every model page, in the same style as the other pages' heroes. */
export default function ModelHero({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <section className="lbt-hero lbt-hero--full" aria-labelledby="model-hero-heading">
      <div className="container lbt-hero__container">
        <div className="lbt-hero__content">
          <p className="hero__eyebrow">{eyebrow}</p>

          <h1 id="model-hero-heading" className="lbt-hero__title">
            <span className="lbt-hero__title-line lbt-hero__title-line--1">{title}</span>
          </h1>
        </div>
      </div>

      <div className="lbt-hero__bottom-border" aria-hidden="true" />
    </section>
  );
}
