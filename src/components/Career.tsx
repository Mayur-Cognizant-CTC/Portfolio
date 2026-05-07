import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer Intern</h4>
                <h5>InternPro · Nagpur</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              May 2025 – Sep 2025. Developing a full-stack app with Next.js,
              including API routes, forms, and authentication. Built responsive UI
              with Tailwind CSS, MUI, and GSAP animations. Collaborated in an agile
              team using Git, contributing to discussions and code reviews.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IEEE CIS ChairPerson</h4>
                <h5>GH Raisoni College · Nagpur</h5>
              </div>
              <h3>2024–25</h3>
            </div>
            <p>
              Oct 2024 – Sep 2025. Led a student committee to organize and execute
              technical events and initiatives. Conducted weekly meetings to align
              team goals and track progress. Strengthened collaboration through
              team-building and increased IEEE CIS visibility on campus.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer Intern</h4>
                <h5>SsInfotech · Nagpur</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              May 2024 – Nov 2024. Developed web applications using HTML, CSS, and
              JavaScript. Implemented responsive design to ensure mobile
              compatibility. Collaborated with developers to improve user experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE-AI/ML</h4>
                <h5>GH Raisoni College · Nagpur</h5>
              </div>
              <h3>2022–26</h3>
            </div>
            <p>
              Pursuing B.Tech in Computer Science with specialization in AI/ML.
              Active member and ChairPerson of IEEE CIS student chapter, contributing
              to technical growth and campus innovation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
