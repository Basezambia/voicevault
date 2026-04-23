import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Voice Preservation Vault — Preserve Your Family's Stories Forever",
  description:
    "Clone and preserve your loved ones' voices. Record family stories, milestones, and memories that can be relived for generations to come. A one-time premium voice time capsule.",
  keywords: [
    "voice preservation",
    "family stories",
    "voice cloning",
    "storytelling",
    "legacy",
    "memories",
    "grandparents",
  ],
  authors: [{ name: "Voice Preservation Vault" }],
  icons: {
    icon: "/logo-vault.png",
  },
  openGraph: {
    title: "Voice Preservation Vault — Preserve Your Family's Stories Forever",
    description:
      "Clone and preserve your loved ones' voices. Record family stories that last generations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster position="top-right" richColors />
      </body>
    </html>
  );
}
