import Link from "next/link";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import WhyCakespath from "@/components/WhyCakespath";
import StorySection from "@/components/StorySection";
import HowItWorks from "@/components/HowItWorks";
import ReviewsSection from "@/components/ReviewsSection";
import InstagramSection from "@/components/InstagramSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/Reveal";
import EditToggleButton from "@/components/EditToggleButton";
import { CONFIG } from "@/lib/config";
import { getSiteContent } from "@/lib/content";

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <>
      <EditToggleButton />
      <Hero />

      <section className="max-w-[1140px] mx-auto px-5 py-16">
        <Reveal>
          <p className="eyebrow text-center">On the counter</p>
          <h2 className="text-center text-[clamp(26px,5vw,40px)] leading-tight mb-3.5">
            This Weekend at Cakespath
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5.5 gap-[22px] mt-8">
          {CONFIG.products.map((p) => (
            <Reveal key={p.id}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="text-center mt-7">
            <Link href="/menu" className="text-caramelDark font-semibold text-sm border-b border-caramelDark">
              See full menu details →
            </Link>
          </div>
        </Reveal>
      </section>

      <WhyCakespath />
      <StorySection content={content} />
      <HowItWorks />
      <ReviewsSection reviews={content.reviews} />
      <InstagramSection />

      <section className="bg-espresso text-cream text-center px-5 py-18 py-[72px]">
        <Reveal>
          <h2 className="text-[clamp(28px,6vw,42px)]">Make this weekend a little sweeter.</h2>
          <p className="text-[#cdb79c] max-w-[420px] mx-auto my-4">
            Orders open every weekend while our limited batches last.
          </p>
          <WhatsAppButton variant="light" />
        </Reveal>
      </section>
    </>
  );
}
