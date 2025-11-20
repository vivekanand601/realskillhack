// components/sections/MentorsSection.tsx
"use client";

export default function MentorsSection({ mentors, description, onRegister }: any) {
  return (
    <section id="mentors-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Meet Our <span className="text-indigo-600">Mentors</span>
        </h2>

        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
          {description ?? "Our mentors bring years of industry experience."}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor: any, index: number) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 
              border border-gray-100 overflow-hidden hover:border-indigo-200 transform hover:-translate-y-2"
            >
              <div className="p-6 text-center">

                <div className="relative mx-auto mb-4">
                  <div className="w-20 h-20 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 
                  flex items-center justify-center text-2xl text-white mx-auto group-hover:scale-110 
                  transition-transform duration-300">
                    {mentor.photo ?? "👨‍🏫"}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                </div>

                <h3 className="font-bold text-xl text-gray-900 mb-1">{mentor.name}</h3>
                <p className="text-indigo-600 font-semibold mb-1">{mentor.role}</p>
                <p className="text-gray-600 text-sm mb-3">{mentor.company}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">Expertise:</h4>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {mentor.expertise?.map((skill: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              <div className="px-6 pb-6">
                <button
                  onClick={onRegister}
                  className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 
                  transition-colors duration-200 font-semibold text-center text-sm group-hover:shadow-lg"
                >
                  Get Mentored
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
