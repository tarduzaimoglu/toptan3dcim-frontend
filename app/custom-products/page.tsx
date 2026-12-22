import type { Metadata } from "next";
import CustomProductsClient from "@/components/custom-products/CustomProductsClient";
import { getCustomProductTypes,getProductBySlug } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Firmanıza Özel Promosyon ve Hediyelik Ürünler | Toptan3Dcim",
  description: "Firmanıza özel eşantiyon, promosyon ve hediyelik 3D baskı ürünleri için ihtiyacınızı paylaşın ve teklif isteyin.",
  alternates: { canonical: "/custom-products" },
  openGraph: {
    title: "Firmanıza Özel Promosyon ve Hediyelik Ürünler | Toptan3Dcim",
    description: "Logolu anahtarlıklar, kurumsal hediyeler ve firmanıza özel promosyon ürünleri için teklif isteyin.",
    url: "https://toptan3dcim.com/custom-products",
    type: "website",
  },
};

export default async function CustomProductsPage() {
  const approvedExamples=[
    ["papatya-anahtarlik","Papatya_Anahtarlik_f1193f0ba3.png","small_Papatya_Anahtarlik_f1193f0ba3.png"],
    ["guel-anahtarlik-dueguen-nisan-and-kina-hediyelik-esya","Kirmizi_guel_nisan_hediyelik_istanbul_e3624b3347.png","small_Kirmizi_guel_nisan_hediyelik_istanbul_e3624b3347.png"],
    ["sonsuz-kup-stres-giderici-masa-oyuncagi","Sonsuz_Kuep_Kirmizi_ab3f1639a6.png","small_Sonsuz_Kuep_Kirmizi_ab3f1639a6.png"],
  ] as const;
  const [productTypes,examples]=await Promise.all([
    getCustomProductTypes().catch(()=>[]),
    Promise.all(approvedExamples.map(async ([slug,original,small])=>{
      const p=await getProductBySlug(slug).catch(()=>null);
      // Only the exact visually inspected, unbranded catalogue source is used.
      return p?.slug===slug&&p.imageUrl?.endsWith("/"+original)?{slug,title:p.title,image:"/backend/uploads/"+small}:null;
    })),
  ]);
  return <CustomProductsClient productTypes={productTypes} examples={examples.filter((example):example is NonNullable<typeof example>=>!!example)} />;
}
