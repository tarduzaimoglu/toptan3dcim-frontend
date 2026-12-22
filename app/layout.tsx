import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/cart/CartContext";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase:new URL("https://toptan3dcim.com"),
  ...(process.env.VERCEL_ENV==="preview"||process.env.TOPTAN_PREVIEW==="1"?{robots:{index:false,follow:false}}:{}),
  icons:{icon:"/brand/toptan-mark.svg"},
  title: "TOPTAN3DCİM | 3D Baskı ve Çözümleri",
  description: "Toptan 3D baskı ürünleri, anahtarlıklar, promosyon ürünleri ve projeye özel üretim seçenekleri.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const preview=process.env.VERCEL_ENV==="preview" || process.env.TOPTAN_PREVIEW==="1";
  return (
    <html lang="tr">
      <body className={inter.className}>
        <CartProvider preview={preview}>
          <div className="flex flex-col min-h-screen">
            {/* Navigasyon menüsü her sayfada en üstte */}
            {preview&&<p role="status" className="bg-[#503A61] px-3 py-1.5 text-center text-xs font-semibold text-white">ÖNİZLEME · Gerçek hesap, ödeme ve form işlemleri kapalıdır.</p>}
            <Header />
            
            {/* İçerik az olsa bile footer'ın en altta kalmasını sağlayan yapı */}
            <main className="flex-grow">
              {children}
            </main>
            
            {/* Alt bilgi alanı her sayfada en altta */}
            <Footer />
          </div>
        </CartProvider>
        {!preview&&<Analytics />}
      </body>
    </html>
  );
}
