export const MAX_LOGO_FILE_MB = 4;
export const MAX_LOGO_FILE_BYTES = MAX_LOGO_FILE_MB * 1024 * 1024;

export const LOGO_UPLOAD_TOO_LARGE_MESSAGE = `Dosya boyutu sınırı aşıldı. En fazla ${MAX_LOGO_FILE_MB} MB dosya yükleyebilir veya dosyayı kaldırıp talebinizi dosyasız gönderebilirsiniz.`;

export const ALLOWED_LOGO_FILES = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "application/pdf": [".pdf"],
} as const;

export type CustomProductType = {
  id: string;
  title: string;
  image: string;
};

export function validateLogoFile(file: File) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const allowedExtensions = ALLOWED_LOGO_FILES[file.type as keyof typeof ALLOWED_LOGO_FILES];
  if (!(allowedExtensions as readonly string[] | undefined)?.includes(extension)) return "Yalnızca PNG, JPG veya PDF dosyası yükleyebilirsiniz.";
  if (file.size > MAX_LOGO_FILE_BYTES) return LOGO_UPLOAD_TOO_LARGE_MESSAGE;
  return null;
}

// Reserved request category, not a CMS product type or catalogue SKU.
export const OTHER_CUSTOM_PRODUCT_TITLE = "Diğer / Özel ürün";
export function validateRequestedTypes(titles: string[], note: string, allowedTitles: ReadonlySet<string>) {
  if (!titles.length || titles.some(title => title !== OTHER_CUSTOM_PRODUCT_TITLE && !allowedTitles.has(title))) return "Geçersiz ürün seçimi.";
  if (titles.includes(OTHER_CUSTOM_PRODUCT_TITLE) && !note.trim()) return "Özel ürün talebinizi notlar alanında açıklayın.";
  return null;
}
