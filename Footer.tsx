import Link from "next/link";
import { CONFIG, waLink, orderMessage } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-espresso text-[#cdb79c] px-5 pt-13 pt-[52px] pb-6">
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-8">
        <div>
          <p className="font-serif italic text-cream text-[22px] mb-1.5">Cakespath</p>
          <p>{CONFIG.city}</p>
          <div className="flex gap-4 mt-3.5">
            <a href={CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-[13.5px] border-b border-[#6b5645] pb-0.5">
              Instagram
            </a>
            <a href={waLink(orderMessage())} target="_blank" rel="noopener noreferrer" className="text-[13.5px] border-b border-[#6b5645] pb-0.5">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="text-cream font-semibold text-[13px] uppercase tracking-wide mb-1">Explore</p>
          <Link href="/menu" className="text-[13.8px] hover:text-cream">Menu</Link>
          <Link href="/story" className="text-[13.8px] hover:text-cream">Our Story</Link>
          <Link href="/delivery" className="text-[13.8px] hover:text-cream">Delivery</Link>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="text-cream font-semibold text-[13px] uppercase tracking-wide mb-1">Legal</p>
          <Link href="/privacy" className="text-[13.8px] hover:text-cream">Privacy Policy</Link>
          <Link href="/terms" className="text-[13.8px] hover:text-cream">Terms</Link>
          <Link href="/refund" className="text-[13.8px] hover:text-cream">Cancellation/Refund</Link>
        </div>
      </div>
      <p className="max-w-[1140px] mx-auto mt-10 text-xs text-[#7d6a56] border-t border-[#3a291f] pt-5">
        © {new Date().getFullYear()} Cakespath, {CONFIG.city}. Made in small weekend batches.
      </p>
    </footer>
  );
}
