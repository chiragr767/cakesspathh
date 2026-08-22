import Image from "next/image";
import TiltCard from "./TiltCard";
import WhatsAppButton from "./WhatsAppButton";
import { CONFIG } from "@/lib/config";

export default function ProductCard({ product }: { product: (typeof CONFIG.products)[number] }) {
  return (
    <TiltCard className="rounded-xl2 border border-line bg-creamSoft overflow-hidden flex flex-col shadow-sm hover:shadow-xl">
      <div className="relative aspect-[4/3]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 720px) 100vw, 480px"
          className="object-cover"
          priority={false}
        />
        <span className="absolute top-3.5 left-3.5 bg-cream/90 text-caramelDark text-[11.5px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
          This weekend
        </span>
      </div>
      <div className="p-5 sm:p-6 flex flex-col gap-2 flex-1">
        <div className="flex justify-between items-baseline gap-3">
          <h3 className="text-xl">{product.name}</h3>
          <span className="font-serif text-xl text-caramelDark">₹{product.price}</span>
        </div>
        <p className="text-[14.5px] text-coffeeSoft">{product.description}</p>
        <p className="text-[12.5px] text-[#9c8874] italic">{product.note}</p>
        <div className="mt-2.5">
          <WhatsAppButton productName={product.name} className="w-full" />
        </div>
      </div>
    </TiltCard>
  );
}
