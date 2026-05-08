import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorkSlack Tracker — Honest Productivity for Remote Developers",
  description: "Anonymously track your actual work vs. slack time. Understand your real productivity patterns without surveillance. Privacy-first, client-side data."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="27349ffb-6ac0-46f7-96d1-5892f450cef1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
