import { Code, Palette, Zap, Users } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: Code,
      title: 'Development',
      description: 'Building scalable applications with modern frameworks and best practices',
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Palette,
      title: 'Design',
      description: 'Creating beautiful, intuitive interfaces that users love to interact with',
      color: 'from-blue-400 to-teal-500',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing for speed and efficiency without compromising quality',
      color: 'from-teal-400 to-cyan-500',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working seamlessly with teams to deliver exceptional results',
      color: 'from-cyan-400 to-blue-600',
    },
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block">
            <span className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium backdrop-blur-sm">
              About Me
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Passionate About{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Creating
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A dedicated developer focused on turning innovative ideas into reality through
            clean code and exceptional user experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative">
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${skill.color} bg-opacity-10 mb-4`}>
  <skill.icon className="w-6 h-6 text-black-400" />
</div>

                <h3 className="text-xl font-semibold text-white mb-2">{skill.title}</h3>
                <p className="text-gray-400 leading-relaxed">{skill.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-slate-800/50 to-slate-800/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/5">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">
                My Journey in{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Tech
                </span>
              </h3>
              <p className="text-gray-300 leading-relaxed">
  With a passion for innovation and a strong eye for detail, I enjoy creating digital
  experiences that combine functionality with great design. Every project I take on is
  an opportunity to learn, explore new ideas, and deliver creative solutions that make
  a real impact.
</p>
<p className="text-gray-300 leading-relaxed">
  I’m committed to continuous growth and staying current with the latest technologies
  to build efficient, modern, and user-focused solutions that drive meaningful results.
</p>

            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '10+', label: 'Projects Completed' },
                { number: '2027', label: 'Graduation Year' },
                { number: '5+', label: 'Technologies Learned' },
                { number: '100%', label: 'Dedication' },
                { number: '5+', label: 'Github Repositories' },
                { number: '♾️', label: 'Curiosity for Learning' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-slate-900/50 rounded-2xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 text-center"
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
