"use client";

import Link from "next/link";
import Image from "next/image";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import {ShoppingBag,ArrowUpRight,X} from "lucide-react";
import {useCart} from "@/components/cart/CartContext";
import {SHOW_PRICES,SHOW_MEMBERSHIP_UI} from "@/lib/config";
import AccountAccess from "@/components/account/AccountAccess";

const navItems=[
 {label:"Ürün Kataloğu",href:"/"},
 {label:"3D Baskı Fiyat Hesapla",href:"/teklif-al"},
 {label:"Firmanıza Özel Ürünler",href:"/custom-products"},
 {label:"İletişim",href:"/contact"},
];
const activeLink=(pathname:string,href:string)=>pathname===href||(href==="/"&&(pathname==="/products"||pathname.startsWith("/urunler/")));
function Brand({className=""}:{className?:string}){
 return <Image src="/brand/toptan-logo.svg" alt="Toptan3Dcim" width={250} height={48} priority className={className}/>;
}
export default function Header(){
 const pathname=usePathname();
 const {items}=useCart();
 const cartCount=items.reduce((sum,item)=>sum+item.qty,0);
 const [scrolled,setScrolled]=useState(false);
 const [open,setOpen]=useState(false);
 const [closing,setClosing]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null);

 useEffect(()=>{
   let frame=0;
   function scroll(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;setScrolled(old=>old?window.scrollY>20:window.scrollY>38);});}
   scroll();window.addEventListener("scroll",scroll,{passive:true});
   return()=>{window.removeEventListener("scroll",scroll);cancelAnimationFrame(frame)};
 },[]);
 function closeMenu(immediate=false){
    if(!dialog.current?.open)return;
    if(closeTimer.current)clearTimeout(closeTimer.current);
    setClosing(true);
    const finish=()=>{setOpen(false);setClosing(false);closeTimer.current=null};
    if(immediate||window.matchMedia("(prefers-reduced-motion: reduce)").matches)finish();
    else closeTimer.current=setTimeout(finish,280);
 }
 useEffect(()=>{
   const d=dialog.current;if(!open||!d)return;
   d.showModal();
   const previous=document.body.style.overflow;document.body.style.overflow="hidden";
   const media=window.matchMedia("(min-width:1024px)");
   const onResize=()=>{if(media.matches){setOpen(false);setClosing(false)}};
   media.addEventListener("change",onResize);
   return()=>{if(closeTimer.current){clearTimeout(closeTimer.current);closeTimer.current=null}if(d.open)d.close();document.body.style.overflow=previous;media.removeEventListener("change",onResize);if(!media.matches)trigger.current?.focus({preventScroll:true});};
 },[open]);
 useEffect(()=>{if(dialog.current?.open){setOpen(false);setClosing(false)}},[pathname]);

 return <>
  {SHOW_PRICES&&<div className="bg-[#222129] py-2 text-center text-xs font-semibold text-white">1500₺ Üzeri Kargo Ücretsiz</div>}
  <div className="store-header-rail" data-scrolled={scrolled}>
    <header className="store-header" data-scrolled={scrolled}>
      <div className="store-header-inner mx-auto flex h-full max-w-[1520px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
       <Link href="/" className="min-w-0 shrink" aria-label="Toptan3Dcim ana sayfa"><Brand className="store-header-logo h-auto w-full max-w-[156px] sm:max-w-[190px]"/></Link>
       <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Ana menü">
        {navItems.map(item=><Link key={item.href} href={item.href} aria-current={activeLink(pathname,item.href)?"page":undefined} className={`store-nav-link relative whitespace-nowrap text-[13px] font-semibold xl:text-sm ${activeLink(pathname,item.href)?"store-nav-active":""}`}>{item.label}</Link>)}
       </nav>
       <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          {SHOW_MEMBERSHIP_UI&&<AccountAccess />}
          <Link href="/cart" aria-label={cartCount?`Sepetim, ${cartCount} ürün`:"Sepetim"} className="store-cart flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2.5 text-sm font-semibold sm:px-4"><ShoppingBag size={20} aria-hidden/><span className="hidden xl:inline">Sepetim</span>{cartCount>0&&<span className="rounded-full bg-white px-1.5 text-[11px] font-bold text-[#242322]">{cartCount>99?"99+":cartCount}</span>}</Link>
          <button ref={trigger} type="button" className="store-menu-trigger flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border lg:hidden" aria-label={open?"Menüyü kapat":"Menüyü aç"} aria-expanded={open} aria-controls="store-mobile-menu" onClick={()=>{setClosing(false);setOpen(true)}}><span className="store-burger" data-open={open} aria-hidden><span/><span/></span></button>
       </div>
      </div>
    </header>
  </div>
  <dialog id="store-mobile-menu" ref={dialog} aria-label="Ana menü" className="store-mobile-dialog lg:hidden" data-closing={closing} onCancel={e=>{e.preventDefault();closeMenu()}} onClick={e=>{if(e.target===e.currentTarget)closeMenu()}}>
    <div className="store-mobile-sheet">
     <div className="flex items-center justify-between gap-4 border-b border-[#DFDAD1] px-5 py-4"><Link href="/" onClick={()=>closeMenu(true)}><Brand className="h-auto w-[155px]"/></Link><button autoFocus type="button" aria-label="Menüyü kapat" onClick={()=>closeMenu()} className="store-menu-trigger grid h-11 w-11 place-items-center rounded-lg border"><X size={22} aria-hidden/></button></div>
     <nav aria-label="Mobil ana menü" className="flex flex-col px-5 py-4">
       {navItems.map(item=><Link key={item.href} href={item.href} aria-current={activeLink(pathname,item.href)?"page":undefined} onClick={()=>closeMenu(true)} className={`flex min-h-14 items-center justify-between gap-4 border-b border-[#DFDAD1] py-3 text-base font-semibold ${activeLink(pathname,item.href)?"text-[#503A61]":"text-[#242322]"}`}>{item.label}<ArrowUpRight size={18} aria-hidden/></Link>)}
     </nav>
     <div className="mt-auto px-5 pb-8"><Link href="/cart" onClick={()=>closeMenu(true)} className="store-cart flex min-h-12 items-center justify-center gap-2 rounded-lg font-semibold"><ShoppingBag size={20} aria-hidden/> Sepetim{cartCount>0?` (${cartCount})`:""}</Link></div>
    </div>
  </dialog>
 </>
}
