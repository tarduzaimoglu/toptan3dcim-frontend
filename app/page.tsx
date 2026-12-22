import ProductsPage from "./products/page";
import type {Metadata} from "next";

export const revalidate=3600;
export const metadata:Metadata={
 title:"Toptan 3D Baskı Ürün Kataloğu | TOPTAN3DCİM",
 description:"Toptan 3D baskı ürünlerini kategori ve renk seçenekleriyle keşfedin, minimum sipariş adetlerini inceleyin.",
 alternates:{canonical:"https://toptan3dcim.com/"},
};
export default ProductsPage;
