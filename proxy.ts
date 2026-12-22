import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const path=request.nextUrl.pathname;
  const publicFrontend=path==="/"||/^\/(products|urunler|blog|rehber|teklif-al|custom-products|contact|corporate|faq|privacy-policy|delivery-returns|terms-of-use|distance-selling|custom-order|kisiye-ozel-figur)(?:\/|$)/.test(path);
  if(publicFrontend&&["GET","HEAD"].includes(request.method)&&request.headers.get("host")?.toLowerCase()==="www.toptan3dcim.com"){
    const canonical=new URL("https://toptan3dcim.com");
    canonical.pathname=path;canonical.search=request.nextUrl.search;
    return NextResponse.redirect(canonical,308);
  }
  const preview=process.env.VERCEL_ENV==="preview" || process.env.TOPTAN_PREVIEW==="1";
  if(preview){
    if(path==="/checkout")return NextResponse.redirect(new URL("/cart",request.url));
    if(path.startsWith("/api/account/") || path==="/api/revalidate" ||
      ((path.startsWith("/api/")||path.startsWith("/backend/")) && !["GET","HEAD","OPTIONS"].includes(request.method))){
      return NextResponse.json({error:"Önizleme modunda gerçek işlem yapılamaz."},{status:403,headers:{"Cache-Control":"no-store"}});
    }
  }
  if(path==="/checkout" && process.env.NEXT_PUBLIC_PAYMENTS_ENABLED!=="true")return NextResponse.redirect(new URL("/cart",request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/","/products/:path*","/urunler/:path*","/blog/:path*","/rehber/:path*","/teklif-al","/custom-products","/contact","/corporate","/faq","/privacy-policy","/delivery-returns","/terms-of-use","/distance-selling","/custom-order","/kisiye-ozel-figur","/checkout","/api/:path*","/backend/:path*"] };
