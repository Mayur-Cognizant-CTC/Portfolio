import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:mayurgotmare2003@gmail.com"
                data-cursor="disable"
              >
                mayurgotmare2003@gmail.com
              </a>
            </p>
            <p>
              <a
                href="https://linkedin.com/in/mayurgotmare"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — mayurgotmare
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Tech (CSE-AI/ML), GH Raisoni College of Engineering — 2022–2026
            </p>
            <p>
              HSC, Bhartiya Krishi Vidhyalaya — 2020–2021
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/mayurgotmare"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/mayurgotmare"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:mayurgotmare2003@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Mayur Gotmare</span>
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
