import {
  BadgeDollarSign,
  Route,
  ShieldCheck,
  Truck,
  Undo2,
  UserRoundCheck,
} from "lucide-react";

const faq = [
  {
    icon: Route,
    question: "Apa itu cek lokasi nomor berdasarkan HLR?",
    answer:
      "HLR (Home Location Register) adalah basis data operator yang menyimpan informasi registrasi nomor. Layanan ini menampilkan perkiraan lokasi wilayah registrasi SIM, bukan lokasi GPS real-time.",
  },
  {
    icon: ShieldCheck,
    question: "Apakah hasilnya akurat?",
    answer:
      "Hasil menampilkan wilayah perkiraan berdasarkan data HLR operator. Akurasi bergantung pada data operator dan tidak mewakili lokasi pengguna saat ini.",
  },
  {
    icon: UserRoundCheck,
    question: "Untuk apa layanan ini digunakan?",
    answer:
      "Validasi data pelanggan, mengetahui asal operator, mendukung kebutuhan bisnis (fraud check ringan), dan verifikasi nomor sebelum dihubungi.",
  },
  {
    icon: BadgeDollarSign,
    question: "Apakah layanan ini berbayar?",
    answer:
      "Saat ini layanan dapat digunakan gratis untuk kebutuhan dasar. Untuk penggunaan bisnis atauskalabilitas tinggi, hubungi kami.",
  },
  {
    icon: Truck,
    question: "Apakah bisa melacak lokasi real-time pengguna?",
    answer:
      "Tidak. Layanan ini tidak melacak GPS atau lokasi real-time. Hanya menampilkan informasi HLR dari operator.",
  },
  {
    icon: Undo2,
    question: "Nomor saya tidak ditemukan, apa yang harus dilakukan?",
    answer:
      "Pastikan format nomor benar (08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx). Jika masih gagal, kemungkinan prefix belum didukung.",
  },
];

const FAQ = () => {
  return (
    <div
      id="faq"
      className="min-h-screen flex items-center justify-center px-6 py-12 xs:py-20"
    >
      <div className="max-w-(--breakpoint-lg)">
        <h2 className="text-3xl xs:text-4xl md:text-5xl leading-[1.15]! font-bold tracking-tight text-center">
          Pertanyaan yang Sering Diajukan
        </h2>
        <p className="mt-3 xs:text-lg text-center text-muted-foreground">
          Jawaban singkat seputar layanan cek nomor HLR dan lokasi kartu SIM.
        </p>

        <div className="mt-12 grid md:grid-cols-2 bg-background rounded-xl overflow-hidden outline outline-[1px] outline-border outline-offset-[-1px]">
          {faq.map(({ question, answer, icon: Icon }) => (
            <div key={question} className="border p-6 -mt-px -ml-px">
              <div className="h-8 w-8 xs:h-10 xs:w-10 flex items-center justify-center rounded-full bg-accent">
                <Icon className="h-4 w-4 xs:h-6 xs:w-6" />
              </div>
              <div className="mt-3 mb-2 flex items-start gap-2 text-lg xs:text-[1.35rem] font-semibold tracking-tight">
                <span>{question}</span>
              </div>
              <p className="text-sm xs:text-base">{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
