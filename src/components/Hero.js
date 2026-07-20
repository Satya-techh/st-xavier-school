import React from "react";
import poster from "../assets/images/school-banner.jpeg";

function Hero() {
  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(135deg,#0d6efd,#0a58ca)",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6 text-white">

            <span
              className="badge bg-warning text-dark px-3 py-2 mb-3"
              style={{ fontSize: "16px" }}
            >
              Admissions Open 2026-27
            </span>

            <h1
              className="fw-bold"
              style={{
                fontSize: "65px",
                lineHeight: "1.2",
              }}
            >
              ST. XAVIER'S <br />
              HIGH SCHOOL
            </h1>

            <h4 className="text-warning mt-3">
              Parmanandapur, Taladanda, Kujanga
            </h4>

            <p
              className="mt-4"
              style={{
                fontSize: "20px",
                lineHeight: "35px",
              }}
            >
              CBSE Pattern • Smart Classrooms • Digital Learning •
              Science Lab • Experienced Teachers • Sports &
              Cultural Activities
            </p>

            <div className="mt-4">

              <a
                href="#contact"
                className="btn btn-warning btn-lg me-3"
              >
                📞 Contact Us
              </a>

              <a
                href="https://www.facebook.com/stxavierscdctalapadaRahama"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-lg"
              >
                📘 Follow on Facebook
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">

            <div
              style={{
                background: "#fff",
                padding: "15px",
                borderRadius: "20px",
                boxShadow: "0 20px 50px rgba(0,0,0,.4)",
                display: "inline-block",
              }}
            >
              <img
                src={poster}
                alt="Admission Poster"
                className="img-fluid rounded"
                style={{
                  maxHeight: "650px",
                }}
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;