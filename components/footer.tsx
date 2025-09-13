import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  DribbbleIcon,
  GithubIcon,
  TwitchIcon,
  TwitterIcon,
} from "lucide-react";
import Link from "next/link";
import CurrentYear from "@/components/current-year";

const footerLinks = [
  {
    title: "Beranda",
    href: "/",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Tentang",
    href: "/about",
  },
  {
    title: "Kontak",
    href: "/contact",
  },
  {
    title: "RSS Feed",
    href: "/rss.xml",
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
  },
];

const Footer = () => {
  return (
    <footer className="dark:border-t mt-40 dark bg-background text-foreground">
      <div className="max-w-(--breakpoint-xl) mx-auto">
        <div className="py-12 flex flex-col sm:flex-row items-start justify-between gap-x-8 gap-y-10 px-6 xl:px-0">
          <div>
            {/* Logo */}
            <span
              className="text-3xl font-extrabold bg-gradient-to-t from-black via-gray-500 to-white bg-clip-text text-transparent select-none"
              style={{
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              alatlacak.com
            </span>

            <ul className="mt-6 flex items-center gap-4 flex-wrap">
              {footerLinks.map(({ title, href }) => (
                <li key={title}>
                  <Link
                    href={href}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe Newsletter */}
          <div className="max-w-xs w-full">
            <span className="font-semibold">Tetap terhubung</span>
            <form className="mt-6 flex items-center gap-2">
              <Input type="email" placeholder="Masukkan email Anda" />
              <Button>Berlangganan</Button>
            </form>
          </div>
        </div>
        <Separator />
        <div className="py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6 xl:px-0">
          {/* Copyright */}
          <span className="text-muted-foreground text-center sm:text-start">
            &copy; <CurrentYear /> Cek Nomor HLR Indonesia. Layanan menampilkan perkiraan lokasi
            berdasarkan HLR operator, bukan lokasi GPS real-time.
          </span>

          <div className="flex items-center gap-5 text-muted-foreground">
            <Link href="#" target="_blank" aria-label="Twitter">
              <TwitterIcon className="h-5 w-5" />
            </Link>
            <Link href="#" target="_blank" aria-label="Dribbble">
              <DribbbleIcon className="h-5 w-5" />
            </Link>
            <Link href="#" target="_blank" aria-label="Twitch">
              <TwitchIcon className="h-5 w-5" />
            </Link>
            <Link href="#" target="_blank" aria-label="Github">
              <GithubIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
