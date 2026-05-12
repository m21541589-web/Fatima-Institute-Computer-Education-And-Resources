"use client";

import { useState, useEffect, useRef } from "react";

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer – trigger animation when section enters viewport
  useEffect(() => {
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      name: "Ch. Naveed",
      role: "CEO & Founder",
      img: "/ceo1.jpg",
      exp: "15+ years experience",
      badge: "CEO",
      color: "from-sky-500 to-cyan-500",
    },
    {
      name: "Prof. M. Shafeeq",
      role: "Principal",
      img: "/shafiq sab.jpeg",
      exp: "20+ years experience",
      badge: "HOD",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Manzoor Ahmed",
      role: "Web Technology Lead",
      img: "/manzoor sab.jpeg",
      exp: "8+ years experience",
      badge: "",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Dr. Khalid",
      role: "AI & Emerging Tech Head",
      img: "/Ch Khalid.png",
      exp: "PhD Computer Science",
      badge: "",
      color: "from-indigo-500 to-purple-500",
    },
    {
      name: "Muhammad Ahamd",
      role: "Flutter App Developer",
      img: "/Sir Ahmad.jpeg",
      exp: "6+ years | 50+ Apps",
      badge: "",
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "Haris Aziz",
      role: "Digital Marketing Lead",
      img: "/haris sab.jpeg",
      exp: "Meta & Google Certified",
      badge: "",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Muzammil Hussain",
      role: "WordPress Specialist",
      img: "/muzamil sab.jpeg",
      exp: "7+ years | 200+ Websites",
      badge: "",
      color: "from-sky-500 to-blue-500",
    },
    {
      name: "Meer Saad",
      role: "UI/UX & Figma Expert",
      img: "/Sir Saad.png",
      exp: "9+ years experience",
      badge: "",
      color: "from-pink-500 to-rose-500",
    },
  ];

  
  const delays = {
    heading: 0,
    subtext: 200,
    cards: 400,
    cta: 800,
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-white py-16 md:py-20 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2
          className={`text-3xl md:text-4xl font-bold text-center text-white mb-4 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.heading}ms` }}
        >
          Meet Our{" "}
          <span className="bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
            Expert Instructors
          </span>
        </h2>

        {/* Subtext */}
        <p
          className={`text-center text-gray-300 mb-12 max-w-2xl mx-auto transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.subtext}ms` }}
        >
          Learn from industry leaders who are passionate about teaching
        </p>

        {/* Team Cards Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.cards}ms` }}
        >
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="group bg-[#0B0B0B] border border-gray-800 rounded-2xl p-6 text-center transition-all duration-500 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10"
            >
              <div className="relative inline-block mb-5">
                {/* Larger container – w-32 h-32 = 128px, thin linear ring */}
                <div
                  className={`w-32 h-32 mx-auto rounded-full p-0.5 bg-linear-to-r ${member.color} group-hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(14,165,233,0.2)]`}
                >
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-full border-2 border-[#0B0B0B]"
                  />
                </div>
                {member.badge && (
                  <div className="absolute -top-1 -right-1 w-9 h-9 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 text-xs font-bold shadow-lg animate-pulse">
                    {member.badge}
                  </div>
                )}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors duration-200">
                {member.name}
              </h3>
              <p className="text-sky-400 text-sm font-medium">
                {member.role}
              </p>
              <p className="text-gray-400 text-xs mt-1">
                {member.exp}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div
          className={`text-center mt-12 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.cta}ms` }}
        >
          <a
            href="/team"
            className="relative group inline-flex"
          >
            <span className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
            <span className="relative bg-white/5 backdrop-blur border border-sky-500/50 text-sky-300 px-8 py-4 rounded-full font-bold text-lg hover:bg-sky-500/10 hover:text-sky-200 transition-all duration-300">
              View Full Team →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}