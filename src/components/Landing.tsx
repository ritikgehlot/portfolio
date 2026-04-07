import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hi, I’m</h2>
            <h1>
              RITIK
            </h1>
            <div className="landing-meta">
              <span className="landing-pill">AI Engineer</span>
              <span className="landing-dot">•</span>
              <span className="landing-location">Jodhpur, Rajasthan</span>
            </div>
            <p className="landing-tagline">
              Building intelligent systems that solve real-world{" "}
              <span>healthcare</span>, <span>robotics</span>, and{" "}
              <span>business</span> problems.
            </p>
            <div className="landing-cta">
              <a
                className="btn-glow"
                href="https://drive.google.com/file/d/1YWwuSGnq2jrihExTl2OQi_hVW74PNO5s/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                Download Resume
              </a>
              <a className="btn-glow" href="#contact" data-cursor="disable">
                Let’s Collaborate
              </a>
            </div>
          </div>
          <div className="landing-info">
            <h3>AI Engineer | Data Science Student | ML Builder</h3>
            <h2 className="landing-info-h2 landing-info-holo">
              <div className="landing-h2-1">ML</div>
              <div className="landing-h2-2">GenAI</div>
            </h2>
            <h2 className="landing-info-holo">
              <div className="landing-h2-info">AWS</div>
              <div className="landing-h2-info-1">NLP</div>
            </h2>
            <p className="landing-subtitle">
              I build AI-powered systems using Machine Learning, Generative AI,
              AWS, NLP, and IoT.
            </p>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
