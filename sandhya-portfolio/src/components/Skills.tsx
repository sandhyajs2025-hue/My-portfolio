import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Sparkles,
  Palette,
  Monitor,
  Users,
  Languages,
  ArrowUpRight,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const skillGroups = [
  {
    title: 'Creative & Design',
    icon: Palette,
    number: '01',
    skills: ['Graphic Design', '3D Modelling', 'Typography & Layout', 'Digital Visuals'],
  },
  {
    title: 'Software & Editing',
    icon: Monitor,
    number: '02',
    skills: ['Adobe Photoshop', 'Adobe Premiere Pro', 'Adobe After Effects', 'Video Editing'],
  },
  {
    title: 'Business & People',
    icon: Users,
    number: '03',
    skills: ['Communication', 'Brand Management', 'Social Media Marketing', 'Content Creation'],
  },
]

const languages = ['English', 'Malayalam', 'Hindi']

const interests = [
  'Digital Marketing',
  'Brand Management',
  'Social Media Strategy',
  'Content Creation',
  'Fashion Branding',
  'Entrepreneurship',
]

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills-new-heading > *', {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })

      gsap.from('.skills-new-card', {
  opacity: 0,
  y: 120,
  rotateX: 18,
  scale: 0.85,
  filter: 'blur(8px)',
  stagger: 0.25,
  duration: 1.4,
  ease: 'power4.out',
  scrollTrigger: {
    trigger: '.skills-new-grid',
    start: 'top 80%',
  },
})

      gsap.from('.skills-bottom-panel', {
        opacity: 0,
        y: 60,
        stagger: 0.2,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-bottom-grid',
          start: 'top 85%',
        },
      })

      gsap.to('.skills-floating-orb-one', {
        y: -35,
        x: 20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.skills-floating-orb-two', {
        y: 35,
        x: -20,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.skills-heading-accent', {
        scaleX: 1.5,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        transformOrigin: 'center',
        ease: 'sine.inOut',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      className="skills-new-section"
      id="skills"
      ref={sectionRef}
    >
      <div className="skills-floating-orb skills-floating-orb-one" />
      <div className="skills-floating-orb skills-floating-orb-two" />

      <div className="skills-new-container">

        {/* HEADER */}

        <div className="skills-new-heading">
          <span className="skills-new-eyebrow">
            <Sparkles size={15} />
            CAPABILITIES & DEVELOPMENT
          </span>

          <h2>
            SKILLS<span className="skills-title-dot">.</span>
          </h2>

          <p>
            Creativity, technology and people — skills shaping my professional growth.
          </p>

          <div className="skills-heading-accent" />
        </div>

        {/* SKILLS CARDS */}

        <div className="skills-new-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <article
                className="skills-new-card"
                key={group.title}
              >
                <div className="skills-card-top">
                  <span className="skills-card-number">
                    {group.number}
                  </span>

                  <div className="skills-card-icon">
                    <Icon size={25} />
                  </div>

                  <ArrowUpRight className="skills-card-arrow" size={22} />
                </div>

                <h3>{group.title}</h3>

                <div className="skills-card-divider" />

                <div className="skills-new-pills">
                  {group.skills.map((skill, i) => (
                    <span
                      key={skill}
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="skills-card-glow" />
              </article>
            )
          })}
        </div>

        {/* BOTTOM PANELS */}

        <div className="skills-bottom-grid">

          {/* LANGUAGES */}

          <div className="skills-bottom-panel skills-language-panel">
            <div className="skills-panel-heading">
              <div className="skills-panel-icon">
                <Languages size={20} />
              </div>

              <div>
                <span className="skills-panel-label">
                  COMMUNICATION
                </span>
                <h3>Languages</h3>
              </div>
            </div>

            <div className="skills-language-list">
              {languages.map((language, i) => (
                <div
                  className="skills-language-item"
                  key={language}
                >
                  <span className="skills-language-index">
                    0{i + 1}
                  </span>

                  <span>{language}</span>

                  <div className="skills-language-line" />
                </div>
              ))}
            </div>
          </div>

          {/* INTERESTS */}

          <div className="skills-bottom-panel skills-interest-panel">
            <div className="skills-panel-heading">
              <div className="skills-panel-icon">
                <Sparkles size={20} />
              </div>

              <div>
                <span className="skills-panel-label">
                  FUTURE DIRECTION
                </span>
                <h3>Areas of Interest</h3>
              </div>
            </div>

            <div className="skills-interest-tags">
              {interests.map((interest, i) => (
                <span
                  key={interest}
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* FOOTER */}

        <div className="skills-new-footer">
          <div className="skills-footer-line" />

          <span>
            ALWAYS LEARNING. ALWAYS EVOLVING.
          </span>

          <Sparkles size={15} />
        </div>

      </div>
    </section>
  )
}