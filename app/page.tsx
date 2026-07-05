import HeroSection from "@/components/ui/hero-section";

const WORKS = [
  { no: "01", title: "Halflight", kind: "Narrative feature", year: "2026" },
  { no: "02", title: "Sirena", kind: "Music video", year: "2025" },
  { no: "03", title: "North of Nothing", kind: "Documentary short", year: "2025" },
  { no: "04", title: "Vetra — Motion", kind: "Commercial", year: "2024" },
];

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />

      {/* Selected work — gives the smooth scroll and hero parallax room to breathe */}
      <section className="mx-auto max-w-6xl px-4 py-32 md:px-8">
        <p className="text-label text-muted-foreground">Scene 02 — Selected work</p>
        <ul className="mt-10">
          {WORKS.map((work) => (
            <li key={work.no} className="group border-t border-border last:border-b">
              <a
                href="#"
                className="grid grid-cols-[auto_1fr_auto] items-baseline gap-6 py-8 transition-colors duration-(--duration-micro) hover:text-ember"
              >
                <span className="text-label text-muted-foreground">{work.no}</span>
                <span className="font-display text-3xl tracking-[var(--tracking-display)] md:text-5xl">
                  {work.title}
                </span>
                <span className="text-label text-right text-muted-foreground">
                  {work.kind} — {work.year}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="flex items-center justify-between border-t border-border px-4 py-8 md:px-16">
        <span className="text-label text-muted-foreground">© 2026 Mara Volk</span>
        <span className="text-label text-muted-foreground">Fin.</span>
      </footer>
    </main>
  );
}
