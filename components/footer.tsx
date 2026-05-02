import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Map,
  BatteryCharging,
  Tag
} from "lucide-react";
// Assuming we don't have a tiktok icon in lucide-react standard, we can use a generic or omit. 
// Actually, lucide-react has some, we'll just use a placeholder or check if available. We'll use a generic icon if needed, or omit it. Let's stick to standard social icons.

export default function Footer() {
  return (
    <footer className="bg-background text-muted-foreground py-8 lg:py-16 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 mb-8 lg:mb-16">

          {/* LEFT COLUMN - Company Info */}
          <div className="flex flex-col space-y-6 lg:space-y-10">
            {/* Logo/Brand */}
            <div className="flex items-center gap-3 text-foreground">
              <div className="bg-primary/20 p-2 rounded-lg">
                <BatteryCharging className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Siswanto Aki</span>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-foreground font-semibold mb-2 lg:mb-4 text-base lg:text-lg">Alamat</h3>
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Kanggotan No. 21, Pleret, Bantul<br />
                  Yogyakarta 55791
                </p>
              </div>
            </div>

            {/* Information */}
            <div>
              <h3 className="text-foreground font-semibold mb-2 lg:mb-4 text-base lg:text-lg">Informasi</h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 shrink-0" />
                  <span>0813 5400 7400 / 0882 2796 8449</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 shrink-0" />
                  <span>info@siswantoaki.com</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p>Senin - Sabtu: 08.00 - 21.00 WIB</p>
                    <p>Minggu: 10.00 - 21.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-foreground font-semibold mb-2 lg:mb-4 text-base lg:text-lg">Sosial Media</h3>
              <div className="flex items-center gap-3">
                <Link href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-foreground">
                  <Tag className="w-5 h-5" />
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-foreground">
                  <Tag className="w-5 h-5" />
                </Link>
                {/* TikTok Placeholder using a simple custom SVG or text if lucide lacks it */}
                <Link href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors font-bold text-sm text-foreground">
                  TK
                </Link>
                <Link href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-foreground">
                  <Map className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Selected Articles */}
          <div>
            <h3 className="text-foreground font-bold tracking-widest text-sm mb-4 lg:mb-8 uppercase">Artikel Pilihan</h3>
            <div className="flex flex-col gap-4 lg:gap-6">

              {/* Article Item 1 */}
              <Link href="/artikel" className="group flex gap-5 items-start">
                <div className="relative w-20 h-20 lg:w-24 lg:h-24 shrink-0 rounded-xl overflow-hidden bg-muted border border-border/50">
                  <Image
                    src="/images/article_engine.png"
                    alt="Mobil Susah Distarter"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1 block">Tips</span>
                  <h4 className="text-foreground font-bold text-sm sm:text-base leading-snug mb-2 group-hover:text-primary transition-colors">
                    Mobil Susah Distarter Pagi Hari: Apakah Aki atau Masalah Lain?
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                    Mobil susah distarter pagi hari? Jangan buru-buru ganti aki! Temukan penyebab umum seperti aki lemah, busi kotor, pompa...
                  </p>
                </div>
              </Link>

              {/* Article Item 2 */}
              <Link href="/artikel" className="group flex gap-5 items-start">
                <div className="relative w-20 h-20 lg:w-24 lg:h-24 shrink-0 rounded-xl overflow-hidden bg-muted border border-border/50">
                  <Image
                    src="/images/article_mechanic.png"
                    alt="Persiapan Aki Mobil"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1 block">Tips</span>
                  <h4 className="text-foreground font-bold text-sm sm:text-base leading-snug mb-2 group-hover:text-primary transition-colors">
                    Persiapan Aki Mobil Jelang Mudik Lebaran 2026: Checklist Lengkap
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                    Jangan sampai perjalanan mudik terganggu karena aki mobil tekor! Simak panduan lengkap persiapan dan perawatan aki mobil...
                  </p>
                </div>
              </Link>

              {/* Article Item 3 */}
              <Link href="/artikel" className="group flex gap-5 items-start">
                <div className="relative w-20 h-20 lg:w-24 lg:h-24 shrink-0 rounded-xl overflow-hidden bg-muted border border-border/50">
                  <Image
                    src="/images/article_engine.png"
                    alt="Cara Memilih Aki"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110 grayscale"
                  />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1 block">Tips</span>
                  <h4 className="text-foreground font-bold text-sm sm:text-base leading-snug mb-2 group-hover:text-primary transition-colors">
                    Cara Memilih Aki yang Tepat untuk Mobil Anda: Panduan Lengkap
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
                    Bingung memilih aki mobil? Simak panduan lengkap cara memilih aki yang tepat berdasarkan kapasitas, jenis, dan spesifikasi...
                  </p>
                </div>
              </Link>

            </div>
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="pt-6 lg:pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 Siswanto Aki. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <Link href="/kebijakan-pengembalian" className="hover:text-foreground transition-colors">Kebijakan Pengembalian</Link>
            <span>·</span>
            <span>dibuat dan didesain oleh <Link href="#" className="text-foreground hover:text-primary transition-colors underline underline-offset-2">risewise.dev</Link></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
