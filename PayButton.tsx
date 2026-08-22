import { upiLink } from "@/lib/config";

export default function PayButton({
  amount,
  note,
  className = "",
}: {
  amount: number;
  note: string;
  className?: string;
}) {
  return (
    <a
      href={upiLink(amount, note)}
      className={`inline-flex items-center justify-center rounded-full border border-coffee px-6 py-3 text-[14.5px] font-semibold hover:bg-coffee/5 ${className}`}
    >
      Pay ₹{amount} via UPI
    </a>
  );
}
