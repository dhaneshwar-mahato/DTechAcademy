
"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Code2,
  Database,
  Globe,
  Cpu,
  GraduationCap,
  Laptop,
  Sparkles,
  Terminal,
  CheckCircle2,
  Play,
  Layers3,
  BriefcaseBusiness,
} from "lucide-react"
import Link from "next/link"

const floatingCourses = [
  {
    icon: Code2,
    name: "Web Development",
    detail: "Build digital experiences",
    color: "bg-cyan-400",
  },
  {
    icon: Database,
    name: "Data Analytics",
    detail: "Turn data into insights",
    color: "bg-violet-400",
  },
  {
    icon: Cpu,
    name: "Programming",
    detail: "Think. Code. Create.",
    color: "bg-amber-400",
  },
]

const codeLines = [
  { number: "01", content: 'class DTechStudent:', color: "text-purple-300" },
  { number: "02", content: "    def __init__(self):", color: "text-cyan-300" },
  { number: "03", content: '        self.skills = ["Python"]', color: "text-green-300" },
  { number: "04", content: '        self.goal = "Build the Future"', color: "text-green-300" },
  { number: "05", content: "", color: "text-white" },
  { number: "06", content: "    def learn(self):", color: "text-cyan-300" },
  { number: "07", content: '        return "Keep Growing!"', color: "text-amber-300" },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#F8FAFD]"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-cyan-200/25 blur-[110px]" />
        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-amber-200/30 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#0B1D3A 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 pb-20 pt-32 sm:pt-36 lg:px-8 lg:pb-28 lg:pt-40">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 text-center lg:text-left"
          >
            {/* Admission Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-navy sm:text-sm">
                Admissions Open · 2026–27
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-dark" />
            </motion.div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0B1D3A] sm:text-5xl md:text-6xl lg:text-[4.2rem] xl:text-[4.6rem]">
              Turn Your
              <span className="block">
                Passion Into
              </span>
              <span className="relative mt-1 inline-block bg-gradient-to-r from-[#D69A00] via-[#FFC107] to-[#B77B00] bg-clip-text text-transparent">
                Technology Skills.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0">
              Don't just learn technology. Learn to build with it.
              Explore practical computer courses, programming,
              web development and industry-oriented internships
              with DTechAcademy.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Button
                asChild
                size="lg"
                className="group h-14 rounded-full bg-[#0B1D3A] px-8 text-base font-bold text-white shadow-xl shadow-navy/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#17365F] hover:shadow-2xl"
              >
                <Link href="#courses">
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-2 border-[#0B1D3A]/15 bg-white/70 px-8 text-base font-bold text-[#0B1D3A] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold/10"
              >
                <Link href="#contact">
                  <GraduationCap className="mr-2 h-5 w-5 text-gold-dark" />
                  Join DTechAcademy
                </Link>
              </Button>
            </div>

            {/* Trust Points */}
            <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
              {[
                "Hands-on Training",
                "Real-World Projects",
                "Career-Focused Learning",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-600 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  {item}
                </div>
              ))}
            </div>

            {/* Credibility Strip */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-slate-200 pt-7 lg:justify-start">
              <div>
                <div className="font-display text-3xl font-extrabold text-[#0B1D3A]">
                  100<span className="text-gold-dark">+</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Students Trained*
                </p>
              </div>

              <div className="h-12 w-px bg-slate-200" />

              <div>
                <div className="font-display text-xl font-extrabold text-[#0B1D3A]">
                  Practical
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Learning Approach
                </p>
              </div>

              <div className="h-12 w-px bg-slate-200" />

              <div>
                <div className="font-display text-xl font-extrabold text-[#0B1D3A]">
                  Multiple
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Learning Programmes
                </p>
              </div>
            </div>

            <p className="mt-3 text-[10px] text-slate-400">
              *Students trained through internship programmes.
            </p>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 45, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[570px] lg:ml-auto"
          >
            {/* Main Workspace */}
            <div className="relative rounded-[2rem] bg-[#0B1D3A] p-3 shadow-2xl shadow-[#0B1D3A]/25 sm:p-5">

              {/* Decorative Orbs */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />

              {/* Workspace Header */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-3 pb-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-[#0B1D3A]">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">DTech Workspace</p>
                    <p className="text-[10px] text-white/50 sm:text-xs">
                      Learn. Practice. Build.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  <span className="text-[10px] font-semibold text-green-300">
                    Ready to Learn
                  </span>
                </div>
              </div>

              {/* Code Editor */}
              <div className="relative z-10 mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#111E35]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                    <span className="ml-3 font-mono text-[11px] text-white/50">
                      student.py
                    </span>
                  </div>
                  <Terminal className="h-4 w-4 text-white/40" />
                </div>

                <div className="space-y-3 px-3 py-6 font-mono text-[11px] sm:px-6 sm:py-8 sm:text-sm">
                  {codeLines.map((line) => (
                    <div key={line.number} className="flex gap-5">
                      <span className="w-5 select-none text-right text-white/20">
                        {line.number}
                      </span>
                      <span className={line.color}>
                        {line.content || "\u00A0"}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="text-[10px] text-white/40">
                    Python · Student Project
                  </span>
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-green-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Successfully Built
                  </div>
                </div>
              </div>

              {/* Course Tags */}
              <div className="relative z-10 mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { icon: Code2, label: "Coding" },
                  { icon: Globe, label: "Web Dev" },
                  { icon: Database, label: "Data" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-3 text-center transition-colors hover:bg-white/10 sm:p-4"
                  >
                    <item.icon className="h-5 w-5 text-gold" />
                    <span className="text-[10px] font-semibold text-white/80 sm:text-xs">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Workspace Footer */}
              <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold" />
                  <span className="text-xs font-semibold text-white/80">
                    Your Ideas. Your Skills. Your Future.
                  </span>
                </div>
                <Layers3 className="h-5 w-5 text-white/40" />
              </div>
            </div>

            {/* Floating Course Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-[22%] hidden w-52 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block lg:-left-16"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50">
                  <Globe className="h-5 w-5 text-cyan-700" />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy">Web Development</p>
                  <p className="text-[10px] text-slate-400">Build websites</p>
                </div>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-3/4 rounded-full bg-cyan-500" />
              </div>
              <p className="mt-2 text-[10px] font-medium text-slate-400">
                Learn by building projects
              </p>
            </motion.div>

            {/* Floating Internship Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-2 hidden w-52 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl sm:block lg:-right-12"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50">
                  <BriefcaseBusiness className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy">
                    Internship Programmes
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Learn through projects
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Small Floating Icon */}
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -right-2 -top-8 hidden h-14 w-14 items-center justify-center rounded-2xl border border-gold/20 bg-gold shadow-lg sm:flex"
            >
              <GraduationCap className="h-7 w-7 text-navy" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Transition */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-white/70 to-transparent" />
    </section>
  )
}

export default Hero
 