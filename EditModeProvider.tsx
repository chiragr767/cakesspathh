"use client";

import { createContext, useCallback, useContext, useState } from "react";

type EditModeContextType = {
  unlocked: boolean;
  saving: boolean;
  unlock: (password: string) => Promise<{ ok: boolean; error?: string }>;
  lock: () => void;
  save: (content: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
};

const EditModeContext = createContext<EditModeContextType | null>(null);

export function EditModeProvider({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const unlock = useCallback(async (pw: string) => {
    try {
      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setUnlocked(true);
        setPassword(pw);
        return { ok: true };
      }
      return { ok: false, error: data.error || "Incorrect password." };
    } catch {
      return { ok: false, error: "Network error. Please try again." };
    }
  }, []);

  const lock = useCallback(() => {
    setUnlocked(false);
    setPassword(null);
  }, []);

  const save = useCallback(
    async (content: Record<string, unknown>) => {
      if (!password) return { ok: false, error: "Not unlocked." };
      setSaving(true);
      try {
        const res = await fetch("/api/edit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password, content }),
        });
        const data = await res.json();
        setSaving(false);
        if (res.ok && data.ok) return { ok: true };
        return { ok: false, error: data.error || "Could not save." };
      } catch {
        setSaving(false);
        return { ok: false, error: "Network error. Please try again." };
      }
    },
    [password]
  );

  return (
    <EditModeContext.Provider value={{ unlocked, saving, unlock, lock, save }}>
      {children}
    </EditModeContext.Provider>
  );
}

export function useEditMode() {
  const ctx = useContext(EditModeContext);
  if (!ctx) throw new Error("useEditMode must be used within EditModeProvider");
  return ctx;
}
