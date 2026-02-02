import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IntakeAI — The AI Receptionist That Never Sleeps",
  description: "AI-powered lead intake for law firms. Turn every lead into a client with 24/7 intelligent intake, qualification, and routing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen gradient-mesh antialiased">
        {children}
      </body>
    </html>
  );
}
