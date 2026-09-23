import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { studioPrinciples } from '@/data/studio'
import { Reveal } from '@/components/ui/Reveal'

export const Studio: React.FC = () => {
  return (
    <div className="w-full pb-28">
      {/* Studio Header */}
      <section className="pt-16 sm:pt-24 pb-16 bg-[#dce5eb] border-b border-[#121316]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal direction="up" className="max-w-4xl space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block">
              Monograph & Practice
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#121316] leading-[1.05]">
              The Studio
            </h1>
            <p className="text-xl sm:text-2xl text-[#4b515a] font-normal leading-relaxed">
              FORMA is an architectural studio based in Zurich. We operate at the intersection of monolithic structural clarity, vernacular Swiss craft, and sensitive ecological adaptation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Large Hero Composition */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal direction="up" delay={0.1} className="lg:col-span-8 rounded-3xl overflow-hidden bg-[#121316] shadow-xl min-h-[420px] sm:min-h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
              alt="FORMA studio interior and architectural library"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </Reveal>
          <Reveal direction="up" delay={0.2} className="lg:col-span-4 rounded-3xl bg-[#fcfbf9] p-8 sm:p-10 border border-[#121316]/10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block">
                Practice Profile
              </span>
              <h3 className="font-display text-2xl font-bold text-[#121316]">
                Quiet Architecture for a Loud World.
              </h3>
              <p className="text-sm text-[#4b515a] leading-relaxed">
                Rather than seeking spectacle, our work searches for silence. We believe buildings should act as calm backgrounds for human life, allowing daylight, breeze, and changing seasons to take center stage.
              </p>
            </div>
            <div className="pt-6 border-t border-[#121316]/10 text-xs text-[#7d848f] space-y-2">
              <p><strong className="text-[#121316]">Partnership:</strong> Independent Architectural Practice</p>
              <p><strong className="text-[#121316]">Founded:</strong> 2018 in Zurich, Switzerland</p>
              <p><strong className="text-[#121316]">Focus:</strong> Residential, Atelier & Cultural Pavilions</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Design Principles Grid */}
      <section className="py-24 sm:py-32 bg-[#fcfbf9] border-t border-b border-[#121316]/10 mt-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal direction="up" className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block mb-2">
              Theoretical Foundation
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#121316]">
              Core Principles
            </h2>
            <p className="text-base text-[#4b515a] mt-3">
              Four fundamental tenets guide every model cast, wall detail, and landscape intervention.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {studioPrinciples.map((principle: any, idx: number) => (
              <Reveal
                key={principle.number}
                direction="up"
                delay={idx * 0.1}
                className="p-8 sm:p-10 rounded-2xl bg-[#f4f3ef] border border-[#121316]/5 space-y-4 hover:border-[#121316]/20 hover:shadow-sm transition-all"
              >
                <span className="font-display text-3xl font-bold text-[#7d848f]">
                  {principle.number}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#121316]">
                  {principle.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4b515a] leading-relaxed">
                  {principle.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Materials Detail */}
      <section className="py-24 sm:py-32 bg-[#dce5eb]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="right" className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block">
                Physical Research
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#121316]">
                Material Integrity & Craft
              </h2>
              <p className="text-base text-[#4b515a] leading-relaxed">
                Before construction drawings are finalized, we construct physical scale models in timber and plaster, testing sun penetration and thermal absorption. We inspect quarry faces directly in the Swiss and Italian Alps, hand-selecting blocks of travertine, granite, and gneiss.
              </p>
              <p className="text-base text-[#4b515a] leading-relaxed">
                We believe that the tactile quality of a door handle, the temperature of a stone floor, and the acoustics of a high-ceilinged room contribute more to wellbeing than superficial styling.
              </p>
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121316] text-[#fcfbf9] text-xs uppercase tracking-wider font-semibold hover:bg-[#2c4a63] transition-all hover:scale-105"
                >
                  <span>Initiate Commission Dialogue</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <Reveal direction="up" delay={0.1} className="rounded-2xl overflow-hidden aspect-[4/5] shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
                  alt="Raw stone and timber tactile joinery"
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </Reveal>
              <Reveal direction="up" delay={0.25} className="rounded-2xl overflow-hidden aspect-[4/5] shadow-lg mt-8 group">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
                  alt="Reflective pool and concrete architecture"
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
