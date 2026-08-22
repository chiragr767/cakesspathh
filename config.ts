// Central business configuration.
// Update product info, pricing, and business details here — nowhere else.

export const CONFIG = {
  brand: "Cakespath",
  city: "Davangere, Karnataka",
  country: "India",
  instagramHandle: "@cakespath",
  instagramUrl: "https://instagram.com/cakespath",
  siteUrl: "https://cakespath.vercel.app", // update once a custom domain is connected

  // Read from environment variables — never hardcode real numbers/IDs elsewhere.
  whatsappNumber: process.env.WHATSAPP_NUMBER || "",
  upiId: process.env.UPI_ID || "",

  products: [
    {
      id: "tiramisu",
      name: "Authentic Tiramisu",
      price: 200,
      image: "/images/tiramisu.jpg",
      description:
        "A weekend batch of tiramisu, layered and finished with a generous dusting of cocoa.",
      note: "Authentic size — exact portion details to be added.",
    },
    {
      id: "tresleches",
      name: "Authentic Tres Leches",
      price: 300,
      image: "/images/tresleches.jpg",
      description:
        "Milk-soaked sponge, served chilled in a small bucket the way it's meant to be eaten.",
      note: "Ingredients and allergen details to be added.",
    },
  ],

  deliveryInfo: [
    { label: "Delivery radius", value: "To be confirmed by Cakespath" },
    { label: "Delivery zones", value: "To be confirmed by Cakespath" },
    { label: "Delivery fee", value: "Depends on distance — exact fee to be added" },
    { label: "Pickup location", value: "To be confirmed by Cakespath" },
    { label: "Pickup timings", value: "To be confirmed by Cakespath" },
    { label: "Weekend delivery slots", value: "To be confirmed by Cakespath" },
    { label: "Order cutoff time", value: "To be confirmed by Cakespath" },
  ],
};

// Default editable content — used until the owner saves changes via Edit Mode,
// and as a fallback if the content store is ever unreachable.
export const DEFAULT_CONTENT = {
  storyText:
    "For close to two years, Cakespath has been making customised cakes and cupcakes in Davangere. This weekend menu is a new, more focused chapter — a small collection of desserts made in limited batches.",
  bakerPhoto: "", // empty until the owner uploads one via Edit Mode
  reviews: [] as { name: string; text: string; product?: string }[],
};

export function waLink(message: string) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function orderMessage(productName?: string) {
  return `Hi Cakespath! I'd like to place a weekend dessert order.\n\n${
    productName ? productName + " × \n" : "Tiramisu × \nTres Leches × \n"
  }\nDate: \nPickup/Delivery: \nLocation: \n\nPlease confirm availability and total.`;
}

export function upiLink(amount: number, note: string) {
  const params = new URLSearchParams({
    pa: CONFIG.upiId,
    pn: CONFIG.brand,
    am: String(amount),
    cu: "INR",
    tn: note,
  });
  return `upi://pay?${params.toString()}`;
}
