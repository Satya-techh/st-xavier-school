import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Navbar() {
  return (
    <>
      <div className="bg-primary text-white py-2">
        <div className="container d-flex justify-content-between">
          <div>
            <FaPhoneAlt /> +91 95832 46016
          </div>

          <div>
            <FaEnvelope /> stxaviershighschoolpankapal@gmail.com
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow sticky-top">
        <div className="container">

          <a className="navbar-brand fw-bold text-primary" href="/">
            ST. XAVIER'S HIGH SCHOOL,PARAMANADAPUR
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbar">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#facilities">Facilities</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#teachers">Teachers</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#gallery">Gallery</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#alumni">Alumni</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </>
  );
}

export default Navbar;