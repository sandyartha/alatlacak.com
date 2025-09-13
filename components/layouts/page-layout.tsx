import { Navbar } from "@/components/navbar"
import Footer from "@/components/footer"
import Section from "@/components/section"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface PageLayoutProps {
  children: React.ReactNode
  title: string
  showBackButton?: boolean
  backUrl?: string
  backText?: string
}

export default function PageLayout({
  children,
  title,
  showBackButton = true,
  backUrl = "/",
  backText = "Kembali ke Beranda"
}: PageLayoutProps) {
  return (
    <>
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Section>
          <div className="max-w-4xl mx-auto">
            {showBackButton && (
              <Button variant="ghost" asChild className="mb-6">
                <Link href={backUrl}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  {backText}
                </Link>
              </Button>
            )}

            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-4xl xs:text-5xl sm:text-6xl font-bold tracking-tight mb-6">
                {title}
              </h1>
            </div>

            {/* Page Content */}
            <div className="prose prose-lg max-w-none dark:prose-invert">
              {children}
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  )
}