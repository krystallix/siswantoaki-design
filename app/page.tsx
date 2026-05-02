import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Wrench,
  Clock,
  CheckCircle2,
  MessageCircle,
  Truck,
  RefreshCw,
  ShoppingCart
} from "lucide-react";
import { Button } from "@/components/ui/button";

const brands = [
  "GS ASTRA", "AMARON", "VARTA", "INCOE", "BOSCH", "YUASA", "MASSIV", "DELKOR", "MOTOLITE"
];

const previewProducts = [
  { id: 1, brand: "GS Astra", name: "Premium MF 55D23L", price: "Rp 1.250.000", spec: "12V • 60Ah", filter: "" },
  { id: 2, brand: "Amaron", name: "Hi-Life 55B24L", price: "Rp 1.100.000", spec: "12V • 45Ah", filter: "hue-rotate(15deg) saturate(1.2)" },
  { id: 3, brand: "Varta", name: "Blue Dynamic", price: "Rp 1.850.000", spec: "12V • 60Ah", filter: "grayscale(0.3) contrast(1.2)" },
  { id: 4, brand: "Incoe", name: "Gold NS70", price: "Rp 950.000", spec: "12V • 65Ah", filter: "hue-rotate(-20deg) brightness(1.1)" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/battery_hero_banner.webp"
            alt="Siswanto Aki Hero"
            fill
            priority
            className="object-cover opacity-80 object-center scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background via-background/80 to-background" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 mx-auto px-6 max-w-7xl flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 lg:px-4 lg:py-2 mb-6 lg:mb-8 text-[10px] lg:text-xs font-bold tracking-widest uppercase border rounded-full border-primary/30 bg-primary/10 text-primary backdrop-blur-md">
            <Zap className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>#1 Melayani Sepenuh Hati</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-6 lg:mb-8 text-transparent bg-clip-text bg-gradient-to-br from-foreground via-foreground to-foreground/40 leading-[1.1]">
            Aki Soak?<br />
            Kami siap membantu.
          </h1>

          <p className="max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground font-light mb-8 lg:mb-12 leading-relaxed px-4">
            Solusi terbaik kendaraan Anda dengan produk original, garansi resmi, dan layanan pasang di tempat untuk wilayah Jogja dan sekitarnya.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 w-full sm:w-auto px-6 sm:px-0">
            <Link href="/katalog" className="w-full sm:w-auto">
              <Button size="lg" className="w-full rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform duration-300 h-12 lg:h-14 px-8 text-sm lg:text-base">
                Konsultasi Gratis
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/artikel" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full rounded-full font-bold h-12 lg:h-14 px-8 text-sm lg:text-base border-border hover:bg-muted transition-colors">
                Lihat Katalog
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* BRAND MARQUEE */}
      <section className="py-6 lg:py-8 border-y border-border/50 bg-card overflow-hidden flex relative">
        <div
          className="flex w-max"
          style={{ animation: "marquee 30s linear infinite" }}
        >
          {[...brands, ...brands].map((brand, i) => (
            <div key={i} className="flex shrink-0 justify-center items-center px-10 lg:px-20">
              <span className="text-xl lg:text-3xl font-black text-muted-foreground/30 tracking-tighter uppercase whitespace-nowrap">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES / WHY CHOOSE US */}
      <section className="py-12 lg:py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-6 max-w-7xl">
          <div className="mb-8 lg:mb-10 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl lg:text-4xl font-extrabold tracking-tight mb-2 lg:mb-3">Kenapa Harus Memilih Kami?</h2>
            <p className="text-xs lg:text-base text-muted-foreground font-light">
              Pelayanan premium dan produk berkualitas tinggi adalah komitmen utama kami.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 lg:gap-4">
            {[
              { icon: ShieldCheck, title: "Garansi Resmi" },
              { icon: CheckCircle2, title: "Pengecekan Kualitas" },
              { icon: MessageCircle, title: "Konsultasi Gratis" },
              { icon: Truck, title: "Gratis Pengiriman" },
              { icon: Wrench, title: "Gratis Pasang" },
              { icon: Clock, title: "Tahan Lama" },
              { icon: Zap, title: "Daya Penuh" },
              { icon: RefreshCw, title: "Tukar Tambah" }
            ].map((feature, i) => (
              <div key={i} className="relative overflow-hidden flex flex-col items-center text-center p-3 lg:p-5 rounded-xl lg:rounded-2xl bg-card border border-border/50 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-500 ease-out group cursor-pointer">
                {/* Interactive background glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 p-2 lg:p-3 rounded-lg bg-primary/10 mb-2 lg:mb-3 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105 group-hover:-rotate-3 transition-all duration-500 ease-out text-primary shadow-sm group-hover:shadow-md group-hover:shadow-primary/30">
                  <feature.icon className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <h3 className="relative z-10 text-[10px] lg:text-sm font-bold text-foreground group-hover:text-primary transition-colors duration-500">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOG PREVIEW */}
      <section className="py-10 lg:py-32 bg-card/20 border-t border-border/50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex justify-between items-end mb-8 lg:mb-12">
            <div>
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-2 lg:mb-4">Katalog Pilihan</h2>
              <p className="text-sm lg:text-lg text-muted-foreground font-light">Aki unggulan dari merek terpercaya dunia.</p>
            </div>
            <Link href="/katalog" className="hidden md:flex">
              <Button variant="outline" className="rounded-full font-bold">
                Lihat Semua <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-4 mb-8 lg:mb-0">
            {previewProducts.map((product) => (
              <Link href="/katalog" key={product.id} className="group relative overflow-hidden rounded-xl lg:rounded-2xl bg-card border border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 p-3 lg:p-4 flex flex-col h-full">
                <div className="relative h-24 lg:h-32 w-full mb-3 bg-muted/30 rounded-lg p-2 transition-colors group-hover:bg-muted/50">
                  <Image
                    src="/images/battery_product_1.png"
                    alt={product.name}
                    fill
                    className="object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-110"
                    style={{ filter: product.filter }}
                  />
                </div>

                <div className="flex flex-col flex-1">
                  <p className="text-muted-foreground font-medium text-[9px] lg:text-[10px] tracking-wider mb-0.5 uppercase">{product.brand}</p>
                  <h3 className="text-xs lg:text-sm font-bold mb-1.5 leading-tight line-clamp-2 group-hover:text-primary transition-colors">{product.name}</h3>
                  <div className="inline-flex items-center w-fit gap-1 text-[9px] lg:text-[10px] text-muted-foreground font-semibold bg-muted/40 px-2 py-0.5 rounded-md mb-3 border border-border/40">
                    {product.spec}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-border/40 pt-2.5">
                    <p className="text-xs lg:text-sm font-extrabold text-foreground">{product.price}</p>
                    <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-foreground text-background flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300 shadow-sm">
                      <ShoppingCart className="w-3 h-3 lg:w-4 lg:h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <Link href="/katalog" className="flex md:hidden w-full mt-4">
            <Button variant="outline" className="w-full rounded-full font-bold">
              Lihat Seluruh Katalog <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 lg:py-32 relative overflow-hidden bg-primary/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
        <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 lg:mb-6">Aki Mobil Anda Bermasalah?</h2>
          <p className="text-sm lg:text-xl text-muted-foreground font-light mb-8 lg:mb-10 px-4">
            Konsultasikan kebutuhan aki kendaraan Anda secara gratis. Tim mekanik handal kami siap meluncur ke lokasi Anda sekarang juga!
          </p>
          <Link href="/katalog">
            <Button size="lg" className="rounded-full font-extrabold h-14 lg:h-16 px-8 lg:px-10 text-sm lg:text-lg shadow-2xl shadow-primary/30 hover:scale-105 transition-transform duration-300 w-full sm:w-auto">
              Hubungi Kami
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
