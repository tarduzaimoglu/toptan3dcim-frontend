import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

// GÜNCEL ADRES BİLGİLERİ
const ADDRESS_LINE_1 = "Acıbadem Mahallesi, Akçaağaç Sokak No: 8";
const ADDRESS_LINE_2 = "Üsküdar / İstanbul";
const FULL_ADDRESS = `${ADDRESS_LINE_1} ${ADDRESS_LINE_2}`;

// Google Maps URL güncellemesi
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`;

export default function Footer() {
  return (
    <footer className="store-footer relative w-full overflow-hidden pt-12 pb-7">
      <div className="relative mx-auto max-w-[1360px] px-6 lg:px-8">
        
        {/* Üst Kısım: Ana Bilgiler & Menüler */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 pb-8 border-b border-white/10">
          
          {/* 1. Sütun: Marka & Hakkımızda */}
          <div className="lg:col-span-1">
            <Link href="/" aria-label="Toptan3Dcim ana sayfa" className="mb-5 inline-flex"><Image src="/brand/toptan-logo-dark.svg" alt="Toptan3Dcim" width={250} height={48} className="h-auto w-[190px]" /></Link>
            <p className="text-[#D5CED8] text-sm leading-relaxed mb-6">
              KesioLabs bünyesinde, işletmeler için yüksek kapasiteli ve kaliteli 3D baskı çözümleri sunuyoruz. Hızlı üretim, uygun maliyet.
            </p>
            
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
               <div className="h-2 w-2 rounded-full bg-emerald-500 " />
               <div className="text-xs font-semibold text-[#E4DDE6]">
                  Türkiye'nin Her Yerine <br/> <span className="text-white">Sigortalı Teslimat</span>
               </div>
            </div>
          </div>

          {/* 2. Sütun: İletişim & Adres */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Bize Ulaşın</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+905465868005" className="group flex items-center gap-3 text-[#D5CED8] hover:text-white transition-colors">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 group-hover:bg-[#503A61] transition-colors"><Phone size={16} aria-hidden /></div>
                  <span className="text-sm font-medium">0546 586 80 05</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@kesiolabs.com" className="group flex items-center gap-3 text-[#D5CED8] hover:text-white transition-colors">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 group-hover:bg-[#503A61] transition-colors"><Mail size={16} aria-hidden /></div>
                  <span className="text-sm font-medium">info@kesiolabs.com</span>
                </a>
              </li>
              <li>
                <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 text-[#D5CED8] hover:text-white transition-colors mt-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 group-hover:bg-[#503A61] transition-colors shrink-0"><MapPin size={16} aria-hidden /></div>
                  <span className="text-sm leading-relaxed">{ADDRESS_LINE_1}<br/>{ADDRESS_LINE_2}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* 3. Sütun: Kurumsal */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Kurumsal</h4>
            <ul className="space-y-3">
              {[
                { name: 'Hakkımızda', href: '/corporate' },
                { name: 'Gizlilik Politikası', href: '/privacy-policy' },
                { name: 'Mesafeli Satış Sözleşmesi', href: '/distance-selling' },
                { name: 'Teslimat & İade Koşulları', href: '/delivery-returns' },
                { name: 'Kullanım Koşulları', href: '/terms-of-use' },
                { name: 'Sık Sorulan Sorular', href: '/faq' },
                { name: 'Sipariş Rehberi', href: '/rehber' },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm font-medium text-[#D5CED8] hover:text-[#B9A7C6] transition-all duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Sütun: Çalışma Saatleri */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Çalışma Saatleri</h4>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex justify-between items-center py-2 border-b border-white/10 text-sm">
                <span className="text-[#D5CED8]">Hafta İçi</span>
                <span className="text-white font-medium">08:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10 text-sm">
                <span className="text-[#D5CED8]">Cumartesi</span>
                <span className="text-white font-medium">08:00 - 16:00</span>
              </div>
              <div className="flex justify-between items-center py-2 text-sm">
                <span className="text-[#D5CED8]">Pazar</span>
                <span className="text-red-400 font-medium">Kapalı</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <a aria-label="Instagram" href="https://instagram.com/kesiolabs" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-[#503A61] text-white transition-all transform hover:scale-110">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>
              </a>
              <span className="text-xs font-medium text-[#C4BBC9] uppercase tracking-widest">Bizi Takip Edin</span>
            </div>
          </div>
        </div>

        {/* Alt Kısım: Telif */}
        <div className="pt-8 text-center md:text-left">
          <p className="text-[#D5CED8] text-xs">
            © {new Date().getFullYear()} <span className="text-white font-semibold">Kesiolabs</span> Endüstriyel Tasarım Yazılım Üretim Ticaret Limited Şirketi. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
