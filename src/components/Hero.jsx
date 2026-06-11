import { useState, useEffect, useRef } from 'react'

const roles = ['Software Engineer', 'Full-Stack Developer', 'Data Enthusiast', 'Problem Solver']

const stats = [
  { value: '5+', label: 'Projects Shipped' },
  { value: '2.34k+', label: 'Monthly Visitors' },
  { value: 'CS & Econ', label: 'Dual Degree' },
]

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const current = roles[roleIdx]
    if (!deleting && displayed === current) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed === '') {
      setDeleting(false)
      setRoleIdx((i) => (i + 1) % roles.length)
    } else {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(
          deleting
            ? current.slice(0, displayed.length - 1)
            : current.slice(0, displayed.length + 1)
        )
      }, deleting ? 45 : 85)
    }
    return () => clearTimeout(timeoutRef.current)
  }, [displayed, deleting, roleIdx])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6"
    >
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid opacity-40 pointer-events-none" />

      {/* Glow blobs */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-primary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Available badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for Opportunities
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
          Ishtiaq Akanda
        </h1>

        {/* Typing animation */}
        <div className="h-10 flex items-center justify-center mb-6">
          <p className="text-2xl md:text-3xl font-semibold text-gradient">
            {displayed}
            <span className="animate-pulse ml-0.5 text-primary">|</span>
          </p>
        </div>

        <p className="text-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          First-generation Bengali-American engineer from the Bronx. CS &amp; Economics at
          University at Buffalo, now a Software Engineering Fellow at Marcy Lab School.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/80 transition-colors"
          >
            View My Work
          </a>
          <a
            href="https://www.linkedin.com/in/ishtiaq-akanda/"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3 rounded-full border border-primary text-primary font-semibold hover:bg-primary/10 transition-colors"
          >
            Download Resume
          </a>
        </div>

        {/* Stats strip */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-extrabold text-white">{value}</p>
              <p className="text-xs text-muted uppercase tracking-wider mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce text-muted text-xs">
        <span>Scroll</span>
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
