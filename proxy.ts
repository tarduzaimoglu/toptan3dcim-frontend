import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const path=request.nextUrl.pathname;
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

export const config = { matcher: ["/checkout","/api/:path*","/backend/:path*"] };
