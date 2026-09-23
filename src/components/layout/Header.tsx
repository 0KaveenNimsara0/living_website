import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/config/site'

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-[#dce5eb]/85 backdrop-blur-md border-b border-[#121316]/10 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* FORMA Wordmark */}
        <Link 
          to="/" 
          className="group flex items-baseline gap-2 text-[#121316] tracking-tighter"
          aria-label="FORMA Home"
        >
          <span className="font-display text-2xl font-bold tracking-tight">FORMA</span>
          <span className="text-[11px] uppercase tracking-widest text-[#7d848f] font-medium hidden sm:inline-block">
            Architects
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium" aria-label="Main Navigation">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-[#121316]/80 hover:text-[#121316] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#121316] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action Button & Mobile Menu Trigger */}
        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121316] text-[#fcfbf9] text-xs uppercase tracking-wider font-semibold hover:bg-[#2c4a63] transition-colors shadow-sm"
          >
            <span>Discuss a project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#121316] hover:bg-[#121316]/5 focus:outline-none focus:ring-2 focus:ring-[#121316]/20"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-[#121316] transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`h-0.5 w-full bg-[#121316] transition-opacity duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full bg-[#121316] transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#121316]/10 bg-[#eaf0f4] px-6 py-8 space-y-5 animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-4" aria-label="Mobile Navigation">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-[#121316] hover:text-[#2c4a63] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-[#121316]/10">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full justify-center items-center gap-2 px-5 py-3 rounded-full bg-[#121316] text-[#fcfbf9] text-xs uppercase tracking-wider font-semibold hover:bg-[#2c4a63] transition-colors"
            >
              <span>Discuss a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
