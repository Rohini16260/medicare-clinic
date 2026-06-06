import React from "react";

function Bookappointment() {
  return (
    <section className="appointmentSection">

      <div className="appointmentContainer">

        <div className="appointmentLeft">

          <div className="appointmentTag">
            📅 YOUR HEALTH, OUR PRIORITY
          </div>

          <h1>
            Book Your Appointment
            <br />
            <span>Today</span>
          </h1>

          <div className="appointmentLine"></div>

          <p>
            Schedule your visit with our expert doctors and
            experience quality care tailored to you.
          </p>

          <div className="appointmentBtns">

            <button className="bookBtnMain">
              📅 Book Appointment →
            </button>

            <button className="callBtn">
              📞 Call Us Now
              <br />
              +91 6260784900
            </button>

          </div>

        </div>

        <div className="appointmentRight">

          <img
            src="/doctor-female.png"alt="doctor"
          />

          <div className="patientCard">
            <div className="patientIcon">👨‍⚕️</div>

            <div>
              <span>Trusted by</span>
              <h2>5000+</h2>
              <p>Happy Patients</p>
            </div>
          </div>

        </div>

      </div>

      <div className="bottomFeatures">

        <div className="featureItem">
          <div className="featureIcon">🕒</div>
          <div>
            <h3>Fast Booking</h3>
            <p>Quick & easy appointment</p>
          </div>
        </div>

        <div className="featureItem">
          <div className="featureIcon">📋</div>
          <div>
            <h3>Expert Doctors</h3>
            <p>Highly experienced specialists</p>
          </div>
        </div>

        <div className="featureItem">
          <div className="featureIcon">🛡️</div>
          <div>
            <h3>Quality Care</h3>
            <p>Your health is our top priority</p>
          </div>
        </div>

        <div className="featureItem">
          <div className="featureIcon">🎧</div>
          <div>
            <h3>24/7 Support</h3>
            <p>We're here anytime</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Bookappointment;