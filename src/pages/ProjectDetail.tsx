import React from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/ui/Reveal'

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()

  const projectIndex = projects.findIndex((p: any) => p.slug === slug)

  if (projectIndex === -1) {
    return <Navigate to="/projects" replace />
  }

  const project = projects[projectIndex]
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1]
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0]

  return (
    <div className="w-full pb-28">
      {/* Back button & Category Nav */}
      <div className="bg-[#dce5eb] border-b border-[#121316]/10 py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#121316] hover:text-[#2c4a63] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Works</span>
          </Link>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#7d848f]">
            {project.category} &bull; {project.year}
          </span>
        </div>
      </div>

      {/* Hero Title & Architectural Introduction */}
      <section className="bg-[#dce5eb] pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl space-y-6"
          >
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#121316] leading-[1.05]">
              {project.title}
            </h1>
            <p className="text-lg sm:text-2xl text-[#4b515a] font-normal leading-relaxed">
              {project.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hero Photograph Full Bleed */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 -mt-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[400px] sm:h-[550px] md:h-[650px] rounded-3xl overflow-hidden bg-[#121316] shadow-xl"
        >
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
        </motion.div>
      </div>

      {/* Structured Metadata & Overview */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16">
          {/* Metadata Card / Left Column */}
          <Reveal direction="right" className="lg:col-span-4 space-y-8">
            <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-[#121316]/10 space-y-6">
              <h3 className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold pb-3 border-b border-[#121316]/10">
                Project Dossier
              </h3>
              <dl className="space-y-4 text-xs">
                <div>
                  <dt className="text-[#7d848f] uppercase tracking-wider font-medium">Location</dt>
                  <dd className="font-semibold text-[#121316] text-sm mt-0.5">{project.location}</dd>
                </div>
                <div>
                  <dt className="text-[#7d848f] uppercase tracking-wider font-medium">Year Completed</dt>
                  <dd className="font-semibold text-[#121316] text-sm mt-0.5">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-[#7d848f] uppercase tracking-wider font-medium">Internal Area</dt>
                  <dd className="font-semibold text-[#121316] text-sm mt-0.5">{project.area}</dd>
                </div>
                <div>
                  <dt className="text-[#7d848f] uppercase tracking-wider font-medium">Lead Architect</dt>
                  <dd className="font-semibold text-[#121316] text-sm mt-0.5">{project.leadArchitect}</dd>
                </div>
                <div>
                  <dt className="text-[#7d848f] uppercase tracking-wider font-medium">Typology</dt>
                  <dd className="font-semibold text-[#121316] text-sm mt-0.5">{project.clientType}</dd>
                </div>
              </dl>
            </div>

            {/* Specifications Box */}
            <div className="bg-[#f4f3ef] rounded-2xl p-8 border border-[#121316]/10 space-y-4">
              <h4 className="text-xs uppercase tracking-widest text-[#121316] font-semibold">
                Technical Specifications
              </h4>
              <ul className="space-y-3 text-xs text-[#4b515a]">
                {project.specifications.map((spec: any) => (
                  <li key={spec.label} className="flex flex-col border-b border-[#121316]/5 pb-2">
                    <span className="text-[#7d848f] font-medium">{spec.label}</span>
                    <span className="font-semibold text-[#121316]">{spec.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Design Narrative & Overview / Right Column */}
          <div className="lg:col-span-8 space-y-12">
            <Reveal direction="up">
              <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block mb-3">
                Spatial Brief
              </span>
              <p className="text-xl sm:text-2xl font-normal text-[#121316] leading-relaxed">
                {project.overview}
              </p>
            </Reveal>

            <div className="space-y-10 pt-4 border-t border-[#121316]/10">
              {project.designNarrative.map((narrative: any, index: number) => (
                <Reveal key={narrative.heading} direction="up" delay={index * 0.1} className="space-y-4">
                  <h3 className="font-display text-2xl font-bold text-[#121316]">
                    {narrative.heading}
                  </h3>
                  {narrative.paragraphs.map((para: any, i: number) => (
                    <p key={i} className="text-base text-[#4b515a] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curated Gallery with Varied Image Proportions */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-24">
        <Reveal direction="up" className="mb-12">
          <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block mb-2">
            Visual Documentation
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#121316]">
            Architectural Studies
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {project.gallery.map((img: any, idx: number) => {
            const isWide = img.aspect === 'wide'
            const isPortrait = img.aspect === 'portrait'

            return (
              <Reveal
                key={idx}
                direction="up"
                delay={idx * 0.1}
                className={`${
                  isWide ? 'md:col-span-12' : isPortrait ? 'md:col-span-5' : 'md:col-span-7'
                } space-y-3 group`}
              >
                <div
                  className={`relative rounded-2xl overflow-hidden bg-[#121316] shadow-md ${
                    isWide ? 'aspect-[21/9]' : isPortrait ? 'aspect-[3/4]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs text-[#7d848f] italic px-1">
                  Fig. {idx + 1} — {img.caption}
                </p>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Previous / Next Project Navigation Bar */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10 border-t border-[#121316]/10">
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group p-8 rounded-2xl bg-[#fcfbf9] border border-[#121316]/10 hover:border-[#121316]/30 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#7d848f] font-semibold">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1.5 transition-transform" />
              <span>Previous Case Study</span>
            </div>
            <div>
              <h4 className="font-display text-2xl font-bold text-[#121316] group-hover:text-[#2c4a63] transition-colors">
                {prevProject.title}
              </h4>
              <p className="text-xs text-[#7d848f] mt-1 uppercase tracking-wider">
                {prevProject.location}
              </p>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group p-8 rounded-2xl bg-[#fcfbf9] border border-[#121316]/10 hover:border-[#121316]/30 hover:shadow-md transition-all flex flex-col justify-between space-y-4 text-right"
          >
            <div className="flex items-center justify-end gap-2 text-xs uppercase tracking-wider text-[#7d848f] font-semibold">
              <span>Next Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
            </div>
            <div>
              <h4 className="font-display text-2xl font-bold text-[#121316] group-hover:text-[#2c4a63] transition-colors">
                {nextProject.title}
              </h4>
              <p className="text-xs text-[#7d848f] mt-1 uppercase tracking-wider">
                {nextProject.location}
              </p>
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}
