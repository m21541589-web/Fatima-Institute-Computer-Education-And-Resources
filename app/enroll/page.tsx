"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function EnrollPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    city: "",
    education: "",
    course: "",
    experience: "",
    motivation: "",
    agreeTerms: false,
  });

  // Refs for fade‑in sections
  const heroRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);
  const benefitsRef = useRef<HTMLElement>(null);

  const courses = [
    { value: "", label: "Select a course" },
    { value: "web-development", label: "Web Development" },
    { value: "flutter-app", label: "Flutter App Development" },
    { value: "artificial-intelligence", label: "AI Intelligence" },
    { value: "graphic-design", label: "Graphic Design" },
    { value: "digital-marketing", label: "Digital Marketing" },
    { value: "wordpress", label: "WordPress Development" },
  ];

  const educationLevels = [
    { value: "", label: "Select education level" },
    { value: "matric", label: "Matric" },
    { value: "intermediate", label: "Intermediate" },
    { value: "bachelors", label: "Bachelors" },
    { value: "masters", label: "Masters" },
    { value: "phd", label: "PhD" },
    { value: "other", label: "Other" },
  ];

  const experienceLevels = [
    { value: "", label: "Select experience level" },
    { value: "beginner", label: "Beginner (No prior knowledge)" },
    { value: "some", label: "Some Knowledge" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
        alert("Please fill all required fields!");
        return;
      }
    }
    if (step === 2) {
      if (!formData.course) {
        alert("Please select a course!");
        return;
      }
    }
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      alert("Please agree to the terms and conditions!");
      return;
    }
    console.log("Enrollment Data:", formData);
    setSubmitted(true);
  };

  // Intersection Observer for fade‑in animations
  useEffect(() => {
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const sections = [heroRef.current, progressRef.current, formRef.current, benefitsRef.current];
    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Success Page (also with fade‑in)
  if (submitted) {
    return (
      <main className="bg-[#0B0B0B] min-h-screen flex items-center justify-center py-16 opacity-0 translate-y-8 transition-all duration-700 ease-out animate-visible">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <img
            src="https://placehold.co/120x120/0B0B0B/sky?text=🎉"
            alt="Success"
            className="w-28 h-28 mx-auto mb-6"
          />
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Enrollment Successful!
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Congratulations {formData.firstName}! You are now enrolled in{" "}
            <span className="text-sky-400 font-semibold">
              {courses.find((c) => c.value === formData.course)?.label || "your course"}
            </span>
            .
          </p>
          <div className="bg-white/5 backdrop-blur-md border border-gray-800 rounded-2xl p-8 mb-8 text-left">
            <h3 className="text-lg font-bold text-white mb-4">What&apos;s Next?</h3>
            <ul className="space-y-4">
              {[
                "Check your email for course access link",
                "Join the WhatsApp group for live support",
                "Start learning and complete your first lesson",
              ].map((item, idx) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-sky-400 text-xl font-bold">{idx + 1}️⃣</span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/courses"
              className="relative group"
            >
              <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition" />
              <span className="relative inline-block bg-linear-to-r from-sky-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold hover:shadow-xl transition">
                Explore More Courses →
              </span>
            </Link>
            <Link
              href="/"
              className="relative group"
            >
              <div className="absolute inset-0 bg-white/5 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition" />
              <span className="relative inline-block bg-white/10 backdrop-blur border border-gray-700 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition">
                Go to Home
              </span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#0B0B0B] text-white min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative bg-linear-to-r from-sky-500 to-purple-600 py-20 md:py-28 overflow-hidden opacity-0 translate-y-8 transition-all duration-700 ease-out"
      >
        <div className="absolute inset-0 bg-[#0B0B0B]/40" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            Enroll Now – 100% Free
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Start your learning journey with FICER Academy. No fees, no credit card required.
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <section
        ref={progressRef}
        className="py-8 border-b border-gray-800 opacity-0 translate-y-8 transition-all duration-700 ease-out delay-100"
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {["Personal Info", "Course Selection", "Confirmation"].map((label, idx) => (
              <div key={label} className="flex items-center">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      step > idx + 1
                        ? "bg-linear-to-r from-sky-500 to-purple-600 text-white shadow-[0_0_15px_rgba(14,165,233,0.5)]"
                        : step === idx + 1
                        ? "bg-linear-to-r from-sky-500 to-purple-600 text-white"
                        : "bg-white/5 border border-gray-800 text-gray-500"
                    }`}
                  >
                    {step > idx + 1 ? "✓" : idx + 1}
                  </div>
                  <span
                    className={`hidden sm:block text-sm font-medium ${
                      step >= idx + 1 ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {idx < 2 && (
                  <div
                    className={`w-12 sm:w-24 h-0.5 mx-2 ${
                      step > idx + 1
                        ? "bg-linear-to-r from-sky-500 to-purple-600"
                        : "bg-gray-800"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section
        ref={formRef}
        className="py-12 opacity-0 translate-y-8 transition-all duration-700 ease-out delay-200"
      >
        <div className="max-w-3xl mx-auto px-4">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">
                  <span className="bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
                    Personal Information
                  </span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="Rai"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="Mudassar"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="mudassar@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="0300 1234567"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="25"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="Islamabad"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Education Level *</label>
                  <select
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                  >
                    {educationLevels.map((level) => (
                      <option key={level.value} value={level.value} className="bg-[#0B0B0B]">
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={nextStep}
                  className="relative group block w-full"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-lg blur-md opacity-40 group-hover:opacity-70 transition" />
                  <span className="relative block w-full bg-linear-to-r from-sky-500 to-purple-600 text-white py-3 rounded-lg font-bold text-lg group-hover:scale-[1.02] transition-transform">
                    Next Step →
                  </span>
                </button>
              </div>
            )}

            {/* Step 2: Course Selection */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">
                  <span className="bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
                    Course Selection
                  </span>
                </h2>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Select Course *</label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                  >
                    {courses.map((course) => (
                      <option key={course.value} value={course.value} className="bg-[#0B0B0B]">
                        {course.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Current Experience Level *</label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                  >
                    {experienceLevels.map((level) => (
                      <option key={level.value} value={level.value} className="bg-[#0B0B0B]">
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Why do you want to learn this course? *</label>
                  <textarea
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us why you want to learn this skill..."
                  />
                </div>

                {formData.course && (
                  <div className="bg-white/5 border border-gray-800 rounded-xl p-4">
                    <p className="text-gray-300">
                      You selected: <span className="text-sky-400 font-bold">{courses.find((c) => c.value === formData.course)?.label}</span>
                    </p>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-white/5 border border-gray-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="relative group flex-1"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-lg blur-md opacity-40 group-hover:opacity-70 transition" />
                    <span className="relative block w-full bg-linear-to-r from-sky-500 to-purple-600 text-white py-3 rounded-lg font-bold group-hover:scale-[1.02] transition-transform">
                      Next Step →
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">
                  <span className="bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
                    Confirm Your Enrollment
                  </span>
                </h2>

                <div className="bg-white/5 backdrop-blur-sm border border-gray-800 rounded-xl p-6 space-y-3">
                  <h3 className="text-lg font-bold text-white mb-4">Review Your Details</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-400">Name:</span>
                      <p className="text-white font-medium">{formData.firstName} {formData.lastName}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Email:</span>
                      <p className="text-white font-medium">{formData.email}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Phone:</span>
                      <p className="text-white font-medium">{formData.phone}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">City:</span>
                      <p className="text-white font-medium">{formData.city}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Education:</span>
                      <p className="text-white font-medium">{educationLevels.find((e) => e.value === formData.education)?.label}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Course:</span>
                      <p className="text-sky-400 font-bold">{courses.find((c) => c.value === formData.course)?.label}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    id="terms"
                    className="mt-1 w-4 h-4 accent-sky-500 rounded focus:ring-sky-500"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-300">
                    I agree to the terms and conditions. I understand that this is a free course and I will receive course materials via email and WhatsApp.
                  </label>
                </div>

                <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-4">
                  <p className="text-yellow-300 text-sm">
                    📌 <strong>100% Free Guarantee:</strong> No credit card required. No hidden charges. You will receive immediate access to course materials after enrollment.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-white/5 border border-gray-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition"
                  >
                    ← Previous
                  </button>
                  <button
                    type="submit"
                    className="relative group flex-1"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-lg blur-md opacity-40 group-hover:opacity-70 transition" />
                    <span className="relative block w-full bg-linear-to-r from-sky-500 to-purple-600 text-white py-3 rounded-lg font-bold group-hover:scale-[1.02] transition-transform">
                      Complete Enrollment 🎉
                    </span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        ref={benefitsRef}
        className="py-12 border-t border-gray-800 opacity-0 translate-y-8 transition-all duration-700 ease-out delay-300"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white">What You Get After Enrollment</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { img: "/life time.jpeg", title: "Lifetime Access", desc: "Access course materials forever" },
              { img: "/certificate.jpeg", title: "Free Certificate", desc: "Upon course completion" },
              { img: "/watsapp.jpeg", title: "WhatsApp Support", desc: "Get help from instructors" },
              { img: "/coumunty.jpeg", title: "Community", desc: "Join student community" },
            ].map((benefit) => (
              <div
                key={benefit.title}
                className="group bg-white/5 backdrop-blur-sm border border-gray-800 rounded-xl p-6 text-center transition-all duration-300 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10 hover:-translate-y-1"
              >
                <img
                  src={benefit.img}
                  alt={benefit.title}
                  className="w-16 h-16 mx-auto mb-3 object-contain group-hover:scale-110 transition-transform"
                />
                <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
                <p className="text-sm text-gray-400">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animation style */}
      <style jsx>{`
        .animate-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </main>
  );
}