import Reveal from "./Reveal";
import { education, certifications } from "@/data/profile";

export default function Education() {
  return (
    <section id="education" className="section-pad px-6" style={{ background: "var(--bg-soft)" }}>
      <div className="mx-auto max-w-5xl grid gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-wide" style={{ color: "var(--accent-2)" }}>
              Formation
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-poppins)" }}>
              Éducation
            </h2>
          </Reveal>

          <div className="mt-8 space-y-6">
            {education.map((ed, i) => (
              <Reveal key={ed.degree} delay={i * 0.06}>
                <div className="rounded-xl border p-5" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                  <p className="text-xs font-medium" style={{ color: "var(--accent-2)" }}>{ed.period}</p>
                  <h3 className="mt-1 font-semibold">{ed.degree}</h3>
                  <p className="text-sm" style={{ color: "var(--fg-muted)" }}>{ed.school}</p>
                  {ed.details.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {ed.details.map((d) => (
                        <li
                          key={d}
                          className="rounded-full border px-2.5 py-1 text-xs"
                          style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-wide" style={{ color: "var(--accent-2)" }}>
              Certifications
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-poppins)" }}>
              Formations complémentaires
            </h2>
          </Reveal>

          <div className="mt-8 space-y-6">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="rounded-xl border p-5" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="text-sm" style={{ color: "var(--fg-muted)" }}>{c.org}</p>
                  {c.details.length > 0 && (
                    <ul className="mt-3 space-y-1 text-sm" style={{ color: "var(--fg-muted)" }}>
                      {c.details.map((d) => (
                        <li key={d} className="flex gap-2">
                          <span style={{ color: "var(--accent)" }}>▸</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
