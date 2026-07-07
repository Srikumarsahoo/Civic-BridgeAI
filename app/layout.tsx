import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CivicBridge AI",
  description:
    "GenAI-powered civic platform for services, complaints, document guidance, and transparent public workflows."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
