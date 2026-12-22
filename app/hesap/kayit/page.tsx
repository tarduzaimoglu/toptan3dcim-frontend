import AuthForm from '@/components/account/AuthForm';
import Link from 'next/link';
import { SHOW_MEMBERSHIP_UI } from '@/lib/config';
export const metadata = { robots: { index: false, follow: false } };
export default function Page() { return SHOW_MEMBERSHIP_UI?<AuthForm mode="register" />:<section className="mx-auto max-w-xl px-5 py-16"><h1 className="text-2xl font-bold">Yeni üyelikler geçici olarak kapalı</h1><p className="mt-3 text-slate-600">Ürün kataloğumuzu üye olmadan inceleyebilir ve sepetinizi WhatsApp üzerinden iletebilirsiniz.</p><div className="mt-6 flex flex-wrap gap-4"><Link href="/" className="rounded-lg bg-[#503A61] px-4 py-3 text-sm font-semibold text-white">Ürün kataloğu</Link><Link href="/hesap/giris" className="rounded-lg border border-[#DFDAD1] px-4 py-3 text-sm font-semibold">Mevcut hesabıma giriş</Link></div></section>; }
