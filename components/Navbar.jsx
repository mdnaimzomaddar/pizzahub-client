"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import { FaPizzaSlice, FaShoppingCart } from "react-icons/fa";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api-client";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ThemeToggle from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Browse Menu" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const isCustomer = user?.role === "customer";

  // Customer এর pending order সংখ্যা (পেজ বদলালে আবার আনে)
  useEffect(() => {
    if (!isCustomer) return;
    apiFetch("/api/stats/customer")
      .then((data) => setCartCount(data.pending))
      .catch(() => {});
  }, [isCustomer, pathname]);

  async function handleLogout() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out");
          setOpen(false);
          router.push("/dashboard");;
          router.refresh();
        },
      },
    });
  }

  const cartButton = isCustomer && (
    <Link
      href="/dashboard/customer/orders"
      aria-label="My orders"
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-800 transition hover:bg-red-50 hover:text-red-600"
    >
      <FaShoppingCart className="text-lg" />
      {cartCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
          {cartCount}
        </span>
      )}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto grid h-16 max-w-6xl grid-cols-2 items-center px-4 md:grid-cols-[1fr_auto_1fr]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 justify-self-start">
          <FaPizzaSlice className="text-2xl text-red-600" />
          <span className="font-display text-2xl font-bold text-gray-900">
            PizzaHub<span className="text-red-600">.</span>
          </span>
        </Link>

        {/* Center links (desktop) */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "font-medium transition hover:text-red-600",
                pathname === link.href ? "text-red-600" : "text-gray-800"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center justify-end gap-3">
          <ThemeToggle />
          {cartButton}

          <div className="hidden items-center gap-4 md:flex">
            {isPending ? null : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-full outline-none">
                  <Avatar>
                    <AvatarImage src={user.image || undefined} alt={user.name} />
                    <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-2">
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs capitalize text-gray-500">{user.role}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/dashboard/profile")}>
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link href="/login" className="font-medium text-gray-800 hover:text-red-600">
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className={cn(buttonVariants(), "bg-red-600 text-white hover:bg-red-700")}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-4 border-t border-white/30 bg-white/80 px-4 py-4 backdrop-blur-xl md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-medium text-gray-800"
            >
              {link.label}
            </Link>
          ))}

          {isPending ? null : user ? (
            <>
              <div className="flex items-center gap-3 border-t pt-4">
                <Avatar>
                  <AvatarImage src={user.image || undefined} alt={user.name} />
                  <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{user.name}</p>
                  <p className="text-xs capitalize text-gray-500">{user.role}</p>
                </div>
              </div>
              <Link href="/dashboard" onClick={() => setOpen(false)} className="font-medium text-gray-800">
                Dashboard
              </Link>
              <Link href="/dashboard/profile" onClick={() => setOpen(false)} className="font-medium text-gray-800">
                Profile Settings
              </Link>
              <button onClick={handleLogout} className="text-left font-medium text-red-600">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={() => setOpen(false)} className="font-medium text-gray-800">
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants(), "bg-red-600 text-white hover:bg-red-700")}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}