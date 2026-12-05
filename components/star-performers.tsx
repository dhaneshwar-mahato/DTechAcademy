
"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
  Quote,
  Sparkles,
  Star,
  Trophy,
  MapPin,
} from "lucide-react"

type Performer = {
  id: number
  name: string
  college: string
  branch: string
  course: string
  achievement: string
  batch: string
  photo: string
  feedback: string
  featured?: boolean
}

const filters = [
  "All",
  "Full Stack Development",
  "Data Analytics",
  "AutoCAD",
  "Web Development",
  "Python Programming",
  "Graphic Designing",
]

const performers: Performer[] = [
  {
    id: 1,
    name: "Suraj Kumar Vihswakarma",
    college: "Chandil Polytechnic, Chandil",
    branch: "Computer Science Engineering",
    course: "Full Stack Development",
    achievement: "Top Performer",
    batch: "Summer Internship 2026",
    photo: "/performers/student-01.jpg",
    feedback:
      "My experience at DTechAcademy was very good. The trainers are supportive and explain concepts in a simple and practical way. I gained valuable knowledge and improved my technical skills through hands-on learning. Thank you, DTechAcademy, for providing such a great learning opportunity.",
    featured: true,
  },
  {
    id: 2,
    name: "Rohit Bhakat",
    college: "Government Polytechnic, Ranchi",
    branch: "Computer Science Engineering",
    course: "Data Analytics",
    achievement: "Excellence Award",
    batch: "Summer Internship 2026",
    photo: "/performers/student-02.jpg",
    feedback:
      "I had a great learning experience. Daily classes, individual attention to every student, supportive teachers, and separate doubt-clearing sessions made the course very effective and enjoyable.",
  },
  {
    id: 3,
    name: "Hare Krishna Bhakat",
    college: "Government Polytechnic, Ranchi",
    branch: "Electrical Engineering",
    course: "AutoCAD",
    achievement: "Outstanding Performance",
    batch: "Summer Internship 2026",
    photo: "/performers/student-03.png",
    feedback:
      "The course was taught to us by a professional and well qualified teacher.. Course was comprehensive and complete and related to our JUT syllabus.. We learned about industry standards and best practices.. The academy also helped me to prepare myself for upcoming campus to company transition.",
  },
  {
    id: 4,
    name: "Mukesh Kumar",
    college: "Chandil Polytechnic, Chandil",
    branch: "Computer Science Engineering",
    course: "Web Development",
    achievement: "Top Performer",
    batch: "Summer Internship 2026",
    photo: "/performers/student-04.jpg",
    feedback:
      "DTechAcademy is a great place to learn and enhance your skills. The teaching methods are effective, the environment is supportive, and the overall learning experience is very good. I'm happy to be a part of DTechAcademy!",
  },
  {
    id: 5,
    name: "Manorama Tirkey",
    college: "Chandil Polytechnic, Chandil",
    branch: "Civil Engineering",
    course: "AutoCAD",
    achievement: "Top Performer",
    batch: "Summer Internship 2026",
    photo: "/performers/student-05.jpg",
    feedback:
      "I had a great experience during my AutoCAD iternship. I learned how to create accurate 2D drawings. My mentors are very helpful.",
  },
  // {
  //   id: 6,
  //   name: "Student Name 06",
  //   college: "College Name",
  //   branch: "Graphic Design",
  //   course: "Graphic Designing",
  //   achievement: "Creative Excellence",
  //   batch: "Summer Internship 2026",
  //   photo: "/performers/student-06.jpg",
  //   feedback:
  //     "DTechAcademy helped me explore my creativity and develop my graphic designing skills.",
  // },
]

export function StarPerformers() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [failedImages, setFailedImages] = useState<number[]>([])

  const filteredPerformers = useMemo(
    () =>
      activeFilter === "All"
        ? performers
        : performers.filter((student) => student.course === activeFilter),
    [activeFilter]
  )

  return (
    <section
      id="star-performers"
      className="relative overflow-hidden bg-[#F7F9FC] py-20 lg:py-28"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-cyan/10 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-gold/10 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:radial-gradient(#0B1D3A_1px,transparent_1px)] [background-size:26px_26px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-gold-dark" />
            <span className="text-sm font-bold tracking-wide text-navy">
              Our Learners, Our Pride
            </span>
          </div>

          <h2 className="font-display text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-5xl">
            Success Stories That
            <span className="mt-2 block bg-gradient-to-r from-gold-dark via-gold to-cyan bg-clip-text text-transparent">
              Inspire Excellence.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Meet the talented learners who are turning their ambitions into
            skills, projects and achievements through DTechAcademy.
          </p>
        </motion.div>

        {/* Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-12 overflow-hidden rounded-3xl bg-[#0B1D3A] p-6 text-white shadow-xl sm:p-8"
        >
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />

          <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gold/15">
              <Trophy className="h-8 w-8 text-gold" />
            </div>

            <div className="flex-1">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Celebrating Student Excellence
              </p>
              <h3 className="font-display text-xl font-bold sm:text-2xl">
                Every Learner Has a Story Worth Celebrating.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Recognizing dedication, creativity and the commitment to
                continuous learning.
              </p>
            </div>

            <div className="hidden shrink-0 sm:block">
              <Award className="h-16 w-16 text-gold/30" />
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mb-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-navy">
                Explore Our Achievers
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Discover learners across different domains.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-navy/5 px-3 py-1.5 text-xs font-semibold text-navy">
              {filteredPerformers.length} Students
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? "border-navy bg-navy text-white shadow-md"
                    : "border-border bg-white text-muted-foreground hover:border-gold hover:text-navy"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Student Cards */}
        <motion.div
          layout
          className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPerformers.map((student, index) => (
              <motion.article
                layout
                key={student.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-3xl border bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl ${
                  student.featured
                    ? "border-gold/50"
                    : "border-slate-200 hover:border-gold/40"
                }`}
              >
                {/* Featured label */}
                {student.featured && (
                  <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-navy shadow-lg">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    Featured Student
                  </div>
                )}

                {/* Portrait */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-navy/10 via-cyan/10 to-gold/20">
                  {!failedImages.includes(student.id) ? (
                    <Image
                      src={student.photo}
                      alt={`Portrait of ${student.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      onError={() =>
                        setFailedImages((previous) =>
                          previous.includes(student.id)
                            ? previous
                            : [...previous, student.id]
                        )
                      }
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-navy/60">
                      <GraduationCap className="h-16 w-16" />
                      <span className="text-xs font-semibold">
                        Student Photo
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/70 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gold">
                        {student.batch} Batch
                      </p>
                      <h3 className="truncate font-display text-xl font-bold text-white sm:text-2xl">
                        {student.name}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur-md sm:text-xs">
                      {student.achievement}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6">

                  {/* College */}
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan/10">
                      <GraduationCap className="h-4 w-4 text-cyan" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Institution
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-navy">
                        {student.college}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {student.branch}
                      </p>
                    </div>
                  </div>

                  {/* Course */}
                  <div className="mb-5 rounded-2xl bg-[#F3F6FA] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      <BookOpen className="h-3.5 w-3.5 text-gold-dark" />
                      Course Completed
                    </div>
                    <p className="mt-2 font-display text-base font-bold text-navy">
                      {student.course}
                    </p>
                  </div>

                  {/* Feedback */}
                  <div className="relative rounded-2xl border border-gold/20 bg-gold/5 p-4">
                    <Quote className="absolute right-3 top-3 h-7 w-7 text-gold/30" />
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gold-dark">
                      Student Feedback
                    </p>
                    <p className="relative z-10 text-sm leading-relaxed text-slate-600">
                      &ldquo;{student.feedback}&rdquo;
                    </p>
                  </div>

                  {/* Achievement Footer */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15">
                        <Award className="h-5 w-5 text-gold-dark" />
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground">
                          Recognition
                        </p>
                        <p className="text-xs font-bold text-navy">
                          {student.achievement}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg bg-cyan/10 px-3 py-2 text-xs font-bold text-navy">
                      {student.batch}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredPerformers.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
            <GraduationCap className="mx-auto mb-3 h-10 w-10 text-slate-400" />
            <h3 className="font-bold text-navy">No students found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              No performers are listed under this course yet.
            </p>
          </div>
        )}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold text-gold-dark">
            YOUR JOURNEY COULD BE NEXT
          </p>
          <h3 className="mx-auto mb-4 max-w-2xl font-display text-2xl font-bold text-navy sm:text-3xl">
            Learn New Skills. Build Projects. Create Your Success Story.
          </h3>
          <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Take the next step towards your goals with practical,
            skill-focused learning at DTechAcademy.
          </p>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-navy px-7 py-4 text-sm font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-gold hover:text-navy"
          >
            Start Your Learning Journey
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default StarPerformers
