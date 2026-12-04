
"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import {
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  IndianRupee,
  Laptop,
  Monitor,
  Palette,
  Rocket,
  Target,
  Users,
  ChartNoAxesCombined,
  Building2,
  CheckCircle2,
  Sparkles,
} from "lucide-react"

const features = [
  {
    icon: BookOpen,
    number: "01",
    title: "Learn by Doing",
    description:
      "Go beyond textbooks with practical sessions, hands-on assignments and real-world exercises.",
  },
  {
    icon: Rocket,
    number: "02",
    title: "Build Real Projects",
    description:
      "Turn your knowledge into practical projects and develop a portfolio that demonstrates your abilities.",
  },
  {
    icon: IndianRupee,
    number: "03",
    title: "Affordable Learning",
    description:
      "Access career-oriented technical education at student-friendly prices.",
  },
  {
    icon: Users,
    number: "04",
    title: "Personal Guidance",
    description:
      "Get structured learning support, doubt-solving and guidance throughout your journey.",
  },
  {
    icon: GraduationCap,
    number: "05",
    title: "Career Preparation",
    description:
      "Develop technical confidence, communication skills and professional readiness.",
  },
  {
    icon: Award,
    number: "06",
    title: "Course Certification",
    description:
      "Receive course completion certificates as applicable to your chosen programme.",
  },
]

const stats = [
  {
    value: "100+",
    label: "Students Trained",
    detail: "Through internship programmes",
    icon: Users,
  },
  {
    value: "Multiple",
    label: "Learning Programmes",
    detail: "Courses and internships",
    icon: BookOpen,
  },
  {
    value: "Project",
    label: "Based Learning",
    detail: "Practical development experience",
    icon: Code2,
  },
  {
    value: "Jharkhand",
    label: "Our Presence",
    detail: "Ramnagar, Seraikela-Kharsawan",
    icon: Building2,
  },
]

const learningAreas = [
  { icon: Monitor, title: "Computer Applications", subtitle: "DCA / ADCA" },
  { icon: Code2, title: "Web Development", subtitle: "Frontend & Full Stack" },
  { icon: Laptop, title: "Programming", subtitle: "Python & more" },
  { icon: ChartNoAxesCombined, title: "Data Analytics", subtitle: "Data-driven skills" },
  { icon: Palette, title: "Graphic Design", subtitle: "Creative technologies" },
  { icon: BriefcaseBusiness, title: "Accounting & CAD", subtitle: "Tally Prime / AutoCAD" },
]

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
}

export function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7F9FC] py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-200/20 blur-[100px]" />
        <div className="absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-amber-200/20 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "radial-gradient(#0B1D3A 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8">

        {/* INTRO SECTION */}
        <div className="mb-20 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Badge className="mb-6 gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-navy hover:bg-gold/10">
              <Sparkles className="h-4 w-4 text-gold-dark" />
              WHY DTECHACADEMY
            </Badge>

            <h2 className="max-w-2xl font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Education That
              <br />
              Builds More Than
              <br />
              <span className="relative inline-block text-gold-dark">
                Just Skills.
                <span className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-gold/50" />
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              At DTechAcademy, we believe that learning becomes meaningful
              when knowledge meets practical experience. We help students
              explore technology, build projects and develop skills for
              the opportunities ahead.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {[
                "Practical First",
                "Career Focused",
                "Student Centric",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-semibold text-navy"
                >
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual Highlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1D3A] p-7 shadow-2xl shadow-navy/20 sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-gold/10" />
              <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-10 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                      Our Philosophy
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-white">
                      Learn. Create. Grow.
                    </h3>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                    <GraduationCap className="h-8 w-8 text-gold" />
                  </div>
                </div>

                <div className="space-y-5">
                  {[
                    {
                      icon: BookOpen,
                      title: "Learn the Concepts",
                      desc: "Build a strong foundation",
                    },
                    {
                      icon: Code2,
                      title: "Apply Your Knowledge",
                      desc: "Work on practical projects",
                    },
                    {
                      icon: Target,
                      title: "Prepare for the Future",
                      desc: "Develop career-ready skills",
                    },
                  ].map((step, index) => (
                    <div
                      key={step.title}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15">
                        <step.icon className="h-5 w-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">
                          {step.title}
                        </h4>
                        <p className="mt-1 text-sm text-white/55">
                          {step.desc}
                        </p>
                      </div>
                      <span className="ml-auto text-xs font-bold text-gold/70">
                        0{index + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="text-sm text-white/60">
                    Your journey starts here
                  </span>
                  <Sparkles className="h-5 w-5 text-gold" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 -z-10 h-full w-full rounded-[2rem] border-2 border-gold/40" />
          </motion.div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="mb-24">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
                THE DTECH ADVANTAGE
              </p>
              <h3 className="font-display text-3xl font-bold text-navy sm:text-4xl">
                What Makes Us Different?
              </h3>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500">
              A learning environment designed to connect classroom knowledge
              with practical technology skills.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-gold/50 hover:shadow-xl hover:shadow-navy/5"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1D3A] transition-colors group-hover:bg-gold">
                    <feature.icon className="h-6 w-6 text-gold transition-colors group-hover:text-navy" />
                  </div>
                  <span className="font-display text-3xl font-bold text-slate-100 transition-colors group-hover:text-gold/30">
                    {feature.number}
                  </span>
                </div>

                <h4 className="mb-3 text-xl font-bold text-navy">
                  {feature.title}
                </h4>
                <p className="text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* AT A GLANCE */}
        <div id="at-a-glance" className="scroll-mt-24">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <Badge className="mb-4 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-navy">
              THE BIG PICTURE
            </Badge>
            <h3 className="font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
              DTechAcademy{" "}
              <span className="text-gold-dark">At a Glance</span>
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-slate-500">
              A snapshot of our learning ecosystem and the opportunities
              we bring to aspiring learners.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] bg-[#0B1D3A] p-7 shadow-2xl shadow-navy/15 sm:p-10 lg:p-12"
          >
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[50px] border-white/[0.03]" />
            <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-cyan/10 blur-[100px]" />

            <div className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={reveal}
                  className="text-center lg:px-5"
                >
                  <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10">
                    <stat.icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="font-display text-3xl font-extrabold tracking-tight text-gold sm:text-4xl">
                    {stat.value}
                  </div>
                  <h4 className="mt-3 font-semibold text-white">
                    {stat.label}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-white/50">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* LEARNING AREAS */}
        <div className="mt-24">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">
              EXPLORE YOUR POTENTIAL
            </p>
            <h3 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              Skills That Open Doors.
            </h3>
            <p className="mt-3 max-w-xl text-slate-500">
              Explore the technology and professional learning areas
              available through DTechAcademy.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {learningAreas.map((area, index) => (
              <motion.div
                key={area.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-gold/50 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0B1D3A] transition-all group-hover:bg-gold">
                  <area.icon className="h-6 w-6 text-gold transition-colors group-hover:text-navy" />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-navy">
                    {area.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    {area.subtitle}
                  </p>
                </div>

                <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-dark" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center justify-between gap-5 rounded-2xl border border-gold/25 bg-gradient-to-r from-gold/10 via-white to-cyan-50/70 p-7 text-center sm:flex-row sm:text-left sm:p-9"
        >
          <div>
            <h3 className="text-2xl font-bold text-navy">
              Ready to build your future?
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Start learning practical skills with DTechAcademy.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0B1D3A] px-7 py-3.5 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#142D50]"
          >
            Start Your Journey
            <ArrowUpRight className="h-5 w-5 text-gold" />
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default WhyChooseUs
