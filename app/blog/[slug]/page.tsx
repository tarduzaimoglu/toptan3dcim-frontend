import {notFound,permanentRedirect} from "next/navigation";
import {getGuide,guidePath} from "@/lib/guides";
export default async function LegacyBlog({params}:{params:Promise<{slug:string}>}){
 const g=await getGuide((await params).slug);
 if(!g)notFound();
 permanentRedirect(guidePath(g.slug));
}
