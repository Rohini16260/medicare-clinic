import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <div className="aboutContainer">

        <div className="aboutContent">
          <p className="aboutTag">ABOUT US</p>

          <h2>
            We're Here for <br />
            <span>Your Better Health</span>
          </h2>

          <div className="aboutLine"></div>

          <p>
            At MediCare Clinic, our mission is to deliver exceptional
            healthcare with compassion, innovation, and integrity.
            We are committed to providing personalized care and
            building lasting relationships with our patients.
          </p>

          <button className="aboutBtn">
            Learn More About Us →
          </button>
        </div>

        <div className="aboutImage">
          <img src="/dential.png.png" alt=" Dential Clinic"/>
        </div>

      </div>

      <div className="aboutCards">

        <div className="aboutCard">
          <div className="aboutIcon iconBlue">❤</div>
          <h3>Our Mission</h3>
          <p>
            To provide high-quality, accessible healthcare that
            enhances the well-being of our community.
          </p>
        </div>

        <div className="aboutCard">
          <div className="aboutIcon iconGreen">👁</div>
          <h3>Our Vision</h3>
          <p>
            To be a trusted healthcare provider known for
            excellence, innovation and compassionate care.
          </p>
        </div>

        <div className="aboutCard">
          <div className="aboutIcon iconPurple">🏅</div>
          <h3>Our Values</h3>
          <p>
            Integrity, compassion and respect are at the
            heart of everything we do.
          </p>
        </div>

        <div className="aboutCard">
          <div className="aboutIcon iconSky">👥</div>
          <h3>Our Commitment</h3>
          <p>
            We are committed to continuous improvement and
            delivering the best care for every patient.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;