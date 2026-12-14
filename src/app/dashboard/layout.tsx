"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import {
  Home,
  BookOpen,
  BookMarked,
  Heart,
  ShoppingCart,
  Package,
  Bell,
  User,
  Search,
  LogOut,
  Menu,
  X,
  Settings,
} from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/hooks/useCart";
import NotificationBell from "@/components/NotificationBell";
import { BookStack } from "@/components/dashboard/Art";

const links = [
  { href: "/dashboard", label: "Home", icon: Home, ready: true },
  { href: "/dashboard/books", label: "All Books", icon: BookOpen, ready: true },
  {
    href: "/dashboard/my-books",
    label: "My Books",
    icon: BookMarked,
    ready: false,
  },
  { href: "/dashboard/wishlist", label: "Wishlist", icon: Heart, ready: true },
  { href: "/dashboard/cart", label: "Cart", icon: ShoppingCart, ready: true },
  { href: "/dashboard/orders", label: "My Orders", icon: Package, ready: true },
  {
    href: "/dashboard/notifications",
    label: "Notifications",
    icon: Bell,
    ready: true,
  },
  {
    href: "/dashboard/settings",
    label: "Settings",
    icon: Settings,
    ready: true,
  },
  { href: "/dashboard/profile", label: "Profile", icon: User, ready: true },
];



function Sidebar({
  onNavigate,
  onLogout,
}: {
  onNavigate?: () => void;
  onLogout: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-gradient-to-b from-[#5c3421] via-[#4b2b1c] to-[#3a2116] text-[#f3e4d0]">
      {/* Kitaab Branding */}
      <Link
        href="/dashboard"
        onClick={onNavigate}
        className="flex shrink-0 flex-col items-center px-4 pb-4 pt-6 text-center"
      >
        <svg viewBox="0 0 90 65" className="h-14 w-20" aria-hidden="true">
          <path
            d="M45 56 C34 47 17 46 5 49 V13 C19 9 34 12 45 21 C56 12 71 9 85 13 V49 C73 46 56 47 45 56Z"
            fill="none"
            stroke="#f5dfc2"
            strokeWidth="2.5"
          />
          <path d="M45 21 V56" stroke="#f5dfc2" strokeWidth="2.5" />
          <path d="M45 2 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#e3a94e" />
          <path d="M14 7 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#e3a94e" />
          <path d="M76 7 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#e3a94e" />
        </svg>

        <span className="mt-1 font-serif text-4xl font-bold text-[#fbeedb]">
          Kitaab
        </span>

        <span className="mt-1 font-serif text-sm text-[#e4c9a9]">
          Read · Dream · Explore
        </span>

        <span className="mt-5 flex w-full items-center gap-2 text-[#b58b60]">
          <span className="h-px flex-1 bg-current" />
          <span className="h-2 w-2 rotate-45 bg-[#d9aa70]" />
          <span className="h-px flex-1 bg-current" />
        </span>
      </Link>

      {/* Navigation - independently scrollable */}
      <nav className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 pb-3 [scrollbar-width:thin]">
        {links.map((l) => {
          const Icon = l.icon;

          const active =
            l.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(l.href);

          if (!l.ready) {
            return (
              <div
                key={l.href}
                aria-disabled="true"
                className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#f3e4d0]/45"
              >
                <Icon size={19} />
                <span className="flex-1">{l.label}</span>
                <span className="whitespace-nowrap rounded-full bg-white/10 px-2 py-0.5 text-[9px]">
                  Coming soon
                </span>
              </div>
            );
          }

          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                active
                  ? "bg-[#f8e7cd] font-semibold text-[#6b3a22] shadow-md"
                  : "text-[#f3e4d0] hover:bg-white/10"
              }`}
            >
              <Icon size={19} />
              <span>{l.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="mx-5 shrink-0 border-t border-white/20" />

      <button
        onClick={onLogout}
        className="flex shrink-0 items-center gap-3 px-6 py-4 text-sm text-[#f3e4d0] hover:text-white"
      >
        <LogOut size={19} />
        Log out
      </button>

      {/* Bottom Decoration */}
      <div className="relative hidden h-36 shrink-0 overflow-hidden sm:block">
        <BookStack className="absolute -bottom-1 left-1/2 w-44 -translate-x-1/2" />
      </div>
    </div>
  );
}


export default function UserLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { data: cart } = useCart();

  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const cartCount = cart?.count || 0;

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/dashboard/books?search=${encodeURIComponent(q)}`);
  };

  return (
    <ProtectedRoute role="user">
      <div className="min-h-screen bg-[#fbf5ed] text-[#30241d]">
        {/* Desktop sidebar */}
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-[226px] lg:block">
          <Sidebar onLogout={handleLogout} />
        </aside>

        {/* Mobile drawer */}
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setOpen(false)}
            />

            <aside className="absolute inset-y-0 left-0 w-[226px] max-w-[85vw]">
              <Sidebar
                onNavigate={() => setOpen(false)}
                onLogout={handleLogout}
              />
            </aside>
          </div>
        )}

        <div className="lg:pl-[226px]">
          {/* Top navigation */}
          <header className="sticky top-0 z-20 flex h-[72px] items-center gap-3 border-b border-[#eadbca] bg-[#fffaf4]/95 px-4 backdrop-blur-md lg:gap-5 lg:px-8">
            <button
              className="lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>

            <form
              onSubmit={handleSearch}
              className="relative max-w-[560px] flex-1"
            >
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a796b]"
              />

              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search books, authors..."
                className="w-full rounded-full border border-[#e8d8c7] bg-[#fffdf9] py-2.5 pl-10 pr-4 text-sm text-[#513522] outline-none transition placeholder:text-[#9a8776] focus:border-[#b47b51] focus:ring-2 focus:ring-[#b47b51]/10"
              />
            </form>

            <div className="ml-auto flex items-center gap-4">
              <Link
                href="/dashboard/wishlist"
                title="Wishlist"
                aria-label="Wishlist"
                className="hidden sm:block"
              >
                <Heart
                  size={20}
                  className="text-[#30241d]/60 hover:text-[#c66a45]"
                />
              </Link>

              <Link
                href="/dashboard/cart"
                title="Cart"
                aria-label={`Cart, ${cartCount} items`}
                className="relative inline-flex items-center"
              >
                <ShoppingCart
                  size={20}
                  className="text-[#30241d]/60 hover:text-[#c66a45]"
                />

                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c66a45] px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              <NotificationBell href="/dashboard/notifications" />

              <Link
                href="/dashboard/profile"
                title={user?.name || "Profile"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8a4a2b] text-sm font-semibold text-white"
              >
                {user?.name?.charAt(0).toUpperCase() || "U"}
              </Link>
            </div>
          </header>

          <main className="min-h-[calc(100vh-72px)] bg-[#fbf5ed] p-4 sm:p-5 lg:p-6 xl:p-7">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
