import { useEffect, useMemo, useRef } from "react";
import "./styles/WhatIDo.css";
import { gsap } from "gsap";

const WhatIDo = () => {
  const cardsRef = useRef<HTMLDivElement | null>(null);

  const cards = useMemo(
    () => [
      {
        title: "Machine Learning Systems",
        subtitle: "From data to deployment",
        points: [
          "Model training + evaluation pipelines",
          "Feature engineering and experimentation",
          "Metrics-first iterations for real-world impact",
        ],
        tags: ["Python", "SQL", "ML", "Analytics"],
      },
      {
        title: "Generative AI + NLP",
        subtitle: "Reliable GenAI for production",
        points: [
          "LLM workflows with guardrails + evals",
          "Speech-to-text and language understanding",
          "Privacy-first, human-in-the-loop design",
        ],
        tags: ["Bedrock", "NLP", "Transcribe", "Comprehend"],
      },
      {
        title: "IoT + Robotics Automation",
        subtitle: "Smart devices and responsive systems",
        points: [
          "Sensor integration and embedded systems",
          "Automation workflows for intelligent devices",
          "Architecture for latency + robustness",
        ],
        tags: ["IoT", "Robotics", "C++", "Sensors"],
      },
      {
        title: "AWS Cloud AI Solutions",
        subtitle: "Scalable, ethical AI systems",
        points: [
          "Cloud-native AI pipelines and services",
          "Deployment-ready architecture patterns",
          "Security, reliability, and observability",
        ],
        tags: ["AWS", "Cloud", "MLOps", "Security"],
      },
    ],
    []
  );

  useEffect(() => {
    if (!cardsRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".what-card",
        { autoAlpha: 0, y: 24, rotateX: 6 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 70%",
          },
        }
      );
    }, cardsRef);
    return () => ctx.revert();
  }, []);
  return (
    <div className="whatIDO glow-divider" ref={cardsRef}>
      <div className="what-header">
        <h2 className="title what-title">
          What <span className="do-h2">I Do</span>
        </h2>
        <p className="para what-subtitle">
          End-to-end AI engineering—from data pipelines and models to cloud
          deployment, automation, and measurable outcomes.
        </p>
      </div>

      <div className="what-grid">
        {cards.map((card) => (
          <div key={card.title} className="what-card glass-surface">
            <div className="what-card-top">
              <h3>{card.title}</h3>
              <h4>{card.subtitle}</h4>
            </div>
            <ul className="what-points">
              {card.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="what-tags-row">
              {card.tags.map((t) => (
                <span className="badge" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatIDo;
