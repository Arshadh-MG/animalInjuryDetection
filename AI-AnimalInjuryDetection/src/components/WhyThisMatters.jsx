import React, { useEffect, useRef } from 'react'

const WhyThisMatters = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-animate]').forEach((el, i) => {
              setTimeout(() => {
                el.style.opacity = '1'
                el.style.transform = 'translateY(0)'
              }, i * 100)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: '⚡', number: '3', suffix: '×', label: 'Faster injury identification vs. unaided assessment' },
    { icon: '🎯', number: '89', suffix: '%', label: 'Accuracy in detecting common trauma patterns' },
    { icon: '🕐', number: '24/7', suffix: '', label: 'Available to field rescuers in any condition' },
  ]

  return (
    <section ref={sectionRef} className="bg-emerald-50 py-20 px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute -top-16 -right-16 w-96 h-96 bg-emerald-100 rounded-full opacity-50 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-emerald-100 rounded-full opacity-40 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>
          <div
            data-animate
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            className="flex items-center gap-2 mb-5"
          >
            <span className="w-5 h-0.5 bg-emerald-500 rounded-full" />
            <span className="text-xs font-semibold tracking-widest uppercase text-emerald-600">
              Why This Matters
            </span>
          </div>

          <h2
            data-animate
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight tracking-tight mb-5"
          >
            Animals cannot speak<br />
            when they are{' '}
            <span className="text-emerald-500 relative inline-block">
              injured.
              <span className="absolute bottom-0.5 left-0 w-full h-0.5 bg-emerald-300 rounded-full opacity-60" />
            </span>
          </h2>

          <p
            data-animate
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
            className="text-slate-500 text-base leading-relaxed max-w-sm"
          >
            This AI system helps rescuers quickly identify injuries and respond
            faster — improving outcomes for animals that cannot ask for help.
          </p>
        </div>

        {/* Right — Stat Cards */}
        <div className="flex flex-col gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              data-animate
              style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
              className="group bg-white border border-emerald-100 rounded-2xl px-6 py-5 flex items-center gap-5 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-300 cursor-default relative overflow-hidden"
            >
              {/* Hover stripe */}
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-emerald-200 rounded-r-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-xl flex-shrink-0">
                {stat.icon}
              </div>

              {/* Text */}
              <div>
                <div className="text-2xl font-bold text-slate-900 leading-none mb-1 tracking-tight">
                  {stat.number}<span className="text-emerald-500">{stat.suffix}</span>
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyThisMatters