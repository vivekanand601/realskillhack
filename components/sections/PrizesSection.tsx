// components/sections/PrizesSection.tsx
"use client";

export default function PrizesSection({ prizes }: any) {
  return (
    <section id="prizes-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          Prizes & <span className="text-indigo-600">Rewards</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {(prizes?.mainPrizes ?? []).map((item: any, index: number) => (
            <div
              key={index}
              className={`p-8 bg-linear-to-br ${item.color} text-white rounded-2xl shadow-xl 
              transform hover:scale-105 transition-all duration-300`}
            >
              <div className="text-5xl mb-4 text-center">{item.rank}</div>
              <h3 className="font-bold text-2xl mb-2 text-center">{item.title}</h3>
              <p className="text-3xl font-bold text-center mb-6">{item.prize}</p>

              <ul className="space-y-2">
                {item.extras?.map((extra: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span>✓</span>
                    <span>{extra}</span>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">
            {prizes?.specialPrizes?.title ?? "Special Category Prizes"}
          </h3>

          <div className="grid md:grid-cols-4 gap-6">
            {(prizes?.specialPrizes?.prizes ?? []).map((prize: any, index: number) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-lg border border-gray-100"
              >
                <div className="text-3xl mb-3">{prize.icon}</div>
                <h4 className="font-semibold text-lg mb-2">{prize.name}</h4>
                <p className="text-indigo-600 font-bold">{prize.prize}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
