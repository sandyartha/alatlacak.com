import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Marquee from "@/components/ui/marquee";
import Link from "next/link";
import React, { ComponentProps } from "react";

const testimonials = [
  {
    id: 1,
    name: "Andi Pratama",
    designation: "Owner",
    company: "CV Maju Jaya",
    testimonial:
      "Cek nomor HLR membantu tim kami memvalidasi data pelanggan dengan cepat. Praktis dan informatif.",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Siti Lestari",
    designation: "Data Analyst",
    company: "InsightPlus",
    testimonial:
      "Kami gunakan untuk segmentasi berdasarkan asal operator. Sangat membantu untuk kebutuhan analitik ringan.",
    avatar: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    id: 3,
    name: "Budi Santoso",
    designation: "IT Support",
    company: "Nusantara Retail",
    testimonial:
      "Hasilnya jelas: provider, wilayah HLR, dan catatan penting. Cukup untuk verifikasi awal.",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    name: "Dewi Anggraini",
    designation: "Marketing Specialist",
    company: "BrandGrow",
    testimonial:
      "Konten jelas dan tidak berlebihan. Penting: ini bukan pelacakan GPS, jadi aman untuk privasi.",
    avatar: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    id: 5,
    name: "Rizky Mahendra",
    designation: "Developer",
    company: "DevHouse",
    testimonial:
      "Integrasi ke sistem internal mudah. Format nomor otomatis dinormalisasi, ini fitur favorit kami.",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    id: 6,
    name: "Lina Putri",
    designation: "Product Manager",
    company: "AppsHub",
    testimonial:
      "UI sederhana dan informatif. Tim kami menggunakannya untuk validasi sebelum kampanye SMS.",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
];

const Testimonials = () => (
  <div id="testimonials" className="flex justify-center items-center py-20">
    <div className="h-full w-full">
      <h2 className="mb-12 text-4xl md:text-5xl font-bold text-center tracking-tight px-6">
        Testimoni Pengguna
      </h2>
      <div className="relative">
        <div className="z-10 absolute left-0 inset-y-0 w-[15%] bg-linear-to-r from-background to-transparent" />
        <div className="z-10 absolute right-0 inset-y-0 w-[15%] bg-linear-to-l from-background to-transparent" />
        <Marquee pauseOnHover className="[--duration:20s]">
          <TestimonialList />
        </Marquee>
        <Marquee pauseOnHover reverse className="mt-0 [--duration:20s]">
          <TestimonialList />
        </Marquee>
      </div>
    </div>
  </div>
);

const TestimonialList = () =>
  testimonials.map((testimonial) => (
    <div
      key={testimonial.id}
      className="min-w-96 max-w-sm bg-accent/80 dark:bg-accent/20 rounded-xl p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarFallback className="text-xl font-medium bg-primary text-primary-foreground">
              {testimonial.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-lg font-semibold">{testimonial.name}</p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{testimonial.designation}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" asChild>
          <Link href="#" target="_blank">
            <TwitterLogo className="w-4 h-4" />
          </Link>
        </Button>
      </div>
      <p className="mt-5 text-[17px] text-gray-800 dark:text-gray-200">{testimonial.testimonial}</p>
    </div>
  ));

const TwitterLogo = (props: ComponentProps<"svg">) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <title>X</title>
    <path
      fill="currentColor"
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
    />
  </svg>
);

export default Testimonials;
