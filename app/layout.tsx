import type { Metadata } from "next";
import { Bebas_Neue, Space_Mono, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RAMSN — Video Editor & Motion Graphics Artist",
  description:
    "Freelance video editor and motion graphics artist specializing in documentary-style editing, cinematic color grading, and brand films.",
  keywords: [
    "video editor",
    "motion graphics",
    "documentary editor",
    "freelance video editor",
    "color grading",
    "after effects",
    "premiere pro",
    "India",
  ],
  openGraph: {
    title: "RAMSN — Video Editor & Motion Graphics Artist",
    description: "Cinematic storytelling through motion. Documentary-style editing, motion graphics, and brand films.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bebasNeue.variable} ${spaceMono.variable} ${bricolage.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
