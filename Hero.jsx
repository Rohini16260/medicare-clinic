import React from "react";

const Hero = () => {
  return (
    <section className="hero" id="home">
      
      <div className="heroContent">
        <div className="welcomeBadge animateFadeInUp">
          <span className="badgeIcon">✨</span>
          <span className="smallText">Welcome To Cure "N" Care</span>
        </div>

        <h1 className="animateFadeInUp delay1">
          Better Dental Care
          <br />
          For A <span>Healthy Smile</span>
        </h1>

        <p className="animateFadeInUp delay2">
          We provide advanced dental treatment with modern technology and expert care
          for your healthy and beautiful smile.
        </p>

        <div className="heroBtns animateFadeInUp delay3">
          <button className="primaryBtn">
            Book Appointment
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>

          <button className="secondaryBtn">
            Our Services
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
          </button>
        </div>

        <div className="heroStats animateFadeInUp delay4">
          <div className="statItem">
            <h3>15k+</h3>
            <p>Happy Patients</p>
          </div>
          <div className="statDivider"></div>
          <div className="statItem">
            <h3>99%</h3>
            <p>Satisfaction Rate</p>
          </div>
          <div className="statDivider"></div>
          <div className="statItem">
            <h3>12+</h3>
            <p>Expert Doctors</p>
          </div>
        </div>
      </div>

      <div className="heroImageWrapper">
        <div className="bgBlurGlow"></div>
        
        <div className="circleShape circle1"></div>
        <div className="circleShape circle2"></div>
        <div className="circleShape circle3"></div>

        <div className="techGridPattern"></div>

        <div className="floatingCard cardTop">
          <span className="cardIcon">⭐</span>
          <div>
            <h4>Top Rated Clinic</h4>
            <p>Certified Care</p>
          </div>
        </div>

        <div className="floatingCard cardBottom">
          <span className="cardIcon">🛡️</span>
          <div>
            <h4>100% Safe</h4>
            <p>Sterilized Equipments</p>
          </div>
        </div>

        <img
          src="/doctor.png"
          alt="Doctor"
          className="doctorImage"
        />
      </div>

    </section>
  );
};

export default Hero;