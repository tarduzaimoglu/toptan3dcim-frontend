import presentation from "./image-presentation.json";
type Framing={scale:number;x:number;y:number;bg:string};
const frames:Record<string,Framing>=presentation;
// Only reviewed exact public filenames are matched, including Strapi's resized derivatives.
// Unrecognised images and detail galleries retain the original unmodified contain framing.
export function imagePresentation(src:string):Framing|undefined {
  if(!src)return undefined;
  try {
    const filename=decodeURIComponent(new URL(src,"https://toptan3dcim.com").pathname.split("/").pop()||"").replace(/^(thumbnail|small|medium|large)_/,"");
    return Object.prototype.hasOwnProperty.call(frames,filename)?frames[filename]:undefined;
  } catch {return undefined}
}
