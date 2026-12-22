import QuoteForm from "./QuoteForm";

export default function CustomProductsClient(){
 return <section className="bg-white text-slate-900">
   <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 md:py-12">
     <header className="mb-6">
       <h1 className="text-3xl font-black tracking-tight leading-tight sm:text-4xl">Firmanıza özel promosyon ve hediyelik ürünler</h1>
       <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Firmanız için eşantiyon, kurumsal hediye, logolu veya ihtiyaca özel 3D baskı ürünleri talep edin. İhtiyacınızı ve varsa referansınızı paylaşın, teklifinizi birlikte değerlendirelim.</p>
     </header>
     <QuoteForm />
   </div>
 </section>
}
