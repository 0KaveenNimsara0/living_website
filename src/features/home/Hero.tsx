import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full pt-10 sm:pt-14 md:pt-18 pb-20 sm:pb-28 overflow-hidden bg-[#dce5eb]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Meta Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between pb-6 sm:pb-10 border-b border-[#121316]/10 text-xs uppercase tracking-widest text-[#7d848f] font-medium"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#121316]/40 animate-pulse" />
            <span>Studio Monograph No. 04</span>
          </div>
          <div className="hidden sm:block">Zurich &bull; 47.3769° N, 8.5417° E</div>
          <div>Edition 2026</div>
        </motion.div>

        {/* Hero Grid: Asymmetric headline + supporting copy */}
        <div className="pt-8 sm:pt-12 pb-10 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Headline Block (Col 1-8) */}
          <div className="lg:col-span-8 overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-bold tracking-tighter leading-[0.88] text-[#121316] uppercase"
            >
              Spaces <br />
              For Better <br />
              <span className="text-[#2c4a63]">Living.</span>
            </motion.h1>
          </div>

          {/* Supporting Copy & Action (Col 9-12) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col justify-between h-full space-y-8 lg:pb-2"
          >
            <p className="text-sm sm:text-base text-[#4b515a] leading-relaxed max-w-md">
              We design monolithic, light-filled dwellings that dissolve the barrier between tactile shelter and raw landscape. Built with quiet stone, honest timber, and eternal proportions.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <motion.a
                href="#selected-works"
                aria-label="Scroll to selected works"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#121316] text-white hover:bg-[#2c4a63] transition-colors duration-300 shadow-md"
              >
                <ArrowDownRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <div className="text-xs uppercase tracking-widest font-semibold text-[#121316]">
                <p>Explore</p>
                <p className="text-[#7d848f]">Selected Architecture</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural Image Hero with Intentional Overlap Effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-4 sm:mt-8 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-[#121316] border border-[#121316]/10"
        >
          {/* Main Architectural Hero Plate */}
          <div className="relative w-full h-[380px] sm:h-[480px] md:h-[580px] lg:h-[660px] overflow-hidden group">
            <motion.img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
              alt="Monolithic modern alpine villa showcasing raw limestone and floor-to-ceiling glass"
              className="w-full h-full object-cover object-center filter saturate-[0.9] brightness-[0.95] group-hover:scale-103 transition-transform duration-1000 ease-out"
              loading="eager"
            />
            {/* Subtle architectural gradient for editorial depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/80 via-transparent to-transparent pointer-events-none" />

            {/* Overlapping Glass Card / Editorial Plate Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 right-6 sm:right-auto max-w-md bg-[#fcfbf9]/95 backdrop-blur-md p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-white/60 shadow-xl space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#7d848f] font-semibold">
                <span>Featured Project</span>
                <span>Engadin Valley &bull; 2024</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#121316]">
                Solarium Residence
              </h3>
              <p className="text-xs sm:text-sm text-[#4b515a] leading-relaxed">
                Carved into sub-alpine shale bedrock. Designed with continuous Valser stone and floor-to-ceiling motorized glazing.
              </p>
              <div className="pt-2">
                <Link
                  to="/projects/solarium-residence"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#121316] hover:text-[#2c4a63] transition-colors group/link"
                >
                  <span>View Project Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Top Right Architectural Index Badge */}
            <div className="absolute top-6 right-6 hidden sm:flex items-center gap-3 bg-[#121316]/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-[11px] uppercase tracking-widest text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Project 01 of 06</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
