import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  GraduationCap,
  BookOpen,
  School,
  MapPin,
  Sparkles,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const educationData = [
  {
    year: '2026 – Present',
    title: 'Master of Business Administration',
    subtitle: 'General MBA · HR & Digital Marketing',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab, India',
    status: 'Currently Pursuing',
    icon: GraduationCap,
    side: 'right',
  },
  {
    year: '2023 – 2026',
    title: 'Bachelor of Arts',
    subtitle: 'English Major and Computer Animation',
    institution: 'St. Aloysius (Deemed to be University)',
    location: 'Mangaluru, India',
    status: 'Completed · 7.94 CGPA',
    icon: BookOpen,
    side: 'left',
  },
  {
    year: '2021 – 2023',
    title: 'Higher Secondary Education',
    subtitle: 'Biological Science · 91%',
    institution: 'KPMSM HSS, Ulliyeri',
    location: 'Kozhikode, Kerala, India',
    status: 'Completed',
    icon: School,
    side: 'right',
  },
]

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      /* Heading reveal */
      gsap.from('.edu-heading', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      })

      /* Timeline line time-lapse */
      gsap.fromTo(
        '.edu-line-light',
        {
          scaleY: 0,
          transformOrigin: 'top',
        },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.edu-timeline',
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          },
        }
      )

      /* Cap reveal */
      gsap.from('.edu-floating-cap', {
        opacity: 0,
        scale: 0.5,
        y: 40,
        duration: 1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.edu-cap-area',
          start: 'top 85%',
        },
      })

      /* Floating graduation cap */
      gsap.to('.edu-floating-cap', {
        y: -12,
        rotate: 3,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      /* Glow animation */
      gsap.to('.edu-cap-glow', {
        opacity: 0.7,
        scale: 1.15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      /* Cards reveal on scroll */
      const cards = gsap.utils.toArray<HTMLElement>('.edu-card')

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            scale: 0.92,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 55%',
              scrub: 1,
            },
          }
        )
      })

      /* Timeline dot animation */
      const dots = gsap.utils.toArray<HTMLElement>('.edu-dot')

      dots.forEach((dot) => {
        gsap.fromTo(
          dot,
          {
            scale: 0,
          },
          {
            scale: 1,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: dot,
              start: 'top 85%',
              end: 'top 65%',
              scrub: 1,
            },
          }
        )
      })

      /* Background particles */
      gsap.to('.edu-particles', {
        rotate: 360,
        duration: 30,
        repeat: -1,
        ease: 'none',
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="education-cinematic"
      id="education"
      ref={sectionRef}
    >
      <div className="edu-bg-glow edu-bg-glow-one" />
      <div className="edu-bg-glow edu-bg-glow-two" />
      <div className="edu-grid-bg" />

      <div className="edu-container">

        {/* HEADING */}
        <div className="edu-heading">
          <div className="edu-eyebrow">
            <GraduationCap size={15} />
            <span>ACADEMIC FOUNDATION</span>
          </div>

          <h2>
            EDUCATION<span>.</span>
          </h2>

          <p>
            Learning, growing, and building a foundation for the future.
          </p>

          <div className="edu-heading-line" />
        </div>

        {/* TIMELINE */}
        <div className="edu-timeline">

          {/* Timeline line */}
          <div className="edu-line">
            <div className="edu-line-light" />
          </div>

          {/* Graduation cap */}
          <div className="edu-cap-area">
            <div className="edu-cap-glow" />

            <div className="edu-floating-cap">
              <GraduationCap size={80} strokeWidth={1.2} />
            </div>

            <div className="edu-cap-circle">
              <span>ACADEMIC</span>
              <span>JOURNEY</span>
            </div>
          </div>

          {/* Education cards */}
          {educationData.map((item) => {
            const Icon = item.icon

            return (
              <div
                className={`edu-timeline-item edu-${item.side}`}
                key={item.title}
              >
                {/* Timeline dot */}
                <div className="edu-dot">
                  <span />
                </div>

                {/* Year */}
                <div className="edu-year">
                  {item.year}
                </div>

                {/* Card */}
                <article className="edu-card">
                  <div className="edu-card-glow" />

                  <div className="edu-card-top">
                    <div className="edu-icon">
                      <Icon size={20} />
                    </div>

                    <span className="edu-status">
                      {item.status}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p className="edu-subtitle">
                    {item.subtitle}
                  </p>

                  <div className="edu-card-divider" />

                  <div className="edu-institution">
                    <BookOpen size={14} />
                    <span>{item.institution}</span>
                  </div>

                  <div className="edu-location">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>

                  <div className="edu-card-footer">
                    <Sparkles size={14} />
                    <span>ACADEMIC JOURNEY</span>
                  </div>
                </article>
              </div>
            )
          })}
        </div>

        {/* FOOTER */}
        <div className="edu-footer">
          <div />
          <span>LEARNING NEVER STOPS.</span>
          <Sparkles size={15} />
        </div>

      </div>
    </section>
  )
}