import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MARKOJAN PROJECT — One mind. Endless ideas.",
  description:
    "Creative studio specializing in bold brand identities, memorable websites, digital experiences, and AI product systems. Jakarta · Global Reach.",
  openGraph: {
    title: "MARKOJAN PROJECT — One mind. Endless ideas.",
    description:
      "Creating bold identities, memorable websites, and digital experiences that stand out.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F7F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-[#F7F7F5] text-[#081740]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
