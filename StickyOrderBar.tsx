import WhatsAppButton from "./WhatsAppButton";

export default function StickyOrderBar() {
  return (
    <div className="fixed left-4 right-4 bottom-4 z-40 md:hidden">
      <WhatsAppButton className="w-full shadow-[0_10px_24px_rgba(46,27,18,0.35)]" />
    </div>
  );
}
