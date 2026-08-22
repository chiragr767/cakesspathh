import Reveal from "./Reveal";

const STEPS = [
  "Choose your dessert",
  "Order on WhatsApp",
  "We prepare your weekend treat",
  "Pickup or Davangere delivery",
];

export default function HowItWorks() {
  return (
    <section className="max-w-[1140px] mx-auto px-5 py-[52px]">
      <Reveal>
        <p className="eyebrow text-center">How it works</p>
        <h2 className="text-center text-[clamp(26px,5vw,40px)] leading-tight mb-3.5">
          From order to doorstep.
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 mt-8">
        {STEPS.map((s, i) => (
          <Reveal key={s}>
            <div className="rounded-2xl border border-line bg-creamSoft px-4.5 py-5.5 text-center">
              <span className="inline-flex items-center justify-center w-8.5 h-8.5 w-[34px] h-[34px] rounded-full bg-caramelDark text-creamSoft font-serif text-[15px] mb-3">
                {i + 1}
              </span>
              <p className="text-[14.5px] font-medium">{s}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
