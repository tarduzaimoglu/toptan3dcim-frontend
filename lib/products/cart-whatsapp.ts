// A request draft, not checkout or payment. No hidden price data is accepted.
export type CartRequestLine={title:string;qty:number;variant?:string|null};
export function buildCartRequestUrl(items:CartRequestLine[]){
 if(!items.length)return undefined;
 const lines=items.map((item,i)=>`${i+1}) ${item.title}${item.variant?" | Renk: "+item.variant:""} | Miktar: ${item.qty}`).join("\n");
 const message="Merhaba, aşağıdaki ürünler için sipariş talebimi iletiyorum.\n\n"+lines+"\n\nFiyat ve sipariş koşulları hakkında bilgi alabilir miyim?";
 return "https://wa.me/905465868005?text="+encodeURIComponent(message);
}
