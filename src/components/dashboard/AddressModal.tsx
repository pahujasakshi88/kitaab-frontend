"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useCreateAddress } from "@/hooks/useAddresses";

const input =
  "w-full rounded-lg border border-[color:var(--c-e5ded3)] bg-[color:var(--c-white)] px-3 py-2 text-sm outline-none focus:border-[color:var(--c-c66a45)]";

const empty = {
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
};

const errMsg = (e: any) =>
  e?.response?.data?.message || e?.message || "Could not save the address";

export default function AddressModal({ onClose }: { onClose: () => void }) {
  const create = useCreateAddress();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const first = useRef<HTMLInputElement>(null);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    create.mutate(form, {
      onSuccess: onClose,
      onError: (err) => setError(errMsg(err)),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <form
        onSubmit={save}
        role="dialog"
        aria-modal="true"
        aria-label="Add delivery address"
        className="relative w-full max-w-lg rounded-3xl bg-[color:var(--c-fbf8f3)] p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold">
            Add delivery address
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 hover:bg-[color:var(--c-f1e3d3)]"
          >
            <X size={20} />
          </button>
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input
            ref={first}
            required
            placeholder="Full name"
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            className={input}
          />
          <input
            required
            placeholder="Mobile (10 digits)"
            maxLength={10}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
            className={input}
          />
          <input
            required
            placeholder="House no, street"
            value={form.line1}
            onChange={(e) => set("line1", e.target.value)}
            className={`${input} sm:col-span-2`}
          />
          <input
            placeholder="Area, landmark (optional)"
            value={form.line2}
            onChange={(e) => set("line2", e.target.value)}
            className={`${input} sm:col-span-2`}
          />
          <input
            required
            placeholder="City"
            value={form.city}
            onChange={(e) => set("city", e.target.value)}
            className={input}
          />
          <input
            required
            placeholder="State"
            value={form.state}
            onChange={(e) => set("state", e.target.value)}
            className={input}
          />
          <input
            required
            placeholder="Pincode"
            maxLength={6}
            value={form.pincode}
            onChange={(e) => set("pincode", e.target.value.replace(/\D/g, ""))}
            className={input}
          />
        </div>

        <div className="mt-5 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[color:var(--c-e5ded3)] px-5 py-2 text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={create.isPending}
            className="rounded-full bg-[#8a4a2b] px-6 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {create.isPending ? "Saving..." : "Save address"}
          </button>
        </div>
      </form>
    </div>
  );
}
