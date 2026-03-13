"use client";

import { Code, Palette, Wrench, Globe, Database, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GridPattern } from "@/components/GridPattern";
import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    gradient: "from-cyan-500 to-blue-500",
    skills: [
      "React", "TypeScript", "Vue.js", "Angular", "Next.js",
      "Web Components", "SCSS Modules", "Tailwind CSS", "Sass/SCSS",
    ],
  },
  {
    title: "UI/UX Design",
    icon: Palette,
    gradient: "from-blue-500 to-purple-500",
    skills: [
      "Figma", "Adobe XD", "Responsive Design", "Accessibility (WCAG)",
      "Design Systems", "Wireframing", "Prototyping", "User Testing",
    ],
  },
  {
    title: "State Management",
    icon: Database,
    gradient: "from-purple-500 to-pink-500",
    skills: ["Redux Toolkit", "Zustand", "React Query", "Context API", "Vuex", "Pinia"],
  },
  {
    title: "Build Tools & DevOps",
    icon: Wrench,
    gradient: "from-pink-500 to-rose-500",
    skills: ["Vite", "Webpack", "Git", "GitHub Actions", "Docker", "CI/CD", "npm/yarn/pnpm", "ESLint/Prettier", "Nx"],
  },
  {
    title: "Testing",
    icon: Globe,
    gradient: "from-rose-500 to-orange-500",
    skills: ["Jest", "Vitest", "Playwright", "Cypress", "Storybook", "Unit Testing", "E2E Testing"],
  },
  {
    title: "Project Management",
    icon: Smartphone,
    gradient: "from-orange-500 to-amber-500",
    skills: ["SCRUM", "Jira"],
  },
];

export default function SkillsPage() {
  return (
    <div className="relative">
      {/* Header */}
      <section className="relative py-32 overflow-hidden">
        <GridPattern />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-6xl md:text-8xl mb-6">
              <span className="text-white">Skills &amp;</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Expertise
              </span>
            </h1>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              A comprehensive overview of my technical skills and areas of expertise accumulated
              over years of frontend development excellence.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {[
              { value: "10+", label: "Years Experience" },
              { value: "30+", label: "Projects Delivered" },
              { value: "20+", label: "Happy Clients" },
              { value: "99%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="text-4xl md:text-5xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full bg-white/5 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className="text-white" size={24} />
                        </div>
                        <CardTitle className="text-xl text-white">{category.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="relative py-32 overflow-hidden">
        <GridPattern />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-white">Trusted Technologies</h2>
            <p className="text-white/60 mb-12 max-w-2xl mx-auto">
              Working with industry-leading tools and frameworks to deliver exceptional results
            </p>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
              {["React", "TypeScript", "Next.js", "Tailwind", "Node.js", "Figma"].map(
                (tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all"
                  >
                    <span className="text-white text-lg">{tech}</span>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
