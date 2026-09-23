import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/config/site'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121316] text-[#fcfbf9] pt-20 pb-12 border-t border-[#121316]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Studio Brand and Statement */}
          <div className="md:col-span-5 space-y-6">
            <Link to="/" className="inline-block">
              <span className="font-display text-3xl font-bold tracking-tight text-white">FORMA</span>
            </Link>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed">
              {siteConfig.description}
            </p>
            
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40">Studio</h4>
            <ul className="space-y-3 text-sm">
              {siteConfig.footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40">Inquiries</h4>
            <div className="space-y-2 text-sm text-white/70">
              <p>
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white transition-colors">
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>{siteConfig.contact.phone}</p>
              <p className="text-white/50 pt-2 text-xs">
                {siteConfig.contact.address.line1}<br />
                {siteConfig.contact.address.city}, {siteConfig.contact.address.country}
              </p>
            </div>
          </div>

          {/* Social / Editorial */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40">Publications</h4>
            <ul className="space-y-3 text-sm">
              {siteConfig.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <p>&copy; {new Date().getFullYear()} FORMA Architecture. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="italic text-white/30">
              Frontend demonstration project &bull; Fictional architecture studio
            </span>
            <a
              href={siteConfig.openSource.githubRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-white/50 hover:text-white transition-colors"
            >
              Source Repository
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
