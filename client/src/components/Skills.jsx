import { toolkit } from "../data";

const Skills = () => {

  return (  
    <section className="toolkit-section">
      <div className="container">
        <div className="text-center">
          <h3>My Skills</h3>
          <img src="assets/img/lines.svg" className="img-lines" alt="lines" />
        </div>
        <div className="row justify-content-center">
          {toolkit.map((item, index) => (
            <div className="col-md-4 col-12 col-sm-6 mb-4" key={index}>
              <div className="toolkit-card h-100 d-flex flex-column" >
                <h3 className="toolkit-title mt-3">{item.title}</h3>
                <hr className="toolkit-hr" />
                  <ul className="toolkit-list">
                    {item.skills.map((skill, skillIndex) => (
                      <li className="toolkit-item" key={skillIndex}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
              </div>
            </div>
          ))}          
        </div>
      </div>
    </section>
  );
};

export default Skills;
