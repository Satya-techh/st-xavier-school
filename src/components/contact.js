import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";

function Contact() {
  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(135deg,#0d6efd,#00c6ff)",
      }}
    >
      <div className="container">

        <div className="text-center mb-5">
          <h1 className="text-white fw-bold">
            Contact St. Xavier's High School
          </h1>

          <p className="text-white">
            We'd love to hear from you. Visit our campus or send us a message.
          </p>
        </div>

        <div className="row g-4">

          {/* Left Side */}

          <div className="col-lg-5">

            <div
              className="card border-0 shadow-lg p-4"
              style={{ borderRadius: "20px" }}
            >

              <h3 className="text-primary mb-4">
                School Information
              </h3>

              <div className="mb-4 d-flex">

                <FaMapMarkerAlt
                  className="text-danger me-3"
                  size={25}
                />

                <div>
                  <h6>Address</h6>
                  Xavier Chhak,
                  <br />
                  Paramanandapur,
                  Taladanda,
                  Kujanga,
                  Odisha
                </div>

              </div>

              <div className="mb-4 d-flex">

                <FaPhoneAlt
                  className="text-success me-3"
                  size={22}
                />

                <div>
                  <h6>Phone</h6>
                  +91 95832 46016
                </div>

              </div>

              <div className="mb-4 d-flex">

                <FaEnvelope
                  className="text-primary me-3"
                  size={22}
                />

                <div>
                  <h6>Email</h6>
                  stxaviershighschoolpankapal@gmail.com
                </div>

              </div>

              <div className="d-flex">

                <FaClock
                  className="text-warning me-3"
                  size={22}
                />

                <div>
                  <h6>School Timing</h6>
                  Monday - Saturday
                  <br />
                  8:00 AM - 4:00 PM
                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="col-lg-7">

            <div
              className="card border-0 shadow-lg p-4"
              style={{ borderRadius: "20px" }}
            >

              <h3 className="text-primary mb-4">
                Send Us a Message
              </h3>

              <form>

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email Address"
                    />

                  </div>

                </div>

                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Phone Number"
                />

                <textarea
                  rows="6"
                  className="form-control mb-3"
                  placeholder="Write your message..."
                ></textarea>

                <button
                  className="btn btn-primary btn-lg w-100"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

        {/* Google Map */}

        <div className="mt-5">

          <div
            className="shadow-lg"
            style={{
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >

            <iframe
              title="School Location"
              src="https://www.google.com/maps?q=St.%20Xavier%27s%20High%20School%20Pankapal%20Rahama&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;