"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, BatteryCharging } from "lucide-react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Katalog", href: "/katalog" },
    { name: "Artikel", href: "/artikel" },
    { name: "Hubungi Kami", href: "/kontak" },
  ];

  // Prevent scroll when mobile menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4 md:px-8">
        <nav className="relative w-full max-w-5xl rounded-full border border-border/40 bg-background/60 backdrop-blur-xl shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between px-6 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center group-hover:scale-105 transition-transform shadow-md shadow-primary/20">
                <BatteryCharging className="w-4 h-4" />
              </div>
              <span className="font-bold tracking-tight text-foreground text-lg">Siswanto Aki</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <Link
                href="/kontak"
                className="px-5 py-2.5 text-sm font-semibold text-background bg-foreground rounded-full hover:scale-105 transition-transform shadow-md"
              >
                Konsultasi Gratis
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-foreground p-2 rounded-full hover:bg-muted transition-colors"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full Screen Mobile Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-background flex flex-col transition-all duration-500 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-end p-6">
          <button
            className="text-foreground p-2 rounded-full hover:bg-muted transition-transform hover:rotate-90 duration-300"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="flex flex-col flex-1 px-8 py-8 gap-8 overflow-y-auto">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`text-5xl font-bold tracking-tighter transition-all duration-500 ${
                  isOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                } ${
                  isActive ? "text-primary" : "text-foreground hover:text-primary"
                }`}
                style={{ transitionDelay: `${index * 100 + 100}ms` }}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div 
          className={`p-8 mt-auto transition-all duration-500 delay-500 ${
            isOpen ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <Link
            href="/kontak"
            onClick={() => setIsOpen(false)}
            className="block w-full py-5 text-center text-lg font-bold text-background bg-foreground rounded-full shadow-lg hover:scale-[1.02] transition-transform"
          >
            Konsultasi Gratis
          </Link>
        </div>
      </div>
    </>
  );
}
