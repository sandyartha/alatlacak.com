import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import Section from "@/components/section";

export const metadata = {
  title: "About Us - PureLanding",
  description: "Learn more about our mission to create beautiful, modern web experiences with Next.js and Tailwind CSS.",
  openGraph: {
    title: "About Us - PureLanding",
    description: "Learn more about our mission to create beautiful, modern web experiences with Next.js and Tailwind CSS.",
    url: "https://shadcn-landing-page.vercel.app/about",
  },
};

export default function About() {
  return (
    <>
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Section>
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl xs:text-5xl sm:text-6xl font-bold tracking-tight mb-6">About</h1>
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p>
                Kami berfokus membuat pengalaman web yang sederhana, cepat, dan mudah digunakan.
                Halaman ini hanya menampilkan konten teks agar tetap ringan dan jelas.
              </p>
              <p>
                Misi kami adalah membantu pengguna mendapatkan informasi dengan cepat tanpa distraksi.
                Jika Anda membutuhkan bantuan atau ingin berkolaborasi, silakan hubungi kami melalui halaman kontak.
              </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
