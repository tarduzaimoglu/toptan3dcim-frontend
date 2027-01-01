"use client";

import React, { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProductGrid } from "@/components/products/ProductGrid";
import { CART_MIN_QTY } from "@/components/cart/CartContext";
import ProductFilter from "@/components/products/CatalogFirstFilter";
import { STANDARD_COLORS, getClosestStandardColor } from "@/lib/products/colors";

// ProductExpandPanel yolunu kendi projene göre ayarla:
import { Search, X } from "lucide-react";
import { SHOW_PRICES } from "@/lib/config";
import { categoryGroups,categoryLabel,categoryMatches,selectedCategoryState,toggleCategoryGroup,catalogCategoryHeading } from "@/lib/products/category-taxonomy";
import { catalogReturn } from "@/lib/products/navigation";

type Product = any;
type Category = { key: string; label: string };

const PAGE_SIZE = 20;
const categoryGuides: Record<string,{label:string;href:string}> = {
  "islevsel": {label:"Toptan kitap ayracı ve sayfa tutucu seçim rehberi",href:"/rehber/toptan-kitap-ayraci-ve-sayfa-tutucu"},
  "standlar": {label:"Anahtarlık teşhir standı seçim rehberi",href:"/rehber/anahtarlik-teshir-standi-secimi"},
  "arac-anahtarlik": {label:"Oto servis ve galeri promosyon anahtarlığı rehberi",href:"/rehber/oto-servis-galeri-anahtarlik"},
  "kisiye-ozel-anahtarliklar": {label:"Toptan anahtarlık sipariş hazırlığı rehberi",href:"/rehber/toptan-3d-baski-anahtarlik-siparisi"},
};
const searchText=(value:string)=>value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");

export default function ProductsClient({ products, categories }: { products: Product[]; categories: Category[]; }) {
  const pathname = usePathname();
  const sp = useSearchParams();
  const router = useRouter();

  const groups=useMemo(()=>categoryGroups(categories),[categories]);

  const initialSearch = sp?.get("q") || "";
  const initialCats = useMemo(() => sp?.get("cats") ? sp!.get("cats")!.split(",") : [], [sp]);
  const initialColors = useMemo(() => sp?.get("colors") ? sp!.get("colors")!.split(",") : [], [sp]);
  const initialSort = sp?.get("sort") || "newest";
  const initialPage = Math.max(1, Math.floor(Number(sp?.get("page")) || 1));


  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCats);
  const [selectedColors, setSelectedColors] = useState<string[]>(initialColors);
  const [sortOption, setSortOption] = useState(initialSort);
  const [page, setPage] = useState<number>(initialPage);
  const sentinel=useRef<HTMLDivElement>(null);
  const controlsAnchor=useRef<HTMLDivElement>(null),controls=useRef<HTMLDivElement>(null);
  const [controlsPinned,setControlsPinned]=useState(false);
  const [controlsHidden,setControlsHidden]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(max-width:1023px)");
    let accepted=Math.max(0,window.scrollY),frame=0;
    function update(){
      frame=0;
      const y=Math.max(0,window.scrollY),panel=controls.current,anchor=controlsAnchor.current;
      if(!media.matches||!panel||!anchor){setControlsPinned(false);setControlsHidden(false);accepted=y;return;}
      const pinned=anchor.getBoundingClientRect().top<=60;
      setControlsPinned(pinned);
      const interacting=panel.contains(document.activeElement)||!!panel.querySelector("dialog[open]");
      if(!pinned||interacting){setControlsHidden(false);accepted=y;return;}
      if(Math.abs(y-accepted)<10)return;
      setControlsHidden(y>accepted);accepted=y;
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    function reveal(){setControlsHidden(false);accepted=Math.max(0,window.scrollY);}
    window.addEventListener("scroll",schedule,{passive:true});
    media.addEventListener("change",schedule);
    controls.current?.addEventListener("focusin",reveal);
    schedule();
    return()=>{window.removeEventListener("scroll",schedule);media.removeEventListener("change",schedule);controls.current?.removeEventListener("focusin",reveal);cancelAnimationFrame(frame)};
  },[]);
  const restoring=useRef(false);
  const [qtyById, setQtyById] = useState<Record<string, string>>({});



  useEffect(() => {
    setSelectedCategories(sp?.get("cats") ? sp!.get("cats")!.split(",") : []);
    setSelectedColors(sp?.get("colors") ? sp!.get("colors")!.split(",") : []);
    setSortOption(sp?.get("sort") || "newest");
    setPage(Math.max(1, Math.floor(Number(sp?.get("page")) || 1)));
    setSearchQuery(sp?.get("q") || "");
  }, [sp]);

  useEffect(() => {
    const key = `catalog-scroll:${catalogReturn(`${pathname}?${sp}`)}`;
    let frame = 0;
    try {
      const y = Number(sessionStorage.getItem(key));
      if (y > 0) { restoring.current=true; frame = requestAnimationFrame(() => {window.scrollTo(0, y);restoring.current=false;sessionStorage.removeItem(key);}); }
    } catch {}
    return () => cancelAnimationFrame(frame);
  }, [sp,pathname]);

  const updateUrl = useCallback((updates: Record<string, string | null>) => {
    const next = new URLSearchParams(window.location.search);
    if(!Object.prototype.hasOwnProperty.call(updates,"q")){if(searchQuery.trim()) next.set("q",searchQuery.trim());else next.delete("q");}
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) next.delete(key);
      else next.set(key, value);
    });
    const newUrl = next.toString() ? `${pathname}?${next.toString()}` : pathname;
    router.push(newUrl, { scroll: false });
  }, [pathname, router, searchQuery]);

  const availableColors = useMemo(() => {
    const usedStandardColorIds = new Set<string>();
    if (!products) return [];
    products.forEach((p) => {
      if (p.variants && Array.isArray(p.variants)) {
        p.variants.forEach((v: any) => {
          if (v.ColorCode) usedStandardColorIds.add(getClosestStandardColor(v.ColorCode).id);
        });
      }
    });
    return STANDARD_COLORS.filter(color => usedStandardColorIds.has(color.id));
  }, [products]);

  const filteredAll = useMemo(() => {
    let result = products || [];
    if (searchQuery.trim()) {
      const q = searchText(searchQuery).trim();
      result = result.filter(p =>
        searchText([p.title,p.description,p.categoryTitle,categoryLabel(p.category,p.categoryTitle||"",p.slug),p.specs,p.bullets].map(v=>String(v||"")).join(" ")).includes(q)
      );
    }
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.some(key=>categoryMatches(p,key)));
    }
    if (selectedColors.length > 0) {
      result = result.filter((p) => {
        const hasNoColors = !p.variants || !Array.isArray(p.variants) || p.variants.length === 0;
        if (hasNoColors) return true;

        return p.variants.some((v: any) => {
          if (!v.ColorCode) return false;
          return selectedColors.includes(getClosestStandardColor(v.ColorCode).id);
        });
      });
    }
    return [...result].sort((a, b) => {
      const priceA = Number(a.wholesalePrice) || 0;
      const priceB = Number(b.wholesalePrice) || 0;
      const minQtyA = parseInt(a.minQty || a.minQtyText) || 1;
      const minQtyB = parseInt(b.minQty || b.minQtyText) || 1;
      const dateA = new Date(a.createdAtISO || 0).getTime();
      const dateB = new Date(b.createdAtISO || 0).getTime();

      switch (sortOption) {
        case "price_asc": return SHOW_PRICES ? priceA - priceB : dateB - dateA;
        case "price_desc": return SHOW_PRICES ? priceB - priceA : dateB - dateA;
        case "minqty_asc": return minQtyA - minQtyB;
        case "minqty_desc": return minQtyB - minQtyA;
        default: return dateB - dateA;
      }
    });
  }, [searchQuery, selectedCategories, selectedColors, sortOption, products]);

  const singleCategory=selectedCategories.length===1?selectedCategories[0]:undefined;
  const relatedGuide=singleCategory?categoryGuides[singleCategory]:undefined;
  const categoryHeading=singleCategory&&products.some(p=>categoryMatches(p,singleCategory))?catalogCategoryHeading(singleCategory,categories.find(c=>c.key===singleCategory)?.label):undefined;
  const pageCount = Math.max(1, Math.ceil(filteredAll.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paged = filteredAll.slice(0, currentPage * PAGE_SIZE);

  const nextPageQuery=new URLSearchParams(sp?.toString()||""); nextPageQuery.set("page",String(currentPage+1));
  const loadMore=useCallback(()=>{
    if(currentPage>=pageCount||restoring.current)return;
    const nextPage=currentPage+1;
    setPage(nextPage);
    const next=new URLSearchParams(window.location.search);
    next.set("page",String(nextPage));
    window.history.replaceState(null,"",pathname+"?"+next.toString());
  },[currentPage,pageCount,pathname]);

  useEffect(()=>{
    if(!sentinel.current||currentPage>=pageCount||!window.IntersectionObserver)return;
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting))loadMore();
    },{rootMargin:"280px"});
    observer.observe(sentinel.current);
    return ()=>observer.disconnect();
  },[loadMore,currentPage,pageCount]);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
    const next=new URLSearchParams(window.location.search);
    if(query.trim())next.set("q",query);else next.delete("q");
    next.delete("page");
    window.history.replaceState(null,"",pathname+(next.size?"?"+next.toString():""));
  }, [pathname]);

  const handleSearchSubmit = useCallback((query: string) => {
    updateUrl({ q: query || null, page: null });
  }, [updateUrl]);

  function handleSortChange(sort: string) {
    setSortOption(sort);
    setPage(1);
    updateUrl({ sort: sort === "newest" ? null : sort, page: null });
  }

  function handleCategoryToggle(catKey: string) {
    const updated=toggleCategoryGroup(selectedCategories,[catKey]);

    setSelectedCategories(updated);
    setPage(1);
    updateUrl({ cats: updated.length > 0 ? updated.join(",") : null, page: null });
  }

  function handleGroupToggle(keys:string[]) {
    const updated=toggleCategoryGroup(selectedCategories,keys);
    setSelectedCategories(updated);
    setPage(1);
    updateUrl({cats:updated.length?updated.join(","):null,page:null});
  }

  function handleColorToggle(colorId: string) {
    let updated = [...selectedColors];
    if (updated.includes(colorId)) updated = updated.filter(c => c !== colorId);
    else updated.push(colorId);

    setSelectedColors(updated);
    setPage(1);
    updateUrl({ colors: updated.length > 0 ? updated.join(",") : null, page: null });
  }

  function clearAllFilters() {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedColors([]);
    setSortOption("newest");
    setPage(1);
    updateUrl({ q: null, cats: null, colors: null, sort: null, page: null });
  }

  return (
    <div className="w-full">
      <div ref={controlsAnchor} aria-hidden className="h-0 lg:hidden"/>
      <div ref={controls} className="store-mobile-controls" data-pinned={controlsPinned} data-hidden={controlsHidden}>
      <div className="flex flex-col gap-2 sm:gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><div className="flex items-baseline justify-between gap-2"><h1 className={(categoryHeading?"text-xl leading-tight ":"text-2xl ")+"min-w-0 font-semibold tracking-[-.045em] text-[#242322] sm:text-3xl"}>{categoryHeading||"Ürün Kataloğu"}</h1><p role="status" className="shrink-0 text-xs font-medium text-[#625D58] lg:hidden">{filteredAll.length} ürün</p></div><p className="mt-0.5 hidden text-xs text-[#625D58] sm:block sm:text-sm">{categoryHeading?"Ürünleri renk seçenekleri ve minimum sipariş miktarlarıyla inceleyin.":"Toptan ürünler · Minimum sipariş adetleri"}</p></div>
        <form className="relative flex w-full items-center sm:max-w-[440px]" role="search" onSubmit={e=>{e.preventDefault();handleSearchSubmit(searchQuery)}}>
          <Search size={18} aria-hidden className="absolute left-3 text-[#625D58]"/>
          <input aria-label="Ürünlerde ara" autoComplete="off" type="search" value={searchQuery} onChange={e=>handleSearchChange(e.target.value)} placeholder="Ürün veya kategori ara..." className="min-h-11 w-full rounded-lg border border-[#DFDAD1] bg-white pl-10 pr-24 text-sm text-slate-900 focus:border-[#503A61] focus:outline-none focus:ring-2 focus:ring-purple-100"/>
          {searchQuery&&<button type="button" aria-label="Aramayı temizle" className="absolute right-14 grid h-10 w-10 place-items-center text-[#625D58]" onClick={()=>{handleSearchChange("");handleSearchSubmit("")}}><X size={16}/></button>}
          <button type="submit" className="absolute right-1 h-9 rounded-lg bg-[#503A61] px-3 text-xs font-bold text-white">Ara</button>
        </form>
      </div>
      <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto overscroll-x-contain px-0.5 py-1 lg:hidden" aria-label="Ürün kategorileri">
        <button type="button" aria-pressed={!selectedCategories.length} onClick={()=>{setSelectedCategories([]);setPage(1);updateUrl({cats:null,page:null})}} className={`min-h-11 shrink-0 rounded-full border px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#503A61] ${!selectedCategories.length?"border-[#503A61] bg-[#E9E2ED] text-[#3F2D4D]":"border-[#DFDAD1] bg-white text-[#625D58]"}`}>Tümü</button>
        {groups.map(group=>{const keys=group.children.map(c=>c.key);const state=selectedCategoryState(selectedCategories,keys);const all=state===true,partial=state==="mixed";return <button key={group.key} type="button" aria-pressed={partial?"mixed":all} onClick={()=>handleGroupToggle(keys)} className={`min-h-11 shrink-0 rounded-full border px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#503A61] ${all||partial?"border-[#503A61] bg-[#E9E2ED] text-[#3F2D4D]":"border-[#DFDAD1] bg-white text-[#625D58]"}`}>{group.label}</button>})}
      </div>
      <div className="border-b border-[#DFDAD1] my-1.5 lg:my-3"/>
      <div className="lg:hidden">
        <ProductFilter variant="mobile"
          groups={groups}
          availableColors={availableColors}
          selectedCategories={selectedCategories}
          selectedColors={selectedColors}
          searchQuery={searchQuery}
          sortOption={sortOption}
          onCategoryToggle={handleCategoryToggle}
          onGroupToggle={handleGroupToggle}
          onColorToggle={handleColorToggle}
          onSortChange={handleSortChange}
          onClearAll={clearAllFilters}
        />
      </div>
      </div>
      <div className="flex min-w-0 flex-col gap-2 lg:flex-row lg:gap-6">

        <ProductFilter variant="desktop"
          groups={groups}
          availableColors={availableColors}
          selectedCategories={selectedCategories}
          selectedColors={selectedColors}
          searchQuery={searchQuery}
          sortOption={sortOption}
          onCategoryToggle={handleCategoryToggle}
          onGroupToggle={handleGroupToggle}
          onColorToggle={handleColorToggle}
          onSortChange={handleSortChange}
          onClearAll={clearAllFilters}
        />

        <div className="w-full min-w-0 flex-1 flex flex-col min-h-[50vh] relative">

          <div role="status" className="mb-3 hidden text-sm font-medium text-[#625D58] lg:block">
            {filteredAll.length} ürün listeleniyor
          </div>

          {filteredAll.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <p className="text-gray-500 font-medium text-lg mb-4">Aradığınız kriterlere uygun ürün bulunamadı.</p>
              <button onClick={clearAllFilters} className="px-6 py-2 bg-[#503A61] text-white rounded-lg font-medium hover:bg-[#3F2D4D] transition-colors">
                Filtreleri Temizle
              </button>
            </div>
          ) : (
            <ProductGrid
              products={paged}
              selectedColors={selectedColors}
              qtyTextById={qtyById}
              getQtyText={(id: any) => qtyById[String(id)] ?? String(CART_MIN_QTY)}
              onQtyTextChange={(id: any, v: string) => setQtyById((prev) => ({ ...prev, [String(id)]: v }))}
            />
          )}

          <div ref={sentinel} className="mt-6 mb-4 flex flex-col items-center gap-3" aria-live="polite">
            {filteredAll.length>0&&<p className="text-xs text-[#625D58]">{paged.length} / {filteredAll.length} ürün gösteriliyor</p>}
            {currentPage<pageCount&&<a href={pathname+"?"+nextPageQuery.toString()} role="button" onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();loadMore();}} onKeyDown={e=>{if(e.key===" "){e.preventDefault();loadMore();}}} className="inline-flex min-h-11 items-center rounded-lg border border-[#DFDAD1] bg-white px-5 text-sm font-semibold text-[#503A61] hover:bg-[#E9E2ED]">Daha fazla ürün göster</a>}
          </div>
          {relatedGuide&&filteredAll.length>0&&<aside aria-label="Kategori rehberi" className="border-t border-[#DFDAD1] py-4 text-sm text-[#625D58]"><span className="font-medium">Seçim ve sipariş için: </span><Link href={relatedGuide.href} className="font-semibold text-[#503A61] underline underline-offset-4">{relatedGuide.label}</Link>{singleCategory==="islevsel"&&<><span className="mx-2">·</span><Link href="/rehber/toptan-kablo-duzenleyici-ve-anahtar-askiligi" className="font-semibold text-[#503A61] underline underline-offset-4">Kablo düzenleyici ve anahtar askılığı seçim rehberi</Link></>}</aside>}
        </div>
      </div>

      {/* ✅ <CartFab /> buradan tamamen kaldırıldı.
        Artık ekranda yüzen sepet butonu çıkmayacak.
      */}

    </div>
  );
}
