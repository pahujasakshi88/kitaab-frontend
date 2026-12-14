"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import {
  Home,
  BookOpen,
  Users,
  ClipboardList,
  Truck,
  Tags,
  BarChart3,
  Star,
  Bell,
  Tag,
  Settings,
  UserCircle,
  Search,
  LogOut,
  Menu,
  X,
  CalendarDays,
} from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import NotificationBell from "@/components/NotificationBell";

const links = [
  { href: "/admin", label: "Dashboard", icon: Home },
  { href: "/admin/books", label: "Books", icon: BookOpen },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/delivery-boys", label: "Delivery Boys", icon: Truck },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/promotions", label: "Promotions", icon: Tag },
  { href: "/admin/featured", label: "Featured Books", icon: Star },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/profile", label: "My Profile", icon: UserCircle },
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-[#14213a] text-white">
      {/* Logo */}
      <Link href="/" className="flex flex-col items-center px-5 py-5">
        <BookOpen size={52} strokeWidth={1.3} className="text-[#e8b872]" />
        <span className="font-serif text-3xl tracking-widest">KITAAB</span>
        <span className="text-xs text-[#e8b872]">Read • Explore • Grow</span>
      </Link>

      <nav className="space-y-1 px-4">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`flex items-center gap-4 rounded-lg px-3 py-2.5 text-sm transition ${
                active
                  ? "bg-gradient-to-r from-[#8a5a24] to-[#c08a42]"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              <Icon size={20} className="text-[#e8b872]" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Profile card + logout */}
      <div className="mt-auto px-4 py-5 text-center">
        <Link
          href="/admin/profile"
          onClick={onNavigate}
          className="block rounded-lg border border-[#c08a42]/50 p-3"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#c08a42] text-lg font-semibold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <p className="mt-2 font-serif">{user?.name}</p>
          <p className="text-xs text-white/60">Administrator</p>
        </Link>
        <button
          onClick={handleLogout}
          className="mx-auto mt-4 flex items-center gap-2 text-sm text-[#e8b872]"
        >
          <LogOut size={18} /> Log out
        </button>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const box =
    "rounded-xl border border-[color:var(--dash-line,#f0d6b4)] bg-[color:var(--c-white)]";

  return (
    <ProtectedRoute role="admin">
      <div className="min-h-screen bg-[color:var(--dash-bg,#fcebd5)] text-[color:var(--c-20201d)]">
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
          <Sidebar />
        </aside>

        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setOpen(false)}
            />
            <aside className="absolute inset-y-0 left-0 w-64">
              <Sidebar onNavigate={() => setOpen(false)} />
            </aside>
          </div>
        )}

        <div className="lg:pl-64">
          <header className="flex items-center justify-end gap-4 px-4 pt-5 lg:px-8">
            <button
              className="mr-auto lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>

            <div className="relative w-full max-w-sm">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2"
              />
              <input
                placeholder="Search orders, books, customers..."
                className={`${box} w-full py-2.5 pl-11 pr-3 text-sm italic outline-none`}
              />
            </div>
            <div
              className={`${box} hidden items-center gap-2 px-4 py-2.5 text-sm font-medium sm:flex`}
            >
              <CalendarDays size={18} /> {today}
            </div>
            <NotificationBell
              href="/admin/notifications"
              badgeClass="bg-[#a8552a]"
            />
          </header>

          <main className="p-4 lg:p-8">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
