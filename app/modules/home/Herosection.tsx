"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  // Force the hero to stick to the header
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    return () => {
      document.body.style.margin = "";
      document.body.style.padding = "";
    };
  }, []);

  // Trigger the animation sequence shortly after mount
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Stagger delays (in milliseconds) for each element group
  const delays = {
    badge: 0,
    heading: 200,
    paragraph: 400,
    buttons: 600,
    trust: 800,
    students: 1000,
  };

  return (
    <section
      className="relative bg-[#0B0B0B] text-white min-h-screen overflow-hidden"
      style={{ marginTop: 0, paddingTop: 0 }}
    >
      {/* Background Image */}
      <img
        src="/BG img.jpeg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      />

      {/* Background neon blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-[400px] h-[400px] bg-sky-500/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-cyan-400/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 w-full h-full flex items-center pt-16 md:pt-20">
        <div className="flex flex-col items-center text-center w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div
              className={`inline-flex items-center bg-white/5 backdrop-blur border border-sky-500/20 px-4 py-2 rounded-full text-sm mb-6 text-gray-300 transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${delays.badge}ms` }}
            >
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
              🎉 100% Free Courses — No Credit Card Required
            </div>

            {/* Heading */}
            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-white transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${delays.heading}ms` }}
            >
              Learn In‑Demand Skills{" "}
              <span className="bg-linear-to-r from-sky-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Absolutely Free
              </span>
            </h1>

            {/* Paragraph */}
            <p
              className={`text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${delays.paragraph}ms` }}
            >
              Master Web Development, AI, Flutter, Graphic Design, Digital Marketing,
              and WordPress from <span className="font-semibold text-white">industry experts</span>.
              Start your journey today with zero cost!
            </p>

            {/* Buttons */}
            <div
              className={`flex flex-wrap justify-center gap-4 mb-8 transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${delays.buttons}ms` }}
            >
              <Link href="/courses" className="relative group">
                <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
                <span className="relative inline-block bg-linear-to-r from-sky-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300">
                  Explore Courses →
                </span>
              </Link>
              <Link href="/enroll" className="relative group">
                <div className="absolute inset-0 bg-sky-400/10 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300" />
                <span className="relative inline-block border-2 border-sky-400 text-sky-300 px-8 py-4 rounded-full font-bold text-lg hover:bg-sky-400/10 hover:border-sky-300 hover:text-sky-200 transition-all duration-300">
                  Enroll Now 🚀
                </span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div
              className={`flex flex-wrap justify-center items-center gap-6 text-sm text-gray-400 transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${delays.trust}ms` }}
            >
              <span className="flex items-center gap-1">
                <span className="text-green-400">✅</span> No Hidden Fees
              </span>
              <span className="flex items-center gap-1">
                <span className="text-green-400">✅</span> Lifetime Access
              </span>
              <span className="flex items-center gap-1">
                <span className="text-green-400">✅</span> Free Certificates
              </span>
            </div>

            {/* Student Count */}
            <div
              className={`flex justify-center items-center gap-3 mt-8 transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${delays.students}ms` }}
            >
              <div className="flex -space-x-2">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-bold text-gray-900 border-2 border-[#0B0B0B]">AK</div>
                <div className="w-8 h-8 bg-pink-400 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-[#0B0B0B]">FK</div>
                <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-[#0B0B0B]">UA</div>
                <div className="w-8 h-8 bg-purple-400 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-[#0B0B0B]">+</div>
              </div>
              <p className="text-sm text-gray-300">
                <span className="font-bold text-white">500+ students</span> already enrolled
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 50C240 100 480 0 720 50C960 100 1200 0 1440 50V100H0V50Z"
            className="fill-[#0B0B0B]"
          />
        </svg>
      </div>
    </section>
  );
}