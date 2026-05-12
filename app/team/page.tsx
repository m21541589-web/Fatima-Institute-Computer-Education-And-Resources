"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function TeamPage() {
  const [isVisible, setIsVisible] = useState(false);

  // Trigger the animation shortly after mount
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const teamMembers = [
    {
      name: "Ch. Naveed",
      role: "CEO & Founder",
      img: "/ceo1.jpg",
      bio: "15+ years of experience in education and technology. Leading the mission to make quality tech education accessible to everyone in Pakistan.",
      expertise: ["Leadership", "Vision & Strategy", "Business Development"],
      education: "MBA, LUMS",
      experience: "15+ Years",
      linear: "from-sky-400 to-cyan-400",
      featured: true,
    },
    {
      name: "Prof. M. Shafeeq",
      role: "Principal",
      img: "/shafiq sab.jpeg",
      bio: "Award-winning educator and designer with over 20 years of teaching experience. He ensures every course meets the highest academic standards.",
      expertise: ["Education Management", "Graphic Design", "Curriculum Development"],
      education: "M.Phil Education",
      experience: "20+ Years",
      linear: "from-purple-400 to-pink-400",
      featured: true,
    },
    {
      name: "Manzoor Ahmed",
      role: "Web Technology Lead",
      img: "/manzoor sab.jpeg",
      bio: "Full-stack developer with 8+ years of industry experience. Specializes in React, Next.js, and modern web technologies.",
      expertise: ["Web Development", "React.js", "Next.js", "Node.js"],
      education: "BS Computer Science",
      experience: "8+ Years",
      linear: "from-blue-400 to-indigo-400",
      featured: false,
    },
    {
      name: "Dr. Khalid",
      role: "AI & Emerging Tech Head",
      img: "/Ch Khalid.png",
      bio: "PhD in Computer Science with research focus on machine learning and artificial intelligence. Makes complex AI concepts simple.",
      expertise: ["Artificial Intelligence", "Machine Learning", "Prompt Engineering"],
      education: "PhD Computer Science",
      experience: "12+ Years",
      linear: "from-indigo-400 to-purple-400",
      featured: false,
    },
    {
      name: "Muhammad Ahamd",
      role: "Flutter App Developer",
      img: "/Sir Ahmad.jpeg",
      bio: "Mobile app architect with expertise in cross-platform development using Flutter. Has deployed 50+ apps.",
      expertise: ["Flutter", "Dart", "Firebase", "REST APIs"],
      education: "BS Software Engineering",
      experience: "6+ Years",
      linear: "from-cyan-400 to-blue-400",
      featured: false,
    },
    {
      name: "Haris Aziz",
      role: "Digital Marketing Lead",
      img: "/haris sab.jpeg",
      bio: "Meta and Google certified digital marketing expert. Managed over 2 Crore PKR in ad spend with proven ROI.",
      expertise: ["SEO", "Facebook Ads", "Google Ads", "Content Strategy"],
      education: "MBA Marketing",
      experience: "10+ Years",
      linear: "from-emerald-400 to-green-400",
      featured: false,
    },
    {
      name: "Muzammil Hussain",
      role: "WordPress Specialist",
      img: "/muzamil sab.jpeg",
      bio: "WordPress expert who has built 200+ websites for businesses, blogs, and e-commerce stores.",
      expertise: ["WordPress", "Elementor", "WooCommerce", "SEO"],
      education: "BS Information Technology",
      experience: "7+ Years",
      linear: "from-amber-400 to-orange-400",
      featured: false,
    },
    {
      name: "Meer Saad",
      role: "UI/UX & Figma Expert",
      img: "/Sir Saad.png",
      bio: "Design wizard with a keen eye for aesthetics and user experience. Expertise in Figma and Adobe Suite.",
      expertise: ["Figma", "UI/UX Design", "Adobe XD", "Graphic Design"],
      education: "BFA Graphic Design",
      experience: "9+ Years",
      linear: "from-pink-400 to-rose-400",
      featured: false,
    },
  ];

  const featuredMembers = teamMembers.filter((m) => m.featured);
  const regularMembers = teamMembers.filter((m) => !m.featured);

  // Stagger delays for each section
  const delays = {
    hero: 0,
    leadership: 200,
    instructors: 400,
    stats: 600,
    cta: 800,
  };

  return (
    <main className="bg-[#0B0B0B] text-white min-h-screen">
      {/* Hero Section */}
      <section
        className={`relative bg-linear-to-r from-sky-500 to-purple-600 py-20 md:py-28 overflow-hidden transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.hero}ms` }}
      >
        <div className="absolute inset-0 bg-[#0B0B0B]/50" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 text-white">
            Our Team
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Meet the industry experts dedicated to providing you with world‑class education
          </p>
          <p className="text-lg mt-4 text-white/80">
            8 Expert Instructors • 50+ Years Combined Experience
          </p>
        </div>
      </section>

      {/* Leadership Section (Featured) */}
      <section
        className={`py-16 md:py-20 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.leadership}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sky-400 font-semibold text-sm uppercase tracking-widest">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Guiding the Vision
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The pillars of FICER Academy, driving our mission of free education
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {featuredMembers.map((member) => (
              <div
                key={member.name}
                className="group bg-white/5 border border-gray-800 backdrop-blur-md rounded-2xl p-8 transition-all duration-500 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Larger avatar: w-36 h-36 = 144px, thin ring */}
                  <div
                    className={`w-36 h-36 md:w-40 md:h-40 rounded-full p-1 bg-linear-to-r ${member.linear} mb-6 group-hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(14,165,233,0.2)]`}
                  >
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover rounded-full border-4 border-[#0B0B0B]"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-sky-400 transition-colors">
                    {member.name}
                  </h3>
                  <p
                    className={`bg-linear-to-r ${member.linear} bg-clip-text text-transparent font-medium text-lg mt-1`}
                  >
                    {member.role}
                  </p>
                  <p className="text-gray-400 mt-4 leading-relaxed">{member.bio}</p>
                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {member.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="bg-white/10 text-gray-300 px-3 py-1 rounded-full text-xs border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-center gap-6 mt-4 text-sm text-gray-400">
                    <span>🎓 {member.education}</span>
                    <span>⚡ {member.experience}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Instructors Grid */}
      <section
        className={`py-16 md:py-20 border-t border-gray-800 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.instructors}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sky-400 font-semibold text-sm uppercase tracking-widest">
              Instructors
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Learn from Industry Professionals
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Passionate teachers committed to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularMembers.map((member) => (
              <div
                key={member.name}
                className="group bg-white/5 border border-gray-800 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10"
              >
                <div className="flex items-start gap-4">
                  {/* Larger avatar: w-20 h-20 = 80px */}
                  <div
                    className={`w-20 h-20 rounded-full p-0.5 bg-linear-to-r ${member.linear} flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_10px_rgba(14,165,233,0.15)]`}
                  >
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover rounded-full border-2 border-[#0B0B0B]"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                      {member.name}
                    </h3>
                    <p
                      className={`text-sm bg-linear-to-r ${member.linear} bg-clip-text text-transparent font-medium`}
                    >
                      {member.role}
                    </p>
                    <p className="text-gray-400 text-sm mt-2 line-clamp-3">{member.bio}</p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {member.expertise.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="bg-white/10 text-gray-300 px-2 py-0.5 rounded-full text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-2 text-xs text-gray-500">
                      <span>{member.education}</span>
                      <span>{member.experience}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section
        className={`py-16 border-t border-gray-800 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.stats}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { number: "8", label: "Expert Instructors" },
              { number: "50+", label: "Years Experience" },
              { number: "500+", label: "Students Trained" },
              { number: "6", label: "Free Courses" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-gray-800 rounded-xl p-6 hover:border-sky-500/50 transition-colors"
              >
                <div className="text-3xl md:text-4xl font-bold bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section
        className={`relative bg-linear-to-r from-sky-500 to-purple-600 py-20 overflow-hidden transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.cta}ms` }}
      >
        <div className="absolute inset-0 bg-[#0B0B0B]/50" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Want to Join Our Team?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-xl mx-auto">
            We are always looking for passionate instructors to join our mission of free education.
          </p>
          <Link
            href="/contact"
            className="relative group inline-flex"
          >
            <div className="absolute inset-0 bg-white/20 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition" />
            <span className="relative bg-white text-sky-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 transition-all">
              Contact Us →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}