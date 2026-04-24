// // import { useEffect, useRef, useState } from "react";
// // import { skills } from "../data";
// // import { chunkArray } from "../easeInOutExpo";

// const Skills = () => {
//   // const [animateBars, setAnimateBars] = useState(false);
//   // const sectionRef = useRef(null);

//   // useEffect(() => {
//   //   const handleScroll = () => {
//   //     if (sectionRef.current) {
//   //       const scrollPosition = window.scrollY + window.innerHeight;
//   //       const sectionPosition = sectionRef.current.offsetTop;

//   //       if (scrollPosition > sectionPosition) {
//   //         setAnimateBars(true);
//   //         window.removeEventListener("scroll", handleScroll);
//   //       }
//   //     }
//   //   };

//   //   window.addEventListener("scroll", handleScroll);

//   //   return () => {
//   //     window.removeEventListener("scroll", handleScroll);
//   //   };
//   // }, []);

//   // const getBarStyle = (level) => ({
//   //   width: animateBars ? `${level}%` : "0%",
//   //   transition: "width 1s ease-in-out",
//   // });

//   // const columns = chunkArray(skills, 4);

//   const data = [
//     {
//       title: "Frontend Development",
//       icon: "bi bi-layers",
//       skills: ["React & React Native", "Vue.js 3 & Redux", "Tailwind CSS", "JavaScript (ES6+) & TypeScript"]
//     },
//     {
//       title: "Backend & Databases",
//       icon: "bi bi-database-gear",
//       skills: ["Node.js & Express.js", "PostgreSQL, MySQL & MongoDB", "PrismaORM & REST APIs"]
//     },
//     {
//       title: "Engineering & Tools",
//       icon: "bi bi-cpu",
//       skills: ["Software Architecture & Scalability", "Docker, CI/CD & GitHub Actions", "Agile, Git & Linux"]
//     }
//   ]

//   return (
//     <>
//     {/* <section className="site-section section-skills" ref={sectionRef}>
//       <div className="container">
//         <div className="text-center">
//           <h3>My Skills</h3>
//           <img src="assets/img/lines.svg" className="img-lines" alt="lines" />
//         </div>
//         <div className="row">
//           {columns.map((columnSkills, colIndex) => (
//             <div className="col-md-4" key={colIndex}>
//               {columnSkills.map((skill) => (
//                 <div className="skill" key={skill.name}>
//                   <h4>{skill.name}</h4>
//                   <div className="progress">
//                     <div
//                       className="progress-bar"
//                       role="progressbar"
//                       style={getBarStyle(skill.level)}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section> */}


//     {/* <section className="toolkit-section site-section section-skills" ref={sectionRef}>
//       <div className="container">
//         <div className="text-center">
//           <h3>My Skills</h3>
//           <img src="assets/img/lines.svg" className="img-lines" alt="lines" />
//         </div>
//         <div className="row g-4"> */}
//           {/* Card 1: Frontend Development */}
//           {/* <div className="col-md-4">
//             <div className="toolkit-card">
//               <h3 className="toolkit-title">Frontend Development</h3>
//               <div className="toolkit-list">
//                 <span className="toolkit-item">React <span className="separator">|</span> React Native <span className="separator">|</span> Next.js</span>
//                 <span className="toolkit-item">Vue.js <span className="separator">|</span> Redux <span className="separator">|</span> Tailwind CSS</span>
//                 <span className="toolkit-item">JavaScript <span className="separator">|</span> React Native <span className="separator">|</span> TypeScript</span>
//               </div>
//             </div>
//           </div> */}
//           {/* Card 2: Backend Development */}
//           {/* <div className="col-md-4">
//             <div className="toolkit-card">
//               <h3 className="toolkit-title">Backend & Databases</h3>
//               <div className="toolkit-list">
//                 <span className="toolkit-item">Node.js <span className="separator">|</span> Express.js</span>
//                 <span className="toolkit-item">PostgreSQL <span className="separator">|</span> MySQL <span className="separator">|</span> MongoDB</span>
//                 <span className="toolkit-item">PrismaORM <span className="separator">|</span> REST APIs</span>
//               </div>
//             </div>
//           </div> */}
//           {/* Card 3: Engineering Tools */}
//           {/* <div className="col-md-4">
//             <div className="toolkit-card">
//               <h3 className="toolkit-title">Engineering & Tools</h3>
//               <div className="toolkit-list">
//                 <span className="toolkit-item">Software Architecture <span className="separator">|</span> Scalability</span>
//                 <span className="toolkit-item">Docker <span className="separator">|</span> CI/CD <span className="separator">|</span> GitHub Actions</span>
//                 <span className="toolkit-item">Agile <span className="separator">|</span> Git <span className="separator">|</span> Linux</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section> */}

//     {/* <section className="toolkit-section">
//       <div className="container">
//         <h2 className="text-center mb-5 fw-bold" style={{color: '#333'}}>Technical Toolkit</h2>
//         <div className="row g-4">
//           Card 1: Frontend Development
//           <div className="col-md-4">
//             <div className="toolkit-card">
//               <h3 className="toolkit-title">Frontend Development</h3>
//               <hr className="toolkit-hr" />
//               <div className="toolkit-list">
//                 <span className="toolkit-item">React <span className="separator">|</span> React Native <span className="separator">|</span> Next.js</span>
//                 <span className="toolkit-item">Vue.js <span className="separator">|</span> Redux <span className="separator">|</span> Tailwind CSS</span>
//                 <span className="toolkit-item">JavaScript <span className="separator">|</span> TypeScript</span>
//               </div>
//             </div>
//           </div>
//           Card 2: Backend Development
//           <div className="col-md-4">
//             <div className="toolkit-card">
//               <h3 className="toolkit-title">Backend & Databases</h3>
//               <hr className="toolkit-hr" />
//               <div className="toolkit-list">
//                 <span className="toolkit-item">Node.js <span className="separator">|</span> Express.js</span>
//                 <span className="toolkit-item">PostgreSQL <span className="separator">|</span> MySQL <span className="separator">|</span> MongoDB</span>
//                 <span className="toolkit-item">PrismaORM <span className="separator">|</span> REST APIs</span>
//               </div>
//             </div>
//           </div>
//           Card 3: Engineering Tools
//           <div className="col-md-4">
//             <div className="toolkit-card">
//               <h3 className="toolkit-title">Engineering & Tools</h3>
//               <div className="toolkit-list">
//                 <hr className="toolkit-hr" />
//                 <span className="toolkit-item">Software Architecture <span className="separator">|</span> Scalability</span>
//                 <span className="toolkit-item">Docker <span className="separator">|</span> CI/CD <span className="separator">|</span> GitHub Actions</span>
//                 <span className="toolkit-item">Agile <span className="separator">|</span> Git <span className="separator">|</span> Linux</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section> */}

//     <section className="toolkit-section">
//       <div className="container">
//         <div className="text-center">
//           <h3>My Skills - Technical Toolkit</h3>
//           <img src="assets/img/lines.svg" className="img-lines" alt="lines" />
//         </div>
//         {/* <h2 className="text-center mb-5 fw-bold" style={{color: '#333', fontSize: '2.5rem'}}>Technical Toolkit</h2> */}
//         {/* <div className="row g-4 d-flex"> */}
//         <div className="row">
//           {data.map((item, index) => (
//             <div className="col-md-4 d-flex" key={index}>
//               <div className="toolkit-card" >
//                 <h3 className="toolkit-title mt-3">{item.title}</h3>
//                 <hr className="toolkit-hr" />
//                   <ul className="toolkit-list">
//                     {item.skills.map((skill, skillIndex) => (
//                       <li className="toolkit-item" key={skillIndex}>{skill}</li>
//                     ))}
//                   </ul>
//               </div>
//             </div>
//           ))}          
//         </div>
//       </div>
//     </section>
//     </>
//   );
// };

// export default Skills;


const Skills = () => {


  const data = [
    {
      title: "Frontend Development",
      // skills: ["React & React Native", "Vue.js 3 & Redux", "Tailwind CSS", "JavaScript (ES6+) & TypeScript"]
      skills: ["React", "React Native", "Vue.js 3", "Redux", "Tailwind CSS", "JavaScript (ES6+)", "TypeScript"]
    },
    {
      title: "Backend & Databases",
      // skills: ["Node.js & Express.js", "PostgreSQL, MySQL & MongoDB", "PrismaORM & REST APIs"]
      skills: ["Node.js", "Express.js", "REST APIs", "Prisma ORM", "MySQL", "PostgreSQL", "MongoDB"]
    },
    {
      // title: "Engineering & Tools",
      // title: "DevOps & Engineering",
      title: "DevOps & Tools",
      // skills: ["Software Architecture & Scalability", "Docker, CI/CD & GitHub Actions", "Agile, Git & Linux"]
      // skills: ["Docker", "CI/CD", "GitHub Actions", "Git", "Linux", "Software Architecture", "Scalability", "Agile"]
      skills: ["Docker", "CI/CD & GitHub Actions", "Git & Linux", "Software Architecture", "Scalability", "Agile Methodologies"]
    }
  ]

  return (  
    <section className="toolkit-section">
      <div className="container">
        <div className="text-center">
          {/* <h3>My Skills - Technical Toolkit</h3> */}
          <h3>My Skills</h3>
          <img src="assets/img/lines.svg" className="img-lines" alt="lines" />
        </div>
        <div className="row justify-content-center">
          {data.map((item, index) => (
            <div className="col-md-4 col-12 col-sm-6 mb-4" key={index}>
              <div className="toolkit-card h-100 d-flex flex-column" >
                <h3 className="toolkit-title mt-3">{item.title}</h3>
                <hr className="toolkit-hr" />
                  <ul className="toolkit-list">
                    {item.skills.map((skill, skillIndex) => (
                      // <li className="toolkit-item" key={skillIndex}>{skill}</li>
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


// Moj CSS:

// /* Section: My Toolkit */
// .toolkit-section {
//   padding: 80px 0;
//   padding-top: 120px;
//   background-color: red;
// }

// .toolkit-section h3 {
//   font-size: 36px;
//   margin: 0;
//   text-transform: uppercase;
// }


// .toolkit-card {
//   background: #ffffff;
//   border: 1px solid #e0e0e0;
//   border-radius: 10px;
//   padding: 40px 30px;
//   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
//   display: flex;
//   flex-direction: column;
//   height: 100%;
//   transition: all 0.3s ease;
//   text-align: center;
//   margin-bottom: 30px;
// }

// .toolkit-card:hover {
//   border-color: #72e5f5;
//   transform: translateY(-8px);
//   box-shadow: 0 15px 30px rgba(4, 176, 183, 0.12);
// }

// .toolkit-card h3 {
//   font-size: 24px;
//   font-weight: 500;
//   line-height: 1.1;
//   color: inherit;
//   margin-top: 20px;
//   margin-bottom: 10px;
//   text-transform: none;
// }

// .toolkit-hr {
//   border: 0;
//   height: 2px;
//   background: #72e5f5;
//   width: 100%;
//   margin: 15px auto 25px auto;
//   opacity: 0.7;
// }

// .toolkit-list {
//   list-style: none;
//   padding: 0;
//   margin: 0;
//   text-align: left;
//   flex-grow: 1;
// }

// .toolkit-item {
//   color: #333333;
//   font-size: 18px;
//   padding: 8px 0;
// }

// .toolkit-item::before {
//   content: "•";
//   color: #72e5f5;
//   font-weight: bold;
//   margin-right: 10px;
// }


// Nadji i resi mi problem sa karticama u Skills sekciji. One su trenutno
// razlicite visine zbog razlicitog broja skillova, a ja zelim da sve kartice budu iste visine, i da se lepo rasporede u okviru kolone. 
// u .toolkit-card dodao sam `display: flex;` i `flex-direction: column;` i u .toolkit-list dodao `flex-grow: 1;` ali kartice i dalje nisu iste visine.
// Da bi sve kartice u Skills sekciji imale istu visinu, možemo koristiti CSS Flexbox. Postavićemo roditeljski element (karticu) da koristi flexbox i da se elementi unutar kartice ravnomerno rasporede. Evo kako to možeš postići:

// 1. Dodaj `display: flex;` i `flex-direction: column;` na `.toolkit-card` da bi kartice postale fleksibilne kontejnere.
// 2. Dodaj `flex-grow: 1;` na `.toolkit-list` da bi lista skillova zauzela sav preostali prostor unutar kartice, čime će se kartice izjednačiti po visini.

// Evo kako bi tvoj CSS trebao izgledati nakon ovih izmena: