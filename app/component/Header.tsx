"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Zap, Star } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [coursesDropdown, setCoursesDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/courses", hasDropdown: true },
    { name: "Our Team", href: "/team" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const courseCategories = [
    {
      name: "Web Development",
      href: "/courses/web-development",
      icon: "🌐",
    },
    {
      name: "Flutter App",
      href: "/courses/flutter-app",
      icon: "📱",
    },
    {
      name: "AI Intelligence",
      href: "/courses/artificial-intelligence",
      icon: "🤖",
    },
    {
      name: "Graphic Design",
      href: "/courses/graphic-design",
      icon: "🎨",
    },
    {
      name: "Digital Marketing",
      href: "/courses/digital-marketing",
      icon: "📊",
    },
    {
      name: "WordPress",
      href: "/courses/wordpress",
      icon: "🔧",
    },
  ];

  const isActive = (path: string) => pathname === path;

  const linkUnderline =
    "relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-sky-400 after:to-purple-500 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="sticky top-0 z-50">
      <nav
        className={`bg-[#0B0B0B] transition-shadow duration-300 ${
          scrolled ? "shadow-2xl shadow-purple-500/10" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center group">
              <div className="relative inline-flex items-center justify-center py-1">
                <div className="absolute inset-0 bg-gradient-to-r from-sky-400/30 via-cyan-400/30 to-purple-400/30 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-500 scale-110 group-hover:scale-125 opacity-70 group-hover:opacity-100" />

                <div className="absolute inset-0 overflow-hidden rounded-xl">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                </div>

                <img
                  src="/Logo.png"
                  alt="FICER Academy"
                  className="relative z-10 h-10 md:h-12 w-auto max-w-[180px] object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_6px_rgba(14,165,233,0.4)]"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <div key={link.name} className="relative">
                  {link.hasDropdown ? (
                    <div className="relative">
                      <button
                        onClick={() =>
                          setCoursesDropdown(!coursesDropdown)
                        }
                        className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-200 ${linkUnderline} ${
                          isActive("/courses")
                            ? "text-sky-400 bg-sky-400/10 after:w-full"
                            : "text-gray-300 hover:text-sky-400 hover:bg-white/5"
                        }`}
                      >
                        {link.name}

                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            coursesDropdown ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {coursesDropdown && (
                        <div className="absolute top-full left-0 mt-2 w-72 z-50 bg-[#0B0B0B] rounded-2xl shadow-2xl border border-gray-800 py-3 animate-fadeIn overflow-hidden backdrop-blur-xl">
                          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

                          <div className="px-4 py-1.5 border-b border-gray-800">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                              📚 6 Free Courses
                            </p>
                          </div>

                          <div className="py-1">
                            {courseCategories.map((course) => (
                              <Link
                                key={course.name}
                                href={course.href}
                                className="flex items-center gap-3 px-5 py-3 text-gray-300 hover:bg-gradient-to-r hover:from-sky-400/5 hover:to-purple-500/5 hover:text-sky-400 transition-all duration-200 text-sm group"
                                onClick={() =>
                                  setCoursesDropdown(false)
                                }
                              >
                                <span className="text-xl group-hover:scale-110 transition-transform duration-200">
                                  {course.icon}
                                </span>

                                <span className="font-medium">
                                  {course.name}
                                </span>
                              </Link>
                            ))}
                          </div>

                          <div className="border-t border-gray-800 px-3 pt-3 pb-1">
                            <Link
                              href="/courses"
                              className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-sky-500 to-purple-600 text-white px-4 py-3 rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                              onClick={() =>
                                setCoursesDropdown(false)
                              }
                            >
                              View All Courses

                              <ChevronDown
                                size={16}
                                className="rotate-[-90deg]"
                              />
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-200 ${linkUnderline} ${
                        isActive(link.href)
                          ? "text-sky-400 bg-sky-400/10 after:w-full"
                          : "text-gray-300 hover:text-sky-400 hover:bg-white/5"
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Enroll Button */}
            <div className="hidden md:flex items-center">
              <Link href="/enroll" className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300" />

                <span className="relative flex items-center gap-2 bg-gradient-to-r from-sky-500 via-cyan-500 to-purple-600 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105">
                  <Zap
                    size={16}
                    className="text-yellow-300 drop-shadow-[0_0_4px_rgba(253,224,71,0.5)]"
                  />

                  Enroll Free

                  <Star
                    size={14}
                    className="text-yellow-300 drop-shadow-[0_0_4px_rgba(253,224,71,0.5)]"
                  />
                </span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 rounded-xl hover:bg-white/5 transition text-gray-300"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden py-4 border-t border-gray-800 animate-slideDown">
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    {link.hasDropdown ? (
                      <>
                        <button
                          onClick={() =>
                            setCoursesDropdown(!coursesDropdown)
                          }
                          className={`flex items-center justify-between w-full px-4 py-3 text-left text-gray-300 hover:bg-white/5 rounded-xl font-medium text-sm ${linkUnderline}`}
                        >
                          {link.name}

                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              coursesDropdown ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {coursesDropdown && (
                          <div className="ml-6 space-y-1 border-l-2 border-sky-500/50 pl-4">
                            {courseCategories.map((course) => (
                              <Link
                                key={course.name}
                                href={course.href}
                                className="flex items-center gap-2 px-4 py-2.5 text-gray-400 hover:text-sky-400 transition text-sm rounded-lg"
                                onClick={() => {
                                  setCoursesDropdown(false);
                                  setIsOpen(false);
                                }}
                              >
                                <span>{course.icon}</span>
                                {course.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        className={`block px-4 py-3 rounded-xl font-medium text-sm transition ${linkUnderline} ${
                          isActive(link.href)
                            ? "text-sky-400 bg-sky-400/10 after:w-full"
                            : "text-gray-300 hover:bg-white/5"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-800">
                <Link
                  href="/enroll"
                  className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-sky-500 to-purple-600 text-white px-6 py-3.5 rounded-full font-bold text-sm hover:shadow-lg transition"
                  onClick={() => setIsOpen(false)}
                >
                  <Zap size={18} className="text-yellow-300" />

                  Enroll Now – 100% Free
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}