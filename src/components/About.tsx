import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About</h3>
        <p className="para">
          I’m <strong>Ritik</strong>—an aspiring <strong>AI</strong> and{" "}
          <strong>Data Science</strong> professional pursuing a{" "}
          <strong>BS in Applied AI &amp; Data Science</strong> at{" "}
          <strong>IIT Jodhpur</strong>, with a <strong>Business Analytics</strong>{" "}
          minor from <strong>IIT Mandi</strong>.
          <br />
          <br />I work hands-on across <strong>healthcare AI</strong>,{" "}
          <strong>IoT automation</strong>, <strong>robotics</strong>, and{" "}
          <strong>AWS-based NLP systems</strong>, with a strong focus on{" "}
          <strong>ethical AI</strong>, scalable cloud architecture, and real-world
          deployment.
          <br />
          <br />
          My approach blends strong problem solving with an impact mindset: build
          practical intelligent systems, measure outcomes, and iterate until it
          delivers value.
        </p>
      </div>
    </div>
  );
};

export default About;
