
"use client"

import { motion } from "framer-motion"
import {
  ArrowRight,
  Building2,
  GraduationCap,
  MapPin,
  Network,
  Sparkles,
  Users,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

type College = {
  id: number
  name: string
  location: string
  students: string
  logo: string
  featured?: boolean
}

const colleges: College[] = [
    {
    id: 5,
    name: "Government Polytechnic, Ranchi",
    location: "Ranchi, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/gp-ranchi.png",
  },
  {
    id: 2,
    name: "Government Polytechnic, Jagannathpur",
    location: "West Singhbhum, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/gp-jagannathpur.png",
  },
  {
    id: 3,
    name: "Chandil Polytechnic, Chandil",
    location: "Chandil, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/chandil-polytechnic.png",
  },
  {
    id: 4,
    name: "Government Polytechnic, Kharsawan",
    location: "Kharsawan, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/gp-kharsawan.png",
  },

    {
    id: 1,
    name: "Netaji Subhash University",
    location: "Jamshedpur, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/nsu.png",
  },

  {
    id: 6,
    name: "Khandoli Institute of Technology, Giridih",
    location: "Giridih, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/khandoli-institute.png",
  },
  {
    id: 7,
    name: "Gola Polytechnic, Gola",
    location: "Gola, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/gola-polytechnic.png",
  },
  {
    id: 8,
    name: "Garhwa Polytechnic College",
    location: "Garhwa, Jharkhand",
    students: "Students Enrolled",
    logo: "/colleges/garhwa-polytechnic.png",
  },
]

export function Colleges() {
  return (
    <section
      id="college-network"
      className="relative overflow-hidden bg-gradient-to-br from-background via-background to-cyan-light/20 py-20 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-cyan/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

        <div className="absolute inset-0 opacity-[0.025]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(#0B1D3A 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2">
            <Network className="h-4 w-4 text-gold-dark" />
            <span className="text-sm font-semibold text-navy">
              Our Growing Community
            </span>
          </div>

          <h2 className="mb-5 font-display text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
            Students From{" "}
            <span className="bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent">
              Different Colleges
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Learning has no boundaries. Students from different colleges and
            academic backgrounds join DTechAcademy to enhance their practical
            knowledge, develop technical skills and prepare for their careers.
          </p>
        </motion.div>

        {/* Network Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 overflow-hidden rounded-2xl border border-gold/20 bg-card/80 shadow-lg backdrop-blur-sm"
        >
          <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold/15">
                <GraduationCap className="h-7 w-7 text-gold-dark" />
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
                  One Platform, Multiple Campuses
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Bringing learners together through technology and practical
                  education.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-primary-foreground">
              <Users className="h-5 w-5 text-gold" />
              <span className="text-sm font-semibold">
                A Growing Student Network
              </span>
            </div>
          </div>
        </motion.div>

        {/* College Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {colleges.map((college, index) => (
            <motion.div
              key={college.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -7 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:border-gold/50 hover:shadow-xl"
            >
              {/* Top Accent */}
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-gold to-cyan" />

              {college.featured && (
                <div className="absolute right-3 top-4 flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1">
                  <Sparkles className="h-3 w-3 text-gold-dark" />
                  <span className="text-[10px] font-semibold text-navy">
                    Featured
                  </span>
                </div>
              )}

              {/* College Logo */}
              <div className="mx-auto mb-5 mt-4 flex h-24 w-24 items-center justify-center rounded-2xl border border-gold/20 bg-white p-3 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={college.logo}
                  alt={`${college.name} logo`}
                  width={100}
                  height={100}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* College Name */}
              <h3 className="mb-3 min-h-[48px] font-display text-lg font-bold leading-snug text-navy transition-colors group-hover:text-gold-dark">
                {college.name}
              </h3>

              {/* Location */}
              <div className="mb-5 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-cyan" />
                <span>{college.location}</span>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-center gap-2 border-t border-border pt-4 text-sm font-medium text-muted-foreground">
                <Building2 className="h-4 w-4 text-gold-dark" />
                <span>{college.students}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="mb-5 text-muted-foreground">
            Are you a student from another college? Start learning with us!
          </p>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 font-semibold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:bg-navy-light hover:shadow-xl"
          >
            Join Our Learning Community
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Colleges
