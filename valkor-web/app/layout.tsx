import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { CustomCursor } from "@/components/providers/custom-cursor"
import { Preloader } from "@/components/providers/preloader"
import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { TooltipProvider } from "@/components/ui/tooltip"
import es from "@/content/es"
import { PRELOADER_INIT_SCRIPT } from "@/lib/preloader-shared"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  // TODO [PENDIENTE] dominio definitivo; define NEXT_PUBLIC_SITE_URL en producción.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: es.meta.title,
  description: es.meta.description,
  openGraph: {
    title: es.meta.title,
    description: es.meta.description,
    locale: "es_MX",
    type: "website",
    siteName: "Valkor",
  },
  twitter: { card: "summary_large_image", title: es.meta.title, description: es.meta.description },
}

export const viewport: Viewport = {
  themeColor: "#151414",
  colorScheme: "dark",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`dark ${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide antes del primer pintado si se muestra el preloader */}
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_INIT_SCRIPT }} />
        <noscript>
          <style>{`#preloader{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-full bg-background">
        <TooltipProvider delayDuration={150}>
          <SmoothScroll>
            <Preloader />
            <a
              href="#contenido"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-black"
            >
              Saltar al contenido
            </a>
            <Navbar />
            <main id="contenido">{children}</main>
            <Footer />
          </SmoothScroll>
        </TooltipProvider>
        <CustomCursor />
      </body>
    </html>
  )
}
