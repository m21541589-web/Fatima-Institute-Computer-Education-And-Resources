"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    course: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Trigger staggered animation shortly after mount
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const courses = [
    "Web Development",
    "Flutter App Development",
    "AI Intelligence",
    "Graphic Design",
    "Digital Marketing",
    "WordPress",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "", course: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      title: "Visit Us",
      img: "/visit us.jpeg",
      details: ["123 Education Street", "Tech Hub, Blue Area", "Islamabad, Pakistan"],
    },
    {
      title: "Call Us",
      img: "/call us.jpeg",
      details: ["+92 300 1234567", "+92 51 1234567"],
    },
    {
      title: "Email Us",
      img: "/email us.jpeg",
      details: ["info@ficeracademy.com", "support@ficeracademy.com"],
    },
    {
      title: "Working Hours",
      img: "/working.jpeg",
      details: ["Monday - Saturday", "9:00 AM - 6:00 PM", "Sunday: Closed"],
    },
  ];

  const teamContacts = [
    { name: "Ch. Naveed", role: "CEO", phone: "+92 300 1111111", email: "ceo@ficeracademy.com", img: "/ceo1.jpg" },
    { name: "Prof. M. Shafeeq", role: "Principal", phone: "+92 300 2222222", email: "principal@ficeracademy.com", img: "/shafiq sab.jpeg" },
    { name: "Manzoor Ahmed", role: "Web Tech Lead", phone: "+92 300 3333333", email: "web@ficeracademy.com", img: "/manzoor sab.jpeg" },
    { name: "Haris Aziz", role: "Digital Marketing Lead", phone: "+92 300 4444444", email: "digital@ficeracademy.com", img: "/haris sab.jpeg" },
  ];

  // Stagger delays for each section
  const delays = {
    hero: 0,
    cards: 200,
    form: 400,
    sidebar: 400,
    faq: 600,
  };

  return (
    <main className="bg-[#0B0B0B] text-white min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section
        className={`relative bg-linear-to-r from-sky-600 to-purple-700 py-12 md:py-20 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.hero}ms`, marginTop: 0, paddingTop: "2rem" }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Have questions? We are here to help you start your learning journey
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section
        className={`py-12 md:py-16 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.cards}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="group bg-white/5 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 text-center transition-all duration-500 hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-2"
              >
                {/* Larger & sharper icon */}
                <img
                  src={info.img}
                  alt={info.title}
                  className="w-24 h-24 mx-auto mb-4 object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
                {info.details.map((detail, index) => (
                  <p key={index} className="text-gray-400 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Sidebar */}
      <section className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div
              className={`bg-white/5 backdrop-blur-md border border-gray-800 rounded-2xl p-6 md:p-8 transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
              style={{ transitionDelay: `${delays.form}ms` }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-400 mb-6">
                Fill out the form below and we will get back to you within 24 hours
              </p>

              {submitted && (
                <div className="bg-green-400/10 border border-green-400/50 text-green-400 px-4 py-3 rounded-lg mb-6 animate-fadeIn">
                  ✅ Thank you for contacting us! We will respond shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="Rai Mudassar"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="mudassar@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                      placeholder="+92 300 1234567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Interested Course</label>
                    <select
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-white/5 border border-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                    >
                      <option value="" className="bg-[#0B0B0B]">Select a course</option>
                      {courses.map((course) => (
                        <option key={course} value={course} className="bg-[#0B0B0B]">{course}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2.5 bg-white/5 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us more about your query..."
                  />
                </div>

                <button
                  type="submit"
                  className="relative group block w-full"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 rounded-lg blur-md opacity-40 group-hover:opacity-70 transition" />
                  <span className="relative block w-full bg-linear-to-r from-sky-500 to-purple-600 text-white py-3 rounded-lg font-bold text-lg group-hover:scale-[1.02] transition-transform">
                    Send Message
                  </span>
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div
              className={`space-y-6 transition-all duration-1000 ease-out ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: `${delays.sidebar}ms` }}
            >
              {/* Real Google Map */}
              <div className="relative h-64 md:h-72 rounded-2xl overflow-hidden border border-gray-800 group hover:shadow-xl transition-all duration-500">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.284764485678!2d73.0600000152105!3d33.71000000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd5b1b1b1b1%3A0x1a1a1a1a1a1a1a1a!2sBlue%20Area%2C%20Islamabad!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Team Contacts */}
              <div className="bg-white/5 backdrop-blur-md border border-gray-800 rounded-2xl p-6 hover:border-sky-500/50 transition-all duration-500">
                <h3 className="text-xl font-bold text-white mb-4">Direct Contact with Team</h3>
                <div className="space-y-4">
                  {teamContacts.map((contact) => (
                    <div
                      key={contact.name}
                      className="flex items-center justify-between border-b border-gray-800 pb-3 last:border-0 last:pb-0 hover:bg-white/5 p-2 rounded-lg transition-all"
                    >
                      <div className="flex items-center gap-3">
                        {/* Team member photo */}
                        <img
                          src={contact.img}
                          alt={contact.name}
                          className="w-10 h-10 rounded-full object-cover border border-gray-800"
                        />
                        <div>
                          <h4 className="font-semibold text-white text-sm">{contact.name}</h4>
                          <p className="text-sky-400 text-xs">{contact.role}</p>
                        </div>
                      </div>
                      <div className="text-right text-xs text-gray-400">
                        <p className="hover:text-sky-400 transition">{contact.phone}</p>
                        <p className="hover:text-sky-400 transition">{contact.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white/5 backdrop-blur-md border border-gray-800 rounded-2xl p-6 hover:border-sky-500/50 transition-all duration-500">
                <h3 className="text-xl font-bold text-white mb-4">Connect With Us</h3>
                <div className="flex gap-3">
                  {[
                    { label: "FB", href: "#", color: "hover:bg-blue-600" },
                    { label: "IN", href: "#", color: "hover:bg-pink-600" },
                    { label: "𝕏", href: "#", color: "hover:bg-sky-600" },
                    { label: "▶", href: "#", color: "hover:bg-red-600" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className={`w-10 h-10 bg-white/10 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-transparent transition-all duration-300 hover:scale-110 hover:rotate-6 ${social.color}`}
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section
        className={`py-12 border-t border-gray-800 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{ transitionDelay: `${delays.faq}ms` }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "Are courses really free?", href: "/courses" },
              { label: "How to enroll?", href: "/courses" },
              { label: "Do I get a certificate?", href: "/courses" },
            ].map((faq) => (
              <Link
                key={faq.label}
                href={faq.href}
                className="text-sky-400 hover:text-sky-300 underline underline-offset-2 transition-all duration-300 hover:scale-105"
              >
                {faq.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}