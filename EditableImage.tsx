"use client";

import { useRef, useState } from "react";
import { useEditMode } from "./EditModeProvider";

const MAX_BYTES = 900_000;

export default function EditableImage({
  fieldKey,
  value,
  className = "",
  placeholderLabel = "Photo",
}: {
  fieldKey: string;
  value: string;
  className?: string;
  placeholderLabel?: string;
}) {
  const { unlocked, save, saving } = useEditMode();
  const [preview, setPreview] = useState(value);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const fileRef = useRef<HTMLInputElement>(null);

  const content = preview || value;

  if (!unlocked) {
    return content ? (
      <div className={className}>
        <img src={content} alt={placeholderLabel} className="w-full h-full object-cover rounded-xl2" />
      </div>
    ) : (
      <div className={`placeholder-block items-center justify-center text-center ${className}`}>
        <span>{placeholderLabel}</span>
        <span className="placeholder-sub">to be added</span>
      </div>
    );
  }

  const handleFile = (file: File) => {
    setError("");
    if (file.size > MAX_BYTES) {
      setError("Image is too large — please use one under ~900KB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    const result = await save({ [fieldKey]: preview });
    setStatus(result.ok ? "saved" : "error");
    setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <div className={className}>
      {content ? (
        <img src={content} alt={placeholderLabel} className="w-full h-full object-cover rounded-xl2" />
      ) : (
        <div className="placeholder-block items-center justify-center text-center h-full">
          <span>{placeholderLabel}</span>
          <span className="placeholder-sub">to be added</span>
        </div>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="text-xs"
        />
        <button
          onClick={handleSave}
          disabled={saving || !preview}
          className="rounded-full bg-caramelDark text-creamSoft text-xs font-semibold px-4 py-2 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save photo"}
        </button>
        {status === "saved" && <span className="text-xs text-green-700">Saved ✓</span>}
        {status === "error" && <span className="text-xs text-red-700">Could not save</span>}
      </div>
      {error && <p className="text-xs text-red-700 mt-1">{error}</p>}
    </div>
  );
}
