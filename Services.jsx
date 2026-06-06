import React from "react";

const servicesData = [
  {
    icon: "🩺",
    title: "General Medicine",
    desc: "Diagnosis, treatment and prevention of common health conditions.",
  },
  {
    icon: "🦷",
    title: "Dental Care",
    desc: "Complete dental care solutions for a healthy and bright smile.",
  },
  {
    icon: "❤️",
    title: "Cardiology",
    desc: "Advanced heart care for prevention, diagnosis and treatment.",
  },
  {
    icon: "👶",
    title: "Pediatrics",
    desc: "Specialized care for infants, children and adolescents.",
  },
  {
    icon: "🧪",
    title: "Laboratory",
    desc: "Accurate testing and results with advanced lab technology.",
  },
  {
    icon: "🧍",
    title: "Physiotherapy",
    desc: "Pain relief, rehabilitation and improved mobility solutions.",
  },
];

export default function Services1() {
  return (
    <section className="servicesSection" id="services">

      <div className="services-hero">

        <div className="hero-left">
          <span className="tag">OUR SERVICES</span>

          <h1>
            Comprehensive Care <br />
            <span>For a Healthier You</span>
          </h1>

          <p>
            We offer a wide range of medical services with advanced technology and expert care for you and your family.
          </p>

          <button className="appointment-btn">
            Book an Appointment →
          </button>
        </div>

        <div className="hero-right">

          <div className="image-wrapper">
            <img src="/dential img.png.png" alt="clinic" />
          </div>

          <div className="quality-card">
            <div className="quality-icon">🛡️</div>
            <h3>Quality Care You Can Trust</h3>
            <p>Patient safety and satisfaction are at the heart of everything we do.</p>
          </div>

        </div>
      </div>

   
      <div className="section-title">
        <span>WHAT WE OFFER</span>
        <h2>Our Medical Services</h2>
      </div>

  
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <button className="learn-btn">Learn More →</button>
          </div>
        ))}
      </div>

      <div className="stats-container">

        <div className="emergency-box">
          <div className="emergency-circle"> 🚑24/7</div>
          <div>
            <h3>We're here for you</h3>
            <p>Our team is available around the clock to provide emergency care.</p>
            <button>Emergency Contact</button>
          </div>
        </div>

        <div className="stat-box">
  <div className="stat-icon">👨‍⚕️</div>
  <h2>15+</h2>
  <p>Specialities</p>
</div>

<div className="stat-box">
  <div className="stat-icon">😊</div>
  <h2>5000+</h2>
  <p>Happy Patients</p>
</div>

<div className="stat-box">
  <div className="stat-icon">📅</div>
  <h2>10+</h2>
  <p>Years Experience</p>
</div>

<div className="stat-box">
  <div className="stat-icon">🛡️</div>
  <h2>24/7</h2>
  <p>Emergency Support</p>
</div>
      </div>

    </section>
  );
}