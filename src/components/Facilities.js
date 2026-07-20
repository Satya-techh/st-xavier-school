import React from "react";
import {
  FaSchool,
  FaBus,
  FaBook,
  FaLaptop,
  FaFlask,
  FaFutbol,
  FaMusic,
  FaChalkboardTeacher,
} from "react-icons/fa";

function Facilities() {
  const facilities = [
    { icon: <FaLaptop size={40} />, title: "Smart Classrooms" },
    { icon: <FaFlask size={40} />, title: "Science Laboratory" },
    { icon: <FaBook size={40} />, title: "Modern Library" },
    { icon: <FaBus size={40} />, title: "Transport Facility" },
    { icon: <FaSchool size={40} />, title: "Safe Campus" },
    { icon: <FaFutbol size={40} />, title: "Sports Activities" },
    { icon: <FaMusic size={40} />, title: "Music & Dance" },
    { icon: <FaChalkboardTeacher size={40} />, title: "Experienced Teachers" },
  ];

  return (
    <section className="py-5 bg-white" id="facilities">
      <div className="container">
        <h2 className="text-center fw-bold text-primary mb-5">
          Why Choose St. Xavier's High School
        </h2>

        <div className="row">
          {facilities.map((item, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card shadow border-0 h-100 text-center p-4">
                <div className="text-primary mb-3">{item.icon}</div>
                <h5>{item.title}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Facilities;