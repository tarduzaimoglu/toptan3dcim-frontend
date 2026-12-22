"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation"; 
import { useCart } from "@/components/cart/CartContext";
import { SHOW_PRICES } from "@/lib/config";
import AccountAccess from "@/components/account/AccountAccess";

const navItems = [
  { label: "Ürün Kataloğu", href: "/" },
  { label: "3D Baskı Fiyat Hesapla", href: "/teklif-al" },
  { label: "Firmanıza Özel Ürünler", href: "/custom-products" },
  { label: "İletişim", href: "/contact" },
];

// Kartlı ödeme kapalıyken taksit mesajı gösterilmez. Var olan kargo duyurusu
// yalnızca genel fiyat görünürlüğü açık olduğunda gösterilmeye devam eder.
const PROMOS = SHOW_PRICES ? ["🚀 1500₺ Üzeri Kargo Ücretsiz"] : [];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

function ShoppingCartIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  );
}

function AnimatedBurger({ open }: { open: boolean }) {
  const commonLineClass = `absolute left-0 h-[2.5px] w-6 rounded-full bg-slate-700 transform-gpu transition-all duration-300 ${EASE}`;

  return (
    <span className="relative block h-6 w-6" aria-hidden="true">
      <span className={[commonLineClass, "top-[6px]", open ? "translate-y-[6px] rotate-45" : "translate-y-0 rotate-0"].join(" ")} />
      <span className={[commonLineClass, "top-[12px]", open ? "opacity-0 scale-x-50" : "opacity-100 scale-x-100"].join(" ")} />
      <span className={[commonLineClass, "top-[18px]", open ? "-translate-y-[6px] -rotate-45" : "translate-y-0 rotate-0"].join(" ")} />
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  

  
  const pathname = usePathname();
  const router = useRouter();
  const { items } = useCart();

  const cartCount = useMemo(() => {
    return items.reduce((total, item) => total + item.qty, 0);
  }, [items]);

  const displayCartCount = cartCount > 99 ? "99+" : cartCount;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === href) return; 

    if (href.startsWith("http")) return; // Farklı bir dış link senaryosu için koruma
    
    e.preventDefault(); 
    setOpen(false); 
    
    router.push(href);
  };


  return (
    <>
      {PROMOS.length > 0 && <div className="relative flex overflow-hidden bg-slate-900 py-2.5 text-[11px] font-bold uppercase tracking-widest text-white/90 border-b border-white/10">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...PROMOS, ...PROMOS, ...PROMOS].map((promo, index) => (
            <span key={index} className="mx-12 flex items-center shrink-0">
              {promo}
              <span className="mx-12 text-slate-700">•</span>
            </span>
          ))}
        </div>
      </div>}

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-[#E5E1EA] py-2 sm:py-3"
            : "bg-white border-b border-[#E5E1EA] py-2.5 sm:py-4"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
          
          <Link href="/" className="group flex items-center shrink min-w-0" onClick={(e) => handleNavClick(e, "/")}>
            <div className="flex items-center gap-0.5 ">
              <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-[#7C3AED]">TOPTAN</span>
              <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-[#FF7A00]">3D</span>
              <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-[#7C3AED]">CIM</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href === "/" && (pathname === "/products" || pathname.startsWith("/urunler/")));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative whitespace-nowrap text-[13px] xl:text-[14px] font-semibold transition-colors ${
                    isActive ? "text-[#6D28D9]" : "text-slate-600 hover:text-slate-900"
                  } group`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[2.5px] bg-[#6D28D9] rounded-full transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <AccountAccess />
            <Link
              href="/cart"
              onClick={(e) => handleNavClick(e, "/cart")}
              className="group relative flex items-center gap-1.5 sm:gap-2.5 rounded-lg bg-[#6D28D9] px-3 sm:px-5 py-2 sm:py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#5B21B6]"
            >
              <ShoppingCartIcon className="transition-transform group-hover:scale-110" />
              <span className="hidden lg:inline">Sepetim</span>
              
              {cartCount > 0 && (
                <span className="flex h-5 min-w-[20px] px-1.5 items-center justify-center rounded-full bg-white text-[11px] font-black text-[#7C3AED] animate-in zoom-in duration-300">
                  {displayCartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-lg bg-white border border-[#E5E1EA] text-slate-700 shrink-0"
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <AnimatedBurger open={open} />
            </button>
          </div>
        </div>

        {open && (
          <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-2xl border-b border-slate-200 shadow-2xl lg:hidden animate-in fade-in slide-in-from-top-4 duration-300 max-h-[85vh] overflow-y-auto overscroll-contain">
            <nav className="flex flex-col px-5 py-3 divide-y divide-[#E5E1EA]">
              {navItems.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center justify-between py-4 px-2 text-[16px] font-semibold text-[#171526] hover:text-[#6D28D9] transition-colors"
                  style={{ transitionDelay: `${idx * 50}ms` }}
                >
                  {item.label}
                  <svg className="w-4 h-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }

        /* LOGO BELİRME EFEKTİ */
        @keyframes pop-in {
          0% { transform: scale(0.6); opacity: 0; }
          60% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-in {
          animation: pop-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* DALGALANMA / UZAYDA SÜZÜLME EFEKTİ */
        @keyframes float-wave {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-12px) scale(1.02); }
        }
        .animate-float-wave {
          animation: float-wave 1s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
