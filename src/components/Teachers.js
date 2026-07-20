import React from "react";

function Teachers() {
  const teachers = [
    {
      name: "Mr. Rajesh Kumar",
      subject: "Mathematics",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Mrs. Priya Das",
      subject: "Science",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Mr. Amit Singh",
      subject: "English",
      image: "https://randomuser.me/api/portraits/men/56.jpg",
    },
    {
      name: "Mrs. Anjali Sharma",
      subject: "Computer Science",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <section id="teachers" className="py-5 bg-light">
      <div className="container">

        {/* Principal Section */}

        <div className="row align-items-center mb-5">

          <div className="col-lg-4 text-center">

            <img
              src="https://randomuser.me/api/portraits/men/45.jpg"
              alt="Principal"
              className="img-fluid rounded-circle shadow"
              style={{
                width: "220px",
                height: "220px",
                objectFit: "cover",
              }}
            />

          </div>

          <div className="col-lg-8">

            <h2 className="text-primary fw-bold">
              Principal's Message
            </h2>

            <h4 className="mt-3">
              Mr. Principal Name
            </h4>

            <p className="mt-3">
              Welcome to St. Xavier's High School. We believe in providing
              quality education, discipline, innovation, and character
              development to prepare students for a successful future.
            </p>

            <button className="btn btn-primary">
              Read More
            </button>

          </div>

        </div>

        <hr className="mb-5" />

        <h2 className="text-center text-primary fw-bold mb-5">
          Meet Our Teachers
        </h2>

        <div className="row">

          {teachers.map((teacher, index) => (

            <div className="col-lg-3 col-md-6 mb-4" key={index}>

              <div className="card shadow border-0 h-100">

                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body text-center">

                  <h5 className="fw-bold">
                    {teacher.name}
                  </h5>

                  <p className="text-muted">
                    {teacher.subject}
                  </p>

                  <button className="btn btn-outline-primary btn-sm">
                    Watch Demo Lecture
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Teachers;