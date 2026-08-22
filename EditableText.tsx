"use client";

import { useState } from "react";
import { useEditMode } from "./EditModeProvider";

export default function EditableText({
  fieldKey,
  value,
  className = "",
  as: Tag = "p",
}: {
  fieldKey: string;
  value: string;
  className?: string;
  as?: "p" | "div";
}) {
  const { unlocked, save, saving } = useEditMode();
  const [draft, setDraft] = useState(value);
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");

  if (!unlocked) {
    return <Tag className={className}>{value}</Tag>;
  }

  const handleSave = async () => {
    const result = await save({ [fieldKey]: draft });
    setStatus(result.ok ? "saved" : "error");
    setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <div className={className}>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        rows={5}
        className="w-full rounded-xl border border-line bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-caramelDark"
      />
      <div className="flex items-center gap-3 mt-2">
        <button
          onClick={handleSave}
          disabled={saving}
          className="rounded-full bg-caramelDark text-creamSoft text-xs font-semibold px-4 py-2 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save story"}
        </button>
        {status === "saved" && <span className="text-xs text-green-700">Saved ✓</span>}
        {status === "error" && <span className="text-xs text-red-700">Could not save</span>}
      </div>
    </div>
  );
}
