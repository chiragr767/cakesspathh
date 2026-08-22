import Reveal from "./Reveal";
import { CONFIG } from "@/lib/config";

export default function InstagramSection() {
  return (
    <section className="max-w-[1140px] mx-auto px-5 py-[52px]">
      <Reveal>
        <p className="eyebrow text-center">Follow along</p>
        <h2 className="text-center text-[clamp(26px,5vw,40px)] leading-tight mb-3.5">
          More from Cakespath
        </h2>
      </Reveal>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="placeholder-block aspect-square items-center justify-center text-center">
            <span>IG post</span>
          </div>
        ))}
      </div>
      <Reveal>
        <div className="text-center mt-6">
          <a
            href={CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-coffee px-6 py-3 text-[14.5px] font-semibold hover:bg-coffee/5"
          >
            Follow {CONFIG.instagramHandle}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
