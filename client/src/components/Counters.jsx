// import { useEffect, useState } from "react";

const Counters = () => {
  // const [count, setCount] = useState(0);
  // const [hasCounted, setHasCounted] = useState(false);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const offset = document.getElementById("infinity").offsetTop;

  //     if (window.scrollY > offset - 1000 && !hasCounted) {
  //       setHasCounted(true);

  //       const interval = setInterval(() => {
  //         setCount((prevCount) => prevCount + 1);
  //       }, 1000);

  //       return () => clearInterval(interval);
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll);

  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, [hasCounted]);

  return (
    <>
    <section className="site-section section-counters text-center">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 col-xs-12">
            {/* <p
              id="infinity"
              className="counter"
              data-from="0"
              data-to="1"
              data-speed="1000"
            >
              {count}
            </p> */}
            {/* <h4>
              Seconds on this site!
              <br />
              What are you waiting for?
            </h4> */}
            {/* <h4>
              Open for new opportunities and technical collaborations.
            </h4> */}
            <h4 className="mb-4">Let's Build Something Great Together!</h4>
            <p className="counter">Open for new opportunities and technical collaborations.</p>
            <a
              href="mailto:eftimov.alen@gmail.com" 
              // className="btn btn-outline-primary"
              className="btn btn-cta btn-fill-cta"
              // style={{
              //   borderColor: "#04B0B7",
              //   color: "#04B0B7",
              //   borderRadius: "30px",
              //   padding: "10px 25px",
              // }}
            >
              Let's talk
            </a>
            

            {/* <div className="counters-cta text-center py-4">
              <h4 className="fw-bold mb-2" style={{color: '#ffffff'}}>Let's Build Something Great Together!</h4>
              <p className="text-muted mb-4">Open for new opportunities and technical collaborations.</p>
              <a
              href="mailto:alen.eftimov@gmail.com" 
              // className="btn btn-outline-primary"
              className="btn btn-cta btn-fill-cta"
              // style={{
              //   borderColor: "#04B0B7",
              //   color: "#04B0B7",
              //   borderRadius: "30px",
              //   padding: "10px 25px",
              // }}
              >
                Get In Touch
              </a>
            </div> */}


          </div>
        </div>
      </div>

      
    </section>

    </>
  );
};

export default Counters;
