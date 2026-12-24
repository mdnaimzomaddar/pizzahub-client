import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MenuCard from "@/components/MenuCard";
import AnimatedSection from "@/components/AnimatedSection";
import { getFeaturedItems } from "@/lib/api";
import { categoryList } from "@/lib/constants";
import { FaShippingFast, FaLeaf, FaMoneyBillWave, FaStore, FaSearch, FaShoppingBag, FaSmile, FaMapMarkerAlt, FaShieldAlt, FaArrowRight } from "react-icons/fa";

const whyChoose = [
  { icon: FaShippingFast, title: "Fast Delivery", text: "Pick your date and get hot, fresh pizza at your door." },
  { icon: FaStore, title: "Local Pizza Shops", text: "Order from trusted restaurants in your own area." },
  { icon: FaLeaf, title: "Fresh Ingredients", text: "Every menu item is reviewed and approved by our team." },
  { icon: FaMoneyBillWave, title: "Fair Prices", text: "Clear prices with no hidden charges." },
];

const steps = [
  { icon: FaSearch, title: "1. Browse", text: "Search pizzas by name, category or location." },
  { icon: FaShoppingBag, title: "2. Order", text: "Choose a delivery date, add your address and place the order." },
  { icon: FaSmile, title: "3. Enjoy", text: "The restaurant accepts your order and you enjoy your pizza." },
];

async function FeaturedItems() {
  const items = await getFeaturedItems();

  if (items.length === 0) {
    return <p className="text-gray-500">No menu items available yet.</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <AnimatedSection key={item._id} delay={index * 0.08} className="h-full">
          <MenuCard item={item} />
        </AnimatedSection>
      ))}
    </div>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8 text-center">
      <h2 className="font-display text-3xl font-bold text-red-700 dark:text-red-400">{title}</h2>
      {subtitle && <p className="mt-2 text-gray-600 dark:text-gray-400">{subtitle}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-orange-50 dark:bg-gray-950">
      {/* Banner */}
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#2a0a07] text-white">
        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/hero-banner.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "right center",
          }}
        />
        {/* লেখা যেন পরিষ্কার পড়া যায়, তাই বাঁ দিকে হালকা অন্ধকার */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10 md:from-black/60 md:via-black/20 md:to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-36">
          <AnimatedSection className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
              <span className="h-px w-10 bg-orange-300" />
              Your neighborhood, extra cheesy
            </p>

            <h1 className="font-display mt-5 text-5xl font-bold leading-tight md:text-7xl">
              Good pizza.
              <br />
              <span className="italic text-orange-400">Good people.</span>
              <br />
              Right on time.
            </h1>

            <p className="mt-6 max-w-lg text-lg text-orange-50/90">
              Find the little local pizzerias making big, beautiful pies worth staying in for.
              Hot &amp; fresh pizza delivered to your door.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                Explore Pizza Menu <FaArrowRight />
              </Link>
              <p className="text-sm text-orange-50/90">
                Own a pizzeria?{" "}
                <Link
                  href="/register"
                  className="border-b border-orange-400 font-semibold text-white hover:text-orange-300"
                >
                  Partner with us
                </Link>
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Items */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle title="Featured Menu Items" subtitle="Fresh picks from our top restaurants" />
        <Suspense fallback={<p className="text-center text-gray-500">Loading menu items...</p>}>
          <FeaturedItems />
        </Suspense>
      </section>

      {/* Categories */}
      <section className="bg-white py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title="Pizza Categories" subtitle="Find exactly what you are craving" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categoryList.map((cat, index) => (
              <AnimatedSection key={cat.name} delay={index * 0.06}>
                <Link
                  href={`/menu?category=${encodeURIComponent(cat.name)}`}
                  className="flex h-full flex-col items-center justify-center gap-2 rounded-xl border bg-orange-50 p-5 text-center transition hover:border-red-500 hover:shadow-md dark:bg-gray-800"
                >
                  <span className="text-4xl">{cat.emoji}</span>
                  <span className="text-sm font-semibold text-gray-800">{cat.name}</span>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

            {/* Local shops highlight */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <div className="relative">
              <img
                src="/home-secound-image.jpg"
                alt="Fresh pizza from a local oven"
                className="h-80 w-full rounded-3xl object-cover shadow-lg md:h-[28rem]"
              />
              <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-6">
                <FaShieldAlt className="text-3xl text-red-600" />
                <div>
                  <p className="font-display text-xl font-bold text-gray-900">100% Approved</p>
                  <p className="text-xs text-gray-500">every menu item is reviewed</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-700">
              From oven to doorstep
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              Great pizza.
              <br />
              <span className="italic text-red-700">Real local shops.</span>
            </h2>
            <p className="mt-5 text-gray-600">
              We bring your neighborhood&apos;s best pizza ovens closer to your table. Every order
              supports a real local restaurant and the people behind it.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-red-700">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Discover local favorites</p>
                  <p className="text-sm text-gray-500">Independent pizza shops, all in one place.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-red-700">
                  <FaShieldAlt />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Order with confidence</p>
                  <p className="text-sm text-gray-500">Clear order status and no surprises.</p>
                </div>
              </div>
            </div>

            <Link
              href="/menu"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
            >
              Find your new favorite <FaArrowRight />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose PizzaHub */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle title="Why Choose PizzaHub?" subtitle="Everything you need for a great pizza experience" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, index) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={item.title} delay={index * 0.08} className="h-full">
                <div className="h-full rounded-xl border bg-white p-6 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
                  <Icon className="mx-auto mb-3 text-3xl text-red-600 dark:text-red-400" />
                  <h3 className="font-bold dark:text-gray-100">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.text}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* How PizzaHub Works */}
      <section className="bg-white py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title="How PizzaHub Works" subtitle="Three simple steps to your pizza" />
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <AnimatedSection key={step.title} delay={index * 0.1} className="h-full">
                  <div className="h-full rounded-xl bg-orange-50 p-6 text-center dark:bg-gray-800">
                    <Icon className="mx-auto mb-3 text-3xl text-orange-600 dark:text-orange-400" />
                    <h3 className="font-bold dark:text-gray-100">{step.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{step.text}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}