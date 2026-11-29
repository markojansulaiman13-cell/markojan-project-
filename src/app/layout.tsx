import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://markojanproject.com"),
  title: "MARKOJAN PROJECT — One mind. Endless ideas.",
  description:
    "Creative studio specializing in bold brand identities, memorable websites, digital experiences, and AI product systems. Jakarta · Global Reach.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MARKOJAN PROJECT — One mind. Endless ideas.",
    description:
      "Creating bold identities, memorable websites, and digital experiences that stand out.",
    url: "https://markojanproject.com",
    siteName: "MARKOJAN PROJECT",
    type: "website",
    images: [
      {
        url: "/media/showreel-poster.png",
        width: 1920,
        height: 1080,
        alt: "MARKOJAN PROJECT — One mind. Endless ideas.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MARKOJAN PROJECT — One mind. Endless ideas.",
    description:
      "Creating bold identities, memorable websites, and digital experiences that stand out.",
    images: ["/media/showreel-poster.png"],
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-[#F7F7F5] text-[#081740]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
