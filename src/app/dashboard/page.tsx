"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShoppingBag, Sparkles, Truck } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { useMyOrders, useCancelOrder } from "@/hooks/useOrders";
import { useAddresses } from "@/hooks/useAddresses";
import { imageUrl } from "@/lib/image";
import { STATUS_STYLE } from "@/lib/orderStatus";

import SmartImg from "@/components/SmartImg";
import AddressModal from "@/components/dashboard/AddressModal";

import {
  Bag,
  BookStack,
  HeroArt,
  MapPin,
  OpenBook,
  Sprig,
  Gift,
} from "@/components/dashboard/Art";

const card =
  "rounded-[22px] border border-[#ead8c5] bg-[#fffaf4] shadow-[0_5px_20px_rgba(92,52,33,0.045)]";

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#783d20] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5f2f19]";

const outlineBtn =
  "inline-flex items-center justify-center rounded-full border border-[#a7653e] bg-[#fffaf4] px-4 py-2 text-xs font-medium text-[#8a4a2b] transition hover:bg-[#f7e8d8] disabled:opacity-50";

const script = {
  fontFamily: '"Segoe Script", "Brush Script MT", cursive',
};

// --------------------------------------------------
// WELCOME BANNER
// --------------------------------------------------

function WelcomeBanner({ name, isNew }: { name: string; isNew: boolean }) {
  return (
    <section className="relative min-h-[190px] overflow-hidden rounded-[24px] border border-[#efd9c2] bg-gradient-to-r from-[#f7e2ce] via-[#fff3e7] to-[#f5dcc4] p-6 md:min-h-[210px] md:p-9">
      <div className="relative z-10 max-w-[65%]">
        <h1 className="font-serif text-2xl font-bold leading-tight text-[#542d19] sm:text-3xl md:text-4xl">
          {isNew ? "Welcome to Kitaab," : "Welcome back,"} {name}! 👋
        </h1>

        <p className="mt-3 font-serif text-sm italic text-[#704b36] md:text-lg">
          {isNew
            ? "Your account is ready. Here is how to get started."
            : "Here is what is happening with your books and orders."}
        </p>

        {!isNew && (
          <Link href="/dashboard/books" className={`${primaryBtn} mt-5`}>
            Browse books <ArrowRight size={16} />
          </Link>
        )}
      </div>

      <div className="absolute inset-y-0 right-0 w-[48%] bg-[radial-gradient(ellipse_at_60%_75%,rgba(222,170,119,0.30),transparent_70%)]" />

      <HeroArt className="absolute -bottom-1 hidden h-[95%] w-[22%] md:right-40 md:block lg:right-44" />

      <p
        style={script}
        className="absolute right-3 top-5 hidden -rotate-6 text-center text-xl leading-tight text-[#70402a] sm:block md:right-8 md:top-9 md:text-3xl"
      >
        {isNew ? (
          <>
            Happy
            <br />
            Reading! ♡
          </>
        ) : (
          <>
            Good books
            <br />
            Good mood ♡
          </>
        )}
      </p>

      <Sprig className="absolute bottom-0 right-0 hidden h-24 opacity-60 sm:block" />
    </section>
  );
}

// --------------------------------------------------
// NEW USER HERO
// --------------------------------------------------

function FirstBookBanner() {
  return (
    <section className="relative min-h-[190px] overflow-hidden rounded-[24px] border border-[#efd9c2] bg-gradient-to-r from-[#f8e2cc] via-[#fff1e2] to-[#f5d9bd] p-6 md:min-h-[205px] md:p-8">
      <div className="relative z-10 max-w-[60%]">
        <h2 className="font-serif text-2xl font-bold text-[#542d19] md:text-3xl">
          Find your first book
        </h2>

        <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#70513e] md:text-base">
          Browse the shelves, save what you like to your wishlist, or have a
          book delivered to your door.
        </p>

        <Link href="/dashboard/books" className={`${primaryBtn} mt-4`}>
          Browse Books <ArrowRight size={16} />
        </Link>
      </div>

      <OpenBook className="absolute bottom-1 right-5 hidden h-[90%] w-[35%] sm:block md:right-12" />
      <Sprig className="absolute bottom-0 right-0 hidden h-28 opacity-70 sm:block" />
    </section>
  );
}

// --------------------------------------------------
// ONBOARDING STEP
// --------------------------------------------------

function Step({
  number,
  done,
  title,
  description,
  art,
  children,
}: {
  number: number;
  done: boolean;
  title: string;
  description: string;
  art: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-w-0 flex-1 items-center gap-3 overflow-hidden rounded-[18px] border border-[#ecd9c4] bg-gradient-to-r from-[#fffaf4] to-[#f9eadb] p-4 md:min-h-[120px] md:gap-4 md:p-5">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-xl font-bold ${
          done ? "bg-green-700 text-white" : "bg-[#f4d9b9] text-[#68391f]"
        }`}
      >
        {done ? <Check size={19} /> : number}
      </span>

      <div className="relative z-10 min-w-0 flex-1">
        <h3 className="font-serif text-base font-bold text-[#4d2b1a] md:text-lg">
          {title}
        </h3>

        <p className="mt-1 text-xs text-[#765c49] md:text-sm">{description}</p>

        <div className="mt-2">{children}</div>
      </div>

      <div className="hidden w-24 shrink-0 sm:block md:w-28">{art}</div>
    </div>
  );
}

// --------------------------------------------------
// GET STARTED
// --------------------------------------------------

function GetStarted({
  hasAddress,
  hasOrder,
  onAddAddress,
}: {
  hasAddress: boolean;
  hasOrder: boolean;
  onAddAddress: () => void;
}) {
  const done = Number(hasAddress) + Number(hasOrder);

  return (
    <section
      className={`${card} bg-gradient-to-r from-[#fffaf4] to-[#f8e8d8] p-5 md:p-6`}
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <h2 className="font-serif text-2xl font-bold text-[#4d2b1a]">
          Get started
        </h2>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={2}
          aria-valuenow={done}
          className="h-2 min-w-24 flex-1 overflow-hidden rounded-full bg-[#ead2bc]"
        >
          <div
            className="h-full rounded-full bg-[#8a4a2b] transition-all"
            style={{ width: `${(done / 2) * 100}%` }}
          />
        </div>

        <span className="whitespace-nowrap text-xs font-semibold text-[#5c3826] md:text-sm">
          {done} of 2 done
        </span>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <Step
          number={1}
          done={hasAddress}
          title={
            hasAddress ? "Delivery address added" : "Add a delivery address"
          }
          description="So checkout is quick when you order."
          art={<MapPin className="w-full" />}
        >
          {hasAddress ? (
            <span className="text-sm font-semibold text-green-700">
              Completed ✓
            </span>
          ) : (
            <button onClick={onAddAddress} className={primaryBtn}>
              Add address <ArrowRight size={14} />
            </button>
          )}
        </Step>

        <Step
          number={2}
          done={hasOrder}
          title={hasOrder ? "First order placed" : "Place your first order"}
          description="Pay cash on delivery or online."
          art={<Bag className="w-20" />}
        >
          {hasOrder ? (
            <span className="text-sm font-semibold text-green-700">
              Completed ✓
            </span>
          ) : (
            <Link href="/dashboard/books" className={primaryBtn}>
              Browse Books <ArrowRight size={14} />
            </Link>
          )}
        </Step>
      </div>
    </section>
  );
}

// --------------------------------------------------
// ORDER STATISTICS
// --------------------------------------------------

function StatCard({
  icon,
  label,
  value,
  link,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  link: string;
  href: string;
}) {
  return (
    <div
      className={`${card} relative flex items-center gap-3 overflow-hidden bg-gradient-to-r from-[#fffaf4] to-[#f8e8d9] p-4 md:gap-4 md:p-5`}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f6dfc9] text-[#783d20] md:h-14 md:w-14">
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-serif text-sm font-semibold text-[#673b25] md:text-base">
          {label}
        </p>

        <p className="mt-1 font-serif text-3xl font-bold leading-none text-[#3d2418]">
          {value}
        </p>
      </div>

      <Link
        href={href}
        className="flex items-center gap-1 whitespace-nowrap text-xs font-medium text-[#8a4a2b] hover:underline md:text-sm"
      >
        {link} <ArrowRight size={14} />
      </Link>
    </div>
  );
}

// --------------------------------------------------
// RECENT ORDERS
// --------------------------------------------------

function RecentOrders({ orders }: { orders: any[] }) {
  const cancel = useCancelOrder();

  const cover = (order: any) => imageUrl(order.items?.[0]?.image, 120);

  const action = (order: any) => {
    const detail = `/dashboard/orders/${order._id}`;

    if (order.status === "delivered") {
      const bookId = order.items?.[0]?.book;

      return (
        <Link
          href={bookId ? `/dashboard/books/${bookId}` : detail}
          className={outlineBtn}
        >
          Write a review
        </Link>
      );
    }

    if (order.status === "placed") {
      return (
        <button
          className={outlineBtn}
          disabled={cancel.isPending && cancel.variables === order._id}
          onClick={() =>
            window.confirm(`Cancel order #${order.orderNumber}?`) &&
            cancel.mutate(order._id)
          }
        >
          Cancel order
        </button>
      );
    }

    if (order.status === "confirmed" || order.status === "shipped") {
      return (
        <Link href={detail} className={outlineBtn}>
          Track order
        </Link>
      );
    }

    return (
      <Link href={detail} className={outlineBtn}>
        View details
      </Link>
    );
  };

  return (
    <section className={`${card} min-w-0 p-5 md:p-6`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="border-l-4 border-[#8a4a2b] pl-3 font-serif text-xl font-bold text-[#432719] md:text-2xl">
          Recent Orders
        </h2>

        <Link
          href="/dashboard/orders"
          className="flex items-center gap-1 text-sm font-medium text-[#8a4a2b] hover:underline"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="flex min-h-48 flex-col items-center justify-center py-8 text-center">
          <BookStack className="mb-4 w-32" />
          <h3 className="font-serif text-xl font-bold">No orders yet</h3>
          <p className="mt-1 text-sm text-[#806b5b]">
            When you place an order, you can track it here.
          </p>
          <Link href="/dashboard/books" className={`${primaryBtn} mt-4`}>
            Start Shopping <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[#eadbca]">
          {orders.map((order) => {
            const status = STATUS_STYLE[order.status];
            const more = (order.items?.length || 1) - 1;

            return (
              <li
                key={order._id}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4"
              >
                <div className="h-14 w-11 shrink-0 overflow-hidden rounded-lg bg-[#f3e5d5]">
                  {cover(order) && (
                    <SmartImg
                      src={cover(order)!}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 basis-36">
                  <p className="truncate text-sm font-semibold text-[#4b2c1b]">
                    {order.items?.[0]?.title}
                    {more > 0 && ` +${more} more`}
                  </p>

                  <p className="mt-1 text-xs text-[#8a7564]">
                    Order #{order.orderNumber}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${status?.cls || "bg-gray-100 text-gray-700"}`}
                >
                  {status?.label || order.status}
                </span>

                <span className="font-semibold text-[#4b2c1b]">
                  ₹{order.total}
                </span>

                {action(order)}
              </li>
            );
          })}
        </ul>
      )}

      {cancel.isError && (
        <p className="mt-2 text-sm text-red-600">
          This order can no longer be cancelled.
        </p>
      )}
    </section>
  );
}

// --------------------------------------------------
// COMING SOON
// --------------------------------------------------

function ComingSoon({ newUser = false }: { newUser?: boolean }) {
  return (
    <section className="relative flex min-h-[190px] items-center overflow-hidden rounded-[22px] border border-[#efd8c0] bg-gradient-to-r from-[#f8e1ca] via-[#fff0df] to-[#f4d7ba] p-5 md:p-7">
      <div className="relative z-10 max-w-[68%]">
        <div className="flex items-center gap-2">
          <Sparkles
            size={22}
            className="shrink-0 fill-current   text-[#e6ad54]"
          />
          <h2 className="font-serif text-2xl font-bold text-[#542d19] md:text-3xl">
            Coming Soon
          </h2>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#704b36] md:text-[15px]">
          Reading list, wishlist, notifications, and profile settings are on the
          way.
        </p>
      </div>

      {newUser ? (
        <Gift className="absolute bottom-2 right-3 w-24 sm:right-8 sm:w-32 md:w-36" />
      ) : (
        <BookStack className="absolute bottom-3 right-3 w-28 sm:right-8 sm:w-40" />
      )}
    </section>
  );
}

// --------------------------------------------------
// LOADING STATE
// --------------------------------------------------

function Skeleton() {
  return (
    <div className="w-full space-y-5" aria-busy="true">
      <div className="h-48 animate-pulse rounded-3xl bg-[#f1e3d3]" />
      <div className="h-44 animate-pulse rounded-3xl bg-[#f1e3d3]" />
      <div className="h-48 animate-pulse rounded-3xl bg-[#f1e3d3]" />
    </div>
  );
}

// --------------------------------------------------
// MAIN DASHBOARD
// --------------------------------------------------

export default function UserHome() {
  const { user } = useAuth();

  const {
    data: orders = [],
    isLoading: ordersLoading,
    isError: ordersError,
    refetch: refetchOrders,
  } = useMyOrders();

  const {
    data: addresses = [],
    isLoading: addressesLoading,
    isError: addressesError,
  } = useAddresses();

  const [addressOpen, setAddressOpen] = useState(false);

  const rawName = user?.name?.split(" ")[0] || "there";
  const firstName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

  if (ordersLoading || addressesLoading) {
    return <Skeleton />;
  }

  if (ordersError || addressesError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
        <p>We could not load your dashboard information. Please try again.</p>

        <button
          onClick={() => refetchOrders()}
          className="mt-3 rounded-full bg-red-700 px-5 py-2 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  const hasOrder = orders.length > 0;
  const hasAddress = addresses.length > 0;

  const recentOrders = [...orders]
    .sort((a: any, b: any) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 3);

  const countStatus = (status: string) =>
    orders.filter((order: any) => order.status === status).length;

  return (
    <div className="w-full space-y-5 md:space-y-6">
      {/* EXISTING USER DASHBOARD */}

      {hasOrder ? (
        <>
          <WelcomeBanner name={firstName} isNew={false} />

          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              icon={<ShoppingBag size={23} />}
              label="My Orders"
              value={orders.length}
              link="View Orders"
              href="/dashboard/orders"
            />

            <StatCard
              icon={<Truck size={25} />}
              label="In Transit"
              value={countStatus("confirmed") + countStatus("shipped")}
              link="Track Orders"
              href="/dashboard/orders"
            />

            <StatCard
              icon={<Check size={25} />}
              label="Delivered"
              value={countStatus("delivered")}
              link="View Details"
              href="/dashboard/orders"
            />
          </div>

          <div className="grid items-stretch gap-5 xl:grid-cols-[1.25fr_0.85fr]">
            <RecentOrders orders={recentOrders} />
            <ComingSoon />
          </div>

          {!(hasAddress && hasOrder) && (
            <GetStarted
              hasAddress={hasAddress}
              hasOrder={hasOrder}
              onAddAddress={() => setAddressOpen(true)}
            />
          )}
        </>
      ) : (
        /* NEW USER DASHBOARD */

        <>
          <WelcomeBanner name={firstName} isNew={true} />

          <FirstBookBanner />

          <GetStarted
            hasAddress={hasAddress}
            hasOrder={false}
            onAddAddress={() => setAddressOpen(true)}
          />

          <div className="grid items-stretch gap-5 md:grid-cols-2">
            <section className="relative flex min-h-[170px] items-center overflow-hidden rounded-[22px] border border-[#efd8c0] bg-gradient-to-r from-[#f8e2cc] to-[#fff5e9] p-5 md:p-6">
              <BookStack className="mr-4 hidden w-28 shrink-0 sm:block md:w-32" />

              <div className="relative z-10">
                <h2 className="font-serif text-xl font-bold text-[#542d19]">
                  No orders yet
                </h2>

                <p className="mt-1 text-sm text-[#765c49]">
                  When you place an order, you can track it here.
                </p>

                <Link href="/dashboard/books" className={`${primaryBtn} mt-3`}>
                  Start shopping <ArrowRight size={14} />
                </Link>
              </div>
            </section>

            <ComingSoon newUser />
          </div>
        </>
      )}

      {addressOpen && <AddressModal onClose={() => setAddressOpen(false)} />}
    </div>
  );
}
