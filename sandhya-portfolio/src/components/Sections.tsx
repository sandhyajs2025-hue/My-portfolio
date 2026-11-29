import { About } from './About'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  GraduationCap,
  BriefcaseBusiness,
  Lightbulb,
  Users,
  Target,
  MessageCircle,
  Brain,
  TrendingUp,
  BookOpen,
  Award,
  Mail,
  Linkedin,
  MapPin,
  ChevronDown,
  Sparkles
} from 'lucide-react'

import {
  achievements,
  areasOfInterest,
  certifications,
  education,
  experiences,
  journey,
  languages,
  profile,
  projects,
  skillGroups
} from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

const pillars = [
  {
    icon: Users,
    tag: 'PEOPLE FOCUS',
    title: 'HR Enthusiast',
    text: 'Interested in how organisations attract, support, and develop people.',
    more: 'Areas to explore include recruitment, onboarding, employee engagement, learning and development, and workplace culture.'
  },
  {
    icon: Target,
    tag: 'BRAND FOCUS',
    title: 'Digital Marketing',
    text: 'Curious about how brands communicate and build meaningful digital connections.',
    more: 'Areas to explore include content planning, social media strategy, brand storytelling, and campaign analysis.'
  },
  {
    icon: MessageCircle,
    tag: 'INTERPERSONAL',
    title: 'Communication',
    text: 'Enjoys collaboration, exchanging ideas, and learning from different perspectives.',
    more: 'Add examples of presentations, group activities, events, or communication workshops.'
  },
  {
    icon: Brain,
    tag: 'ANALYTICAL',
    title: 'Problem Solving',
    text: 'Building the ability to understand challenges and think through possible solutions.',
    more: 'Add examples from MBA case studies, assignments, or practical projects.'
  },
  {
    icon: Lightbulb,
    tag: 'MULTI-DOMAIN',
    title: 'Adaptability',
    text: 'Open to exploring different business functions and new ways of working.',
    more: 'Highlight genuine examples of adapting to new teams, tools, subjects, or responsibilities.'
  },
  {
    icon: TrendingUp,
    tag: 'CONTINUOUS GROWTH',
    title: 'Quick Learner',
    text: 'Motivated to build knowledge through coursework, practice, and feedback.',
    more: 'List the tools, courses, and practical experiences she is actively developing.'
  }
]



// ACHIEVEMENTS SECTION

export function Achievements() {
  return (
    <section className="section-shell section-pad" id="achievements">
      <div className="center-heading">
        <span className="eyebrow">
          <Award size={14} /> HIGHLIGHTS & RECOGNITION
        </span>
        <h2>ACHIEVEMENTS</h2>
        <p>Milestones, participation, and moments worth sharing.</p>
        <i />
      </div>

      <div className="achievement-list">
        {achievements.length
          ? achievements.map((a, i) => (
            <div className="achievement-item" key={a}>
              <span>0{i + 1}</span>
              <Award />
              <b>{a}</b>
            </div>
          ))
          : (
            <p className="empty-note">
              Additional achievements can be added when Sandhya shares verified details.
            </p>
          )}
      </div>

      <div className="cert-title">
        <h3>Certifications & Workshops</h3>
        <small>Completed credentials</small>
      </div>

      <div className="cert-grid">
        {certifications.length
          ? certifications.map((c, i) => (
            <article className="cert-card" key={c.name}>
              <Award />
              <span className="tag">CERTIFICATE 0{i + 1}</span>
              <h4>{c.name}</h4>
              <b>{c.provider}</b>
              <small>{c.date}</small>
              <p>{c.note}</p>
            </article>
          ))
          : (
            <p className="empty-note">
              No certifications were listed in the supplied CV. This section can be updated when details are available.
            </p>
          )}
      </div>
    </section>
  )
}



// CONTACT SECTION

export function Contact() {
  return (
    <footer className="contact-section section-shell" id="contact">
      <div className="contact-content">
        <span className="eyebrow">LET'S CONNECT</span>

        <h2>
          Let's start a<br />
          <em>conversation.</em>
        </h2>

        <p>
          Always happy to connect, exchange ideas, and learn about opportunities in Human Resources and Digital Marketing.
        </p>

        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>
            <Mail /> {profile.email} <ArrowUpRight />
          </a>

          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <BriefcaseBusiness /> {profile.phone} <ArrowUpRight />
          </a>

          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin /> LinkedIn <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <b>{profile.name}</b>
        <span>{profile.location}</span>
        <span>© {new Date().getFullYear()} · PERSONAL PORTFOLIO</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
