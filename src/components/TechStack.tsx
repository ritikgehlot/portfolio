import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TechStack = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const orbitRef = useRef<HTMLDivElement | null>(null);

  const skills = useMemo(
    () => [
      "Python",
      "C++",
      "SQL",
      "AWS",
      "Amazon Bedrock",
      "Amazon Transcribe",
      "Amazon Comprehend",
      "Machine Learning",
      "NLP",
      "Generative AI",
      "IoT",
      "Robotics",
      "Data Analytics",
      "Three.js",
      "React",
      "TypeScript",
    ],
    []
  );

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tech-card",
        { autoAlpha: 0, y: 18, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Gentle orbit drift (kept super lightweight for performance)
  useEffect(() => {
    if (!orbitRef.current) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return;
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(orbitRef.current, { rotate: 6, duration: 8, ease: "sine.inOut" }).to(
      orbitRef.current,
      { rotate: -6, duration: 8, ease: "sine.inOut" }
    );
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="techstack" id="tech" ref={sectionRef}>
      <div className="techstack-inner section-container">
        <div className="techstack-head">
          <h2 className="title">
            Tech <span>Stack</span>
          </h2>
          <p className="para techstack-subhead">
            Tools I use to build production-ready AI systems—optimized for
            reliability, ethics, and measurable outcomes.
          </p>
        </div>

        <div className="tech-orbit glass-surface" ref={orbitRef}>
          <div className="tech-grid">
            {skills.map((s, i) => (
              <div
                key={s}
                className="tech-card"
                style={{
                  animationDelay: `${(i % 8) * 120}ms`,
                }}
              >
                <span className="tech-card-dot" aria-hidden="true" />
                <span className="tech-card-text">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
