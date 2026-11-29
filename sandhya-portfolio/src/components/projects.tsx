import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Sparkles,
  Layers3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const projectData = [
  {
    category: 'ADVERTISING & DESIGN',
    title: 'Advertising & Brand-Focused Graphic Design',
    company: 'EMC Advertising · Internship',
    description:
      'Practical design work completed during an internship at EMC Advertising, including professional posters and brand-focused graphic assets.',
    details: [
      'Context: Advertising and design internship at EMC Advertising',
      'Work: Designed professional posters and brand-focused graphic assets',
      'Tools: Adobe Creative Suite',
    ],
    tags: ['Graphic Design', 'Adobe Creative Suite', 'Branding'],
    number: '01',
  },
  {
    category: 'DATA & ANALYTICS',
    title: 'Data Analytics & Business Insights',
    company: 'Academic & Learning Projects',
    description:
      'Explored data analysis and visualization concepts to understand datasets, identify patterns, and communicate insights.',
    details: [
      'Context: Data analysis and academic learning',
      'Work: Data exploration and insight interpretation',
      'Tools: Excel and data visualization tools',
    ],
    tags: ['Data Analysis', 'Excel', 'Visualization'],
    number: '02',
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const project = projectData[active]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.projects-heading > *', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })

      gsap.from('.projects-main-card', {
        y: 100,
        opacity: 0,
        scale: 0.94,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-main-card',
          start: 'top 85%',
        },
      })

      gsap.from('.projects-decoration', {
        scale: 0,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!cardRef.current) return

    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        y: 35,
        scale: 0.97,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        ease: 'power3.out',
      }
    )
  }, [active])

  const nextProject = () => {
    setActive((prev) => (prev + 1) % projectData.length)
  }

  const prevProject = () => {
    setActive(
      (prev) => (prev - 1 + projectData.length) % projectData.length
    )
  }

  return (
    <section
      ref={sectionRef}
      className="projects-premium"
      id="projects"
    >
      <div className="projects-decoration projects-decoration-one" />
      <div className="projects-decoration projects-decoration-two" />
      <div className="projects-decoration projects-decoration-three" />

      <div className="projects-wrapper">

        {/* HEADER */}

        <div className="projects-heading">
          <span className="projects-eyebrow">
            <Layers3 size={15} />
            ACADEMIC & PRACTICAL WORK
          </span>

          <h2>
            PROJECT <span>LAB</span>
          </h2>

          <p>
            Where ideas, creativity, and learning turn into practical work.
          </p>

          <div className="projects-heading-line" />
        </div>

        {/* PROJECT SELECTOR */}

        <div className="projects-selector">
          {projectData.map((p, i) => (
            <button
              key={p.number}
              onClick={() => setActive(i)}
              className={`projects-tab ${
                active === i ? 'active' : ''
              }`}
            >
              <span>{p.number}</span>
              {p.category}
            </button>
          ))}
        </div>

        {/* MAIN CARD */}

        <div className="projects-main-card" ref={cardRef}>

          <div className="projects-card-top">
            <div className="projects-card-label">
              <Sparkles size={14} />
              FEATURED PROJECT
            </div>

            <span className="projects-company">
              {project.company}
            </span>
          </div>

          <div className="projects-title-area">
            <div className="projects-number">
              {project.number}
            </div>

            <h3>{project.title}</h3>
          </div>

          <p className="projects-description">
            {project.description}
          </p>

          {/* DETAIL BOXES */}

          <div className="projects-details">
            {project.details.map((detail, i) => (
              <div
                className="projects-detail-box"
                key={detail}
              >
                <span className="projects-detail-number">
                  0{i + 1}
                </span>

                <p>{detail}</p>

                <div className="projects-detail-line" />
              </div>
            ))}
          </div>

          {/* TAGS */}

          <div className="projects-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          {/* FOOTER */}

          <div className="projects-card-footer">
            <span>
              PROJECT {active + 1} / {projectData.length}
            </span>

            <div className="projects-navigation">
              <button
                onClick={prevProject}
                aria-label="Previous project"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={nextProject}
                aria-label="Next project"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM */}

        <div className="projects-bottom">
          <span>CREATIVITY</span>
          <span className="projects-bottom-dot" />
          <span>LEARNING</span>
          <span className="projects-bottom-dot" />
          <span>GROWTH</span>
        </div>

      </div>
    </section>
  )
}