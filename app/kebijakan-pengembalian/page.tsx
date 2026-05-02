import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck, XCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* HEADER SECTION */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden border-b border-border/50 bg-card/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-70" />
        <div className="container relative z-10 mx-auto max-w-3xl">
          <Link href="/" className="inline-flex items-center text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Kembali ke Beranda
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            Kebijakan Pengembalian & Garansi
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
            Kepuasan pelanggan adalah prioritas kami. Berikut adalah ketentuan lengkap terkait pengembalian, penukaran, dan klaim garansi produk Siswanto Aki.
          </p>
          <div className="mt-8 text-xs font-semibold text-muted-foreground uppercase tracking-widest px-3 py-1.5 bg-muted rounded-md w-fit">
            Terakhir diperbarui: Maret 2026
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl space-y-16">
          
          {/* Section 1 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">Syarat Pengembalian</h2>
            </div>
            <ul className="space-y-4 text-muted-foreground font-light">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Produk dikembalikan dalam kondisi asli (tidak terpasang / tidak digunakan).</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Pengembalian dilakukan maksimal <strong>3 × 24 jam</strong> setelah produk diterima.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Produk disertai nota/bukti pembelian resmi dari Siswanto Aki.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Kemasan produk dalam keadaan utuh dan tidak rusak.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Pengembalian tidak berlaku untuk produk yang rusak akibat kesalahan pemasangan pelanggan.</p>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">Prosedur Klaim & Penukaran</h2>
            </div>
            <ul className="space-y-4 text-muted-foreground font-light">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Hubungi kami via WhatsApp atau telepon untuk melaporkan kendala produk.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Sertakan foto/video kondisi produk yang bermasalah.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Tim kami akan memverifikasi klaim dalam <strong>1 × 24 jam kerja</strong>.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Jika klaim disetujui, produk dapat ditukar dengan unit baru tanpa biaya tambahan.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Pengembalian dana (refund) diproses maksimal <strong>3 hari kerja</strong> setelah klaim disetujui.</p>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">Garansi Produk</h2>
            </div>
            <ul className="space-y-4 text-muted-foreground font-light">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Semua produk aki baru dilengkapi garansi resmi dari distributor / pabrikan.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Masa garansi bervariasi sesuai merek: GS Astra, Yuasa, Incoe, Panasonic — masing-masing memiliki ketentuan sendiri.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Garansi mencakup kerusakan akibat cacat produksi, bukan karena pemakaian tidak wajar.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <p>Klaim garansi wajib disertai kartu garansi dan nota pembelian yang masih berlaku.</p>
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-destructive/10 text-destructive">
                <XCircle className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight">Pengecualian</h2>
            </div>
            <ul className="space-y-4 text-muted-foreground font-light">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0 mt-2" />
                <p>Kerusakan akibat pemasangan yang tidak sesuai spesifikasi kendaraan.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0 mt-2" />
                <p>Produk yang sudah dimodifikasi atau dibongkar oleh pihak lain.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0 mt-2" />
                <p>Kerusakan akibat bencana alam, korsleting listrik eksternal, atau kebakaran.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0 mt-2" />
                <p>Produk aki bekas / second tidak termasuk dalam kebijakan pengembalian ini.</p>
              </li>
            </ul>
          </div>

          {/* CTA SECTION */}
          <div className="mt-16 pt-12 border-t border-border/50 text-center">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 text-primary mb-6">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Ada pertanyaan tentang pengembalian?</h2>
            <p className="text-muted-foreground font-light mb-8 max-w-md mx-auto">
              Tim kami siap membantu Anda setiap hari. Hubungi langsung via WhatsApp untuk proses klaim yang lebih cepat dan mudah.
            </p>
            <Button size="lg" className="rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform duration-300 h-14 px-8">
              Hubungi via WhatsApp
            </Button>
          </div>

        </div>
      </section>
    </div>
  );
}
