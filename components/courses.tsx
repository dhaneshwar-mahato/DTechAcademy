
"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Laptop,
  FileText,
  Code2,
  Globe,
  Database,
  Palette,
  Calculator,
  DraftingCompass,
  CircuitBoard,
  Cpu,
  Terminal,
  Layers3,
  Clock,
  Sparkles,
  BookOpen,
  Star,
} from "lucide-react"
import Link from "next/link"

const courses = [
  {
    name: "ADCA",
    fullName: "Advanced Diploma in Computer Applications",
    category: "Computer Applications",
    duration: "12 Months",
    icon: Laptop,
    color: "from-blue-500 to-indigo-600",
    skills: [
      "MS Office",
      "Advanced Excel",
      "Tally Prime",
      "Computer Fundamentals",
      "Internet & Digital Skills",
      "Basic Programming",
    ],
    popular: true,
  },
  {
    name: "DCA",
    fullName: "Diploma in Computer Applications",
    category: "Computer Applications",
    duration: "6 Months",
    icon: FileText,
    color: "from-emerald-500 to-teal-600",
    skills: [
      "Computer Fundamentals",
      "MS Word",
      "MS Excel",
      "MS PowerPoint",
      "Internet & Email",
      "Typing Skills",
    ],
  },
  {
    name: "Tally Prime",
    fullName: "Computerized Accounting with Tally",
    category: "Accounting",
    duration: "Course Based",
    icon: Calculator,
    color: "from-orange-500 to-amber-600",
    skills: [
      "Accounting Fundamentals",
      "Company Creation",
      "Ledger Management",
      "Inventory Management",
      "GST & Taxation",
      "Financial Reports",
    ],
  },
  {
    name: "Python Programming",
    fullName: "Python Programming & Application Development",
    category: "Programming",
    duration: "Course Based",
    icon: Terminal,
    color: "from-yellow-500 to-orange-500",
    skills: [
      "Python Fundamentals",
      "Data Types & Functions",
      "OOP Concepts",
      "File Handling",
      "Python Libraries",
      "Practical Projects",
    ],
    popular: true,
  },
  {
    name: "C & C++ Programming",
    fullName: "Programming Fundamentals with C and C++",
    category: "Programming",
    duration: "Course Based",
    icon: Code2,
    color: "from-red-500 to-rose-600",
    skills: [
      "C Programming",
      "C++ Programming",
      "Conditional Statements",
      "Loops & Functions",
      "Object-Oriented Programming",
      "Problem Solving",
    ],
  },
  {
    name: "Data Structures & Algorithms",
    fullName: "DSA with Python",
    category: "Programming",
    duration: "2 Months",
    icon: Layers3,
    color: "from-indigo-500 to-violet-600",
    skills: [
      "Arrays & Strings",
      "Searching & Sorting",
      "Stacks & Queues",
      "Linked Lists",
      "Trees & Graphs",
      "Algorithmic Problem Solving",
    ],
    popular: true,
  },
  {
    name: "Web Development",
    fullName: "Frontend Web Development",
    category: "Web Development",
    duration: "Course Based",
    icon: Globe,
    color: "from-cyan-500 to-blue-600",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "Bootstrap",
      "Website Development",
    ],
  },
  {
    name: "Full Stack Development",
    fullName: "Full Stack Web Development",
    category: "Web Development",
    duration: "Course Based",
    icon: Code2,
    color: "from-purple-500 to-fuchsia-600",
    skills: [
      "HTML, CSS & JavaScript",
      "React",
      "Frontend Development",
      "PHP",
      "MySQL Database",
      "Full Stack Projects",
    ],
    popular: true,
  },
  {
    name: "Data Analytics",
    fullName: "Data Analytics with Python",
    category: "Data & Analytics",
    duration: "Course Based",
    icon: Database,
    color: "from-pink-500 to-rose-600",
    skills: [
      "Microsoft Excel",
      "SQL",
      "Python",
      "Data Cleaning",
      "Data Visualization",
      "Power BI",
    ],
  },
  {
    name: "Graphic Designing",
    fullName: "Graphic Design & Creative Visual Communication",
    category: "Design",
    duration: "Course Based",
    icon: Palette,
    color: "from-orange-500 to-red-500",
    skills: [
      "Design Fundamentals",
      "Adobe Photoshop",
      "Canva",
      "Creative Design",
      "Image Editing",
      "AI Image Processing",
    ],
  },
  {
    name: "AutoCAD Civil",
    fullName: "Civil Engineering Design & Drafting",
    category: "Engineering Design",
    duration: "2 Months",
    icon: DraftingCompass,
    color: "from-green-500 to-emerald-600",
    skills: [
      "AutoCAD Interface",
      "2D Drafting",
      "Building Plans",
      "Structural Drawings",
      "Site Layout",
      "Civil Drawing Projects",
    ],
  },
  {
    name: "AutoCAD Electrical",
    fullName: "Electrical Design & Drafting",
    category: "Engineering Design",
    duration: "2 Months",
    icon: CircuitBoard,
    color: "from-amber-500 to-yellow-600",
    skills: [
      "Electrical Drawing",
      "Circuit Diagrams",
      "Electrical Layouts",
      "Panel Design",
      "2D Drafting",
      "Electrical Projects",
    ],
  },
  {
    name: "AutoCAD Mechanical",
    fullName: "Mechanical Design & Drafting",
    category: "Engineering Design",
    duration: "2 Months",
    icon: Cpu,
    color: "from-sky-500 to-blue-600",
    skills: [
      "Machine Drawing",
      "Mechanical Components",
      "Engineering Drafting",
      "2D Design",
      "3D Modeling",
      "Mechanical Projects",
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
}


export function Courses() {
  return (
    <section id="courses" className="bg-[#F7F9FC] py-14 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-cyan">
            Our Programmes
          </p>
          <h2 className="text-3xl font-extrabold text-[#0B1D3A] sm:text-4xl">
            Explore Our Courses
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Learn practical skills and build your future.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {courses.map((course) => {
            const Icon = course.icon

            return (
              <motion.div
                key={course.name}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-amber-400 hover:shadow-md"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${course.color}`}
                >
                  <Icon className="h-5 w-5 text-white" />
                </div>

                <h3 className="mb-3 text-lg font-bold text-[#0B1D3A]">
                  {course.name}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {course.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <Link
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D3A] hover:text-amber-600"
                >
                  Enquire Now <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


export default Courses
