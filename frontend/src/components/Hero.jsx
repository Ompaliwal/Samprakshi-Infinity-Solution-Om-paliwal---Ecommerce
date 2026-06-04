const STATS = [
  { value: "10k+", label: "Products listed" },
  { value: "50k+", label: "Happy customers" },
  { value: "4.9★", label: "Average rating" },
];

const TAGS = [
  { icon: "🚚", text: "Free delivery over ₹999" },
  { icon: "🔒", text: "Secure checkout" },
  { icon: "↩️", text: "Easy returns" },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-blue-900 text-white">

      {/* Subtle decorative rings */}
      <div className="absolute -top-16 -right-16 w-96 h-96 rounded-full border border-white/5" />
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full border border-white/5" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-24 md:py-32">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <p className="text-xs uppercase tracking-widest text-blue-300 mb-4 font-medium">
            Premium E-Commerce Store
          </p>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-200 text-xs px-3 py-1.5 rounded-full mb-6">
            <span>✨</span>
            New arrivals just dropped
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-5">
            Discover products <br />
            you'll{" "}
            <span className="text-blue-300">love</span>
          </h1>

          {/* Subtext */}
          <p className="text-base md:text-lg text-blue-200 leading-relaxed mb-8 max-w-lg">
            Shop the latest products with unbeatable quality, curated
            collections, and fast delivery right to your door.
          </p>

          {/* Trust tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {TAGS.map(({ icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-1.5 bg-white/8 border border-white/15 text-blue-200 text-xs px-3 py-1.5 rounded-md"
              >
                <span>{icon}</span>
                {text}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
  <a
    href="#products"
    className="inline-flex items-center gap-2 bg-white text-blue-900 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-blue-50 transition"
  >
    Explore products
    <span>→</span>
  </a>

  <a
    href="#categories"
    className="inline-flex items-center gap-2 border border-white/30 text-white text-sm px-6 py-3 rounded-xl hover:bg-white/10 transition"
  >
    Browse categories
  </a>
</div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-blue-300 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;