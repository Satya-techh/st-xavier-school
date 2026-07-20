import React from "react";

import student1 from "../assets/images/student1.jpeg";
import student2 from "../assets/images/student2.jpeg";
import student3 from "../assets/images/student3.jpeg";
import student4 from "../assets/images/student4.jpeg";

function Alumni() {

  const students = [
    {
      name: "Rahul Kumar",
      percentage: "97%",
      image: student1,
    },
    {
      name: "Priya Das",
      percentage: "96%",
      image: student2,
    },
    {
      name: "Amit Sahoo",
      percentage: "95%",
      image: student3,
    },
    {
      name: "Anjali Mishra",
      percentage: "94%",
      image: student4,
    },
  ];

  return (
    <section className="container py-5">

      <h2 className="text-center text-primary fw-bold mb-5">
        Our Top Achievers
      </h2>

      <div className="row">
        {students.map((student, index) => (
          <div className="col-lg-3 col-md-6 mb-4" key={index}>

            <div className="card shadow border-0 text-center h-100">

              <img
                src={student.image}
                alt={student.name}
                className="card-img-top"
                style={{
                  height: "260px",
                  objectFit: "cover"
                }}
              />

              <div className="card-body">

                <h5>{student.name}</h5>

                <h3 className="text-success fw-bold">
                  {student.percentage}
                </h3>

                <p className="text-muted">
                  CBSE Board Topper
                </p>

              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Alumni;