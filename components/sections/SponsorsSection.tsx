// components/sections/SponsorsSection.tsx
"use client";

export default function SponsorsSection({ sponsors, partners, cta }: any) {
  return (
    <section id="sponsors-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Our <span className="text-indigo-600">Sponsors</span>
        </h2>

        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
          {cta?.description ?? ""}
        </p>

        {/* Platinum */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-500">Platinum Partners</h3>
          <div className="grid md:grid-cols-1 gap-6">
            {sponsors.filter((s: any) => s.tier === "platinum").map((s: any, i: number) => (
              <div
                key={i}
                className="p-8 bg-linear-to-r from-gray-100 to-gray-200 rounded-2xl border-2 border-gray-300 text-center"
              >
                <div className="text-4xl mb-4">{s.logo}</div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">{s.name}</h4>
                <p className="text-gray-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Gold */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-yellow-600">Gold Sponsors</h3>

          <div className="grid md:grid-cols-2 gap-6">
            {sponsors.filter((s: any) => s.tier === "gold").map((s: any, i: number) => (
              <div
                key={i}
                className="p-6 bg-linear-to-r from-yellow-50 to-amber-50 rounded-xl border border-yellow-200 text-center"
              >
                <div className="text-3xl mb-3">{s.logo}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{s.name}</h4>
                <p className="text-gray-600 text-sm">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Silver */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-gray-400">Silver Sponsors</h3>

          <div className="grid md:grid-cols-3 gap-4">
            {sponsors.filter((s: any) => s.tier === "silver").map((s: any, i: number) => (
              <div
                key={i}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center"
              >
                <div className="text-2xl mb-2">{s.logo}</div>
                <h4 className="font-semibold text-gray-900">{s.name}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* Community Partners */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-indigo-600">Community Partners</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((p: any, i: number) => (
              <div
                key={i}
                className="p-4 bg-white rounded-lg border border-indigo-100 text-center shadow-sm"
              >
                <div className="text-2xl mb-2">{p.logo}</div>
                <h4 className="font-semibold text-gray-900 mb-1">{p.name}</h4>
                <p className="text-sm text-gray-500 capitalize">{p.type}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-linear-to-r from-purple-50 to-indigo-50 rounded-2xl p-8 border border-purple-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {cta?.title ?? "Become a Partner"}
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">{cta?.description ?? ""}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
