import { permanentRedirect } from "next/navigation";

// Preserve old shared addresses without keeping the discontinued enquiry page.
export default function RetiredFigurinePage(){permanentRedirect("/")}
