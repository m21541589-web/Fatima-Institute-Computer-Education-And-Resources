"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AllCoursesPage() {
  const [isVisible, setIsVisible] = useState(false);

  // Trigger animation shortly after mount
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const courses = [
    {
      slug: "web-development",
      img: "/web dev.jpeg",
      teacherImg: "/manzoor sab.jpeg",
      title: "Web Development",
      tagline: "Master Modern Web Development from Scratch",
      description: "Learn to build professional, responsive websites and web applications using the latest technologies. From HTML basics to advanced React and Next.js, this course covers everything you need to become a job-ready web developer.",
      duration: "8 Weeks",
      level: "Beginner to Advanced",
      students: 120,
      language: "Urdu / English",
      teacher: "Manzoor Ahmed",
      teacherRole: "Web Technology Lead",
      teacherBio: "Full-stack developer with 5+ years of experience. Has built 100+ production websites.",
      linear: "from-sky-400 to-cyan-400",
      syllabus: [
        "HTML5 & CSS3 Fundamentals",
        "JavaScript ES6+ & DOM Manipulation",
        "React.js with Hooks & Router",
        "Next.js & API Routes",
        "MongoDB & Authentication",
        "Git, GitHub & Deployment",
      ],
      requirements: ["Basic computer knowledge", "Laptop/PC with internet", "Dedication to learn"],
      whatYouWillLearn: [
        "Build responsive websites from scratch",
        "Master JavaScript and modern ES6+ features",
        "Create full-stack applications with Next.js",
        "Deploy your projects to the web",
        "Understand version control with Git",
      ],
    },
    {
      slug: "flutter-app",
      img: "/flutter.jpeg",
      teacherImg: "/Sir Ahmad.jpeg",
      title: "Flutter App Development",
      tagline: "Build Beautiful Native Apps for iOS and Android",
      description: "Learn Flutter and Dart to create stunning, high-performance mobile applications that work on both iOS and Android from a single codebase.",
      duration: "10 Weeks",
      level: "Intermediate",
      students: 85,
      language: "Urdu / English",
      teacher: "Muhammad Ahamd",
      teacherRole: "Flutter Developer",
      teacherBio: "Mobile app architect with 3+ years experience. 10+ apps deployed on Play Store and App Store.",
      linear: "from-blue-400 to-indigo-400",
      syllabus: [
        "Dart Basics & OOP Concepts",
        "Flutter Widgets & Layouts",
        "State Management (Provider/Riverpod)",
        "REST APIs & JSON Integration",
        "Firebase Authentication & Firestore",
        "App Store & Play Store Deployment",
      ],
      requirements: ["Basic programming knowledge", "Flutter SDK installed", "Android Studio / VS Code"],
      whatYouWillLearn: [
        "Build complete mobile apps from scratch",
        "Create responsive and beautiful UIs",
        "Integrate with REST APIs and Firebase",
        "Manage app state efficiently",
        "Publish apps to Google Play and App Store",
      ],
    },
    {
      slug: "artificial-intelligence",
      img: "/AI IMG.jpeg",
      teacherImg: "/Ch Khalid.png",
      title: "AI Intelligence",
      tagline: "Master AI Tools and Prompt Engineering",
      description: "Discover how to leverage artificial intelligence to boost your productivity and creativity. Learn ChatGPT, AI image generation, and automation techniques.",
      duration: "4 Weeks",
      level: "All Levels",
      students: 200,
      language: "Urdu / English",
      teacher: "Dr. Khalid",
      teacherRole: "AI & Emerging Tech Head",
      teacherBio: "PhD in Computer Science. Research focus on machine learning and AI applications.",
      linear: "from-purple-400 to-pink-400",
      syllabus: [
        "AI Fundamentals & Types",
        "ChatGPT Mastery & Prompt Engineering",
        "AI Image Generation (DALL-E/Midjourney)",
        "AI Automation & Workflows",
      ],
      requirements: ["No coding required", "Curiosity to learn", "Internet connection"],
      whatYouWillLearn: [
        "Write effective prompts for ChatGPT",
        "Generate professional images with AI",
        "Automate repetitive tasks using AI",
        "Understand AI capabilities and limitations",
        "Apply AI in real-world scenarios",
      ],
    },
    {
      slug: "graphic-design",
      img: "/grafiqs.jpeg",
      teacherImg: "/shafiq sab.jpeg",
      title: "Graphic Design",
      tagline: "Create Stunning Visuals Like a Pro",
      description: "Learn graphic design from industry experts. Master Canva, Photoshop, and Figma to create logos, social media posts, and complete brand identities.",
      duration: "6 Weeks",
      level: "Beginner",
      students: 150,
      language: "Urdu / English",
      teacher: "Prof. M. Shafeeq & Meer Sahab",
      teacherRole: "Principal & UI/UX Expert",
      teacherBio: "Combined 10+ years of design experience. Award-winning designers and educators.",
      linear: "from-pink-400 to-rose-400",
      syllabus: [
        "Design Principles & Color Theory",
        "Canva Mastery for Social Media",
        "Photoshop Tools & Photo Editing",
        "Figma for UI/UX Design",
        "Logo Design & Brand Identity",
        "Portfolio Building & Freelancing",
      ],
      requirements: ["No prior design experience", "Laptop with internet", "Creativity and passion"],
      whatYouWillLearn: [
        "Design professional logos and branding",
        "Create eye-catching social media graphics",
        "Master Canva, Photoshop, and Figma",
        "Build a stunning design portfolio",
        "Start freelancing as a designer",
      ],
    },
    {
      slug: "digital-marketing",
      img: "/marketing.jpeg",
      teacherImg: "/haris sab.jpeg",
      title: "Digital Marketing",
      tagline: "Grow Any Business Online",
      description: "Master the art and science of digital marketing. Learn SEO, social media marketing, paid ads, and analytics from a Meta-certified expert.",
      duration: "8 Weeks",
      level: "Beginner to Advanced",
      students: 110,
      language: "Urdu / English",
      teacher: "Hariz Aziz",
      teacherRole: "Digital Marketing Lead",
      teacherBio: "Meta and Google certified. Managed 2+ Crore PKR in ad spend with proven ROI.",
      linear: "from-emerald-400 to-green-400",
      syllabus: [
        "SEO Fundamentals & Keyword Research",
        "Facebook & Instagram Ads Mastery",
        "Google Ads & PPC Campaigns",
        "Content Marketing & Strategy",
        "Email Marketing & Automation",
        "Analytics & ROI Calculation",
      ],
      requirements: ["No marketing experience needed", "Facebook & Google accounts", "Willingness to experiment"],
      whatYouWillLearn: [
        "Rank websites on Google with SEO",
        "Run profitable Facebook and Google ads",
        "Grow Instagram and social media following",
        "Create effective email campaigns",
        "Track and analyze marketing performance",
      ],
    },
    {
      slug: "wordpress",
      img: "/word press.jpeg",
      teacherImg: "/muzamil sab.jpeg",
      title: "WordPress Development",
      tagline: "Build Professional Websites Without Coding",
      description: "Create stunning, functional websites using WordPress and Elementor. Perfect for entrepreneurs, freelancers, and small business owners.",
      duration: "4 Weeks",
      level: "Beginner",
      students: 95,
      language: "Urdu / English",
      teacher: "Muzammil Hussain",
      teacherRole: "WordPress Specialist",
      teacherBio: "WordPress expert with 50+ websites built. Elementor and WooCommerce specialist.",
      linear: "from-amber-400 to-orange-400",
      syllabus: [
        "WordPress Installation & Setup",
        "Elementor Pro Mastery",
        "Theme Customization & Plugins",
        "WooCommerce & E-Commerce",
        "SEO & Speed Optimization",
        "Site Launch & Maintenance",
      ],
      requirements: ["No coding required", "Basic computer skills", "Domain and hosting (recommended)"],
      whatYouWillLearn: [
        "Build a complete website in 2 hours",
        "Design beautiful pages with Elementor",
        "Create an online store with WooCommerce",
        "Optimize website for speed and SEO",
        "Launch and maintain WordPress sites",
      ],
    },
  ];

  // Stagger delays for each section
  const delays = {
    hero: 0,
    nav: 300,
    courses: 600,
    cta: 900,
  };

  return (
    <main className="bg-[#0B0B0B] text-white min-h-screen">
      {/* Hero Section (unchanged) */}
      <section
        className={`relative bg-linear-to-r from-sky-500 to-purple-600 py-24 md:py-32 overflow-hidden transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.hero}ms` }}
      >
        <div className="absolute inset-0 bg-[#0B0B0B]/40" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            All Free Courses
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white/90">
            Complete details of all 6 courses with syllabus, requirements, and instructor information
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="bg-white/10 backdrop-blur border border-white/20 px-5 py-2 rounded-full text-sm font-medium">100% Free</span>
            <span className="bg-white/10 backdrop-blur border border-white/20 px-5 py-2 rounded-full text-sm font-medium">Lifetime Access</span>
            <span className="bg-white/10 backdrop-blur border border-white/20 px-5 py-2 rounded-full text-sm font-medium">Certificates Included</span>
          </div>
        </div>
      </section>

      {/* Quick Navigation (unchanged) */}
      <section
        className={`sticky top-16 z-40 bg-[#0B0B0B]/95 backdrop-blur border-b border-gray-800 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.nav}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-sm text-gray-400 mb-3">Quick Jump to Course:</p>
          <div className="flex flex-wrap gap-2">
            {courses.map((course) => (
              <a
                key={course.slug}
                href={`#${course.slug}`}
                className="flex items-center gap-2 bg-white/5 border border-gray-800 text-gray-300 px-4 py-2 rounded-full text-xs font-medium hover:bg-sky-500/10 hover:border-sky-500/50 hover:text-sky-400 transition-all duration-300"
              >
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-6 h-6 rounded object-cover"
                />
                {course.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* All Courses Full Details */}
      <section
        className={`py-16 relative transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.courses}ms` }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4">
          {courses.map((course, index) => (
            <div
              key={course.slug}
              id={course.slug}
              className={`${
                index > 0 ? "mt-20 pt-20 border-t border-gray-800" : ""
              }`}
            >
              {/* Course Header – SWAPPED: text left, image right */}
              <div className="flex flex-col lg:flex-row lg:items-start gap-8 mb-12">
                {/* Text content (now on left) */}
                <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {course.title}
                  </h2>
                  <p className={`text-xl bg-linear-to-r ${course.linear} bg-clip-text text-transparent font-semibold mb-4`}>
                    {course.tagline}
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {course.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-sky-500/10 text-sky-400 border border-sky-500/30 px-3 py-1 rounded-full text-sm">⏱️ {course.duration}</span>
                    <span className="bg-purple-500/10 text-purple-400 border border-purple-500/30 px-3 py-1 rounded-full text-sm">📊 {course.level}</span>
                    <span className="bg-pink-500/10 text-pink-400 border border-pink-500/30 px-3 py-1 rounded-full text-sm">👥 {course.students}+ Students</span>
                    <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-sm">🗣️ {course.language}</span>
                  </div>
                </div>
                {/* Course image (now on right, larger) */}
                <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden border border-gray-800 group">
                  <img
                    src={course.img}
                    alt={`${course.title} course cover`}
                    className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-10">
                {/* Instructor Card (Left) – ENLARGED PHOTO */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-white/5 border border-gray-800 rounded-2xl p-8 backdrop-blur-md text-center">
                    <h3 className="text-xl font-bold text-white mb-6">👨‍🏫 Instructor</h3>
                    <div className={`w-36 h-36 mx-auto rounded-full p-1 bg-linear-to-r ${course.linear} mb-4`}>
                      <img
                        src={course.teacherImg}
                        alt={`${course.teacher} profile`}
                        className="w-full h-full object-cover rounded-full border-4 border-[#0B0B0B]"
                      />
                    </div>
                    <h4 className="text-2xl font-bold text-white">{course.teacher}</h4>
                    <p className="text-sky-400 text-sm mt-1">{course.teacherRole}</p>
                    <p className="text-gray-400 text-sm mt-4 leading-relaxed">{course.teacherBio}</p>
                  </div>

                  <Link
                    href="/enroll"
                    className="relative group block w-full"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-xl blur-md opacity-40 group-hover:opacity-70 transition" />
                    <span className="relative block w-full text-center bg-linear-to-r from-sky-500 to-purple-600 text-white py-3 rounded-xl font-bold group-hover:scale-[1.02] transition-transform">
                      Enroll Now – Free 🚀
                    </span>
                  </Link>
                </div>

                {/* Main Content (Right) – Syllabus, What You'll Learn, Requirements */}
                <div className="lg:col-span-2 space-y-10">
                  {/* Syllabus */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-8 bg-linear-to-r from-sky-400 to-purple-500 rounded-full"></span>
                      📚 Course Syllabus
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {course.syllabus.map((item, i) => (
                        <div
                          key={i}
                          className="bg-white/5 border border-gray-800 rounded-xl p-4 flex items-center gap-3 hover:border-sky-500/40 transition"
                        >
                          <span className="w-8 h-8 bg-linear-to-r from-sky-500 to-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                            {i + 1}
                          </span>
                          <span className="text-gray-300 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* What You'll Learn */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-8 bg-linear-to-r from-sky-400 to-purple-500 rounded-full"></span>
                      ✅ What You Will Learn
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {course.whatYouWillLearn.map((item, i) => (
                        <li key={i} className="text-gray-300 text-sm flex items-center gap-2 bg-white/5 rounded-lg p-3 border border-gray-800">
                          <span className="text-green-400">✓</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Requirements */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-8 bg-linear-to-r from-sky-400 to-purple-500 rounded-full"></span>
                      📋 Requirements
                    </h3>
                    <ul className="space-y-3">
                      {course.requirements.map((item, i) => (
                        <li key={i} className="text-gray-300 text-sm flex items-center gap-2">
                          <span className="text-sky-400">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA (unchanged) */}
      <section
        className={`relative bg-linear-to-r from-sky-500 to-purple-600 py-20 overflow-hidden transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.cta}ms` }}
      >
        <div className="absolute inset-0 bg-[#0B0B0B]/40" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-xl mx-auto">
            Choose any course and enroll today. 100% Free, no hidden charges.
          </p>
          <Link
            href="/enroll"
            className="relative group inline-flex"
          >
            <div className="absolute inset-0 bg-white/20 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition" />
            <span className="relative bg-white text-sky-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 transition-all">
              Enroll Now →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}