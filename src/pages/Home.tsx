import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '@/data/projects'
import { studioServices, designProcess } from '@/data/studio'
import { Reveal } from '@/components/ui/Reveal'

export const Home: React.FC = () => {
  const featuredProjects = projects.filter((p) => p.featured)
  const [openAccordion, setOpenAccordion] = useState<number | null>(0)

  const toggleAccordion = (idx: number) => {
    setOpenAccordion(openAccordion === idx ? null : idx)
  }

  return (
    <div className="w-full">
      {/* 1. Editorial Introduction */}
      <section className="bg-[#fcfbf9] border-t border-b border-[#121316]/10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-baseline">
            <Reveal direction="right" className="lg:col-span-4">
              <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block mb-2">
                The Editorial Ethos
              </span>
              <p className="text-sm text-[#4b515a] uppercase tracking-wider font-medium">
                Matter &bull; Light &bull; Proportion
              </p>
            </Reveal>
            <div className="lg:col-span-8 space-y-8">
              <Reveal direction="up" delay={0.1}>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121316] leading-[1.15]">
                  “Architecture begins where unnecessary decoration ends. We craft spaces of quiet sanctuary, anchored in their ground and responsive to the sun.”
                </h2>
              </Reveal>
              <Reveal direction="up" delay={0.2}>
                <p className="text-base sm:text-lg text-[#4b515a] font-normal leading-relaxed max-w-2xl">
                  Founded in Zurich, FORMA develops residential sanctuaries, cultural ateliers, and contemplative interiors. Our practice questions the frantic pace of modern construction through lasting materials, geometric clarity, and tactile intimacy.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Projects in Asymmetric Layout */}
      <section id="selected-works" className="py-24 sm:py-32 bg-[#dce5eb]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Section Header */}
          <Reveal direction="up" className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 pb-6 border-b border-[#121316]/10 gap-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block mb-2">
                01 / Portfolio
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#121316]">
                Selected Works
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#121316] hover:text-[#2c4a63] transition-colors group"
            >
              <span>View All 06 Projects</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </Reveal>

          {/* Asymmetric Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
            {/* Project 1: Large primary column (Col 1-7) */}
            {featuredProjects[0] && (
              <Reveal direction="up" delay={0.1} className="md:col-span-7 group">
                <Link to={`/projects/${featuredProjects[0].slug}`} className="block">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#121316] shadow-md mb-5">
                    <img
                      src={featuredProjects[0].coverImage}
                      alt={featuredProjects[0].title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-[#fcfbf9]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-[#121316]">
                      {featuredProjects[0].category}
                    </div>
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#121316] group-hover:text-[#2c4a63] transition-colors">
                        {featuredProjects[0].title}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-[#7d848f] mt-1 font-medium">
                        {featuredProjects[0].location} &bull; {featuredProjects[0].year}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full border border-[#121316]/20 flex items-center justify-center text-[#121316] group-hover:bg-[#121316] group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Column 2: Two offset stacked projects (Col 8-12) */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-12">
              {featuredProjects.slice(1, 3).map((project, idx) => (
                <Reveal key={project.slug} direction="up" delay={0.15 * (idx + 1)} className={`group ${idx === 1 ? 'md:pt-8' : ''}`}>
                  <Link to={`/projects/${project.slug}`} className="block">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121316] shadow-md mb-4">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-[#fcfbf9]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-[#121316]">
                        {project.category}
                      </div>
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#121316] group-hover:text-[#2c4a63] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs uppercase tracking-wider text-[#7d848f] mt-1 font-medium">
                          {project.location} &bull; {project.year}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full border border-[#121316]/20 flex items-center justify-center text-[#121316] group-hover:bg-[#121316] group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section with Numbered Rows and Fine Separators */}
      <section className="py-24 sm:py-32 bg-[#fcfbf9] border-t border-[#121316]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal direction="up" className="mb-16">
            <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block mb-2">
              02 / Disciplines
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#121316]">
              Scope of Practice
            </h2>
          </Reveal>

          <div className="divide-y divide-[#121316]/10 border-t border-b border-[#121316]/10">
            {studioServices.map((service, idx) => (
              <Reveal
                key={service.number}
                direction="up"
                delay={idx * 0.08}
                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:bg-[#f4f3ef]/60 transition-colors px-2 sm:px-4 rounded-xl"
              >
                <div className="lg:col-span-2">
                  <span className="font-display text-2xl font-bold text-[#7d848f]">
                    {service.number}
                  </span>
                </div>
                <div className="lg:col-span-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#121316] leading-tight">
                    {service.title}
                  </h3>
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-sm sm:text-base text-[#4b515a] leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="text-xs bg-[#e2ebf2] text-[#2c4a63] font-medium px-3 py-1 rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Image-Led Explanation of Studio Approach */}
      <section className="py-24 sm:py-32 bg-[#dce5eb]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual Diptych */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <Reveal direction="up" delay={0.1} className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-black/10 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                    alt="Tactile concrete texture and light studies"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 bg-[#fcfbf9] rounded-xl border border-[#121316]/5 text-xs text-[#7d848f] font-medium">
                  Atelier study: In-situ concrete & limestone daylight reflections.
                </div>
              </Reveal>
              <Reveal direction="up" delay={0.25} className="pt-8 space-y-4">
                <div className="p-4 bg-[#121316] text-[#fcfbf9] rounded-xl text-xs space-y-1">
                  <p className="font-semibold text-white">47.37° N Studio Archive</p>
                  <p className="text-white/60">Tactile model study #82</p>
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-black/10 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1541888946425-d0fbb186f5f7?auto=format&fit=crop&w=800&q=80"
                    alt="Columnar concrete colonnade"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            </div>

            {/* Architectural Narrative */}
            <Reveal direction="left" delay={0.2} className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block mb-2">
                  03 / Architectural Philosophy
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#121316] leading-tight">
                  Materials That Age With Grace.
                </h2>
              </div>
              <p className="text-base text-[#4b515a] leading-relaxed">
                We reject buildings that rely on fragile synthetic coatings. Our structures are constructed from dense alpine rock, board-marked volcanic concrete, charred larch, and untreated bronze.
              </p>
              <p className="text-base text-[#4b515a] leading-relaxed">
                As rain, sunlight, and mountain frost touch the surfaces over decades, the building develops a protective patina—growing more grounded and resonant each passing year.
              </p>
              <div className="pt-4">
                <Link
                  to="/studio"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121316] text-white text-xs uppercase tracking-wider font-semibold hover:bg-[#2c4a63] transition-colors"
                >
                  <span>Read Studio Monograph</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Design Process Accordion */}
      <section className="py-24 sm:py-32 bg-[#fcfbf9] border-t border-[#121316]/10">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal direction="up" className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block">
              04 / Methodology
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#121316]">
              How We Build
            </h2>
            <p className="text-sm sm:text-base text-[#4b515a]">
              A disciplined four-phase methodology ensuring spatial poetry never diverges from technical precision.
            </p>
          </Reveal>

          <div className="divide-y divide-[#121316]/15 border-t border-b border-[#121316]/15">
            {designProcess.map((step, idx) => {
              const isOpen = openAccordion === idx
              return (
                <div key={step.step} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    className="w-full py-8 flex items-center justify-between text-left focus:outline-none group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-6 sm:gap-10">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#7d848f] w-16">
                        {step.step}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#121316] group-hover:text-[#2c4a63] transition-colors">
                        {step.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-[#7d848f] hidden sm:inline-block font-medium">
                        {step.duration}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-8 h-8 rounded-full border border-[#121316]/20 flex items-center justify-center text-[#121316] group-hover:border-[#121316]"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </motion.div>
                    </div>
                  </button>

                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="pb-8 pt-2 pl-6 sm:pl-26 pr-4 space-y-4 overflow-hidden"
                    >
                      <p className="text-sm font-semibold uppercase tracking-wider text-[#2c4a63]">
                        {step.subtitle}
                      </p>
                      <p className="text-sm sm:text-base text-[#4b515a] leading-relaxed max-w-2xl">
                        {step.summary}
                      </p>
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Large Final Invitation */}
      <section className="py-28 sm:py-36 bg-[#121316] text-[#fcfbf9] relative overflow-hidden">
        <Reveal direction="up" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center space-y-8">
          <span className="text-xs uppercase tracking-widest text-[#dce5eb]/60 font-semibold block">
            Commence A Dialogue
          </span>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white uppercase max-w-4xl mx-auto leading-[0.95]">
            Let’s Make Room For Something Better.
          </h2>
          <p className="text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-relaxed">
            Whether contemplating a secluded private retreat, an artistic atelier, or an urban transformation, we welcome visionary conversations.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#fcfbf9] text-[#121316] font-semibold text-xs uppercase tracking-widest hover:bg-[#dce5eb] transition-all hover:scale-105 shadow-lg"
            >
              <span>Initiate Project Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
            >
              <span>Explore Portfolio</span>
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
