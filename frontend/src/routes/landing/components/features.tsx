const features = [
  ["01", "Pocos ADS", "Solo lo que quieres ver, sin interrupciones."],
  ["02", "4K HDR", "Imagen nítida en cualquier pantalla."],
  ["03", "Sin ataduras", "Cancela cuando quieras, en un clic."],
];

export default function FeaturesLanding() {
  return (
    <>
      <section id="features" className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-3">
          {features.map(([n, t, d]) => (
            <div key={n}>
              <span className="text-xs text-primary">{n}</span>
              <h3 className="font-display mt-3 text-2xl">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
