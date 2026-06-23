"use client";

import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/data/profile";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Contact portfolio — ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="section-pad px-6">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wide text-center" style={{ color: "var(--accent-2)" }}>
            Contact
          </p>
          <h2
            className="mt-2 text-center text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Travaillons ensemble sur des systèmes digitaux impactants
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border p-4 transition-transform hover:-translate-y-0.5"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                <Mail size={18} style={{ color: "var(--accent)" }} />
                <span className="text-sm">{profile.email}</span>
              </a>
              <a
                href={profile.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border p-4 transition-transform hover:-translate-y-0.5"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              >
                <Phone size={18} style={{ color: "var(--accent)" }} />
                <span className="text-sm">{profile.phone} (WhatsApp)</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                required
                name="name"
                placeholder="Votre nom"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              />
              <input
                required
                type="email"
                name="email"
                placeholder="Votre email"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              />
              <textarea
                required
                name="message"
                placeholder="Votre message"
                rows={4}
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                <Send size={16} /> Envoyer le message
              </button>
              {status === "sent" && (
                <p className="text-sm" style={{ color: "var(--accent-green)" }}>
                  Votre client mail va s&apos;ouvrir pour finaliser l&apos;envoi.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
