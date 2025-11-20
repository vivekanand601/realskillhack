// components/sections/AboutSection.tsx
"use client";

export default function AboutSection({ about }: any) {
  return (
    <section id="about-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            {about?.title ?? "About Hackathon"}
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {about?.description ?? "No description provided."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(about?.features ?? []).map((item: any, idx: number) => (
            <div
              key={idx}
              className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all 
              duration-500 border border-gray-100 hover:border-transparent transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-2xl bg-linear-to-r ${item.color} flex items-center 
                justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>

              <h3 className="font-bold text-xl mb-4 text-gray-900 group-hover:text-gray-800">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
