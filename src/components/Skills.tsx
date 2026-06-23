"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { skills } from "@/data/profile";

export default function Skills() {
  return (
    <section id="skills" className="section-pad px-6" style={{ background: "var(--bg-soft)" }}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wide" style={{ color: "var(--accent-2)" }}>
            Compétences
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-poppins)" }}>
            Une stack hybride : web, data &amp; architecture
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.08}>
              <div
                className="h-full rounded-2xl border p-6"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                <h3 className="mb-5 text-lg font-semibold" style={{ fontFamily: "var(--font-poppins)" }}>
                  {group.category}
                </h3>
                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div key={item.name}>
                      <div className="mb-1.5 flex justify-between text-sm">
                        <span>{item.name}</span>
                        <span style={{ color: "var(--fg-muted)" }}>{item.level}%</span>
                      </div>
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full"
                        style={{ background: "var(--border)" }}
                      >
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: "linear-gradient(90deg, var(--accent), var(--accent-2))" }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
