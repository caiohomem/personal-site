import type { Metadata } from "next"
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google"
import { SitePreferencesProvider } from "@/components/site-preferences"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://caiochagas.dev"),
  title: "Caio Chagas | Principal .NET Developer & AI Engineering Builder",
  description:
    "Principal .NET Developer and Backend Tech Lead focused on AI Engineering, agentic systems, developer automation, C#/.NET, Azure and autonomous coding agents.",
  keywords: [
    "Caio Chagas",
    "Principal .NET Developer",
    "Backend Tech Lead",
    "AI Engineering",
    "Agentic Systems",
    "C#",
    ".NET",
    "Azure",
    "Remote Startup",
  ],
  authors: [{ name: "Caio Chagas" }],
  creator: "Caio Chagas",
  openGraph: {
    title: "Caio Chagas | Principal .NET Developer & AI Engineering Builder",
    description:
      "Principal .NET Developer and Backend Tech Lead focused on AI Engineering, agentic systems, developer automation and autonomous coding agents.",
    type: "website",
    siteName: "Caio Chagas",
    locale: "en_US",
    url: "https://caiochagas.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Caio Chagas | Principal .NET Developer & AI Engineering Builder",
    description:
      "Principal .NET Developer and Backend Tech Lead focused on AI Engineering, agentic systems, developer automation and autonomous coding agents.",
  },
  alternates: {
    canonical: "https://caiochagas.dev",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                try {
                  const locale = localStorage.getItem('caio-site-locale');
                  const theme = localStorage.getItem('caio-site-theme');
                  if (locale === 'pt' || locale === 'en') document.documentElement.lang = locale;
                  const resolvedTheme = theme === 'light' ? 'light' : 'dark';
                  document.documentElement.dataset.theme = resolvedTheme;
                  document.documentElement.classList.toggle('theme-light', resolvedTheme === 'light');
                  document.documentElement.classList.toggle('theme-dark', resolvedTheme === 'dark');
                } catch (_) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} bg-background text-foreground`}>
        <SitePreferencesProvider>{children}</SitePreferencesProvider>
      </body>
    </html>
  )
}
