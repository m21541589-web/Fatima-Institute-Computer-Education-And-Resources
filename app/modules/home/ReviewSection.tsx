"use client";

import { useState, useEffect, useRef } from "react";

export default function ReviewSection() {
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

  const reviews = [
    {
      name: "Manzoor Ahmad",
      role: "Freelance Web Developer",
      course: "Web Development",
      review:
        "I had zero coding knowledge before joining FICER Academy. After completing the Web Development course, I built my first client website within 2 months. Now I earn $500+ monthly as a freelancer. Manzoor Ahmed sir is the best teacher!",
      rating: 5,
      img: "/manzoor sab.jpeg",
      color: "from-sky-500 to-cyan-500",
      verified: true,
    },
    {
      name: "Pro.M.Shafiq",
      role: "Social Media Designer",
      course: "Graphic Design",
      review:
        "The Graphic Design course changed my life! I learned Canva and Photoshop from scratch. Now I have 20+ clients and run my own design studio. Prof. M. Shafeeq and Meer Sahab are amazing mentors.",
      rating: 5,
      img: "/shafiq sab.jpeg",
      color: "from-pink-500 to-rose-500",
      verified: true,
    },
    {
      name: "Ch. Khalid",
      role: "Content Manager",
      course: "AI Intelligence",
      review:
        "Dr. Khalid made AI so simple to understand. I now use ChatGPT and other AI tools daily which has doubled my productivity. My boss gave me a promotion because of the skills I learned. Best free course ever!",
      rating: 5,
      img: "/Ch Khalid.png",
      color: "from-purple-500 to-indigo-500",
      verified: true,
    },
    {
      name: "Haris Aziz",
      role: "Digital Marketer",
      course: "Digital Marketing",
      review:
        "From knowing nothing about marketing to running successful Facebook ad campaigns - Hariz Aziz is a genius! I got my first marketing job within 1 month of completing the course.",
      rating: 5,
      img: "/haris sab.jpeg",
      color: "from-green-500 to-emerald-500",
      verified: true,
    },
    {
      name: "Muhammad Ahamd",
      role: "Flutter Developer",
      course: "Flutter App",
      review:
        "I launched my first app on Google Play Store after this course! The step-by-step Flutter training by M. Ahamd made app development so easy. Now I have 3 apps live with 10k+ downloads.",
      rating: 5,
      img: "/Sir Ahmad.jpeg",
      color: "from-cyan-500 to-blue-500",
      verified: true,
    },
    {
      name: "Muzammil Husain",
      role: "E-commerce Store Owner",
      course: "WordPress",
      review:
        "I built my complete online store in just 2 hours without writing a single line of code! Muzammil Hussain is a WordPress wizard. My store is now generating sales every day.",
      rating: 5,
      img: "/muzamil sab.jpeg",
      color: "from-orange-500 to-amber-500",
      verified: true,
    },
  ];

  // Stagger delays (ms) for each element group
  const delays = {
    label: 0,
    heading: 200,
    subtext: 400,
    rating: 600,
    cards: 800,
    stats: 1200,
    cta: 1400,
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0B0B0B] text-white py-16 md:py-20 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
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
            Student Reviews
          </span>
          <h2
            className={`text-3xl md:text-4xl font-bold mt-2 mb-4 text-white transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.heading}ms` }}
          >
            Loved by{" "}
            <span className="bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
              Students
            </span>
          </h2>
          <p
            className={`text-gray-300 text-lg max-w-2xl mx-auto transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.subtext}ms` }}
          >
            See what our students have to say about their learning experience
          </p>

          {/* Overall Rating */}
          <div
            className={`flex items-center justify-center gap-2 mt-6 transition-all duration-1000 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${delays.rating}ms` }}
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-2xl drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]">
                  ⭐
                </span>
              ))}
            </div>
            <span className="text-white font-bold text-xl">5.0</span>
            <span className="text-gray-400 text-sm">(500+ reviews)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.cards}ms` }}
        >
          {reviews.map((review) => (
            <div
              key={review.name}
              className="group bg-[#0B0B0B] border border-gray-800 rounded-2xl p-6 transition-all duration-500 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1"
            >
              {/* Stars & Verified Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm drop-shadow-[0_0_4px_rgba(250,204,21,0.4)]">
                      ⭐
                    </span>
                  ))}
                </div>
                {review.verified && (
                  <span className="bg-green-400/10 text-green-400 text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-green-400/30">
                    ✅ Verified
                  </span>
                )}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                &ldquo;{review.review}&rdquo;
              </p>

              {/* Student Info with larger, sharper image */}
              <div className="flex items-center gap-3 border-t border-gray-800 pt-4">
                {/* Bigger avatar: w-12 h-12 = 48px, thin linear ring */}
                <div className={`w-12 h-12 rounded-full p-0.5 bg-linear-to-r ${review.color} group-hover:scale-110 transition-transform duration-300`}>
                  <img
                    src={review.img}
                    alt={review.name}
                    className="w-full h-full object-cover rounded-full border-2 border-[#0B0B0B]"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm group-hover:text-sky-400 transition-colors duration-200">
                    {review.name}
                  </h4>
                  <p className="text-gray-400 text-xs font-medium">{review.role}</p>
                  <p className="text-gray-500 text-xs">{review.course}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${delays.stats}ms` }}
        >
          {[
            { number: "500+", label: "Happy Students" },
            { number: "5.0", label: "Average Rating" },
            { number: "6", label: "Free Courses" },
            { number: "95%", label: "Recommend Rate" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0B0B0B] border border-gray-800 rounded-xl p-5 text-center hover:border-sky-500/50 hover:shadow-md hover:shadow-sky-500/10 transition-all duration-300"
            >
              <div className="text-2xl md:text-3xl font-bold bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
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
            href="/enroll"
            className="relative group inline-flex"
          >
            <span className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
            <span className="relative bg-linear-to-r from-sky-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300">
              Join Our Happy Students 🚀
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}