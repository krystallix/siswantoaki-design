"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Battery,
  BatteryCharging,
  Zap,
  ShieldCheck,
  Search,
  SlidersHorizontal,
  ChevronDown,
  ArrowRight,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  { id: 1, brand: "GS Astra", name: "Premium MF 55D23L", price: "Rp 1.250.000", spec: "12V • 60Ah • CCA 500", filter: "" },
  { id: 2, brand: "Amaron", name: "Hi-Life 55B24L", price: "Rp 1.100.000", spec: "12V • 45Ah • CCA 430", filter: "hue-rotate(15deg) saturate(1.2)" },
  { id: 3, brand: "Incoe", name: "Gold NS70", price: "Rp 950.000", spec: "12V • 65Ah • CCA 520", filter: "hue-rotate(-20deg) brightness(1.1)" },
  { id: 4, brand: "Varta", name: "Blue Dynamic 56040", price: "Rp 1.850.000", spec: "12V • 60Ah • CCA 540", filter: "grayscale(0.3) contrast(1.2)" },
  { id: 5, brand: "GS Astra", name: "Hybrid NS60", price: "Rp 850.000", spec: "12V • 45Ah • CCA 380", filter: "saturate(0.8)" },
  { id: 6, brand: "Bosch", name: "Mega Power 80D23L", price: "Rp 1.350.000", spec: "12V • 70Ah • CCA 580", filter: "hue-rotate(45deg)" },
  { id: 7, brand: "Yuasa", name: "PZL 55D23L", price: "Rp 1.150.000", spec: "12V • 60Ah • CCA 510", filter: "hue-rotate(90deg)" },
  { id: 8, brand: "Massiv", name: "Amal NS40Z", price: "Rp 650.000", spec: "12V • 35Ah • CCA 330", filter: "hue-rotate(-45deg)" },
  { id: 9, brand: "Delkor", name: "Calcium 55D23L", price: "Rp 1.050.000", spec: "12V • 60Ah • CCA 500", filter: "sepia(0.2) hue-rotate(180deg)" },
  { id: 10, brand: "Motolite", name: "Excel NS60", price: "Rp 750.000", spec: "12V • 45Ah • CCA 400", filter: "hue-rotate(220deg)" },
  { id: 11, brand: "GS Astra", name: "Maintenance Free NS40Z", price: "Rp 880.000", spec: "12V • 35Ah • CCA 340", filter: "" },
  { id: 12, brand: "Amaron", name: "Pro DIN45", price: "Rp 1.350.000", spec: "12V • 45Ah • CCA 450", filter: "hue-rotate(15deg) saturate(1.2)" },
  { id: 13, brand: "Varta", name: "Silver Dynamic AGM", price: "Rp 3.500.000", spec: "12V • 80Ah • CCA 800", filter: "grayscale(0.3) contrast(1.2)" },
  { id: 14, brand: "Incoe", name: "Premium N200", price: "Rp 2.150.000", spec: "12V • 200Ah • CCA 1000", filter: "hue-rotate(-20deg) brightness(1.1)" },
];

export default function KatalogPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  
  const currentProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Navigation / Header Spacer */}
      <div className="h-24 w-full" />

      <main className="container mx-auto px-6 max-w-7xl">
        {/* HERO SECTION */}
        <section className="relative mb-24 overflow-hidden rounded-3xl bg-card border border-border/50 group">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/battery_hero_banner.png"
              alt="Premium Battery Collection"
              fill
              className="object-cover object-center opacity-40 transition-transform duration-1000 ease-out group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          </div>

          <div className="relative z-10 p-12 md:p-20 flex flex-col justify-center h-[50vh] min-h-[400px]">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-medium tracking-widest uppercase border rounded-full border-primary/30 bg-primary/10 text-primary backdrop-blur-sm w-fit">
              <Zap className="w-3 h-3" />
              <span>Next-Gen Power</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/50">
              Katalog <br className="hidden md:block" />
              Premium
            </h1>
            <p className="max-w-md text-lg text-muted-foreground font-light mb-8 leading-relaxed">
              Temukan kekuatan sejati untuk kendaraan Anda. Koleksi aki terbaik
              dengan teknologi mutakhir untuk performa tanpa kompromi.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="rounded-full font-semibold shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-300">
                Eksplorasi
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* FILTERS & SEARCH */}
        <section className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full md:w-80 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Cari merk atau tipe mobil..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-card/50 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-light"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            {["Semua Tipe", "MF (Kering)", "Hybrid", "Premium"].map((filter, i) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ${i === 0
                  ? "bg-foreground text-background"
                  : "bg-card/50 border border-border text-muted-foreground hover:bg-border/50 hover:text-foreground"
                  }`}
              >
                {filter}
              </button>
            ))}
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-card/50 text-foreground hover:bg-border/50 transition-colors">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Filter</span>
            </button>
          </div>
        </section>

        {/* COMPACT UNIFORM GRID CATALOG */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 mb-10">
          {currentProducts.map((product) => (
            <div key={product.id} className="group relative overflow-hidden rounded-xl bg-card border border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 p-3 flex flex-col h-full">
              <div className="relative h-28 w-full mb-3 bg-muted/30 rounded-lg p-2 transition-colors group-hover:bg-muted/50">
                <Image
                  src="/images/battery_product_1.png"
                  alt={product.name}
                  fill
                  className="object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-110"
                  style={{ filter: product.filter }}
                />
              </div>
              
              <div className="flex flex-col flex-1">
                <p className="text-muted-foreground font-medium text-[10px] tracking-wider mb-0.5 uppercase">{product.brand}</p>
                <h3 className="text-sm font-bold mb-1.5 leading-tight line-clamp-2 group-hover:text-primary transition-colors">{product.name}</h3>
                <div className="inline-flex items-center w-fit gap-1 text-[10px] text-muted-foreground font-semibold bg-muted/40 px-2 py-0.5 rounded-md mb-3 border border-border/40">
                  {product.spec}
                </div>
                
                <div className="mt-auto flex items-center justify-between border-t border-border/40 pt-2.5">
                  <p className="text-sm font-extrabold text-foreground">{product.price}</p>
                  <Button size="sm" className="w-7 h-7 p-0 rounded-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground hover:scale-110 transition-all duration-300 shrink-0 shadow-sm">
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mb-32">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-10 h-10 border-border/50"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const page = idx + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "ghost"}
                    className={`rounded-full w-10 h-10 ${currentPage === page ? 'shadow-md shadow-primary/20' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="icon"
              className="rounded-full w-10 h-10 border-border/50"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
