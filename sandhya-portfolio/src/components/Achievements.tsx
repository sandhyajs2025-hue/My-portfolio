
import React, { useEffect, useState } from "react";
import "./Achievements.css";

const certificates = Array.from(
  { length: 12 },
  (_, index) => `/certificate/certificate${index + 1}.jpeg`
);

const internshipPDF = "/certificate/3d-animation-internship.pdf";
const digitalCertificate = "/certificate/certificate13.jpeg";

type ViewerMode = "ey" | "digital" | null;

const Achievements: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerMode, setViewerMode] = useState<ViewerMode>(null);

  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [activeTitle, setActiveTitle] = useState("");
  const [activeDescription, setActiveDescription] = useState("");

  // Automatic EY slideshow
  useEffect(() => {
    if (viewerOpen || descriptionOpen) return;

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % certificates.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [viewerOpen, descriptionOpen]);

  // Keyboard controls
  useEffect(() => {
    if (!viewerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setViewerOpen(false);

      if (viewerMode === "ey" && event.key === "ArrowRight") {
        setViewerIndex((prev) => (prev + 1) % certificates.length);
      }

      if (viewerMode === "ey" && event.key === "ArrowLeft") {
        setViewerIndex(
          (prev) => (prev - 1 + certificates.length) % certificates.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewerOpen, viewerMode]);

  const openEYViewer = (index: number) => {
    setViewerMode("ey");
    setViewerIndex(index);
    setViewerOpen(true);
  };

  const openDigitalViewer = () => {
    setViewerMode("digital");
    setViewerOpen(true);
  };

  const previousViewer = () => {
    setViewerIndex(
      (prev) => (prev - 1 + certificates.length) % certificates.length
    );
  };

  const nextViewer = () => {
    setViewerIndex((prev) => (prev + 1) % certificates.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + certificates.length) % certificates.length
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % certificates.length);
  };

  const showDescription = (title: string, description: string) => {
    setActiveTitle(title);
    setActiveDescription(description);
    setDescriptionOpen(true);
  };

  const eyDescription =
    "A collection of 12 certificates earned through EY Learning Programmes. These programmes cover different topics and helped develop knowledge, explore new concepts and strengthen professional learning.";

  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">

        <header className="achievements-heading">
          <span className="achievements-eyebrow">MY MILESTONES</span>
          <h2>
            Achievements <span>& Certifications</span>
          </h2>
          <p>
            A collection of my learning experiences and accomplishments.
          </p>
        </header>

        <div className="achievements-grid">

          {/* CARD 1: INTERNSHIP */}
          <article className="achievement-gallery-card">
            <div className="gallery-card-heading">
              <span>01</span>
              <span>INTERNSHIP</span>
            </div>

            <div className="gallery-certificate">
              <iframe
                src={`${internshipPDF}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                title="3D Animation Internship Certificate"
              />
            </div>

            <div className="gallery-card-bottom">
              <div className="gallery-card-label">
                <h3>3D Animation Internship</h3>
                <span>EMC Advertising Agency</span>
              </div>

              <button
                className="description-button"
                onClick={() =>
                  showDescription(
                    "3D Animation Internship",
                    "Successfully completed a 60-hour internship programme as a 3D Animation Artist at EMC Advertising Agency, Calicut, in June 2025. Gained practical experience in animation, creative design and visual content development."
                  )
                }
              >
                View Description ↗
              </button>
            </div>

            <div className="internship-actions">
              <a
                href={internshipPDF}
                target="_blank"
                rel="noreferrer"
                className="internship-link"
              >
                View PDF
              </a>
              <a
                href={internshipPDF}
                download
                className="internship-link"
              >
                Download PDF
              </a>
            </div>
          </article>

          {/* CARD 2: EY CERTIFICATES */}
          <article className="achievement-gallery-card">
            <div className="gallery-card-heading">
              <span>02</span>
              <span>EY CERTIFICATIONS</span>
            </div>

            <div className="gallery-certificate ey-certificate">
              <button
                className="gallery-image-button"
                onClick={() => openEYViewer(currentSlide)}
                aria-label="Open EY certificate"
              >
                <img
                  key={currentSlide}
                  src={certificates[currentSlide]}
                  alt={`EY certificate ${currentSlide + 1}`}
                />
              </button>

              <button
                className="gallery-arrow gallery-prev"
                onClick={previousSlide}
                aria-label="Previous certificate"
              >
                &#10094;
              </button>

              <button
                className="gallery-arrow gallery-next"
                onClick={nextSlide}
                aria-label="Next certificate"
              >
                &#10095;
              </button>

              <span className="gallery-counter">
                {String(currentSlide + 1).padStart(2, "0")} / 12
              </span>
            </div>

            <div className="gallery-card-bottom">
              <div className="gallery-card-label">
                <h3>EY Learning Programmes</h3>
                <span>Ernst & Young Associates LLP</span>
              </div>

              <button
                className="description-button"
                onClick={() =>
                  showDescription("EY Learning Programmes", eyDescription)
                }
              >
                View Description ↗
              </button>
            </div>
          </article>

          {/* CARD 3: DIGITAL APPLICATION FUNDAMENTALS */}
          <article className="achievement-gallery-card">
            <div className="gallery-card-heading">
              <span>03</span>
              <span>DIGITAL CERTIFICATION</span>
            </div>

            <div className="gallery-certificate digital-certificate">
              <button
                className="gallery-image-button"
                onClick={openDigitalViewer}
                aria-label="View Digital Application Fundamentals certificate"
              >
                <img
                  src={digitalCertificate}
                  alt="Digital Application Fundamentals Gold Category Certificate"
                />
              </button>
            </div>

            <div className="gallery-card-bottom">
              <div className="gallery-card-label">
                <h3>Digital Application Fundamentals</h3>
                <span>FutureSkills Prime · Gold Category</span>
              </div>

              <button
                className="description-button"
                onClick={() =>
                  showDescription(
                    "Digital Application Fundamentals",
                    "Successfully completed the Digital Application Fundamentals programme and achieved the Gold Category certificate through FutureSkills Prime, in association with NASSCOM."
                  )
                }
              >
                View Description ↗
              </button>
            </div>
          </article>

        </div>
      </div>

      {/* FULL-SCREEN CERTIFICATE VIEWER */}
      {viewerOpen && (
        <div
          className="certificate-lightbox"
          onClick={() => setViewerOpen(false)}
        >
          <button
            className="lightbox-close"
            onClick={() => setViewerOpen(false)}
            aria-label="Close viewer"
          >
            &times;
          </button>

          {viewerMode === "ey" ? (
            <>
              <span className="lightbox-counter">
                {viewerIndex + 1} / 12
              </span>

              <button
                className="lightbox-arrow lightbox-prev"
                onClick={(event) => {
                  event.stopPropagation();
                  previousViewer();
                }}
                aria-label="Previous certificate"
              >
                &#10094;
              </button>

              <img
                key={viewerIndex}
                src={certificates[viewerIndex]}
                alt={`EY certificate ${viewerIndex + 1}`}
                className="lightbox-image"
                onClick={(event) => event.stopPropagation()}
              />

              <button
                className="lightbox-arrow lightbox-next"
                onClick={(event) => {
                  event.stopPropagation();
                  nextViewer();
                }}
                aria-label="Next certificate"
              >
                &#10095;
              </button>

              <span className="lightbox-hint">
                Use arrow keys to navigate · ESC to close
              </span>
            </>
          ) : (
            <img
              src={digitalCertificate}
              alt="Digital Application Fundamentals Gold Certificate"
              className="lightbox-image"
              onClick={(event) => event.stopPropagation()}
            />
          )}
        </div>
      )}

      {/* DESCRIPTION POPUP */}
      {descriptionOpen && (
        <div
          className="description-overlay"
          onClick={() => setDescriptionOpen(false)}
        >
          <div
            className="description-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="description-close"
              onClick={() => setDescriptionOpen(false)}
              aria-label="Close description"
            >
              &times;
            </button>

            <span className="modal-eyebrow">
              ABOUT THIS ACHIEVEMENT
            </span>

            <h3>{activeTitle}</h3>
            <p>{activeDescription}</p>

            <button
              className="modal-done-button"
              onClick={() => setDescriptionOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;
