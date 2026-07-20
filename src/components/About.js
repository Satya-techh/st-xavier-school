import React from "react";

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800"
              alt="School"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-6">
            <h2 className="fw-bold text-primary mb-4">
              About St. Xavier's High School
            </h2>

            <p>
              St. Xavier's High School is committed to providing quality
              education with modern teaching methods, experienced teachers,
              smart classrooms, science laboratories, sports facilities, and
              strong moral values.
            </p>

            <div className="row mt-4">
              <div className="col-6">
                <div className="card shadow border-0 p-3 text-center">
                  <h3 className="text-primary">400+</h3>
                  <p>Students</p>
                </div>
              </div>

              <div className="col-6">
                <div className="card shadow border-0 p-3 text-center">
                  <h3 className="text-success">30+</h3>
                  <p>Teachers</p>
                </div>
              </div>

              <div className="col-6 mt-3">
                <div className="card shadow border-0 p-3 text-center">
                  <h3 className="text-warning">100%</h3>
                  <p>Board Results</p>
                </div>
              </div>

              <div className="col-6 mt-3">
                <div className="card shadow border-0 p-3 text-center">
                  <h3 className="text-danger">11+</h3>
                  <p>Years Experience</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;