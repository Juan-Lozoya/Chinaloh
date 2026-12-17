export default function HeroLanding() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-32 pt-24 md:pt-40">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Streaming
        </p>
        <h1 className="font-display max-w-4xl text-5xl leading-[1.05] tracking-tight md:text-8xl">
          Menos ruido.
          <br />
          Más historias<span className="text-primary">.</span>
        </h1>
        <p className="mt-8 max-w-md text-lg text-muted-foreground">
          Películas y series cuidadosamente seleccionadas, en una experiencia
          que no se interpone.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="#planes"
            className="rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Empieza gratis
          </a>
          <a
            href="#features"
            className="rounded-full border border-border px-8 py-4 text-sm transition-colors hover:bg-muted"
          >
            Saber más
          </a>
        </div>
      </section>
    </>
  );
}
