import { useReveal } from '../hooks/useReveal'

const categories = [
  {
    title: 'Languages',
    icon: '{ }',
    skills: ['JavaScript / ES6+', 'Python', 'HTML5', 'CSS3', 'SQL', 'PHP', 'Scala', 'C'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: '⚛',
    skills: ['React', 'Node.js', 'Express', 'Chart.js'],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠',
    skills: ['Git', 'GitHub', 'Figma', 'Tableau', 'Vercel', 'Cloudflare', 'VMware', 'Stata'],
  },
]

export default function Skills() {
  const [ref, visible] = useReveal()

  return (
    <section id="skills" className="py-28 px-6 bg-surface/40">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-gradient">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-16" />

        <div
          ref={ref}
          className={`grid md:grid-cols-3 gap-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {categories.map(({ title, icon, skills }, colIdx) => (
            <div
              key={title}
              className="bg-surface rounded-2xl p-7"
              style={{ transitionDelay: `${colIdx * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-primary/15">
                <span className="text-primary font-mono text-lg">{icon}</span>
                <h3 className="text-base font-bold text-white">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20 hover:bg-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
