"use client";

import {useEffect,useRef,useState} from "react";
import {Filter,X,Check,ArrowUpDown,ChevronDown,Minus} from "lucide-react";
import {selectedCategoryState,type CategoryGroup} from "@/lib/products/category-taxonomy";
import {SHOW_PRICES} from "@/lib/config";

type ColorOption={id:string;label:string;hex:string};
type Props={
 variant?:"desktop"|"mobile";
 groups:CategoryGroup[];availableColors:ColorOption[];
 selectedCategories:string[];selectedColors:string[];searchQuery:string;sortOption:string;
 onCategoryToggle:(key:string)=>void;onGroupToggle:(keys:string[])=>void;onColorToggle:(key:string)=>void;
 onSortChange:(sort:string)=>void;onClearAll:()=>void;
};

function Sort({sortOption,onSortChange}:Pick<Props,"sortOption"|"onSortChange">){
 return <label className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-[#DFDAD1] bg-white px-3 text-sm text-[#625D58]"><ArrowUpDown aria-hidden size={16} className="shrink-0"/><span className="sr-only">Sırala</span><select aria-label="Sırala" value={SHOW_PRICES||!sortOption.startsWith("price_")?sortOption:"newest"} onChange={e=>onSortChange(e.target.value)} className="min-w-0 w-full bg-white py-2 text-sm outline-none"><option value="newest">En yeniler</option>{SHOW_PRICES&&<><option value="price_asc">Fiyat artan</option><option value="price_desc">Fiyat azalan</option></>}<option value="minqty_asc">Min. sipariş artan</option><option value="minqty_desc">Min. sipariş azalan</option></select></label>
}
function FilterContent({groups,availableColors,selectedCategories,selectedColors,onCategoryToggle,onGroupToggle,onColorToggle}:Props){
 const [expanded,setExpanded]=useState<string[]>(()=>groups.filter(g=>g.children.length>1&&selectedCategoryState(selectedCategories,g.children.map(c=>c.key))!==false).map(g=>g.key));
 return <div className="space-y-5"><section><h3 className="mb-2 text-sm font-bold text-[#242322]">Kategoriler</h3><div className="grid gap-0.5">{groups.map(group=>{
 const keys=group.children.map(c=>c.key),state=selectedCategoryState(selectedCategories,keys),all=state===true,partial=state==="mixed",open=expanded.includes(group.key);
 return <div key={group.key}><div className="flex items-center">
 <button type="button" aria-pressed={partial?"mixed":all} onClick={()=>onGroupToggle(keys)} className={`flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg px-2 text-left text-sm font-semibold ${all||partial?"bg-[#E9E2ED] text-[#503A61]":"text-[#242322] hover:bg-slate-50"}`}><span className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${all||partial?"border-[#503A61] bg-[#503A61] text-white":"border-slate-300"}`}>{all?<Check size={12} aria-hidden/>:partial?<Minus size={12} aria-hidden/>:null}</span><span>{group.label}</span></button>
 {group.children.length>1&&<button type="button" aria-label={group.label+" alt kategorileri"} aria-expanded={open} onClick={()=>setExpanded(v=>v.includes(group.key)?v.filter(k=>k!==group.key):[...v,group.key])} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-[#625D58] hover:bg-slate-50"><ChevronDown size={16} className={open?"rotate-180":""} aria-hidden/></button>}
 </div>{open&&group.children.length>1&&<div className="ml-4 border-l border-[#DFDAD1] pl-2">{group.children.map(c=>{const state=selectedCategoryState(selectedCategories,[c.key]),selected=state!==false;return <button type="button" aria-pressed={state} key={c.key} onClick={()=>onCategoryToggle(c.key)} className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-sm ${selected?"bg-[#E9E2ED] font-semibold text-[#503A61]":"text-[#625D58] hover:bg-slate-50"}`}><span className={`grid h-4 w-4 shrink-0 place-items-center rounded border ${selected?"border-[#503A61] bg-[#503A61] text-white":"border-slate-300"}`}>{selected&&<Check size={12} aria-hidden/>}</span>{c.label}</button>})}</div>}</div>
 })}</div></section>
 {availableColors.length>0&&<section className="border-t border-slate-100 pt-4"><h3 className="mb-2 text-sm font-bold text-[#242322]">Renkler</h3><div className="flex flex-wrap">{availableColors.map(c=>{const selected=selectedColors.includes(c.id);return <button type="button" key={c.id} title={c.label} aria-label={c.label} aria-pressed={selected} onClick={()=>onColorToggle(c.id)} className="grid h-11 w-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#503A61]"><span className={`grid h-7 w-7 place-items-center rounded-full border shadow-sm ${selected?"ring-2 ring-[#503A61] ring-offset-2":"border-[#DFDAD1]"}`} style={{backgroundColor:c.hex}}>{selected&&<Check aria-hidden size={14} color={c.id==="white"||c.id==="yellow"?"#222":"#fff"}/>}</span></button>})}</div></section>}</div>
}
export default function ProductFilter(props:Props){
 const [open,setOpen]=useState(false);const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const count=props.selectedCategories.length+props.selectedColors.length+(props.searchQuery?1:0);
 useEffect(()=>{const d=dialog.current;if(!open||!d)return;d.showModal();const previous=document.body.style.overflow;document.body.style.overflow="hidden";const media=window.matchMedia("(min-width:1024px)");const close=()=>{if(media.matches)setOpen(false)};media.addEventListener("change",close);return()=>{if(d.open)d.close();document.body.style.overflow=previous;media.removeEventListener("change",close);if(!media.matches)trigger.current?.focus({preventScroll:true})}},[open]);
 return <>
 {props.variant!=="mobile"&&<aside aria-label="Katalog filtreleri" className="store-filter-rail hidden w-[224px] shrink-0 self-start border-r border-[#DFDAD1] pr-4 lg:block xl:w-[240px]">
   <div className="mb-3 flex items-center justify-between"><h2 className="text-base font-bold text-[#242322]">Filtreler</h2>{count>0&&<button type="button" className="min-h-11 text-xs font-semibold text-[#503A61] underline" onClick={props.onClearAll}>Temizle</button>}</div>
   <Sort {...props}/><div className="my-4 border-t border-slate-100"/><FilterContent {...props}/>
 </aside>}
 {props.variant!=="desktop"&&<><div className="grid grid-cols-2 gap-2 lg:hidden"><Sort {...props}/><button ref={trigger} type="button" aria-expanded={open} aria-controls="catalog-filter-dialog" onClick={()=>setOpen(true)} className="flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg border border-[#DFDAD1] bg-white px-2 text-sm font-semibold text-[#625D58]"><Filter aria-hidden size={16}/>Filtreler {count>0&&<span className="rounded-full bg-purple-100 px-2 text-[#503A61]">{count}</span>}</button></div>
 <dialog ref={dialog} id="catalog-filter-dialog" aria-label="Ürün filtreleri" className="fixed inset-y-0 right-0 left-auto m-0 h-[100dvh] max-h-[100dvh] w-[min(360px,90vw)] max-w-none overflow-hidden border-0 bg-white p-0 shadow-xl backdrop:bg-black/50" onCancel={e=>{e.preventDefault();setOpen(false)}} onClick={e=>{if(e.target===e.currentTarget)setOpen(false)}}>
   <div className="flex h-full flex-col"><header className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-3"><h2 className="text-lg font-bold">Filtreler</h2><button aria-label="Filtreleri kapat" type="button" onClick={()=>setOpen(false)} className="grid h-11 w-11 place-items-center rounded-lg bg-slate-50"><X aria-hidden size={21}/></button></header><div className="min-h-0 flex-1 overflow-y-auto p-4"><FilterContent {...props}/></div><div className="grid shrink-0 grid-cols-2 gap-2 border-t border-slate-100 p-4"><button type="button" onClick={props.onClearAll} className="min-h-11 rounded-lg bg-slate-100 font-semibold text-[#625D58]">Temizle</button><button type="button" onClick={()=>setOpen(false)} className="min-h-11 rounded-lg bg-[#503A61] font-semibold text-white">Uygula</button></div></div>
 </dialog></>}
 </>
}
