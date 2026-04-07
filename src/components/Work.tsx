import "./styles/Work.css";
import { useEffect, useMemo, useRef } from "react";
import { FaGithub } from "react-icons/fa6";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const projects = useMemo(
    () => [
      {
        title: "THERAASSIST AI",
        subtitle: "AI-powered workflow assistant for therapists",
        highlights: [
          "Automated patient intake, appointment scheduling, and session summarization",
          "Reduced onboarding time by 66%",
          "Privacy-first, human-in-loop AI for safe clinical workflows",
        ],
        tech: ["AWS Bedrock", "Transcribe", "Comprehend", "NLP", "ML"],
        github: "https://github.com/ritikgehlot",
      },
      {
        title: "SBI YONO Fraud Detection",
        subtitle: "Fraud detection pipeline for suspicious transactions",
        highlights: [
          "ML classification + anomaly detection for real-time risk scoring",
          "Explainable insights with analyst-friendly dashboards",
          "Designed for scalable batch + streaming ingestion patterns",
        ],
        tech: ["Machine Learning", "Anomaly Detection", "XAI", "Data Analytics"],
        github: "https://github.com/ritikgehlot",
      },
      {
        title: "Retail AI Recommendation System",
        subtitle: "Personalized recommendations using ML ranking + analytics",
        highlights: [
          "User/item modeling and ranking optimization",
          "Offline evaluation + iterative improvements based on metrics",
          "Production-oriented design for performance and reliability",
        ],
        tech: ["ML Ranking", "Python", "SQL", "Analytics"],
        github: "https://github.com/ritikgehlot",
      },
    ],
    []
  );

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".work-card",
        { autoAlpha: 0, y: 26, rotateX: 6 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="work-section glow-divider" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <div className="work-head">
          <h2 className="title">
            Featured <span>Projects</span>
          </h2>
          <p className="para work-subhead">
            Privacy-first AI systems, ML pipelines, and production-oriented
            engineering—built for measurable outcomes.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((p) => (
            <article className="work-card glass-surface" key={p.title}>
              <div className="work-card-glow" aria-hidden="true" />

              <div className="work-card-top">
                <div>
                  <h3>{p.title}</h3>
                  <p className="work-card-subtitle">{p.subtitle}</p>
                </div>
                <div className="work-card-actions">
                  <a
                    className="btn-glow work-btn"
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                    aria-label={`Open ${p.title} on GitHub`}
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>

              <ul className="work-highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="work-badges">
                {p.tech.map((t) => (
                  <span className="badge" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
