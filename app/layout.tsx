import type { Metadata, Viewport } from "next";
import { Google_Sans_Flex, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { profile, site } from "@/lib/content";
import { barColour } from "@/lib/metadata";

// Material You's own typeface. The optical-size axis keeps big headings tight and body text open.
const googleSansFlex = Google_Sans_Flex({
  variable: "--font-gsf",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// For code and terminal output.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: profile.name,
  authors: [{ name: profile.name, url: site.url }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  ...barColour("#fcf8f2", "#18120e"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // Smooth scrolling is only for links within a page. With this, a new page opens at the top right away.
      data-scroll-behavior="smooth"
      className={`${googleSansFlex.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
