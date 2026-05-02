import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Tag, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ArtikelPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 pb-32">
      {/* Header Spacer */}
      <div className="h-32 w-full" />

      <main className="container mx-auto px-6 max-w-7xl">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase border rounded-full border-border bg-card">
            <Tag className="w-3.5 h-3.5 text-primary" />
            <span>Jurnal Siswanto</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/60">
            Wawasan Otomotif & <br className="hidden md:block" />
            Perawatan Aki
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground font-light leading-relaxed">
            Panduan eksklusif, tips teknis, dan informasi terbaru agar kendaraan Anda selalu dalam performa puncak.
          </p>
        </div>

        {/* BENTO GRID RECENT ARTICLES */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight">Terbaru & Sorotan</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-6">
            {/* Featured Article - Spans 2 columns */}
            <Link href="/artikel/tanda-aki-lemah" className="lg:col-span-2 group relative overflow-hidden rounded-2xl lg:rounded-3xl bg-card border border-border/50 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 flex flex-col justify-end h-[320px] md:h-[400px] lg:h-[520px]">
              <div className="absolute inset-0 z-0">
                <Image
                  src="/images/article_mechanic.png"
                  alt="Mekanik memeriksa aki"
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105 opacity-70 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent lg:via-background/60" />
              </div>
              
              <div className="relative z-10 p-5 md:p-8 lg:p-10">
                <div className="flex items-center gap-2 lg:gap-3 mb-3 lg:mb-5">
                  <span className="px-2.5 py-1 lg:px-3 lg:py-1.5 text-[9px] lg:text-[10px] font-black uppercase tracking-widest bg-primary text-primary-foreground rounded-full shadow-lg shadow-primary/20">
                    Edukasi
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] lg:text-xs text-foreground font-medium bg-background/50 backdrop-blur-md px-2.5 py-1 lg:px-3 lg:py-1.5 rounded-full border border-white/10">
                    <Clock className="w-3 lg:w-3.5 h-3 lg:h-3.5" />
                    <span>5 min read</span>
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-5xl font-bold mb-2 lg:mb-4 tracking-tight leading-[1.15] group-hover:text-primary transition-colors">
                  7 Tanda Aki Mobil Anda Harus Segera Diganti
                </h3>
                <p className="text-foreground/80 line-clamp-2 max-w-2xl font-light text-sm lg:text-lg mb-4 lg:mb-8 hidden md:block">
                  Jangan tunggu sampai mogok di jalan. Kenali ciri-ciri kelistrikan yang mulai melemah dan kapan waktu yang tepat untuk melakukan pergantian.
                </p>
                <div className="inline-flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                  Baca Artikel
                  <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Side Articles column */}
            <div className="flex flex-col gap-3 lg:gap-6 h-full">
              {/* Secondary Article 1 */}
              <Link href="/artikel/kapasitas-aki" className="group relative overflow-hidden rounded-2xl lg:rounded-3xl bg-card border border-border/50 hover:border-border hover:shadow-xl transition-all duration-500 flex flex-col flex-1 min-h-[160px] lg:min-h-[240px]">
                <div className="absolute inset-0 z-0">
                  <Image
                    src="/images/article_engine.png"
                    alt="Engine bay"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-30 group-hover:opacity-50 grayscale-[0.3]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-background/10" />
                </div>
                <div className="relative z-10 p-5 lg:p-8 flex flex-col h-full justify-end">
                  <div className="flex items-center gap-3 mb-2 lg:mb-4">
                    <span className="px-2 py-0.5 lg:px-2.5 lg:py-1 text-[9px] lg:text-[10px] font-black uppercase tracking-widest bg-foreground text-background rounded-full">
                      Panduan
                    </span>
                  </div>
                  <h3 className="text-lg lg:text-2xl font-bold mb-2 tracking-tight leading-snug group-hover:text-primary transition-colors">
                    Memilih Kapasitas Aki yang Tepat untuk SUV
                  </h3>
                  <div className="flex items-center justify-between mt-auto pt-3 lg:pt-5 border-t border-border/40">
                    <span className="text-[10px] lg:text-xs text-muted-foreground font-medium">29 Apr 2026</span>
                    <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>

              {/* Secondary Article 2 (No image, minimal style) */}
              <Link href="/artikel/teknologi-agm" className="group relative overflow-hidden rounded-2xl lg:rounded-3xl bg-muted/10 border border-border/50 hover:border-primary/30 hover:bg-muted/30 transition-all duration-500 flex flex-col flex-1 p-5 lg:p-8 min-h-[160px] lg:min-h-[220px] justify-between">
                <div>
                  <div className="flex items-center gap-1.5 lg:gap-2 mb-2 lg:mb-4 text-muted-foreground">
                    <Tag className="w-3 lg:w-4 h-3 lg:h-4 text-primary" />
                    <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-primary">Teknologi</span>
                  </div>
                  <h3 className="text-lg lg:text-xl font-bold mb-2 lg:mb-3 tracking-tight leading-snug group-hover:text-primary transition-colors">
                    Mengenal Teknologi Aki AGM pada Mobil Modern
                  </h3>
                  <p className="text-xs lg:text-sm text-muted-foreground font-light line-clamp-2 hidden md:block">
                    Mengapa mobil dengan fitur Start-Stop membutuhkan jenis aki khusus?
                  </p>
                </div>
                <div className="flex items-center justify-between mt-4 lg:mt-6">
                  <span className="text-[10px] lg:text-xs text-muted-foreground font-medium">25 Apr 2026</span>
                  <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-background border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors shadow-sm">
                    <ArrowRight className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>
        
        {/* REGULAR ARTICLE LIST */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold tracking-tight">Semua Artikel</h2>
            <Button variant="outline" className="rounded-full text-xs font-bold uppercase tracking-wider">
              Lihat Kategori
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group flex flex-col gap-4 cursor-pointer">
                <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-muted/30 border border-border/50">
                   <div className="absolute inset-0 bg-gradient-to-tr from-muted/50 to-transparent z-10" />
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 bg-background/20 backdrop-blur-sm">
                     <Button size="icon" className="rounded-full bg-primary text-primary-foreground scale-0 group-hover:scale-100 transition-transform duration-300">
                       <ArrowRight className="w-4 h-4" />
                     </Button>
                   </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Tips & Trik</span>
                    <span className="text-xs text-muted-foreground font-medium">• 12 Apr 2026</span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight leading-snug group-hover:text-primary transition-colors mb-2">
                    Cara Membersihkan Terminal Aki yang Berkerak dengan Aman
                  </h3>
                  <p className="text-sm text-muted-foreground font-light line-clamp-2">
                    Terminal aki yang kotor dapat menghambat aliran listrik. Ikuti panduan praktis ini untuk membersihkannya sendiri di rumah.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
