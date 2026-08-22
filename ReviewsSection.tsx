"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { useEditMode } from "./EditModeProvider";
import type { SiteContent } from "@/lib/content";

export default function ReviewsSection({ reviews }: { reviews: SiteContent["reviews"] }) {
  const { unlocked, save, saving } = useEditMode();
  const [list, setList] = useState(reviews);
  const [draft, setDraft] = useState({ name: "", text: "", product: "" });
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");

  const persist = async (next: SiteContent["reviews"]) => {
    const result = await save({ reviews: next });
    setStatus(result.ok ? "saved" : "error");
    setTimeout(() => setStatus("idle"), 2500);
    if (result.ok) setList(next);
  };

  const addReview = () => {
    if (!draft.text.trim()) return;
    const next = [...list, draft];
    persist(next);
    setDraft({ name: "", text: "", product: "" });
  };

  const removeReview = (idx: number) => {
    const next = list.filter((_, i) => i !== idx);
    persist(next);
  };

  return (
    <section className="max-w-[1140px] mx-auto px-5 py-13 py-[52px]" id="reviews">
      <Reveal>
        <p className="eyebrow text-center">Reviews</p>
        <h2 className="text-center text-[clamp(26px,5vw,40px)] leading-tight mb-3.5">
          Loved by our customers.
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        {list.length === 0 &&
          [1, 2, 3].map((i) => (
            <Reveal key={i}>
              <div className="placeholder-block min-h-[140px] items-center justify-center text-center">
                <span>Customer review will appear here.</span>
                <span className="placeholder-sub">Name · product · rating</span>
              </div>
            </Reveal>
          ))}

        {list.map((r, i) => (
          <Reveal key={i}>
            <div className="rounded-xl2 border border-line bg-creamSoft p-5 relative">
              <p className="text-sm text-coffee mb-3">"{r.text}"</p>
              <p className="text-xs text-coffeeSoft font-medium">
                {r.name || "Customer"}
                {r.product ? ` · ${r.product}` : ""}
              </p>
              {unlocked && (
                <button
                  onClick={() => removeReview(i)}
                  className="absolute top-3 right-3 text-xs text-red-700"
                >
                  Remove
                </button>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {unlocked && (
        <div className="mt-8 rounded-xl2 border border-line bg-creamSoft p-5 max-w-lg mx-auto">
          <p className="text-sm font-semibold mb-3">Add a real customer review</p>
          <input
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            placeholder="Customer first name"
            className="w-full rounded-lg border border-line px-3 py-2 text-sm mb-2"
          />
          <input
            value={draft.product}
            onChange={(e) => setDraft((d) => ({ ...d, product: e.target.value }))}
            placeholder="Product (optional)"
            className="w-full rounded-lg border border-line px-3 py-2 text-sm mb-2"
          />
          <textarea
            value={draft.text}
            onChange={(e) => setDraft((d) => ({ ...d, text: e.target.value }))}
            placeholder="What they said"
            rows={3}
            className="w-full rounded-lg border border-line px-3 py-2 text-sm mb-3"
          />
          <div className="flex items-center gap-3">
            <button
              onClick={addReview}
              disabled={saving || !draft.text.trim()}
              className="rounded-full bg-caramelDark text-creamSoft text-xs font-semibold px-4 py-2 disabled:opacity-50"
            >
              {saving ? "Saving…" : "Add review"}
            </button>
            {status === "saved" && <span className="text-xs text-green-700">Saved ✓</span>}
            {status === "error" && <span className="text-xs text-red-700">Could not save</span>}
          </div>
        </div>
      )}
    </section>
  );
}
