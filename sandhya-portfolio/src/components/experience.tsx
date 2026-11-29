import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Check,
  Pencil,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.exp-heading-line', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      })

      gsap.from('.exp-info-card', {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      })

      gsap.from('.exp-visual', {
        x: 120,
        rotateY: -20,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      })

      gsap.from('.exp-list-item', {
        x: -30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.exp-responsibilities',
          start: 'top 85%',
        },
      })

      gsap.from('.exp-skill', {
        y: 25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        scrollTrigger: {
          trigger: '.exp-skills',
          start: 'top 90%',
        },
      })

      gsap.to('.exp-orbit', {
        rotation: 360,
        duration: 18,
        repeat: -1,
        ease: 'none',
      })

      gsap.to('.exp-floating-logo', {
        y: -14,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.exp-screen', {
        y: -10,
        rotateZ: -1,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to('.exp-glow', {
        opacity: 0.65,
        scale: 1.15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section className="experience-cinematic" id="experience" ref={sectionRef}>
      <div className="exp-background-glow" />
      <div className="exp-grid" />

      <div className="exp-main">
        {/* Heading */}
        <div className="exp-heading-line">
          <div className="exp-eyebrow">
            <BriefcaseBusiness size={16} />
            <span>PRACTICAL EXPOSURE</span>
          </div>

          <h2>
            EXPERIENCE
            <span>EXPLORER</span>
          </h2>

          <div className="exp-title-underline" />

          <p className="exp-intro">
            Real-world experience that strengthened my creativity,
            tools and professional approach.
          </p>
        </div>

        {/* Content */}
        <div className="exp-layout">
          {/* Left card */}
          <div className="exp-info-card">
            <div className="exp-card-header">
              <div className="exp-number">01</div>

              <div className="exp-company">
                <h3>EMC Advertising</h3>
                <h4>Advertising and Design Intern</h4>

                <div className="exp-meta">
                  <span>
                    <CalendarDays size={15} />
                    Internship
                  </span>

                  <span className="exp-meta-divider" />

                  <span>
                    <MapPin size={15} />
                    Calicut, Kerala
                  </span>
                </div>
              </div>

              <div className="exp-tag">INTERNSHIP</div>
            </div>

            <div className="exp-divider" />

            <p className="exp-description">
              Worked on advertising and design tasks, utilizing Adobe
              Creative Suite to create professional posters and
              brand-focused graphic assets.
            </p>

            <div className="exp-responsibilities">
              <h5>RESPONSIBILITIES & LEARNING</h5>

              <div className="exp-list-item">
                <Check size={17} />
                <span>Designed professional posters</span>
              </div>

              <div className="exp-list-item">
                <Check size={17} />
                <span>Created brand-focused graphic assets</span>
              </div>

              <div className="exp-list-item">
                <Check size={17} />
                <span>Used Adobe Creative Suite for design work</span>
              </div>
            </div>

            <div className="exp-skills">
              <div className="exp-skill">
                <Sparkles size={15} />
                Adobe Creative Suite
              </div>

              <div className="exp-skill">
                <Pencil size={15} />
                Graphic Design
              </div>

              <div className="exp-skill">
                <ImageIcon size={15} />
                Poster Design
              </div>
            </div>
          </div>

          {/* Right visual */}
          <div className="exp-visual">
            <div className="exp-glow" />

            <div className="exp-orbit">
              <span className="exp-orbit-dot" />
            </div>

            <div className="exp-floating-logo">
              <span>EMC</span>
              <small>ADVERTISING</small>
              <div className="exp-logo-line" />
            </div>

            <div className="exp-screen">
              <div className="exp-screen-top">
                <div className="exp-window-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <span className="exp-screen-file">
                  Poster_Design.ai
                </span>
              </div>

              <div className="exp-screen-content">
                <div className="exp-tools">
                  <span>◉</span>
                  <span>⌖</span>
                  <span>▧</span>
                  <span>✎</span>
                  <span>◫</span>
                  <span>◇</span>
                </div>

                <div className="exp-poster">
                  <div className="exp-poster-brand">
                    EMC <span>CREATIVE</span>
                  </div>

                  <div className="exp-poster-shape" />

                  <div className="exp-poster-title">
                    <span>CREATIVE</span>
                    <span className="exp-poster-highlight">
                      IDEAS
                    </span>
                    <span>THAT MAKE</span>
                    <span>AN IMPACT.</span>
                  </div>

                  <div className="exp-poster-bottom">
                    <div className="exp-poster-circle">EMC</div>

                    <div>
                      <small>DESIGN.</small>
                      <small>CREATE.</small>
                      <small>INSPIRE.</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="exp-visual-caption">
              <span className="exp-caption-line" />
              <span>CREATIVE WORKSPACE</span>
            </div>

            <div className="exp-visual-index">
              <span>01</span>
              <div />
              <span>EXPERIENCE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}