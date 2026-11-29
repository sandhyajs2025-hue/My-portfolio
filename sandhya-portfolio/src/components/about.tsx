import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Users, Target, Lightbulb, MessageCircle, ArrowUpRight, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.about-ref-photo-wrap', {
        y: 55, x: -30, rotate: -8, opacity: 0, duration: 1.1,
        ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      })
      gsap.from('.about-ref-copy > *', {
        y: 25, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      })
      gsap.from('.about-ref-focus-card', {
        y: 35, rotate: 3, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-ref-focus', start: 'top 85%' }
      })
      gsap.to('.about-ref-orbit', { rotate: 360, duration: 24, repeat: -1, ease: 'none' })
      gsap.to('.about-ref-red-disc', { y: -8, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cards = [
    { label: 'PEOPLE & CULTURE', title: <>People<br />& Culture</>, icon: Users },
    { label: 'BRANDS & STRATEGY', title: <>Brands<br />& Strategy</>, icon: Target },
    { label: 'DESIGN & IDEAS', title: <>Design<br />& Ideas</>, icon: Lightbulb },
    { label: 'CONNECT & COLLABORATE', title: <>Connect &<br />Collaborate</>, icon: MessageCircle },
  ]

  return (
    <section className="about-reference section-shell" id="about" ref={sectionRef}>
      <div className="about-ref-bg-glow" />
      <div className="about-ref-layout">
        <div className="about-ref-visual">
          <div className="about-ref-red-disc" />
          <div className="about-ref-orbit"><span /></div>
          <div className="about-ref-photo-wrap">
            <div className="about-ref-photo-frame">
              <img src="/images/sandhya.png" alt={profile.name} />
            </div>
            <div className="about-ref-nameplate">
              <div><strong>{profile.name}</strong><small>MBA Candidate</small></div>
              <a href="#contact" aria-label="Contact"><ArrowUpRight size={19} /></a>
            </div>
          </div>
          <span className="about-ref-side-label">PEOPLE · IDEAS · IMPACT</span>
        </div>

        <div className="about-ref-copy">
          <div className="about-ref-eyebrow"><Sparkles size={13} /> ABOUT ME <span /></div>
          <h2>A mind between<br /><em>creativity</em> & business.</h2>
          <p>I'm {profile.name}, an MBA learner with a creative background and a growing interest in <strong>people, brands and strategy.</strong> I enjoy connecting ideas, people and business to create meaningful impact.</p>
          <div className="about-ref-focus">
            {cards.map(({ label, title, icon: Icon }, i) => (
              <article className="about-ref-focus-card" key={label}>
                <span className="about-ref-card-icon"><Icon size={20} /></span>
                <span className="about-ref-card-index">0{i + 1}</span>
                <h3>{title}</h3>
                <small>{label}</small>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="about-ref-bottom-strip">
        <div><span className="about-ref-strip-icon">✦</span><small>BACKGROUND</small><strong>Creative & Business</strong></div>
        <div><span className="about-ref-strip-icon">◎</span><small>CAREER FOCUS</small><strong>HR · Digital Marketing</strong></div>
        <div><span className="about-ref-strip-icon">⌖</span><small>BASED IN</small><strong>{profile.location}</strong></div>
      </div>
    </section>
  )
}
export default About
