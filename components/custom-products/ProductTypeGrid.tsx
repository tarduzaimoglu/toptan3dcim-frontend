"use client";
import { Check } from "lucide-react";
import type { CustomProductType } from "@/lib/custom-products/constants";

export default function ProductTypeGrid({types,selectedIds,onToggle}:{types:CustomProductType[];selectedIds:string[];onToggle:(id:string)=>void}){
 const selected=new Set(selectedIds);
 return <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">{types.map(type=>{const active=selected.has(type.id);return <button type="button" key={type.id} aria-pressed={active} onClick={()=>onToggle(type.id)} className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${active?"border-[#503A61] bg-purple-50 text-[#503A61]":"border-slate-200 bg-white text-slate-800 hover:border-purple-300"}`}><span className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${active?"border-[#503A61] bg-[#503A61] text-white":"border-slate-300"}`}>{active&&<Check size={14} aria-hidden/>}</span>{type.title}</button>})}</div>;
}
