'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { catalogReturn } from '@/lib/products/navigation';

export default function BackToCatalog() {
  const search = useSearchParams();
  return <Link href={catalogReturn(search.get('from'))} className="inline-flex min-h-11 shrink-0 items-center text-xs font-semibold text-[#503A61]">← Ürünlere dön</Link>;
}
