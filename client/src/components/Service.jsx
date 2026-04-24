import { FiZap } from "react-icons/fi";

const Service = () => {
  return (
    <section
      id="service"
      className="site-section section-services overlay text-center"
    >
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            {/* <h3>What i do</h3> */}
            <h3>Services</h3>
            <img src="assets/img/lines.svg" className="img-lines" alt="lines" />
          </div>
          <div className="col-sm-4">
            <div className="service">
              <img className="service-icon" src="assets/img/front-end.svg" alt="Front End Developer" />
              <h4>Frontend Development</h4>
              <p>
                Creating fast, responsive and user-centric interfaces using&nbsp;
                <b>React, React Native</b> and <b>Vue</b>. Dedicated to pixel-perfect design, 
                state management with <b>Redux-toolkit</b> and smooth user experiences 
                across web and mobile. 
              </p>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="service">
              <img className="service-icon" src="assets/img/back-end.svg" alt="Back End Developer" />
              <h4>Backend Development</h4>
              <p>
                Architecting secure and scalable server-side solutions
                with <b>Node.js</b> and <b>Express</b>. Focused on 
                efficient database management using <b>MySQL, PostgreSQL, 
                MongoDB</b> and designing robust <b>REST</b>ful <b>APIs</b>.{" "}
              </p>
            </div>
          </div>
          <div className="col-sm-4">
            <div className="service">
              {/* <FiZap className="service-icon" size={40} color="#494949"/> */}
              <FiZap className="service-icon" size={40}/>
              {/* <img src="assets/img/consultancy.svg" alt="Back End Developer" /> */}
              <h4>Performance Optimization</h4>
              <p>
                Optimizing web applications for speed, scalability, and 
                performance. Using techniques like code splitting, lazy 
                loading, and efficient data handling to deliver fast and 
                seamless user experiences.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
