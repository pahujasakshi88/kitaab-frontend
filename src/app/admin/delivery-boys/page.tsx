"use client";

import { useState } from "react";
import { useDeliveryBoys, useCreateDeliveryBoy } from "@/hooks/useAdminOrders";

const input =
  "w-full rounded-lg border border-[color:var(--c-20201d)]/15 bg-[color:var(--c-white)] px-3 py-2 text-sm outline-none focus:border-[color:var(--c-a8552a)]";

export default function AdminDeliveryBoysPage() {
  const { data: boys = [], isLoading } = useDeliveryBoys();
  const create = useCreateDeliveryBoy();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    create.mutate(form, {
      onSuccess: () =>
        setForm({ name: "", email: "", phone: "", password: "" }),
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold">Delivery Boys</h1>
      <p className="mt-1 text-sm text-[color:var(--c-20201d)]/60">
        Create an account for each delivery boy. They log in with the same login
        page and see only the orders assigned to them.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <section className="h-fit rounded-xl bg-[color:var(--c-white)] p-5 shadow-sm">
          <h2 className="mb-4 font-semibold">Add delivery boy</h2>

          <form onSubmit={submit} className="space-y-3">
            <input
              className={input}
              placeholder="Full name"
              value={form.name}
              onChange={set("name")}
              required
            />
            <input
              className={input}
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={set("email")}
              required
            />
            <input
              className={input}
              placeholder="Phone"
              value={form.phone}
              onChange={set("phone")}
            />
            <input
              className={input}
              type="password"
              placeholder="Password (min 6 characters)"
              value={form.password}
              onChange={set("password")}
              minLength={6}
              required
            />

            {create.isError && (
              <p className="text-sm text-red-600">
                {(create.error as any)?.response?.data?.message ||
                  "Could not create account"}
              </p>
            )}
            {create.isSuccess && (
              <p className="text-sm text-green-700">Delivery boy created.</p>
            )}

            <button
              type="submit"
              disabled={create.isPending}
              className="w-full rounded-lg bg-[#a8552a] py-2 text-sm font-medium text-white hover:bg-[#8f4623] disabled:opacity-50"
            >
              {create.isPending ? "Creating..." : "Create account"}
            </button>
          </form>
        </section>

        <section className="rounded-xl bg-[color:var(--c-white)] p-5 shadow-sm">
          <h2 className="mb-4 font-semibold">All delivery boys</h2>

          {isLoading ? (
            <p className="text-sm">Loading...</p>
          ) : boys.length === 0 ? (
            <p className="text-sm text-[color:var(--c-20201d)]/60">
              No delivery boys yet.
            </p>
          ) : (
            <ul className="divide-y divide-[color:var(--c-20201d)]/10">
              {boys.map((b) => (
                <li
                  key={b._id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium">{b.name}</p>
                    <p className="text-[color:var(--c-20201d)]/60">
                      {b.email}
                      {b.phone ? ` · ${b.phone}` : ""}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-medium ${
                      b.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
