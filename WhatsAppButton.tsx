import { waLink, orderMessage } from "@/lib/config";

export default function WhatsAppButton({
  productName,
  label = "Order on WhatsApp",
  variant = "primary",
  className = "",
}: {
  productName?: string;
  label?: string;
  variant?: "primary" | "light";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-[14.5px] font-semibold transition-transform hover:-translate-y-0.5";
  const styles =
    variant === "primary"
      ? "bg-caramelDark text-creamSoft shadow-[0_6px_16px_rgba(140,90,43,0.28)]"
      : "bg-cream text-espresso";

  return (
    <a
      href={waLink(orderMessage(productName))}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      {label}
    </a>
  );
}
