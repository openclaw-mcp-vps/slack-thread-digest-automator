import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Thread Digest Automator — Auto-summarize long Slack threads",
  description: "Automatically generates AI summaries of lengthy Slack threads and posts them as replies, saving teams from reading through dozens of messages."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="60684038-59e0-430b-8699-13df1e883471"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
