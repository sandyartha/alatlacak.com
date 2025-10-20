import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import React from "react";
import LogoCloud from "./logo-cloud";

const Hero = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] flex flex-col items-center py-12 xs:py-16 sm:py-20 px-4 xs:px-6">
      <div className="flex items-center justify-center">
        <div className="text-center max-w-2xl">
          <Badge className="bg-primary rounded-full py-1 border-none">
            Layanan Cek Lokasi Nomor HLR Indonesia 🚩
          </Badge>
          <h1 className="mt-6 text-[2rem] xs:text-[2.5rem] sm:text-[3rem] md:text-[3.5rem] font-bold leading-[1.2] tracking-tight">
            Lacak Lokasi Nomor Telepon Berdasarkan HLR Indonesia
          </h1>
          <p className="mt-6 max-w-[60ch] xs:text-lg">
            Lacak perkiraan lokasi kartu SIM dan asal operator melalui data HLR.
            Bukan pelacakan GPS real-time. Cocok untuk validasi pelanggan,
            kebutuhan bisnis, dan pengecekan asal operator. 📍
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center sm:justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto rounded-full text-base"
            >
              Mulai Cek <ArrowUpRight className="h-5! w-5!" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-full text-base shadow-none"
            >
              <CirclePlay className="h-5! w-5!" /> Cara Kerja
            </Button>
          </div>
        </div>
      </div>
      <LogoCloud className="mt-24 max-w-3xl mx-auto" />
    </div>
  );
};

export default Hero;
