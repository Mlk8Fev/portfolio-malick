import Reveal from "./Reveal";
import { experiences } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section-pad px-6">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wide" style={{ color: "var(--accent-2)" }}>
            Expérience
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-poppins)" }}>
            Parcours professionnel
          </h2>
        </Reveal>

        <div className="mt-12 space-y-10 border-l pl-8" style={{ borderColor: "var(--border)" }}>
          {experiences.map((exp, i) => (
            <Reveal key={exp.role + exp.org} delay={i * 0.06} className="relative">
              <span
                className="absolute -left-[2.55rem] top-1.5 h-3 w-3 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              <p className="text-sm font-medium" style={{ color: "var(--accent-2)" }}>
                {exp.period}
              </p>
              <h3 className="mt-1 text-xl font-semibold" style={{ fontFamily: "var(--font-poppins)" }}>
                {exp.role}
              </h3>
              <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
                {exp.org}
              </p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {exp.context}
              </p>

              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
                {exp.mission.map((m, mi) => (
                  <li key={mi} className="flex gap-2">
                    <span style={{ color: "var(--accent)" }}>▸</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border px-3 py-1 text-xs"
                    style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
                  >
                    {s}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-sm font-medium" style={{ color: "var(--accent-green)" }}>
                Impact : {exp.impact}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
