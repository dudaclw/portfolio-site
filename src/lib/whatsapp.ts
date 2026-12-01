import { track } from "@vercel/analytics";
import { site } from "@/content/site";

export function waLink(message: string, phone = site.whatsapp) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function trackWhatsApp(origin: string) {
  track("whatsapp_click", { origin });
}
