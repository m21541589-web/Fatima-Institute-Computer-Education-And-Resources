"use client";

import { useState, useEffect, useRef } from "react";

export default function CoursesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer – when section enters viewport, start the animation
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

  const courses = [
    {
      slug: "web-development",
      img: "/web dev.jpeg",
      title: "Web Development",
      teacher: "Manzoor Ahmed",
      duration: "8 Weeks",
      level: "Beginner to Advanced",
      linear: "from-sky-400 to-cyan-400",
    },
    {
      slug: "flutter-app",
      img: "/flutter.jpeg",
      title: "Flutter App",
      teacher: "Muhammad Ahamd",
      duration: "10 Weeks",
      level: "Intermediate",
      linear: "from-blue-400 to-indigo-400",
    },
    {
      slug: "artificial-intelligence",
      img: "/AI IMG.jpeg",
      title: "AI Intelligence",
      teacher: "Dr. Khalid",
      duration: "4 Weeks",
      level: "All Levels",
      linear: "from-purple-400 to-pink-400",
    },
    {
      slug: "graphic-design",
      img: "/grafiqs.jpeg",
      title: "Graphic Design",
      teacher: "Prof. M. Shafeeq",
      duration: "6 Weeks",
      level: "Beginner",
      linear: "from-pink-400 to-rose-400",
    },
    {
      slug: "digital-marketing",
      img: "/marketing.jpeg",
      title: "Digital Marketing",
      teacher: "Hariz Aziz",
      duration: "8 Weeks",
      level: "Beginner to Advanced",
      linear: "from-emerald-400 to-green-400",
    },
    {
      slug: "wordpress",
      img: "/word press.jpeg",
      title: "WordPress",
      teacher: "Muzammil Hussain",
      duration: "4 Weeks",
      level: "Beginner",
      linear: "from-amber-400 to-orange-400",
    },
  ];

  // Stagger delays (ms) – each group appears a bit after the previous one
  const delays = {
    label: 0,
    heading: 200,
    subtext: 400,
    cards: 600,
    cta: 1000,
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0B0B0B] py-24 md:py-32 overflow-hidden"
    >
      {/* Background creative shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-linear-to-br from-sky-500/10 to-transparent rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-linear-to-tl from-purple-600/10 to-transparent rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-400/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span
            className={`inline-block text-sky-400 font-semibold text-sm uppercase tracking-[0.2em] transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.label}ms` }}
          >
            Explore Our Programs
          </span>
          <h2
            className={`mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.heading}ms` }}
          >
            Free Courses to{" "}
            <span className="bg-linear-to-r from-sky-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Launch Your Career
            </span>
          </h2>
          <p
            className={`mt-6 text-lg text-gray-400 max-w-2xl mx-auto transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.subtext}ms` }}
          >
            Hand-picked curriculum taught by industry veterans. No fees, no
            strings attached.
          </p>
        </div>

        {/* Courses Grid – entire grid fades in together after a short delay */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.cards}ms` }}
        >
          {courses.map((course) => (
            <div
              key={course.slug}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:border-sky-400/50 hover:shadow-[0_0_40px_rgba(14,165,233,0.2)] hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0B0B0B] via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <div
                  className={`inline-block bg-linear-to-r ${course.linear} bg-clip-text text-transparent font-bold text-xl mb-2`}
                >
                  {course.title}
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  <span className="text-white/70">By</span> {course.teacher}
                </p>

                <div className="flex items-center gap-4 text-xs text-gray-400 mb-6">
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    ⏱️ {course.duration}
                  </span>
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                    📊 {course.level}
                  </span>
                </div>

                <a
                  href={`/courses/${course.slug}`}
                  className="group/btn relative inline-flex w-full"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-xl blur-md opacity-30 group-hover/btn:opacity-70 transition duration-300" />
                  <span className="relative w-full bg-linear-to-r from-sky-500 to-purple-600 text-white text-center py-3 rounded-xl font-semibold group-hover/btn:scale-[1.02] transition-transform duration-200 flex items-center justify-center gap-2">
                    View Course
                    <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.cta}ms` }}
        >
          <a
            href="/courses"
            className="relative group inline-flex"
          >
            <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-40 group-hover:opacity-80 transition duration-300" />
            <span className="relative bg-white/10 backdrop-blur border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 hover:border-sky-400/50 transition-all duration-300 flex items-center gap-2">
              See All Courses
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}