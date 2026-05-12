"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] border-t border-gray-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: About + Logo */}
          <div>
            <div className="flex items-center gap-3 mb-4 group">
              <div className="relative w-12 h-12">
                <img
                  src="/Logo.png"
                  alt="FICER Academy"
                  className="w-full h-full object-contain drop-shadow-[0_0_6px_rgba(14,165,233,0.4)] group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-white">
                  FICER <span className="bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">Academy</span>
                </h2>
                <p className="text-xs text-gray-400">Free IT Education</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students with 100% free, industry-relevant skills. Learn from expert instructors and kickstart your career in tech.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-linear-to-r from-sky-400 to-purple-500"></span>
            </h3>
            <ul className="space-y-2.5">
              {[
                { name: "Home", href: "/" },
                { name: "Courses", href: "/courses" },
                { name: "Our Team", href: "/team" },
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-sky-400 transition-colors duration-200 text-sm relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-sky-400 hover:after:w-full after:transition-all after:duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Courses */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 relative inline-block">
              Our Courses
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-linear-to-r from-sky-400 to-purple-500"></span>
            </h3>
            <ul className="space-y-2.5">
              {[
                { name: "Web Development", href: "/courses/web-development" },
                { name: "Flutter App", href: "/courses/flutter-app" },
                { name: "AI Intelligence", href: "/courses/artificial-intelligence" },
                { name: "Graphic Design", href: "/courses/graphic-design" },
                { name: "Digital Marketing", href: "/courses/digital-marketing" },
                { name: "WordPress", href: "/courses/wordpress" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-sky-400 transition-colors duration-200 text-sm relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-sky-400 hover:after:w-full after:transition-all after:duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 relative inline-block">
              Contact Us
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-linear-to-r from-sky-400 to-purple-500"></span>
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-sky-400 mt-0.5">📍</span>
                <span>Islamabad, Pakistan</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 mt-0.5">📞</span>
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 mt-0.5">✉️</span>
                <span>info@ficeracademy.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Leadership Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-gray-400">
            {[
              { label: "CEO", name: "Ch. Naveed" },
              { label: "Principal", name: "Prof. M. Shafeeq" },
              { label: "Web Tech", name: "Manzoor Ahmed" },
              { label: "Digital", name: "Hariz Aziz" },
            ].map(({ label, name }) => (
              <span key={label} className="hover:text-sky-400 transition-colors duration-200">
                <strong className="text-sky-400 mr-1">{label}:</strong>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar with Glow */}
      <div className="relative bg-linear-to-r from-sky-500 to-purple-600 text-white py-4 overflow-hidden">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-linear-to-r from-sky-500/30 to-purple-600/30 blur-xl opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 text-center flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm font-medium">
            © {currentYear} FICER Academy. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm">
            <Link href="/privacy" className="hover:text-yellow-300 transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-yellow-300 transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}