import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer
      className="border-t px-6 py-8 text-center text-sm"
      style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
    >
      <p>
        © {new Date().getFullYear()} {profile.name}. Construit avec Next.js & Tailwind CSS.
      </p>
    </footer>
  );
}
