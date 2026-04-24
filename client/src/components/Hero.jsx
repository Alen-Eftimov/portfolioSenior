import { handleClick } from "../easeInOutExpo";

const Hero = () => {
  return (
    <div id="hero" className="hero">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h1>Alen Eftimov</h1>
            <div className="page-scroll" onClick={handleClick}>
              <p className="job-title">Building scalable web applications with React & Node.js</p>
              <p className="job-title">Senior Full-Stack Developer | M.Sc. Electrical Engineer</p>
              <a href="#contact" className="btn btn-border">
                Contact Me
              </a>
              <div className="clearfix visible-xxs"></div>
              <a href="#portfolio" className="btn btn-fill">
                View Projects
              </a>
            </div>
          </div>

          <div className="col-md-6 text-right">
            <img src="assets/img/alen5.png" alt="alen-eftimov" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
