"use client";

import { useState } from "react";
import { useEditMode } from "./EditModeProvider";

export default function EditToggleButton() {
  const { unlocked, unlock, lock } = useEditMode();
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setError("");
    const result = await unlock(pw);
    setChecking(false);
    if (result.ok) {
      setOpen(false);
      setPw("");
    } else {
      setError(result.error || "Incorrect password.");
    }
  };

  return (
    <>
      <button
        onClick={() => (unlocked ? lock() : setOpen(true))}
        className="fixed top-16 right-3 z-50 rounded-full border border-line bg-creamSoft px-3.5 py-2 text-xs font-semibold text-coffeeSoft shadow-md hover:text-coffee md:top-20"
        aria-label={unlocked ? "Exit edit mode" : "Owner edit mode"}
      >
        {unlocked ? "Editing — tap to exit" : "Owner edit"}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-espresso/50 p-4"
          role="dialog"
          aria-label="Enter edit password"
        >
          <form
            onSubmit={handleUnlock}
            className="w-full max-w-sm rounded-2xl bg-creamSoft p-6 shadow-xl"
          >
            <h2 className="font-serif text-xl mb-1">Owner edit mode</h2>
            <p className="text-sm text-coffeeSoft mb-4">
              Enter your password to update the story and photos.
            </p>
            <input
              type="password"
              autoFocus
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-caramelDark"
              placeholder="Password"
            />
            {error && <p className="text-sm text-red-700 mb-2">{error}</p>}
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setPw("");
                  setError("");
                }}
                className="flex-1 rounded-full border border-line py-2.5 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={checking || !pw}
                className="flex-1 rounded-full bg-caramelDark text-creamSoft py-2.5 text-sm font-semibold disabled:opacity-50"
              >
                {checking ? "Checking…" : "Unlock"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
