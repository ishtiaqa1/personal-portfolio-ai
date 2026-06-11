import { useReveal } from '../hooks/useReveal'

const projects = [
  {
    title: 'American Mahjong',
    description:
      'Collaborative multiplayer card game built with a team of five over three months. Features real-time gameplay, user authentication, and live leaderboards — React frontend backed by PHP and MySQL.',
    tags: ['React', 'PHP', 'MySQL', 'Vercel'],
    github: 'https://github.com/ishtiaqa1/Mahjong',
    live: 'https://mahjong-seven-sage.vercel.app',
    color: 'from-emerald-500 to-teal-500',
    featured: true,
  },
  {
    title: 'FRED Economic Dashboard',
    description:
      'Economic data dashboard pulling live indicators — GDP, unemployment, inflation, and interest rates — from the Federal Reserve API, visualized with Chart.js.',
    tags: ['JavaScript', 'Chart.js', 'FRED API', 'Vercel'],
    github: 'https://github.com/ishtiaqa1/Fred-DashBoard',
    live: 'https://freddashboard.vercel.app/',
    color: 'from-cyan-500 to-blue-500',
    featured: true,
  },
  {
    title: 'MangoHub',
    description:
      'Anime and manga discovery app built in one week with a collaborative team. Uses the Jikan API to serve top-ranked titles, ongoing series, trailer modals, and a toggle between modes.',
    tags: ['React', 'Jikan API', 'JavaScript'],
    github: 'https://github.com/ishtiaq-william-mls/mod-4-project',
    live: 'https://ishtiaq-william-mls.github.io/mod-4-project/',
    color: 'from-pink-500 to-rose-500',
    featured: false,
  },
  {
    title: 'Rock Paper Scissors CLI',
    description:
      'Command-line game built with clean OOP architecture and file-based persistence to track win/loss statistics across sessions.',
    tags: ['Node.js', 'JavaScript', 'CLI', 'OOP'],
    github: 'https://github.com/ishtiaqa1/swe-project-1-cli-app',
    live: null,
    color: 'from-amber-500 to-orange-500',
    featured: false,
  },
]

function ProjectCard({ title, description, tags, github, live, color, featured, index }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`bg-surface rounded-2xl overflow-hidden card-hover flex flex-col transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${color}`} />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          {featured && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium ml-2 shrink-0">
              Featured
            </span>
          )}
        </div>
        <p className="text-muted text-sm leading-relaxed flex-1">{description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-muted font-medium border border-white/10"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-4 mt-5 pt-4 border-t border-white/5">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-sm text-muted hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.84 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Code
          </a>
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm text-primary hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-gradient">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-16" />

        <div className="grid sm:grid-cols-2 gap-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} {...p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
