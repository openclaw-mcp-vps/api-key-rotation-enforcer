import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Rotation Enforcer — Automated Zero-Downtime Key Rotation",
  description: "Orchestrates API key rotation across services with rollback capabilities. Monitor, rotate, and secure your API keys automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c8c6da5f-27ec-4048-a960-bc32b9ec3759"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
