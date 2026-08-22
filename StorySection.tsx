import Link from "next/link";
import Reveal from "./Reveal";
import EditableImage from "./EditableImage";
import EditableText from "./EditableText";
import { CONFIG } from "@/lib/config";
import type { SiteContent } from "@/lib/content";

export default function StorySection({
  content,
  full = false,
}: {
  content: SiteContent;
  full?: boolean;
}) {
  const Wrapper = full ? "h1" : "h2";
  return (
    <section className="max-w-[1140px] mx-auto px-5 py-[52px]">
      <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-7 md:gap-12 items-center">
        <Reveal>
          <EditableImage
            fieldKey="bakerPhoto"
            value={content.bakerPhoto}
            placeholderLabel="Baker photo"
            className="aspect-[4/5] rounded-xl2 overflow-hidden"
          />
        </Reveal>
        <Reveal>
          <p className="eyebrow">Our story</p>
          <Wrapper className="text-[clamp(26px,5vw,40px)] leading-tight mb-3.5">
            Made with the same passion that built Cakespath.
          </Wrapper>
          <EditableText
            fieldKey="storyText"
            value={content.storyText}
            className="text-[15.5px] max-w-[520px] my-4"
          />
          {!full && (
            <Link href="/story" className="text-caramelDark font-semibold text-sm border-b border-caramelDark">
              Read our full story →
            </Link>
          )}
          {full && (
            <a
              href={CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-coffee px-6 py-3 text-[14.5px] font-semibold hover:bg-coffee/5 mt-2"
            >
              See more on Instagram
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
