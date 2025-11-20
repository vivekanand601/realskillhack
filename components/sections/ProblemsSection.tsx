// components/sections/ProblemsSection.tsx
"use client";

export default function ProblemsSection({ problemStatements, onRegister }: any) {
  return (
    <section id="problems-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Problem Statements — <span className="text-indigo-600">Choose Your Challenge</span>
        </h2>

        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">
          Select the problem you want to solve.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problemStatements.map((p: any, i: number) => (
            <div
              key={i}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 
              border border-gray-100 overflow-hidden hover:border-indigo-200 transform hover:-translate-y-2"
            >
              <div className="p-6">

                <div className="flex items-center gap-3 mb-4">
                  <div className="text-3xl">{p.icon}</div>
                  <h3 className="font-bold text-xl text-gray-900">{p.sector}</h3>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">{p.prompt}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Key Challenges:</h4>
                  <div className="flex flex-wrap gap-2">
                    {(p.challenges ?? []).map((ch: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Recommended Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {(p.skills ?? []).map((skill: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              <div className="px-6 pb-6">
                <button
                  onClick={onRegister}
                  className="w-full px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 
                transition-colors duration-200 font-semibold text-center group-hover:shadow-lg"
                >
                  Register to Solve
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
