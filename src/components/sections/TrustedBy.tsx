export default function TrustedBy() {
  const companies = [
    { name: "Acme Corp", logo: "ACME" },
    { name: "Globex", logo: "GLOBEX" },
    { name: "Initech", logo: "INITECH" },
    { name: "Umbrella", logo: "UMBRELLA" },
    { name: "Hooli", logo: "HOOLI" },
    { name: "Veer", logo: "VEER" },
    { name: "Nova", logo: "NOVA" },
    { name: "Pulse", logo: "PULSE" },
  ];

  return (
    <section className="py-16 bg-[#000000] border-y border-white/5 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Trusted By Fast-Growing Global Companies
        </p>
      </div>

      <div className="relative flex w-full overflow-hidden">
        {/* Infinite Scroll Marquee Container */}
        <div className="flex gap-16 md:gap-24 py-4 whitespace-nowrap animate-marquee">
          {[...companies, ...companies].map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="flex items-center gap-2 group cursor-pointer"
            >
              {/* Fake Modern Minimal Logo Icon */}
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#A3FF12] to-zinc-500 flex items-center justify-center font-heading font-black text-black text-[10px] group-hover:scale-110 transition-transform">
                {company.logo[0]}
              </div>
              <span className="font-heading font-bold text-zinc-500 text-lg group-hover:text-[#A3FF12] transition-colors duration-300">
                {company.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
