
import { useEffect, useRef } from 'react'
import { ArrowRight, Sparkles, Mail } from 'lucide-react'
import { gsap } from 'gsap'

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.aura-copy > *', {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      })

      gsap.from('.aura-photo', {
        x: 80,
        opacity: 0,
        scale: 0.94,
        duration: 1.3,
        delay: 0.2,
        ease: 'power3.out'
      })

      gsap.to('.aura-orb', {
        scale: 1.25,
        opacity: 0.7,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })

      gsap.to('.aura-particle', {
        y: -30,
        opacity: 0.8,
        duration: 2.5,
        stagger: 0.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })

      gsap.to('.aura-photo', {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })

      gsap.to('.aura-shard', {
        opacity: 0.65,
        duration: 2.5,
        stagger: 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="aura-hero" id="home" ref={root}>

      {/* Background effects */}
      <div className="aura-background">
        <div className="aura-orb" />

        {Array.from({ length: 18 }).map((_, i) => (
          <span className="aura-particle" key={i} />
        ))}
      </div>

      {/* Main hero */}
      <div className="aura-card">

        {/* Geometric decorations */}
        <div className="aura-shard shard-one" />
        <div className="aura-shard shard-two" />
        <div className="aura-shard shard-three" />

        {/* Left content */}
        <div className="aura-copy">

          <span className="aura-label">
            MBA • HR • DIGITAL MARKETING
          </span>

          <h1>
            SANDHYA <span>J S</span>
          </h1>

          <h2>
            MBA STUDENT <i>/</i> ASPIRING PROFESSIONAL
          </h2>

          <p>
            Connecting Creativity, People and Business
            to Create Meaningful Impact.
          </p>

          <div className="aura-actions">

            <a href="#journey" className="aura-primary">
              EXPLORE MY JOURNEY
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="aura-secondary">
              GET IN TOUCH
              <Mail size={18} />
            </a>

          </div>
        </div>

        {/* Right portrait */}
        <div className="aura-photo">

          <div className="photo-glow" />

          <img
            src="/images/sandhya.png"
            alt="Sandhya J S"
            className="sandhya-portrait"
          />

        </div>

      </div>

      {/* Bottom text */}
      <div className="aura-bottom-text">
        <Sparkles size={15} />
        CREATIVITY • PEOPLE • BUSINESS • GROWTH
      </div>

    </section>
  )
}
