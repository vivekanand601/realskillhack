// components/sections/RegisterCTASection.tsx
"use client";

import { useRouter } from "next/navigation";

export default function RegisterCTASection({ registerInfo, onRegister, onVolunteer }: any) {
  const router = useRouter();

  const handleRegisterClick = () => {
    router.push("/registration");
  };

  return (
    <section id="register-section" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        <div className="bg-linear-to-br from-indigo-50 via-white to-purple-50 rounded-3xl p-8 lg:p-16 
        border border-indigo-100 shadow-lg text-center">

          <div className="inline-block mb-4 px-6 py-2 bg-indigo-100 text-indigo-700 
          rounded-full text-sm font-semibold">
            {registerInfo?.tagline ?? "🎉 Limited Seats Available"}
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            {registerInfo?.title ?? "Ready to Build Something Amazing?"}
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
            {registerInfo?.description ?? ""}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">

            <button
              onClick={handleRegisterClick} // CHANGED: Now redirects to /registration
              className="px-12 lg:px-16 py-4 lg:py-5 bg-linear-to-r from-green-500 to-emerald-600 
              hover:from-green-600 hover:to-emerald-700 text-white rounded-xl transition-all duration-300 
              transform hover:scale-105 shadow-lg hover:shadow-xl text-lg lg:text-xl font-semibold"
            >
              🚀 Register Now - It's Free!
            </button>

            <button
              onClick={onVolunteer}
              className="px-8 lg:px-12 py-4 lg:py-5 border-2 border-green-600 text-green-600 rounded-xl 
              hover:bg-green-600 hover:text-white transition-all duration-300 transform hover:scale-105 
              font-semibold text-lg lg:text-xl"
            >
              🤝 Join as Volunteer
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}