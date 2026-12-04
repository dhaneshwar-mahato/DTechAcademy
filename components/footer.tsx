
"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import Link from "next/link"
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Globe,
} from "lucide-react"

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Courses", href: "#courses" },
  { name: "About Us", href: "#about" },
  { name: "Founder", href: "#founder" },
  { name: "Contact", href: "#contact" },
]

const courses = [
  "ADCA",
  "DCA",
  "Tally Prime",
  "Python Programming",
  "C & C++ Programming",
  "Web Development",
  "Full Stack Development",
  "Data Analytics",
  "Graphic Designing",
  "AutoCAD",
]

const socialLinks = [
  {
    icon: Facebook,
    href: "https://www.facebook.com/profile.php?id=61563834086752",
    label: "Facebook",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/dtechacademy_/",
    label: "Instagram",
  },
  {
    icon: Twitter,
    href: "https://x.com/Dhaneshwar222",
    label: "Twitter",
  },
  {
    icon: Youtube,
    href: "https://www.youtube.com/@idhaneshwarmahato",
    label: "YouTube",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/dtechacademy/",
    label: "LinkedIn",
  },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-[#0B1D3A] text-white">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Link href="#home" className="mb-4 inline-flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Image
                  src="/icon.png"
                  alt="DTechAcademy Logo"
                  width={30}
                  height={30}
                  className="object-contain"
                />
              </div>

              <div>
                <h3 className="text-xl font-extrabold">
                  DTech<span className="text-[#FFC107]">Academy</span>
                </h3>
                <p className="text-[10px] tracking-[2px] text-white/50">
                  LEARN • PRACTICE • GROW
                </p>
              </div>
            </Link>

            <p className="mb-5 max-w-xs text-sm leading-relaxed text-white/65">
              Building practical technology skills and creating opportunities
              for the next generation.
            </p>

            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-all hover:bg-[#FFC107] hover:text-[#0B1D3A]"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <h4 className="mb-5 font-bold text-white">Quick Links</h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition hover:text-[#FFC107]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <h4 className="mb-5 font-bold text-white">Our Courses</h4>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-3">
              {courses.map((course) => (
                <li key={course}>
                  <Link
                    href="#courses"
                    className="text-sm text-white/65 transition hover:text-[#FFC107]"
                  >
                    {course}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <h4 className="mb-5 font-bold text-white">Get In Touch</h4>

            <ul className="space-y-4 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                <a href="tel:+919065312121" className="hover:text-[#FFC107]">
                  +91 9065312121
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                <a
                  href="mailto:dtechacademyinfo@gmail.com"
                  className="break-all hover:text-[#FFC107]"
                >
                  dtechacademyinfo@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                <a
                  href="https://dtechacademy.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFC107]"
                >
                  dtechacademy.in
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                <span>
                  Sima-Raghunathpur Road, Ramnagar,
                  Seraikela Kharsawan, Jharkhand - 832401
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} DTechAcademy. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-medium text-white/60 transition hover:text-[#FFC107]"
          >
            Back to Top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
