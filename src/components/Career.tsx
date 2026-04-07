import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Experience <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IIT Hyderabad</h4>
                <h5>Robotics / IoT Intern</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              June 2025 – August 2025. Built IoT automation workflows, integrated
              sensors and embedded systems, designed smart architectures for
              intelligent devices, and improved system responsiveness in
              robotics-oriented deployments.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IIT Jodhpur</h4>
                <h5>BS Applied AI &amp; Data Science</h5>
              </div>
              <h3>CGPA 7.75</h3>
            </div>
            <p>
              Building a strong foundation in machine learning, data science,
              and applied AI systems with a focus on deployable, real-world work.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IIT Mandi</h4>
                <h5>Minor — Business Analytics</h5>
              </div>
              <h3>Minor</h3>
            </div>
            <p>
              Complementing engineering depth with analytics, decision-making,
              and business-oriented modeling for measurable impact.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Hackathon</h4>
                <h5>Runner-Up — National Space Innovation Hackathon</h5>
              </div>
              <h3>Award</h3>
            </div>
            <p>
              Built and presented an innovation prototype under tight deadlines,
              collaborating across disciplines to ship a working solution.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
