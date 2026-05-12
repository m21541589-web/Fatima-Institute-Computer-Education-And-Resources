"use client";

import { useState, useEffect, useRef } from "react";

export default function TestimonialsSection() {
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

  const testimonials = [
    {
      name: "Manzoor Ahmad",
      course: "Web Development",
      text: "I had zero coding knowledge before joining. After completing this free course, I built my first website and now work as a freelance developer earning in dollars.",
      rating: 5,
      img: "/manzoor sab.jpeg",
      color: "from-sky-500 to-cyan-500",
    },
    {
      name: "Pro.M.Shafiq",
      course: "Graphic Design",
      text: "The Canva and Photoshop training was excellent. I now run my own social media design business and have over 20 clients. All thanks to FICER Academy!",
      rating: 5,
      img: "/shafiq sab.jpeg",
      color: "from-pink-500 to-rose-500",
    },
    {
      name: "Dr.Khalid",
      course: "AI Intelligence",
      text: "Dr. Khalid made AI so easy to understand. I use ChatGPT daily now and it has doubled my productivity at work. Highly recommended!",
      rating: 5,
      img: "/Ch Khalid.png",
      color: "from-purple-500 to-indigo-500",
    },
    {
      name: "Haris Aziz",
      course: "Digital Marketing",
      text: "From zero to running successful Facebook ad campaigns - this course changed my career. Hariz Aziz is an amazing instructor!",
      rating: 5,
      img: "/haris sab.jpeg",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Muhammad Ahmad",
      course: "Flutter App",
      text: "I launched my first app on Play Store after completing this course. The step-by-step approach made learning Flutter so simple.",
      rating: 5,
      img: "/Sir Ahmad.jpeg",
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "Muzammil Husain",
      course: "WordPress",
      text: "I built my business website in just 2 hours without any coding! Muzammil Hussain is a genius teacher. Best free course ever!",
      rating: 5,
      img: "/muzamil sab.jpeg",
      color: "from-orange-500 to-amber-500",
    },
  ];

  // Stagger delays (in milliseconds)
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
      className="relative bg-[#0B0B0B] text-white py-16 md:py-20 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span
            className={`inline-block text-sky-400 font-semibold text-sm uppercase tracking-widest transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.label}ms` }}
          >
            Testimonials
          </span>
          <h2
            className={`text-3xl md:text-4xl font-bold mt-2 mb-4 text-white transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.heading}ms` }}
          >
            What Our{" "}
            <span className="bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
              Students Say
            </span>
          </h2>
          <p
            className={`text-gray-300 text-lg max-w-2xl mx-auto transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.subtext}ms` }}
          >
            Hear from students who transformed their careers with our free courses
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.cards}ms` }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group bg-[#0B0B0B] border border-gray-800 rounded-2xl p-6 transition-all duration-500 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg drop-shadow-[0_0_6px_rgba(250,204,21,0.5)]">⭐</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 text-sm italic mb-6 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Student Info with larger, sharper image */}
              <div className="flex items-center gap-3 border-t border-gray-800 pt-4">
                {/* Bigger avatar: w-12 h-12 = 48px, thin linear ring */}
                <div className={`w-12 h-12 rounded-full p-0.5 bg-linear-to-r ${testimonial.color} group-hover:scale-110 transition-transform duration-300`}>
                  <img
                    src={testimonial.img}
                    alt={testimonial.name}
                    className="w-full h-full object-cover rounded-full border-2 border-[#0B0B0B]"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm group-hover:text-sky-400 transition-colors duration-200">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-xs">
                    {testimonial.course}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-12 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.cta}ms` }}
        >
          <p className="text-gray-400 mb-4">Join 500+ satisfied students</p>
          <a
            href="/enroll"
            className="relative group inline-flex"
          >
            <span className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
            <span className="relative bg-linear-to-r from-sky-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300">
              Start Learning Free →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}