import AnimatedSection from "@/components/AnimatedSection";

export default function MenuBanner() {
  return (
    <AnimatedSection>
      <div className="relative overflow-hidden rounded-3xl bg-orange-100">
        {/* ছবি: পুরো ব্যানার জুড়ে, ডান দিকের অংশ দেখা যাবে */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/menu-card.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "right center",
          }}
        />

        {/* বাঁ দিক পুরো কমলা, ধীরে ধীরে স্বচ্ছ হয়ে ছবি দেখা যায় */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #ffedd5 0%, #ffedd5 35%, rgba(255,237,213,0.85) 50%, rgba(255,237,213,0.3) 70%, rgba(255,237,213,0) 100%)",
          }}
        />

        {/* লেখা */}
        <div className="relative px-6 py-12 md:px-12 md:py-16">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-700">
              Made around the corner
            </p>
            <h1 className="font-display mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              Find your <span className="italic text-red-700">perfect pie.</span>
            </h1>
            <p className="mt-3 text-sm text-gray-700 md:text-base">
              Good things are baking at an independent pizzeria near you.
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}