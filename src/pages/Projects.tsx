import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, SlidersHorizontal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, type Project } from '@/data/projects'
import { Reveal } from '@/components/ui/Reveal'

type CategoryFilter = 'All' | 'Residential' | 'Cultural' | 'Interior' | 'Pavilion'

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All')
  const [searchQuery, setSearchQuery] = useState('')

  const categories: CategoryFilter[] = ['All', 'Residential', 'Cultural', 'Interior', 'Pavilion']

  const filteredProjects = useMemo(() => {
    return projects.filter((project: Project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  return (
    <div className="w-full pb-28">
      {/* Header Banner */}
      <section className="pt-16 sm:pt-24 pb-14 bg-[#dce5eb] border-b border-[#121316]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal direction="up" className="max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block">
              Architectural Archive
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#121316]">
              Selected Works
            </h1>
            <p className="text-base sm:text-lg text-[#4b515a] leading-relaxed">
              A curated index of monolithic dwellings, cultural pavilions, and quiet interiors realized between 2022 and 2024.
            </p>
          </Reveal>

          {/* Interactive Filter and Search Bar */}
          <Reveal direction="up" delay={0.15} className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-8 border-t border-[#121316]/10">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#7d848f] uppercase tracking-wider mr-2 hidden sm:inline-block flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filter:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat
                return (
                  <motion.button
                    key={cat}
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#121316] text-[#fcfbf9] shadow-sm'
                        : 'bg-[#fcfbf9]/70 text-[#121316]/70 hover:bg-[#fcfbf9] hover:text-[#121316]'
                    }`}
                  >
                    {cat}
                  </motion.button>
                )
              })}
            </div>

            {/* Keyword Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search by city, title, or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-full bg-[#fcfbf9]/80 border border-[#121316]/10 text-xs text-[#121316] placeholder-[#7d848f] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all"
              />
              <Search className="w-3.5 h-3.5 text-[#7d848f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16">
        {filteredProjects.length === 0 ? (
          /* Useful Empty State */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#fcfbf9] rounded-3xl border border-[#121316]/10 p-16 text-center max-w-lg mx-auto space-y-4 my-12"
          >
            <h3 className="font-display text-2xl font-bold text-[#121316]">
              No Projects Matched Your Search
            </h3>
            <p className="text-sm text-[#4b515a] leading-relaxed">
              We couldn't find any architectural projects matching &ldquo;{searchQuery}&rdquo; within the {selectedCategory} category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                setSearchQuery('')
              }}
              className="inline-flex px-6 py-2.5 rounded-full bg-[#121316] text-[#fcfbf9] text-xs uppercase tracking-wider font-semibold hover:bg-[#2c4a63] transition-colors"
            >
              Reset Filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project: Project, idx: number) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col"
                >
                  <Link to={`/projects/${project.slug}`} className="block flex-1">
                    {/* Image container */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#121316] shadow-sm mb-5">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-[#fcfbf9]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-[#121316]">
                        {project.category}
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-xl font-bold text-[#121316] group-hover:text-[#2c4a63] transition-colors">
                          {project.title}
                        </h2>
                        <span className="w-7 h-7 rounded-full border border-[#121316]/20 flex items-center justify-center text-[#121316] group-hover:bg-[#121316] group-hover:text-white transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <p className="text-xs uppercase tracking-wider text-[#7d848f] font-medium">
                        {project.location} &bull; {project.year}
                      </p>
                      <p className="text-xs text-[#4b515a] line-clamp-2 pt-1 leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  )
}
