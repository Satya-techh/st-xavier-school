import React from "react";

function Testimonials() {
  return (
    <section id="testimonials" className="py-5 bg-white">
      <div className="container">

        <h2 className="text-center text-primary fw-bold mb-5">
          What Parents & Students Say
        </h2>

        <div className="row">

          <div className="col-lg-4 mb-4">
            <div className="card shadow border-0">
              <video
                controls
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              >
                <source src="/videos/parent1.mp4" type="video/mp4" />
              </video>

              <div className="card-body text-center">
                <h5>Parent Feedback</h5>
                <p>
                  "Excellent teachers and a safe learning environment."
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 mb-4">
            <div className="card shadow border-0">
              <video
                controls
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              >
                <source src="/videos/student1.mp4" type="video/mp4" />
              </video>

              <div className="card-body text-center">
                <h5>Student Feedback</h5>
                <p>
                  "Our school provides excellent education and activities."
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4 mb-4">
            <div className="card shadow border-0">
              <video
                controls
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              >
                <source src="/videos/teacher1.mp4" type="video/mp4" />
              </video>

              <div className="card-body text-center">
                <h5>Teacher Message</h5>
                <p>
                  "We focus on knowledge, discipline, and character."
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;