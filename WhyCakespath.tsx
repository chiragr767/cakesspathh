import Reveal from "./Reveal";

const ITEMS = [
  { t: "Small-Batch", d: "Freshly prepared in limited quantities, every weekend." },
  { t: "Crafted with Care", d: "Built on close to two years of professional baking experience." },
  { t: "Weekend Specials", d: "A focused dessert experience, not an overwhelming menu." },
  { t: "Made for Davangere", d: "Local pickup and delivery options within the city." },
];

export default function WhyCakespath() {
  return (
    <section className="max-w-[1140px] mx-auto px-5 py-[52px]">
      <Reveal>
        <p className="eyebrow text-center">Why Cakespath</p>
        <h2 className="text-center text-[clamp(26px,5vw,40px)] leading-tight mb-3.5">
          Made in small, careful batches.
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {ITEMS.map((item, i) => (
          <Reveal key={item.t}>
            <div className="rounded-[18px] border border-line bg-creamSoft p-5.5 p-[22px]">
              <span className="font-serif italic text-caramel text-sm">0{i + 1}</span>
              <h3 className="text-[17px] mt-2.5 mb-1.5">{item.t}</h3>
              <p className="text-sm">{item.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
