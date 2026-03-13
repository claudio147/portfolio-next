"use client";

import Link from "next/link";
import { ArrowRight, Code2, Sparkles, Zap, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GridPattern } from "@/components/GridPattern";
import { ArchitectureBackground } from "@/components/ArchitectureBackground";
import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { useRef } from "react";
import type { Project } from "@/lib/storyblok";

interface HomeContentProps {
  featuredProject: Project | null;
}

export function HomeContent({ featuredProject }: HomeContentProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textScale = useTransform(scrollYProgress, [0, 0.6], [0.5, 1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const bgBlur = useTransform(scrollYProgress, [0.2, 0.7], [0, 10]);
  const bgOpacity = useTransform(scrollYProgress, [0.2, 0.7], [1, 0.3]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0.5, 0.8], [1, 0]);
  const filterBlur = useTransform(bgBlur, (value) => `blur(${value}px)`);

  return (
    <div>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen bg-black">
        <motion.div
          className="fixed inset-0 z-0"
          style={{ filter: filterBlur, opacity: bgOpacity }}
        >
          <ArchitectureBackground />
        </motion.div>

        <div className="relative z-10 min-h-[200vh] flex items-start justify-center pt-[50vh]">
          <motion.div
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sticky top-0 h-screen flex items-center"
            style={{ scale: textScale, opacity: textOpacity }}
          >
            <div className="text-center">
              <h1 className="text-6xl md:text-8xl lg:text-9xl mb-8 leading-none">
                <span className="text-white">Design.</span>
                <br />
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Develop. Success.
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12">
                Frontend Architect crafting scalable, high-performance web applications.
                Bridging the gap between design and engineering excellence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/projects">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white text-black hover:bg-white/90 cursor-pointer"
                  >
                    View My Work
                    <ArrowRight size={18} className="ml-2" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto bg-white text-black hover:bg-white/90 cursor-pointer"
                  >
                    Get In Touch
                  </Button>
                </Link>
              </div>

              <div className="flex gap-4 justify-center mt-12">
                {[
                  { icon: Github, href: "https://github.com/claudio147", label: "GitHub" },
                  {
                    icon: Linkedin,
                    href: "https://www.linkedin.com/in/claudioschaepper",
                    label: "LinkedIn",
                  },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all"
                      aria-label={social.label}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: scrollIndicatorOpacity }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-32 overflow-hidden">
        <GridPattern />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
                className="text-center"
              >
                <div className="text-5xl md:text-6xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-white/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl mb-6">
              <span className="text-white">Expertise That</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Delivers Results
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Code2,
                title: "System Architecture",
                description:
                  "Designing scalable frontend architectures that integrate seamlessly with backend systems and APIs.",
                gradient: "from-cyan-500 to-blue-500",
              },
              {
                icon: Sparkles,
                title: "Component Libraries",
                description:
                  "Building reusable design systems and component libraries for consistent user experiences.",
                gradient: "from-blue-500 to-purple-500",
              },
              {
                icon: Zap,
                title: "Performance Optimization",
                description:
                  "Engineering high-performance applications with advanced optimization techniques and best practices.",
                gradient: "from-purple-500 to-pink-500",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all"
                >
                  <div
                    className={`w-14 h-14 mb-6 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center`}
                  >
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl text-white mb-4">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      {featuredProject && (
        <section className="relative py-32 overflow-hidden">
          <GridPattern />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-5xl md:text-6xl mb-6 text-white">Featured Work</h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto">
                A selection of projects that showcase my skills and passion for development
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden group cursor-pointer"
            >
              <div className="aspect-video">
                <ImageWithFallback
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end p-12">
                <div>
                  <h3 className="text-4xl text-white mb-4">{featuredProject.title}</h3>
                  <p className="text-white/80 text-lg mb-6 max-w-2xl">
                    {featuredProject.description}
                  </p>
                  <Link href="/projects">
                    <Button className="bg-white text-black hover:bg-white/90">
                      View All Projects
                      <ArrowRight size={18} className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl mb-8">
              <span className="text-white">Let&apos;s Build</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Something Amazing
              </span>
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
              I&apos;m always excited to work on new and challenging projects. Let&apos;s create
              something extraordinary together.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-white/90 text-lg px-8 py-6 cursor-pointer"
              >
                Start a Conversation
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
