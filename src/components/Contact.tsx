import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  const email = "ritikgehlot2007@gmail.com";
  const githubUrl = "https://github.com/ritikgehlot";
  const linkedinUrl = "https://www.linkedin.com/in/ritik-2b6553355/";

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <p className="para contact-cta">
          Let’s build impactful AI solutions together.
        </p>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href={`mailto:${email}`}
                data-cursor="disable"
              >
                Email — {email}
              </a>
            </p>
            <h4>Education</h4>
            <p>
              BS Applied AI &amp; Data Science — IIT Jodhpur
            </p>
            <p>
              Business Analytics (Minor) — IIT Mandi
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Ritik</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
