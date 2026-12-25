"use client";

import React from "react";

export function ProductCardSkeleton() {
  return (
    <div className="group w-full flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm animate-pulse">
      {/* Görsel Alanı İskeleti (3:4 Oranında) */}
      <div className="relative aspect-[3/4] w-full bg-slate-200" />

      {/* Metin Alanı İskeleti */}
      <div className="p-4 space-y-3">
        {/* Başlık İskeleti (2 satır) */}
        <div className="space-y-2">
          <div className="h-4 w-5/6 rounded-md bg-slate-200" />
          <div className="h-4 w-2/3 rounded-md bg-slate-200" />
        </div>

      </div>
    </div>
  );
}