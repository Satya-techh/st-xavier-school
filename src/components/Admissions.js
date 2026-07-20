import React from "react";

function Admissions() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="text-primary fw-bold">Admissions Open 2026-27</h2>
        <p className="text-muted">
          Join St. Xavier's High School and build a bright future.
        </p>
      </div>

      <div className="card shadow-lg border-0 p-4">
        <form>
          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Student Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Student Name"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Parent Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Parent Name"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter Phone Number"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Class Applying For</label>
              <select className="form-select">
                <option>Select Class</option>
                <option>Nursery</option>
                <option>LKG</option>
                <option>UKG</option>
                <option>Class I</option>
                <option>Class II</option>
                <option>Class III</option>
                <option>Class IV</option>
                <option>Class V</option>
                <option>Class VI</option>
                <option>Class VII</option>
                <option>Class VIII</option>
                <option>Class IX</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Date of Birth</label>
              <input type="date" className="form-control" />
            </div>

            <div className="col-12 mb-3">
              <label className="form-label">Address</label>
              <textarea
                rows="3"
                className="form-control"
                placeholder="Enter Address"
              ></textarea>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Upload Student Photo</label>
              <input type="file" className="form-control" />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Upload Birth Certificate
              </label>
              <input type="file" className="form-control" />
            </div>

            <div className="text-center mt-4">
              <button
                type="submit"
                className="btn btn-primary btn-lg px-5"
              >
                Submit Admission Form
              </button>
            </div>

          </div>
        </form>
      </div>
    </section>
  );
}

export default Admissions;