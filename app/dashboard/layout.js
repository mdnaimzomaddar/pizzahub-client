"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { FaChartPie, FaPizzaSlice, FaPlusCircle, FaClipboardList, FaCrown, FaUser, FaUsers, FaMoneyBillWave, FaHeart } from "react-icons/fa";

const menus = {
  vendor: [
    { href: "/dashboard/vendor", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/vendor/items", label: "My Menu Items", icon: FaPizzaSlice },
    { href: "/dashboard/vendor/add", label: "Add Menu Item", icon: FaPlusCircle },
    { href: "/dashboard/vendor/orders", label: "Customer Orders", icon: FaClipboardList },
    { href: "/dashboard/vendor/subscription", label: "Subscription", icon: FaCrown },
    { href: "/dashboard/profile", label: "Profile Settings", icon: FaUser },
  ],
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/customer/orders", label: "My Orders", icon: FaClipboardList },
    { href: "/dashboard/profile", label: "Profile Settings", icon: FaUser },
    { href: "/dashboard/customer/favorites", label: "My Favorites", icon: FaHeart },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: FaChartPie },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: FaUsers },
    { href: "/dashboard/admin/items", label: "Manage Menu Items", icon: FaPizzaSlice },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: FaMoneyBillWave },
  ],
};

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = user?.role || "customer";
  const links = menus[role] || menus.customer;

  // নিজের role ছাড়া অন্য role এর এলাকায় ঢুকতে চাইছে কিনা
  const otherRoles = ["admin", "vendor", "customer"].filter((r) => r !== role);
  const inWrongArea = otherRoles.some((r) => pathname.startsWith(`/dashboard/${r}`));
  const isRoot = pathname === "/dashboard";

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (isRoot || inWrongArea) {
      router.replace(`/dashboard/${role}`);
    }
  }, [isPending, user, isRoot, inWrongArea, role, router]);

  // টোকেন এর জন্য অপেক্ষা করুন - session থাকলে টোকেন চেক করুন
  if (isPending || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="animate-pulse text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  if (isPending || !user || isRoot || inWrongArea) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="animate-pulse text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  if (user.isBlocked) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
        <p className="text-lg font-semibold text-red-600">
          Your account has been blocked. Please contact support.
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-orange-50 md:flex-row">
      {/* Sidebar: বড় স্ক্রিনে পাশে, মোবাইলে ওপরে স্ক্রল করা যায় এমন বার */}
      <aside className="border-b bg-white md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div className="hidden p-4 md:block">
          <p className="text-sm text-gray-500">Logged in as</p>
          <p className="font-semibold">{user.name}</p>
          <p className="text-xs font-medium capitalize text-red-600">{role}</p>
        </div>

        <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col md:gap-1 md:p-3">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap",
                  active
                    ? "bg-red-600 text-white"
                    : "text-gray-700 hover:bg-orange-100"
                )}
              >
                <Icon />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <section className="min-w-0 flex-1 p-4 md:p-8">{children}</section>
    </div>
  );
}