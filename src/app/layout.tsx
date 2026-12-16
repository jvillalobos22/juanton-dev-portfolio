import type { Metadata } from "next";
import { spaceGrotesk, sourceSerif, jetbrainsMono } from "./font";
import "./globals.css";

export const metadata: Metadata = {
  title: "Juan Villalobos — Agentic Engineer",
  description:
    "Staff-level engineering lead building AI-native, agentic development workflows. Full stack: React, Node, Terraform, cloud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
