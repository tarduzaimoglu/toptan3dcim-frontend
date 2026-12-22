import type { Metadata } from "next";
import CustomProductsClient from "@/components/custom-products/CustomProductsClient";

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

export default function CustomProductsPage() {
  return <CustomProductsClient />;
}
