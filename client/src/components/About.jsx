const About = () => {
  return (
    <section id="about" className="site-section section-about text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-md-offset-3">
            <h3>About</h3>
            <img src="assets/img/lines.svg" className="img-lines" alt="lines" />
            {/* <p>
              With a Master's degree in Electrical Engineering and over 6 years of 
              professional experience, I bridge the gap between complex system thinking
              and modern technologies. I spezialize in building robust, scalable 
              applications with deep focus on clean code, architecture, and performance 
              optimization. My engineering background allows me to approach development 
              with a unique perspective on efficiency and reliabilty.
            </p> */}
            <p>
              Senior Full-stack developer with 6+ years of experience building scalable web 
              applications. Focused on clean architecture, performance, and 
              real-world usability.
            </p>
            <a
              href="./assets/img/alen_eftimov_CV.pdf"
              className="btn btn-fill"
              target="_blank"
              download
            >
              Download my cv
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
