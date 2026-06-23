import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Malick Fadika — Digital Architect & Software / Data Developer",
  description:
    "Portfolio de Malick Fadika, Junior Digital Architect et développeur software & data. Architecture logicielle, traçabilité agricole, systèmes d'information et data engineering en Afrique.",
  keywords: [
    "Malick Fadika",
    "software engineer",
    "digital architect",
    "data analyst",
    "Laravel developer",
    "React developer",
    "Africa tech",
    "Agritech Côte d'Ivoire",
  ],
  authors: [{ name: "Malick Fadika" }],
  openGraph: {
    title: "Malick Fadika — Digital Architect & Software / Data Developer",
    description:
      "Je construis des systèmes digitaux qui transforment les données en décisions.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans" style={{ fontFamily: "var(--font-inter)" }}>
        {children}
      </body>
    </html>
  );
}
