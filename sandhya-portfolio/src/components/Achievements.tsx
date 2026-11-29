import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Building2,
  CalendarDays,
  Clock,
  ExternalLink,
  Download,
} from 'lucide-react';
import './Achievements.css';

gsap.registerPlugin(ScrollTrigger);

const CERTIFICATE = '/Certificates/3d-animation-internship.pdf';

const Achievements = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      tl.from('.achievement-heading', {
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: 'power3.out',
      })
        .from(
          '.achievement-showcase',
          {
            opacity: 0,
            scale: 0.94,
            y: 50,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.35'
        )
        .from(
          '.achievement-side-panel',
          {
            x: -100,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .from(
          '.achievement-details',
          {
            x: -50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .from(
          '.achievement-preview-area',
          {
            x: 80,
            opacity: 0,
            scale: 0.85,
            duration: 1,
            ease: 'back.out(1.4)',
          },
          '-=0.6'
        )
        .from(
          '.achievement-btn',
          {
            y: 30,
            opacity: 0,
            stagger: 0.2,
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.3'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      className="achievement-section"
      ref={sectionRef}
    >
      <div className="achievement-decoration decoration-one" />
      <div className="achievement-decoration decoration-two" />

      {/* Heading */}
      <div className="achievement-heading">
        <div className="achievement-eyebrow">
          <Award size={16} />
          <span>MY ACHIEVEMENTS</span>
        </div>

        <h2>
          Achievements & <span>Certifications</span>
        </h2>

        <p>
          Milestones, recognitions and certifications that reflect my skills and growth.
        </p>

        <div className="achievement-heading-line" />
      </div>

      {/* Achievement Card */}
      <div className="achievement-showcase">

        {/* Glossy Red Side Panel */}
        <div className="achievement-side-panel">
          <div className="achievement-award">
            <Award size={80} strokeWidth={1.5} />
            <span className="award-star">✦</span>
          </div>

          <div className="side-panel-text">
            <span>LEARNING</span>
            <span>GROWING</span>
            <span>CREATING</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="achievement-main-card">

          <div className="achievement-details">
            <span className="certificate-label">
              <Award size={14} />
              INTERNSHIP CERTIFICATE
            </span>

            <h3>3D Animation Artist Internship</h3>

            <div className="achievement-company">
              <Building2 size={18} />
              <span>EMC Advertising Agency</span>
              <span className="company-dot">·</span>
              <span>Calicut</span>
            </div>

            <p className="achievement-description">
              Completed a 60-hour internship contributing to motion
              graphics and animation content for marketing and promotional
              projects. Developed creative thinking, design skills and
              visual storytelling.
            </p>

            {/* Date and Duration */}
            <div className="achievement-meta">
              <div className="meta-item">
                <CalendarDays size={18} />
                <span>June 2025</span>
              </div>

              <div className="meta-divider" />

              <div className="meta-item">
                <Clock size={18} />
                <span>60 Hours</span>
              </div>
            </div>

            {/* BOTH BUTTONS */}
            <div className="achievement-buttons">
              <a
                href={CERTIFICATE}
                target="_blank"
                rel="noopener noreferrer"
                className="achievement-btn achievement-btn-primary"
              >
                <ExternalLink size={18} />
                <span>View Certificate</span>
                <span className="btn-arrow">↗</span>
              </a>

              <a
                href={CERTIFICATE}
                download="3D-Animation-Internship-Certificate.pdf"
                className="achievement-btn achievement-btn-secondary"
              >
                <Download size={18} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Certificate Preview */}
          <div className="achievement-preview-area">
            <div className="certificate-preview">
              <iframe
                src={`${CERTIFICATE}#toolbar=0&navpanes=0&scrollbar=0`}
                title="Internship Certificate Preview"
              />

              <div className="certificate-preview-overlay" />
            </div>

            <div className="preview-caption">
              <Award size={15} />
              <span>Certificate of Completion</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;