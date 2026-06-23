import Reveal from "./Reveal";
import { projects } from "@/data/profile";

export default function Projects() {
  return (
    <section id="projects" className="section-pad px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wide" style={{ color: "var(--accent-2)" }}>
            Projets
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-poppins)" }}>
            Études de cas
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div
                className="flex h-full flex-col rounded-2xl border p-6"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                <h3 className="text-lg font-semibold" style={{ fontFamily: "var(--font-poppins)" }}>
                  {p.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  <span className="font-medium" style={{ color: "var(--fg)" }}>Objectif — </span>
                  {p.objective}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border px-3 py-1 text-xs"
                      style={{ borderColor: "var(--border)", color: "var(--accent-2)" }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  <span className="font-medium" style={{ color: "var(--fg)" }}>Difficulté — </span>
                  {p.difficulty}
                </p>

                <p className="mt-4 text-sm font-medium" style={{ color: "var(--accent-green)" }}>
                  Résultat — {p.result}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
