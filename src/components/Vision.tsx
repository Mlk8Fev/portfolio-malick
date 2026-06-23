import Reveal from "./Reveal";
import { vision, currentlyWorkingOn } from "@/data/profile";

export default function Vision() {
  return (
    <section id="vision" className="section-pad px-6" style={{ background: "var(--bg-soft)" }}>
      <div className="mx-auto max-w-5xl grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-wide" style={{ color: "var(--accent-2)" }}>
              Vision
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-poppins)" }}>
              Construire des systèmes qui servent le terrain
            </h2>
          </Reveal>

          <div className="mt-8 space-y-5 text-base leading-relaxed sm:text-lg" style={{ color: "var(--fg-muted)" }}>
            {vision.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div
            className="rounded-2xl border p-6"
            style={{ borderColor: "var(--border)", background: "var(--surface)" }}
          >
            <h3 className="flex items-center gap-2 font-semibold" style={{ fontFamily: "var(--font-poppins)" }}>
              <span className="h-2 w-2 rounded-full" style={{ background: "var(--accent-green)" }} />
              Currently working on
            </h3>
            <ul className="mt-4 space-y-3 text-sm" style={{ color: "var(--fg-muted)" }}>
              {currentlyWorkingOn.map((item) => (
                <li key={item} className="flex gap-2">
                  <span style={{ color: "var(--accent)" }}>▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
