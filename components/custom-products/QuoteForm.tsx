"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Send, X } from "lucide-react";
import { OTHER_CUSTOM_PRODUCT_TITLE, MAX_LOGO_FILE_MB, LOGO_UPLOAD_TOO_LARGE_MESSAGE, validateLogoFile } from "@/lib/custom-products/constants";

export default function QuoteForm() {
  const [logoFile,setLogoFile]=useState<File|null>(null);
  const [fileError,setFileError]=useState<string|null>(null);
  const fileInput=useRef<HTMLInputElement>(null);
  const [accepted, setAccepted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");


  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("idle");
    setMessage("");
    if (!String(new FormData(form).get("note")||"").trim()) { setStatus("error"); setMessage("İstediğiniz ürünü açıklayın."); return; }
    if (!accepted) { setStatus("error"); setMessage("Devam etmek için veri işleme onayı gereklidir."); return; }

    setIsSending(true);
    try {
      const formData = new FormData(form);
      const quantity=String(formData.get("quantity")||"").trim();
      const note=String(formData.get("note")||"").trim();
      formData.delete("quantity");
      formData.set("note", quantity ? "Tahmini adet: "+quantity+"\n"+note : note);
      formData.set("selectedTypes", OTHER_CUSTOM_PRODUCT_TITLE);
      formData.set("accepted", "true");
      if (logoFile) formData.set("logo", logoFile);
      const response = await fetch("/api/custom-products/quote", { method: "POST", body: formData });
      if (response.status === 413) throw new Error(LOGO_UPLOAD_TOO_LARGE_MESSAGE);
      const result: { ok?: boolean; message?: string } = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || "Talep gönderilemedi.");
      setStatus("success");
      form.reset();
      setAccepted(false);
      setLogoFile(null);
      setFileError(null);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Talep gönderilemedi.");
    } finally {
      setIsSending(false);
    }
  }

  if (status === "success") {
    return <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center md:p-10"><CheckCircle2 className="mx-auto text-emerald-500" size={50} /><h3 className="mt-4 text-2xl font-black text-slate-900">Talebiniz alındı</h3><p className="mt-2 text-slate-600">Üretim ekibimiz verdiğiniz iletişim bilgileri üzerinden sizinle iletişime geçecek.</p></div>;
  }

  const inputClass = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#503A61] focus:ring-2 focus:ring-[#503A61]/15";
  return (
    <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-sm font-bold text-slate-700">Adınız Soyadınız<input name="name" required maxLength={100} autoComplete="name" className={inputClass} placeholder="Adınız Soyadınız" /></label>
        <label className="text-sm font-bold text-slate-700">Firma Adı<input name="company" required maxLength={120} autoComplete="organization" className={inputClass} placeholder="Firma adı" /></label>
        <label className="text-sm font-bold text-slate-700">Telefon<input name="phone" type="tel" required minLength={7} maxLength={30} autoComplete="tel" className={inputClass} placeholder="05XX XXX XX XX" /></label>
        <label className="text-sm font-bold text-slate-700">E-posta<input name="email" type="email" required maxLength={160} autoComplete="email" className={inputClass} placeholder="ornek@firma.com" /></label>
      </div>
      <label className="mt-5 block text-sm font-bold text-slate-700">İstediğiniz ürün <span className="font-normal text-slate-500">(zorunlu)</span><textarea name="note" required maxLength={1900} rows={4} className={`${inputClass} resize-y`} placeholder="Ürün fikrinizi, kullanım amacınızı ve varsa tasarım beklentinizi açıklayın." /></label>
      <label className="mt-5 block text-sm font-bold text-slate-700">Tahmini adet <span className="font-normal text-slate-500">(opsiyonel)</span><input name="quantity" type="number" min={1} max={999999999} step={1} inputMode="numeric" className={inputClass} placeholder="Örneğin 250" /></label>
      <div className="mt-5">
        <label htmlFor="reference" className="block text-sm font-bold text-slate-700">Logo veya referans dosyası <span className="font-normal text-slate-500">(opsiyonel)</span></label>
        <p className="mt-1 text-xs text-slate-500">PNG, JPG veya PDF · En fazla {MAX_LOGO_FILE_MB} MB</p>
        <p className="mt-1 text-xs text-slate-500">Dosya eklemeden de teklif isteyebilir, daha sonra ekibimizle iletişim kurduğunuzda paylaşabilirsiniz.</p>
        <input id="reference" ref={fileInput} type="file" accept=".png,.jpg,.jpeg,.pdf,image/png,image/jpeg,application/pdf" className="sr-only" tabIndex={-1} onChange={event=>{const file=event.target.files?.[0];event.currentTarget.value="";if(!file)return;const error=validateLogoFile(file);setFileError(error);setLogoFile(error?null:file)}}/>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button type="button" onClick={()=>fileInput.current?.click()} className="min-h-11 rounded-lg border border-purple-200 px-4 text-sm font-bold text-[#503A61]">{logoFile?"Dosyayı değiştir":"Dosya seç"}</button>
          {logoFile&&<div className="flex min-w-0 items-center gap-2"><span className="break-all text-sm text-slate-600">{logoFile.name}</span><button type="button" aria-label="Dosyayı kaldır" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg hover:bg-slate-100" onClick={()=>{setLogoFile(null);setFileError(null)}}><X size={18}/></button></div>}
        </div>
        {fileError&&<p role="alert" className="mt-2 text-sm text-red-700">{fileError}</p>}
      </div>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600"><input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} className="mt-1 h-5 w-5 rounded accent-[#503A61]" /><span>Paylaştığım bilgilerin fiyat teklifi oluşturulması amacıyla Gizlilik Politikası kapsamında işlenmesini kabul ediyorum.</span></label>
      {status === "error" && <div role="alert" className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"><AlertCircle className="shrink-0" size={19} />{message}</div>}
      <button type="submit" disabled={isSending || !accepted} className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#503A61] px-8 py-4 text-sm font-black text-white  transition  hover:bg-[#3F2D4D] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none md:w-auto"><Send size={18} />{isSending ? "Gönderiliyor…" : "Teklif iste"}</button>
    </form>
  );
}
