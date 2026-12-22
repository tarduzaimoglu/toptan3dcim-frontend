import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots {
 const preview=process.env.VERCEL_ENV==="preview"||process.env.TOPTAN_PREVIEW==="1";
 return preview?{rules:{userAgent:"*",disallow:"/"}}:{rules:{userAgent:"*",allow:"/",disallow:["/api/","/backend/api/"]},sitemap:"https://toptan3dcim.com/sitemap.xml"};
}
