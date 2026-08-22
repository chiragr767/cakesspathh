import Image from "next/image";
import Link from "next/link";
import Seal from "./Seal";
import Parallax from "./Parallax";
import WhatsAppButton from "./WhatsAppButton";
import { CONFIG } from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative max-w-[1140px] mx-auto px-5 pt-14 pb-10 sm:pt-20 sm:pb-14 overflow-hidden">
      <div className="absolute top-4 right-3 sm:top-6">
        <Seal />
      </div>
      <div className="max-w-[640px] pt-14">
        <p className="eyebrow">Davangere · Weekend batches only</p>
        <h1 className="text-[clamp(38px,8vw,60px)] leading-[1.04]">
          Your Weekend
          <br />
          Dessert Ritual.
        </h1>
        <p className="text-[16.5px] text-coffeeSoft max-w-[440px] mt-4.5 mt-[18px]">
          Small-batch Tiramisu &amp; milk-soaked Tres Leches, freshly prepared
          every weekend in Davangere.
        </p>
        <div className="flex flex-wrap gap-3 mt-6.5 mt-[26px]">
          <WhatsAppButton label="Order this weekend" />
          <Link
            href="/menu"
            className="inline-flex items-center justify-center rounded-full border border-coffee px-6 py-3 text-[14.5px] font-semibold hover:bg-coffee/5"
          >
            View menu
          </Link>
        </div>
      </div>

      <div className="flex gap-4 mt-9 sm:mt-14" aria-hidden="true">
        <Parallax speed={0.06} className="w-1/2 sm:w-[280px]">
          <div className="relative aspect-square rounded-[20px] overflow-hidden shadow-[0_14px_30px_rgba(46,27,18,0.16)] translate-y-1.5">
            <Image src={CONFIG.products[0].image} alt="" fill className="object-cover" priority />
          </div>
        </Parallax>
        <Parallax speed={-0.06} className="w-1/2 sm:w-[280px]">
          <div className="relative aspect-square rounded-[20px] overflow-hidden shadow-[0_14px_30px_rgba(46,27,18,0.16)] -translate-y-1.5">
            <Image src={CONFIG.products[1].image} alt="" fill className="object-cover" />
          </div>
        </Parallax>
      </div>
    </section>
  );
}
