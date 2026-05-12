"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AboutPage() {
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
      bio: "15+ years of experience in education and technology. Leading the mission to make quality tech education accessible to everyone in Pakistan.",
      expertise: ["Leadership", "Vision", "Strategy"],
      linear: "from-sky-400 to-cyan-400",
      img: "/ceo1.jpg",
    },
    {
      name: "Prof. M. Shafeeq",
      role: "Principal",
      bio: "Award-winning educator and designer with over 20 years of teaching experience. Ensures every course meets the highest academic standards.",
      expertise: ["Education Management", "Graphic Design", "Curriculum"],
      linear: "from-purple-400 to-pink-400",
      img: "/shafiq sab.jpeg",
    },
    {
      name: "Manzoor Ahmed",
      role: "Web Technology Lead",
      bio: "Full-stack developer with 8+ years of industry experience. Specializes in React, Next.js, and modern web technologies.",
      expertise: ["Web Development", "React", "Next.js"],
      linear: "from-blue-400 to-indigo-400",
      img: "/manzoor sab.jpeg",
    },
    {
      name: "Dr. Khalid",
      role: "AI & Emerging Tech Head",
      bio: "PhD in Computer Science with research focus on machine learning. Makes complex AI concepts simple and practical for students.",
      expertise: ["Artificial Intelligence", "Machine Learning", "Prompt Engineering"],
      linear: "from-indigo-400 to-purple-400",
      img: "/Ch Khalid.png",
    },
    {
      name: "Muhammad Ahamd",
      role: "Flutter App Developer",
      bio: "Mobile app architect with expertise in cross-platform development. Has deployed 50+ apps on Play Store and App Store.",
      expertise: ["Flutter", "Dart", "Firebase"],
      linear: "from-cyan-400 to-blue-400",
      img: "/Sir Ahmad.jpeg",
    },
    {
      name: "Haris Aziz",
      role: "Digital Marketing Lead",
      bio: "Meta and Google certified marketing expert. Has managed over 2 Crore PKR in ad spend with proven ROI.",
      expertise: ["SEO", "Facebook Ads", "Content Strategy"],
      linear: "from-emerald-400 to-green-400",
      img: "/haris sab.jpeg",
    },
    {
      name: "Muzammil Hussain",
      role: "WordPress Specialist",
      bio: "WordPress expert who has built 200+ websites. Believes anyone can build a professional website without coding.",
      expertise: ["WordPress", "Elementor", "WooCommerce"],
      linear: "from-amber-400 to-orange-400",
      img: "/muzamil sab.jpeg",
    },
    {
      name: "Meer Saad",
      role: "UI/UX & Figma Expert",
      bio: "Design wizard with a keen eye for aesthetics. Creates user experiences that are both beautiful and functional.",
      expertise: ["Figma", "UI/UX", "Graphic Design"],
      linear: "from-pink-400 to-rose-400",
      img: "/Sir Saad.png",
    },
  ];

  const stats = [
    { number: "6", label: "Free Courses" },
    { number: "8", label: "Expert Instructors" },
    { number: "500+", label: "Students Enrolled" },
    { number: "100%", label: "Free Forever" },
  ];

  // Stagger delays for each section
  const delays = {
    hero: 0,
    mission: 200,
    stats: 400,
    team: 600,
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
        <div className="absolute inset-0 bg-[#0B0B0B]/40" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            About FICER Academy
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
            Empowering Pakistani students with world‑class tech education –{" "}
            <span className="font-bold text-yellow-300">100% Free</span>
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section
        className={`py-16 md:py-20 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.mission}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Our Mission
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                At FICER Academy, we believe that quality education should not come with a price tag. 
                Our mission is to bridge the gap between traditional education and industry demands 
                by providing practical, job‑ready skills absolutely free of cost.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Founded by Ch. Naveed and led by Prof. M. Shafeeq, our team of industry experts 
                is dedicated to creating the next generation of tech professionals in Pakistan.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-gray-800 rounded-2xl p-8 hover:border-sky-500/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Why Choose Us?
              </h3>
              <ul className="space-y-4">
                {[
                  "100% Free courses with no hidden charges",
                  "Learn directly from industry professionals",
                  "Practical, project‑based curriculum",
                  "Free certificates upon completion",
                  "Lifetime access to course materials",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-green-400 text-xl mt-0.5">✓</span>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        className={`py-16 border-t border-gray-800 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.stats}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {stats.map((stat) => (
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

      {/* Team Section */}
      <section
        className={`py-16 md:py-20 border-t border-gray-800 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.team}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sky-400 font-semibold text-sm uppercase tracking-widest">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-white">
              Meet Our Experts
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Learn from industry experts who are passionate about teaching and mentoring
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group bg-white/5 border border-gray-800 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10"
              >
                <div className="flex items-center gap-4 mb-4">
                  {/* Larger avatar: w-20 h-20 = 80px, thin ring */}
                  <div className={`w-20 h-20 rounded-full p-0.5 bg-linear-to-r ${member.linear} group-hover:scale-110 transition-transform duration-300 shadow-[0_0_10px_rgba(14,165,233,0.15)]`}>
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover rounded-full border-2 border-[#0B0B0B]"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                      {member.name}
                    </h3>
                    <p className={`text-sm bg-linear-to-r ${member.linear} bg-clip-text text-transparent font-medium`}>
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="bg-white/10 text-gray-300 px-3 py-1 rounded-full text-xs border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className={`relative bg-linear-to-r from-sky-500 to-purple-600 py-20 overflow-hidden transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.cta}ms` }}
      >
        <div className="absolute inset-0 bg-[#0B0B0B]/50" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-xl mx-auto">
            Join FICER Academy today and get access to all our free courses
          </p>
          <Link
            href="/enroll"
            className="relative group inline-flex"
          >
            <div className="absolute inset-0 bg-white/20 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition" />
            <span className="relative bg-white text-sky-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 transition-all">
              Enroll Now For Free →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}