import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import Section from "@/components/section";

export const metadata = {
  title: "Contact Us - PureLanding",
  description: "Get in touch with our team. We'd love to hear from you and help with your project.",
  openGraph: {
    title: "Contact Us - PureLanding",
    description: "Get in touch with our team. We'd love to hear from you and help with your project.",
    url: "https://shadcn-landing-page.vercel.app/contact",
  },
};

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Section>
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl xs:text-5xl sm:text-6xl font-bold tracking-tight mb-6">Contact</h1>
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p>
                Silakan hubungi kami melalui email: <strong>hello@purelanding.com</strong> atau telepon: <strong>+1 (555) 123-4567</strong>.
              </p>
              <p>
                Kami akan merespons secepatnya. Halaman ini hanya menampilkan konten teks untuk kesederhanaan dan kecepatan.
              </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
