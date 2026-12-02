import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  TrendingUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  {
    year: '2021',
    range: '2021 – 2023',
    title: 'Higher Secondary',
    subtitle: 'Biological Science',
    description:
      'Completed higher secondary education in Biological Science with 91% at KPMSM HSS, Ulliyeri, Calicut, Kerala.',
    icon: GraduationCap,
    stat: '91%',
    label: 'ACADEMIC SCORE',
  },
  {
  year: '2023',
  range: '2023 – 2026',
  title: 'Bachelor of Arts',
  subtitle: 'English Major and Computer Animation',
  description:
    'Completed a Bachelor of Arts (B.A.) in English Major and Computer Animation at St. Aloysius (Deemed to be University), Mangaluru, with a CGPA of 7.94.',
  icon: Code2,
  stat: '7.94',
  label: 'CGPA',
},
  {
    year: '2025',
    range: 'EXPERIENCE',
    title: 'Internship',
    subtitle: 'Advertising & Design',
    description:
      'Explored practical exposure through internship experience in advertising and design.',
    icon: BriefcaseBusiness,
    stat: 'EXP',
    label: 'EXPERIENCE',
  },
  {
    year: '2026',
    range: '2026 – PRESENT',
    title: 'Master of Business Administration',
    subtitle: 'HR & Digital Marketing',
    description:
      'Currently pursuing an MBA at Lovely Professional University to develop management, business and professional skills.',
    icon: TrendingUp,
    stat: 'MBA',
    label: 'CURRENT',
  },
]

export default function Journey() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const current = milestones[active]
  const Icon = current.icon

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.journey-editorial', {
        opacity: 0,
        scale: 0.92,
        y: 80,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      gsap.from('.journey-editorial-left', {
        x: -60,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      gsap.from('.journey-editorial-year', {
        x: 80,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      gsap.from('.journey-editorial-center', {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1.5,
        delay: 0.4,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      gsap.to('.journey-editorial-orbit', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
      })

      gsap.to('.journey-editorial-glow', {
        scale: 1.4,
        opacity: 0.4,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const change = (index: number) => {
    if (index === active) return

    const panel = panelRef.current

    if (!panel) {
      setActive(index)
      return
    }

    gsap.to(panel, {
      opacity: 0,
      y: 15,
      duration: 0.2,
      onComplete: () => {
        setActive(index)

        gsap.fromTo(
          panel,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
          }
        )
      },
    })
  }

  const next = () => change((active + 1) % milestones.length)
  const prev = () =>
    change((active - 1 + milestones.length) % milestones.length)

  return (
    <section className="journey-editorial-section" id="journey" ref={sectionRef}>
      <div className="journey-editorial">

        {/* Left Content */}
        <div className="journey-editorial-left">
          <span className="journey-editorial-small">
            MY PERSONAL TIMELINE
          </span>

          <h2>
            Key Turning
            <br />
            <span>Points &</span>
            <br />
            Achievements
          </h2>

          <p>
            Every chapter has shaped who I am
            <br />
            and who I am becoming.
          </p>

          <div className="journey-editorial-navigation">
            <button onClick={prev} aria-label="Previous">
              <ChevronLeft size={18} />
            </button>

            <button onClick={next} aria-label="Next">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Center Timeline */}
        <div className="journey-editorial-center">
          <div className="journey-editorial-orbit">
            <div className="journey-editorial-orbit-dot" />
          </div>

          <div className="journey-editorial-line">
            <div
              className="journey-editorial-line-progress"
              style={{ height: `${((active + 1) / milestones.length) * 100}%` }}
            />
          </div>

          <div className="journey-editorial-center-icon">
            <Icon size={24} />
          </div>

          <div className="journey-editorial-bottom-arc" />

          {milestones.map((item, index) => (
            <button
              key={item.year + item.title}
              className={`journey-editorial-marker marker-${index} ${
                active === index ? 'active' : ''
              }`}
              onClick={() => change(index)}
              aria-label={`Select ${item.title}`}
            >
              <span />
            </button>
          ))}
        </div>

        {/* Right Content */}
        <div className="journey-editorial-right" ref={panelRef}>
          <div className="journey-editorial-top">
            <div className="journey-editorial-year">
              {current.year}
            </div>

            <span className="journey-editorial-range">
              {current.range}
            </span>

            <div className="journey-editorial-top-details">
              <span>{current.title}</span>
              <span>{current.subtitle}</span>
            </div>
          </div>

          <button
            className="journey-editorial-open"
            onClick={next}
            aria-label="Explore next milestone"
          >
            <ArrowUpRight size={22} />
          </button>

          <div className="journey-editorial-bottom">
            <div className="journey-editorial-year">
              {current.year}
            </div>

            <div className="journey-editorial-description">
              {current.description}
            </div>

            <div className="journey-editorial-stat">
              <span>{current.stat}</span>
              <small>{current.label}</small>
            </div>
          </div>

          <div className="journey-editorial-counter">
            <span>{active + 1}</span>
            <span className="journey-editorial-counter-line" />
            <span>{milestones.length}</span>
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="journey-editorial-bottom-nav">
          {milestones.map((item, index) => (
            <button
              key={item.title}
              onClick={() => change(index)}
              className={active === index ? 'active' : ''}
            >
              {item.year}
            </button>
          ))}
        </div>

        <div className="journey-editorial-glow" />
      </div>
    </section>
  )
}