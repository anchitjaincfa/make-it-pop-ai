import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Make It Pop — Creative decisions, with receipts",
    template: "%s · Make It Pop",
  },
  description:
    "Turn messy stakeholder input into evidence-backed creative direction, divergent routes, and an approval-ready brief.",
  applicationName: "Make It Pop",
  icons: [{ rel: "icon", url: "/mark.svg", type: "image/svg+xml" }],
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f3f0e7",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
