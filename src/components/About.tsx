import Image from "next/image";
import Reveal from "./Reveal";
import { about } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section-pad px-6">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
        <Reveal className="mx-auto w-48 sm:w-56 lg:mx-0 lg:w-full">
          <div
            className="relative aspect-[4/5] overflow-hidden rounded-2xl border"
            style={{ borderColor: "var(--border)" }}
          >
            <Image
              src="/images/portrait-about.jpg"
              alt="Malick Fadika"
              width={400}
              height={500}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-wide" style={{ color: "var(--accent-2)" }}>
              À propos
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-poppins)" }}>
              Du code à l&apos;architecture, de la donnée terrain à la décision
            </h2>
          </Reveal>

          <div className="mt-8 space-y-5 text-base leading-relaxed sm:text-lg" style={{ color: "var(--fg-muted)" }}>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
