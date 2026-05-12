"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";

// All courses list (used in "Other Courses" section)
const allCoursesList = [
  { slug: "web-development", title: "Web Development", img: "/web dev.jpeg", duration: "8 Weeks", linear: "from-sky-400 to-cyan-400" },
  { slug: "flutter-app", title: "Flutter App Development", img: "/flutter.jpeg", duration: "10 Weeks", linear: "from-blue-400 to-indigo-400" },
  { slug: "artificial-intelligence", title: "AI Intelligence", img: "/AI IMG.jpeg", duration: "4 Weeks", linear: "from-purple-400 to-pink-400" },
  { slug: "graphic-design", title: "Graphic Design", img: "/grafiqs.jpeg", duration: "6 Weeks", linear: "from-pink-400 to-rose-400" },
  { slug: "digital-marketing", title: "Digital Marketing", img: "/marketing.jpeg", duration: "8 Weeks", linear: "from-emerald-400 to-green-400" },
  { slug: "wordpress", title: "WordPress Development", img: "/word press.jpeg", duration: "4 Weeks", linear: "from-amber-400 to-orange-400" },
];

// Course data (unchanged)
const coursesData: Record<string, any> = {
  "web-development": {
    title: "Web Development",
    img: "/web dev.jpeg",
    tagline: "Master Modern Web Development from Scratch",
    description: "Learn to build professional, responsive websites and web applications using the latest technologies. From HTML basics to advanced React and Next.js, this course covers everything you need to become a job-ready web developer.",
    duration: "8 Weeks",
    level: "Beginner to Advanced",
    students: 120,
    language: "Urdu / English",
    teacher: {
      name: "Manzoor Ahmed",
      role: "Web Technology Lead",
      bio: "Full-stack developer with 8+ years of experience. Has built 100+ production websites.",
      img: "/manzoor sab.jpeg",
    },
    linear: "from-sky-400 to-cyan-400",
    syllabus: [
      { week: 1, title: "HTML5 Fundamentals", topics: ["Document Structure", "Semantic HTML", "Forms & Inputs", "Tables & Lists"] },
      { week: 2, title: "CSS3 & Responsive Design", topics: ["Selectors & Properties", "Flexbox", "CSS Grid", "Media Queries"] },
      { week: 3, title: "JavaScript Essentials", topics: ["Variables & Data Types", "Functions & Scope", "DOM Manipulation", "Events"] },
      { week: 4, title: "Advanced JavaScript", topics: ["ES6+ Features", "Promises & Async/Await", "Fetch API", "Local Storage"] },
      { week: 5, title: "React.js Fundamentals", topics: ["Components & Props", "State & Hooks", "React Router", "Forms in React"] },
      { week: 6, title: "Next.js & Backend Basics", topics: ["Next.js Setup", "App Router", "API Routes", "Server Components"] },
      { week: 7, title: "Database & Authentication", topics: ["MongoDB Basics", "Mongoose ODM", "JWT Authentication", "Protected Routes"] },
      { week: 8, title: "Deployment & Final Project", topics: ["Git & GitHub", "Vercel Deployment", "Final Project", "Code Review"] },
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
  "flutter-app": {
    title: "Flutter App Development",
    img: "/flutter.jpeg",
    tagline: "Build Beautiful Native Apps for iOS and Android",
    description: "Learn Flutter and Dart to create stunning, high-performance mobile applications that work on both iOS and Android from a single codebase.",
    duration: "10 Weeks",
    level: "Intermediate",
    students: 85,
    language: "Urdu / English",
    teacher: {
      name: "Muhammad Ahamd",
      role: "Flutter Developer",
      bio: "Mobile app architect with 6+ years experience. 50+ apps deployed on Play Store and App Store.",
      img: "/Sir Ahmad.jpeg",
    },
    linear: "from-blue-400 to-indigo-400",
    syllabus: [
      { week: 1, title: "Dart Basics", topics: ["Variables & Types", "Functions", "Classes & Objects", "Async Programming"] },
      { week: 2, title: "Flutter Fundamentals", topics: ["Widgets", "Layouts", "Navigation", "Stateful vs Stateless"] },
      { week: 3, title: "UI Design in Flutter", topics: ["Material Design", "Custom Widgets", "Themes", "Animations"] },
      { week: 4, title: "State Management", topics: ["setState", "Provider", "Riverpod", "BLoC Pattern"] },
      { week: 5, title: "Networking & APIs", topics: ["HTTP Requests", "JSON Parsing", "REST APIs", "Error Handling"] },
      { week: 6, title: "Local Storage", topics: ["Shared Preferences", "SQLite", "Hive Database", "File Storage"] },
      { week: 7, title: "Firebase Integration", topics: ["Authentication", "Firestore", "Storage", "Push Notifications"] },
      { week: 8, title: "Advanced Features", topics: ["Camera & Gallery", "Location Services", "Maps", "Payments"] },
      { week: 9, title: "Testing & Debugging", topics: ["Unit Testing", "Widget Testing", "Debugging Tools", "Performance"] },
      { week: 10, title: "App Store Deployment", topics: ["Play Store Setup", "App Store Connect", "App Icons", "Release Builds"] },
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
  "artificial-intelligence": {
    title: "AI Intelligence",
    img: "/AI IMG.jpeg",
    tagline: "Master AI Tools and Prompt Engineering",
    description: "Discover how to leverage artificial intelligence to boost your productivity and creativity. Learn ChatGPT, AI image generation, and automation techniques.",
    duration: "4 Weeks",
    level: "All Levels",
    students: 200,
    language: "Urdu / English",
    teacher: {
      name: "Dr. Khalid",
      role: "AI & Emerging Tech Head",
      bio: "PhD in Computer Science. Research focus on machine learning and AI applications.",
      img: "/Ch Khalid.png",
    },
    linear: "from-purple-400 to-pink-400",
    syllabus: [
      { week: 1, title: "AI Fundamentals", topics: ["What is AI?", "Types of AI", "AI in Daily Life", "Ethics & Limitations"] },
      { week: 2, title: "ChatGPT Mastery", topics: ["Prompt Engineering", "Context Windows", "Advanced Techniques", "Use Cases"] },
      { week: 3, title: "AI Image Generation", topics: ["Midjourney", "DALL-E", "Stable Diffusion", "Style Prompts"] },
      { week: 4, title: "AI Automation", topics: ["AI Agents", "Workflow Automation", "AI for Business", "Future of AI"] },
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
  "graphic-design": {
    title: "Graphic Design",
    img: "/grafiqs.jpeg",
    tagline: "Create Stunning Visuals Like a Pro",
    description: "Learn graphic design from industry experts. Master Canva, Photoshop, and Figma to create logos, social media posts, and complete brand identities.",
    duration: "6 Weeks",
    level: "Beginner",
    students: 150,
    language: "Urdu / English",
    teacher: {
      name: "Prof. M. Shafeeq & Meer Sahab",
      role: "Principal & UI/UX Expert",
      bio: "Combined 30+ years of design experience. Award-winning designers and educators.",
      img: "/shafiq sab.jpeg",
    },
    linear: "from-pink-400 to-rose-400",
    syllabus: [
      { week: 1, title: "Design Principles", topics: ["Color Theory", "Typography", "Composition", "Visual Hierarchy"] },
      { week: 2, title: "Canva Mastery", topics: ["Canva Interface", "Templates", "Brand Kit", "Export Settings"] },
      { week: 3, title: "Photoshop Essentials", topics: ["Tools & Layers", "Photo Editing", "Text Effects", "Masking"] },
      { week: 4, title: "Figma for UI/UX", topics: ["Figma Basics", "Components", "Prototyping", "Collaboration"] },
      { week: 5, title: "Brand Identity", topics: ["Logo Design", "Brand Colors", "Style Guides", "Mockups"] },
      { week: 6, title: "Portfolio Building", topics: ["Project Compilation", "Behance Portfolio", "Client Presentation", "Freelancing Tips"] },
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
  "digital-marketing": {
    title: "Digital Marketing",
    img: "/marketing.jpeg",
    tagline: "Grow Any Business Online",
    description: "Master the art and science of digital marketing. Learn SEO, social media marketing, paid ads, and analytics from a Meta-certified expert.",
    duration: "8 Weeks",
    level: "Beginner to Advanced",
    students: 110,
    language: "Urdu / English",
    teacher: {
      name: "Haris Aziz",
      role: "Digital Marketing Lead",
      bio: "Meta and Google certified. Managed 2+ Crore PKR in ad spend with proven ROI.",
      img: "/haris sab.jpeg",
    },
    linear: "from-emerald-400 to-green-400",
    syllabus: [
      { week: 1, title: "Digital Marketing Basics", topics: ["Marketing Funnel", "Target Audience", "Buyer Persona", "Competitor Analysis"] },
      { week: 2, title: "SEO Fundamentals", topics: ["Keyword Research", "On-Page SEO", "Off-Page SEO", "Technical SEO"] },
      { week: 3, title: "Content Marketing", topics: ["Content Strategy", "Blog Writing", "Video Content", "Content Calendar"] },
      { week: 4, title: "Social Media Marketing", topics: ["Instagram Growth", "Facebook Strategy", "LinkedIn Marketing", "Community Management"] },
      { week: 5, title: "Facebook & Instagram Ads", topics: ["Ad Manager", "Campaign Setup", "Audience Targeting", "Ad Creatives"] },
      { week: 6, title: "Google Ads", topics: ["Search Ads", "Display Ads", "Keyword Planner", "Conversion Tracking"] },
      { week: 7, title: "Email Marketing", topics: ["List Building", "Email Sequences", "Newsletters", "Automation"] },
      { week: 8, title: "Analytics & Reporting", topics: ["Google Analytics", "Meta Pixel", "ROI Calculation", "Client Reporting"] },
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
  "wordpress": {
    title: "WordPress Development",
    img: "/word press.jpeg",
    tagline: "Build Professional Websites Without Coding",
    description: "Create stunning, functional websites using WordPress and Elementor. Perfect for entrepreneurs, freelancers, and small business owners.",
    duration: "4 Weeks",
    level: "Beginner",
    students: 95,
    language: "Urdu / English",
    teacher: {
      name: "Muzammil Hussain",
      role: "WordPress Specialist",
      bio: "WordPress expert with 200+ websites built. Elementor and WooCommerce specialist.",
      img: "/muzamil sab.jpeg",
    },
    linear: "from-amber-400 to-orange-400",
    syllabus: [
      { week: 1, title: "WordPress Setup", topics: ["Domain & Hosting", "WordPress Installation", "Dashboard Tour", "Essential Settings"] },
      { week: 2, title: "Elementor Mastery", topics: ["Elementor Interface", "Widgets & Sections", "Templates", "Responsive Design"] },
      { week: 3, title: "Advanced Features", topics: ["Plugins", "SEO Setup", "Security", "Speed Optimization"] },
      { week: 4, title: "E-Commerce & Launch", topics: ["WooCommerce Setup", "Products & Payments", "Site Launch", "Maintenance"] },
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
};

export default function CourseDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const course = coursesData[slug];

  const [isVisible, setIsVisible] = useState(false);

  // Trigger the animation sequence shortly after mount
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!course) {
    notFound();
  }

  const otherCourses = allCoursesList.filter((c) => c.slug !== slug);

  // Stagger delays for each section
  const delays = {
    hero: 0,
    content: 300,
    otherCourses: 600,
    cta: 900,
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
        <div className="relative max-w-7xl mx-auto px-4">
          <Link
            href="/courses"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            ← Back to All Courses
          </Link>

          <div className="flex flex-col lg:flex-row items-start gap-8">
            {/* Course image */}
            <div className="w-full lg:w-1/3 xl:w-1/4 rounded-2xl overflow-hidden border border-gray-800 group">
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">{course.title}</h1>
              <p className={`text-xl font-semibold mb-4 bg-linear-to-r ${course.linear} bg-clip-text text-transparent`}>
                {course.tagline}
              </p>
              <p className="text-white/80 max-w-3xl text-lg leading-relaxed">{course.description}</p>

              <div className="flex flex-wrap gap-3 mt-6">
                <span className="bg-sky-500/10 text-sky-400 border border-sky-500/30 px-4 py-1.5 rounded-full text-sm">⏱️ {course.duration}</span>
                <span className="bg-purple-500/10 text-purple-400 border border-purple-500/30 px-4 py-1.5 rounded-full text-sm">📊 {course.level}</span>
                <span className="bg-pink-500/10 text-pink-400 border border-pink-500/30 px-4 py-1.5 rounded-full text-sm">👥 {course.students}+ Students</span>
                <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-4 py-1.5 rounded-full text-sm">🗣️ {course.language}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section
        className={`py-12 md:py-16 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.content}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content - Syllabus */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-8 bg-linear-to-r from-sky-400 to-purple-500 rounded-full" />
                  📚 Course Syllabus
                </h2>

                <div className="space-y-4">
                  {course.syllabus.map((week: any) => (
                    <div
                      key={week.week}
                      className="bg-white/5 border border-gray-800 rounded-xl p-5 hover:border-sky-500/50 transition-colors"
                    >
                      <h3 className="text-lg font-bold text-white mb-3">
                        Week {week.week}: {week.title}
                      </h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {week.topics.map((topic: string) => (
                          <li key={topic} className="text-gray-300 text-sm flex items-center">
                            <span className="text-green-400 mr-2">✓</span> {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* What You'll Learn */}
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-8 bg-linear-to-r from-sky-400 to-purple-500 rounded-full" />
                  ✅ What You Will Learn
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.whatYouWillLearn.map((item: string) => (
                    <li key={item} className="text-gray-300 text-sm flex items-center gap-2 bg-white/5 rounded-lg p-3 border border-gray-800">
                      <span className="text-green-400">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-8 bg-linear-to-r from-sky-400 to-purple-500 rounded-full" />
                  📋 Requirements
                </h2>
                <ul className="space-y-3">
                  {course.requirements.map((item: string) => (
                    <li key={item} className="text-gray-300 text-sm flex items-center gap-2">
                      <span className="text-sky-400">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Instructor Card */}
              <div className="bg-white/5 border border-gray-800 rounded-2xl p-6 backdrop-blur-md">
                <h3 className="text-lg font-bold text-white mb-4">👨‍🏫 Your Instructor</h3>
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-full p-0.5 bg-linear-to-r ${course.linear}`}>
                    <img
                      src={course.teacher.img}
                      alt={course.teacher.name}
                      className="w-full h-full object-cover rounded-full border-2 border-[#0B0B0B]"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{course.teacher.name}</h4>
                    <p className="text-sky-400 text-sm">{course.teacher.role}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mt-4">{course.teacher.bio}</p>
              </div>

              {/* Enroll Button */}
              <Link
                href="/enroll"
                className="relative group block w-full"
              >
                <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-xl blur-md opacity-40 group-hover:opacity-70 transition" />
                <span className="relative block w-full text-center bg-linear-to-r from-sky-500 to-purple-600 text-white py-4 rounded-xl font-bold text-lg group-hover:scale-[1.02] transition-transform">
                  Enroll Now – Free 🚀
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other Courses */}
      <section
        className={`py-12 border-t border-gray-800 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.otherCourses}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">Explore Other Courses</h2>
            <p className="text-gray-400">Check out our other free courses and expand your skills</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {otherCourses.map((c) => (
              <Link
                key={c.slug}
                href={`/courses/${c.slug}`}
                className="group bg-white/5 border border-gray-800 rounded-xl p-4 text-center hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300"
              >
                <img src={c.img} alt={c.title} className="w-16 h-16 mx-auto mb-2 rounded-lg object-cover group-hover:scale-110 transition-transform" />
                <h3 className="text-sm font-bold text-white group-hover:text-sky-400 transition">{c.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{c.duration}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/courses"
              className="relative group inline-flex"
            >
              <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition" />
              <span className="relative bg-white/5 backdrop-blur border border-sky-500/50 text-sky-300 px-8 py-3 rounded-full font-bold hover:bg-sky-500/10 transition">
                View All Courses →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className={`relative bg-linear-to-r from-sky-500 to-purple-600 py-20 overflow-hidden transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.cta}ms` }}
      >
        <div className="absolute inset-0 bg-[#0B0B0B]/40" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 text-white/90">
            Join {course.students}+ students already learning {course.title}
          </p>
          <Link
            href="/enroll"
            className="relative group inline-flex"
          >
            <div className="absolute inset-0 bg-white/20 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition" />
            <span className="relative bg-white text-sky-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105 transition-all">
              Enroll for Free →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}