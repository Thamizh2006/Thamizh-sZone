import { Heart,  Linkedin, Mail } from 'lucide-react';
import {FaGithub,FaTwitter}from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-white/5 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-6">
            {[
              { icon: FaGithub, href: 'https://github.com/Thamizh2006', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/muthamil-selvan-7995602a6/', label: 'LinkedIn' },
              { icon: FaTwitter, href: '#', label: 'Twitter' },
              { icon: Mail, href: 'muthamilselvan453@gmail.com', label: 'Email' },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="group p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-cyan-500/50"
              >
                <social.icon className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-2 text-gray-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>by</span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-semibold">
              Thamizh
            </span>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Copyright © {new Date().getFullYear()} @Thamizh. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
