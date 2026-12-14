"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  LogOut,
  MapPin,
  Phone,
  Truck,
  User,
  Wallet,
  X,
  IndianRupee,
} from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import SmartImg from "@/components/SmartImg";
import { useAuth } from "@/context/AuthContext";
import { useDeliveries, useMarkDelivered } from "@/hooks/useDelivery";
import { imageUrl } from "@/lib/image";
import type { DeliveryOrder } from "@/services/delivery.service";

type Tab = "active" | "done";

const fmtDateTime = (d?: string) => {
  if (!d) return "-";
  const dt = new Date(d);
  const date = dt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
  const time = dt
    .toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .toUpperCase();
  return `${date}, ${time}`;
};

const fullAddress = (a: DeliveryOrder["address"]) =>
  [a.line1, a.line2, a.city, a.state, a.pincode].filter(Boolean).join(", ");

const mapsLink = (a: DeliveryOrder["address"]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    fullAddress(a),
  )}`;

const errMsg = (err: unknown) =>
  (err as { response?: { data?: { message?: string } } })?.response?.data
    ?.message || "Something went wrong. Please try again.";

const isCodDue = (o: DeliveryOrder) =>
  o.paymentMethod === "cod" && o.paymentStatus !== "paid";

/* ---------------- Header ---------------- */
function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <svg
          viewBox="0 0 90 65"
          className="h-10 w-14 shrink-0 sm:h-12 sm:w-16"
          aria-hidden
        >
          <path
            d="M45 56 C34 47 17 46 5 49 V13 C19 9 34 12 45 21 C56 12 71 9 85 13 V49 C73 46 56 47 45 56Z"
            fill="#7a4224"
            stroke="#5a2f17"
            strokeWidth="2"
          />
          <path d="M45 21 V56" stroke="#fbf3ea" strokeWidth="2" />
          <path d="M45 2 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#e3a94e" />
        </svg>
        <div className="leading-tight">
          <p className="font-serif text-2xl font-bold text-[#5a2f17] sm:text-3xl">
            Kitaab
          </p>
          <p className="font-serif text-xs italic text-[#7a5a44] sm:text-sm">
            Books. Always.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-2 text-[#3a2316] sm:flex">
          <User className="h-5 w-5 text-[#6b3a1e]" />
          {user?.name}
        </span>
        <button
          onClick={() => logout()}
          aria-label="Logout"
          className="flex min-h-10 items-center gap-2 rounded-full border border-[#e8cfb0] bg-[#fbeedd] px-3 py-2 text-sm font-medium text-[#5a2f17] hover:bg-[#f6e3c8] sm:px-4"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

/* ---------------- Summary banner ---------------- */
function Banner({ orders }: { orders: DeliveryOrder[] }) {
  const codTotal = orders.filter(isCodDue).reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="flex items-center gap-3 overflow-hidden rounded-3xl border border-[#ecd2ad] bg-[#f7e5cb] pr-3 sm:gap-4 sm:pr-4">
      <Image
        src="/images/delivery-boy.png"
        alt=""
        width={936}
        height={617}
        className="h-20 w-auto shrink-0 sm:h-28 md:h-32"
      />
      <div className="h-14 w-px shrink-0 bg-[#d9b98f]" />
      <div className="min-w-0 text-[#3a2316]">
        <p className="text-base font-semibold sm:text-xl">
          {orders.length === 0
            ? "Aaj koi delivery baaki nahi"
            : `Aaj ${orders.length} ${
                orders.length === 1 ? "delivery" : "deliveries"
              } baaki`}
        </p>
        {orders.length > 0 && (
          <p className="text-base">
            {codTotal > 0 ? (
              <>
                <span className="text-xl font-bold sm:text-2xl">
                  ₹{codTotal}
                </span>{" "}
                COD collect karna hai
              </>
            ) : (
              "Koi COD collect nahi karna"
            )}
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------------- Order card ---------------- */
function OrderCard({
  order,
  done,
  onDeliver,
}: {
  order: DeliveryOrder;
  done: boolean;
  onDeliver: (o: DeliveryOrder) => void;
}) {
  const cod = order.paymentMethod === "cod";
  const covers = order.items
    .map((i) => imageUrl(i.image, 200))
    .filter(Boolean)
    .slice(0, 2) as string[];

  return (
    <article className="rounded-3xl border border-[#f0e2d2] bg-[#fffaf5] p-4 shadow-sm sm:p-5">
      {/* top row */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-xl font-bold text-[#3a2316]">#{order.orderNumber}</p>
        <span className="hidden h-5 w-px bg-[#e5d3bd] sm:block" />
        <p className="flex items-center gap-1.5 text-sm text-[#7a5a44]">
          <Clock className="h-4 w-4" />
          Assigned: {fmtDateTime(order.assignedAt)}
        </p>
        <span
          className={`ml-auto rounded-full px-3 py-1 text-sm font-medium ${
            done
              ? "bg-[#dff0d8] text-[#2f7a3a]"
              : cod
                ? "bg-[#fbe0c3] text-[#a2561f]"
                : "bg-[#dff0d8] text-[#2f7a3a]"
          }`}
        >
          {done ? "Delivered" : "Out for delivery"}
        </span>
      </div>

      {/* body */}
      <div className="mt-4 flex gap-4">
        {/* covers */}
        <div className="relative h-28 w-20 shrink-0 sm:h-32 sm:w-24">
          {covers.length === 0 ? (
            <div className="h-full w-full rounded-md bg-[#f3e6d6]" />
          ) : (
            covers.map((src, i) => (
              <SmartImg
                key={src}
                src={src}
                alt=""
                className={`absolute h-full rounded-md object-cover shadow-md ${
                  covers.length === 1 ? "w-full" : "w-[85%]"
                }`}
                style={{
                  left: i * 14,
                  top: i * 6,
                  zIndex: covers.length - i,
                }}
              />
            ))
          )}
        </div>

        {/* details */}
        <div className="min-w-0 flex-1">
          <ul className="space-y-0.5 border-b border-[#eadbc8] pb-2 text-[#3a2316]">
            {order.items.map((it, i) => (
              <li key={i} className="flex gap-2 text-sm sm:text-base">
                <span className="truncate">{it.title}</span>
                <span className="shrink-0 text-[#7a5a44]">× {it.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 space-y-1.5 break-words text-sm text-[#3a2316] sm:text-base">
            <p className="flex items-center gap-2">
              <User className="h-4 w-4 shrink-0 text-[#6b3a1e]" />
              {order.address.fullName}
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#6b3a1e]" />
              {order.address.phone}
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6b3a1e]" />
              {fullAddress(order.address)}
            </p>
          </div>
        </div>
      </div>

      {/* payment */}
      <div className="mt-4">
        {cod ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl bg-[#f7e5cb] px-4 py-3 text-[#5a2f17]">
            <Wallet className="h-7 w-7" />
            <span className="text-xl font-bold sm:text-2xl">
              {done || order.paymentStatus === "paid"
                ? `Collected ₹${order.total}`
                : `Collect ₹${order.total}`}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 rounded-2xl bg-[#e3f1dc] px-4 py-3 text-lg font-semibold text-[#2f7a3a]">
            <CheckCircle2 className="h-6 w-6" />
            Paid Online
          </div>
        )}
      </div>

      {/* actions */}
      {done ? (
        <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[#2f7a3a]">
          <CheckCircle2 className="h-4 w-4" />
          Delivered on {fmtDateTime(order.updatedAt)}
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1fr_2fr]">
          <a
            href={`tel:${order.address.phone.replace(/[^\d+]/g, "")}`}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#e8cfb0] bg-[#fbeedd] py-3 font-medium text-[#5a2f17] hover:bg-[#f6e3c8]"
          >
            <Phone className="h-5 w-5" />
            Call
          </a>
          <a
            href={mapsLink(order.address)}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#e8cfb0] bg-[#fbeedd] py-3 font-medium text-[#5a2f17] hover:bg-[#f6e3c8]"
          >
            <MapPin className="h-5 w-5" />
            Map
          </a>
          <button
            onClick={() => onDeliver(order)}
            className="col-span-2 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#6b3a1e] py-3 font-semibold text-white hover:bg-[#5a2f17] sm:col-span-1"
          >
            <Check className="h-5 w-5" />
            Mark Delivered
          </button>
        </div>
      )}
    </article>
  );
}

/* ---------------- Confirm popup ---------------- */
function ConfirmModal({
  order,
  pending,
  error,
  onCancel,
  onConfirm,
}: {
  order: DeliveryOrder;
  pending: boolean;
  error: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const due = isCodDue(order);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="relative max-h-[90dvh] w-full max-w-sm overflow-y-auto rounded-3xl bg-[#fffaf5] p-5 text-center shadow-xl sm:p-6">
        <button
          onClick={onCancel}
          disabled={pending}
          aria-label="Close"
          className="absolute right-4 top-4 text-[#7a5a44]"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fbe0c3] text-[#6b3a1e]">
          {due ? (
            <IndianRupee className="h-8 w-8" />
          ) : (
            <Check className="h-8 w-8" />
          )}
        </div>
        <h2 className="mt-4 text-2xl font-bold text-[#3a2316]">
          {due ? `₹${order.total} collect kiya?` : "Delivered kar diya?"}
        </h2>
        <p className="mt-2 text-[#7a5a44]">
          Please confirm before marking this order as delivered.
        </p>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            onClick={onCancel}
            disabled={pending}
            className="rounded-full border border-[#6b3a1e] py-3 font-medium text-[#6b3a1e]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={pending}
            className="flex items-center justify-center gap-2 rounded-full bg-[#6b3a1e] py-3 font-semibold text-white disabled:opacity-70"
          >
            {pending && <Loader2 className="h-4 w-4 animate-spin" />}
            {due ? "Yes, Collected" : "Yes, Delivered"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Page ---------------- */
function DeliveryHome() {
  const [tab, setTab] = useState<Tab>("active");
  const [confirm, setConfirm] = useState<DeliveryOrder | null>(null);
  const [modalError, setModalError] = useState("");
  const [toast, setToast] = useState("");

  const active = useDeliveries("active");
  const done = useDeliveries("done");
  const mark = useMarkDelivered();

  const current = tab === "active" ? active : done;
  const orders = current.data ?? [];

  const closeModal = () => {
    setConfirm(null);
    setModalError("");
  };

  const handleConfirm = () => {
    if (!confirm) return;
    mark.mutate(confirm._id, {
      onSuccess: () => {
        setToast(`#${confirm.orderNumber} delivered`);
        setTimeout(() => setToast(""), 3000);
        closeModal();
      },
      onError: (err) => setModalError(errMsg(err)),
    });
  };

  const tabBtn = (
    key: Tab,
    label: string,
    count: number,
    Icon: typeof Truck,
  ) => (
    <button
      onClick={() => setTab(key)}
      className={`flex min-h-12 items-center justify-center gap-1.5 rounded-full border px-2 py-3 text-sm font-semibold sm:gap-2 sm:px-4 sm:py-3.5 sm:text-lg ${
        tab === key
          ? "border-[#6b3a1e] bg-[#6b3a1e] text-white"
          : "border-[#ecd8c0] bg-[#fffaf5] text-[#5a2f17]"
      }`}
    >
      <Icon className="h-5 w-5" />
      {label} ({count})
    </button>
  );

  return (
    <main className="min-h-dvh bg-[#fbf3ea] px-4 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-4 sm:space-y-5">
        <Header />
        <Banner orders={active.data ?? []} />

        <div className="grid grid-cols-2 gap-3 md:max-w-lg">
          {tabBtn("active", "To Deliver", active.data?.length ?? 0, Truck)}
          {tabBtn("done", "Delivered", done.data?.length ?? 0, CheckCircle2)}
        </div>

        {toast && (
          <p className="rounded-2xl bg-[#e3f1dc] px-4 py-3 text-center font-medium text-[#2f7a3a]">
            ✓ {toast}
          </p>
        )}

        {current.isLoading ? (
          <div className="space-y-3">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-3xl border border-[#f0e2d2] bg-[#fffaf5] p-5"
              >
                <div className="h-24 w-20 animate-pulse rounded-lg bg-[#eadfd2]" />
                <div className="flex-1 space-y-3">
                  <div className="h-3 w-full animate-pulse rounded bg-[#eadfd2]" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-[#eadfd2]" />
                  <p className="flex items-center gap-2 text-sm text-[#7a5a44]">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading deliveries...
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : current.isError ? (
          <div className="rounded-3xl border border-[#f0e2d2] bg-[#fffaf5] p-8 text-center">
            <p className="font-semibold text-[#3a2316]">
              Deliveries load nahi ho payi
            </p>
            <button
              onClick={() => current.refetch()}
              className="mt-3 rounded-full bg-[#6b3a1e] px-5 py-2 text-white"
            >
              Retry
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-3xl border border-[#f0e2d2] bg-[#fffaf5] p-8 text-center">
            <Image
              src="/images/empty-box.png"
              alt=""
              width={672}
              height={549}
              className="mx-auto h-32 w-auto"
            />
            <p className="mt-3 text-xl font-bold text-[#3a2316]">
              {tab === "active"
                ? "Abhi koi delivery nahi hai"
                : "Abhi tak koi delivery nahi hui"}
            </p>
            {tab === "active" && (
              <p className="mt-1 text-[#7a5a44]">
                Thoda intezar kijiye, nayi delivery jald hi aayegi!
              </p>
            )}
          </div>
        ) : (
          <div
            className={`grid gap-4 md:items-start ${
              orders.length > 1 ? "md:grid-cols-2" : ""
            }`}
          >
            {" "}
            {orders.map((o) => (
              <OrderCard
                key={o._id}
                order={o}
                done={tab === "done"}
                onDeliver={setConfirm}
              />
            ))}
          </div>
        )}
      </div>

      {confirm && (
        <ConfirmModal
          order={confirm}
          pending={mark.isPending}
          error={modalError}
          onCancel={closeModal}
          onConfirm={handleConfirm}
        />
      )}
    </main>
  );
}

export default function DeliveryPage() {
  return (
    <ProtectedRoute role="deliveryBoy">
      <DeliveryHome />
    </ProtectedRoute>
  );
}
