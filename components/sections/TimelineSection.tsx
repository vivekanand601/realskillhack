// components/sections/TimelineSection.tsx
"use client";

export default function TimelineSection({ events }: any) {
  return (
    <section id="timeline-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          Event <span className="text-indigo-600">Timeline</span>
        </h2>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b 
          from-indigo-200 to-purple-200 transform md:-translate-x-0.5"></div>

          {events.map((item: any, index: number) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              } items-center mb-12 last:mb-0`}
            >
              <div
                className={`absolute left-4 md:left-1/2 w-8 h-8 rounded-full border-4 border-white 
                shadow-lg transform md:-translate-x-4 z-10 ${
                  item.status === "active" ? "bg-green-500 animate-pulse" : "bg-gray-300"
                }`}
              ></div>

              <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <div
                  className={`p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 
                  border ${item.status === "active" ? "border-green-200" : "border-gray-100"}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{item.icon ?? "📅"}</span>
                    <span
                      className={`font-semibold text-lg ${
                        item.status === "active" ? "text-green-600" : "text-gray-900"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-3">{item.description}</p>

                  <div
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.date}
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
