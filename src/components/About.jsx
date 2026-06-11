import { useReveal } from '../hooks/useReveal'

export default function About() {
  const [ref, visible] = useReveal()

  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          About <span className="text-gradient">Me</span>
        </h2>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-16" />

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-16 items-start transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Left column */}
          <div className="space-y-6">
            {/* Avatar */}
            <div className="flex justify-center md:justify-start">
              <div className="relative w-48 h-48">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-violet-500 rotate-6" />
                <div className="relative w-full h-full rounded-2xl bg-surface flex items-center justify-center text-6xl font-bold text-gradient">
                  IA
                </div>
              </div>
            </div>

            {/* Education cards */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-surface rounded-xl p-4 border border-primary/10">
                <span className="text-xl mt-0.5">🎓</span>
                <div>
                  <p className="text-white font-semibold text-sm">University at Buffalo</p>
                  <p className="text-muted text-xs mt-0.5">Computer Science &amp; Economics</p>
                  <p className="text-primary text-xs font-medium mt-1">100+ Credits Completed</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-surface rounded-xl p-4 border border-primary/10">
                <span className="text-xl mt-0.5">⚡</span>
                <div>
                  <p className="text-white font-semibold text-sm">Marcy Lab School</p>
                  <p className="text-muted text-xs mt-0.5">Software Engineering Fellow</p>
                  <p className="text-primary text-xs font-medium mt-1">Current</p>
                </div>
              </div>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Location', value: 'Bronx, NY' },
                { label: 'Email', value: 'ishtiaqa2003@gmail.com' },
                { label: 'Status', value: 'Open to work' },
                { label: 'Interests', value: 'Data · Anime · Finance' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-surface/60 rounded-lg p-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-0.5">
                    {label}
                  </span>
                  <p className="text-white text-xs break-all">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5 text-muted leading-relaxed">
            <p className="text-lg text-white/90 font-medium leading-relaxed">
              I'm a software engineer who sits at the intersection of technology and economics —
              a combination most engineers don't have.
            </p>
            <p>
              My path into tech started with tinkering in browser dev tools and grew into a
              genuine love for building things — from economic data dashboards that visualize
              live Federal Reserve data, to multiplayer games built with a team of five. I
              studied Computer Science and Economics at the University at Buffalo, completing
              100+ credits, before deepening my engineering craft at Marcy Lab School.
            </p>
            <p>
              Being first-generation Bengali-American from the Bronx shapes how I approach
              problems: resourcefully, with purpose, and with the people who'll use what I
              build in mind.
            </p>
            <p>
              Outside of code you'll find me deep in anime and manga, tracking macroeconomic
              trends, or exploring data engineering pipelines.
            </p>

            <div className="flex gap-3 pt-2">
              <a
                href="https://www.linkedin.com/in/ishtiaq-akanda/"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/80 transition-colors"
              >
                Download Resume
              </a>
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-full border border-white/20 text-white font-semibold text-sm hover:border-primary hover:text-primary transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
