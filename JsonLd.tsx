import { CONFIG } from "@/lib/config";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: CONFIG.brand,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Davangere",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    url: CONFIG.siteUrl,
    sameAs: [CONFIG.instagramUrl],
    makesOffer: CONFIG.products.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name: p.name, description: p.description },
      price: p.price,
      priceCurrency: "INR",
      availability: "https://schema.org/LimitedAvailability",
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
