import React from "react";

function Impact() {
  return (
    <section className="impactSection">

      <div className="impactHeader">
        <span className="impactTag">OUR IMPACT</span>

        <h2>Trusted Care. Proven Results.</h2>

        <div className="impactLine"></div>

        <p>
          Our commitment to excellence and patient well-being is
          reflected in the numbers we serve every day.
        </p>
      </div>

      <div className="impactGrid">

        <div className="impactCard">
          <div className="impactIcon blue">👨‍⚕️</div>
          <h3>15+</h3>
          <h4>Expert Doctors</h4>
          <p>Highly qualified and experienced specialists</p>
        </div>

        <div className="impactCard">
          <div className="impactIcon green">👥</div>
          <h3>50+</h3>
          <h4>Medical Staff</h4>
          <p>Dedicated professionals caring for you</p>
        </div>

        <div className="impactCard">
          <div className="impactIcon purple">😊</div>
          <h3>5000+</h3>
          <h4>Happy Patients</h4>
          <p>Lives touched with compassion & care</p>
        </div>

        <div className="impactCard">
          <div className="impactIcon yellow">📅</div>
          <h3>10+</h3>
          <h4>Years of Experience</h4>
          <p>A decade of trusted healthcare service</p>
        </div>

        <div className="impactCard">
          <div className="impactIcon sky">🕒</div>
          <h3>24/7</h3>
          <h4>Emergency Support</h4>
          <p>Always here when you need us most</p>
        </div>

      </div>

      <div className="promiseBox">

        <div className="promiseItem">
          <span>🛡️</span>
          <div>
            <h4>Our Promise</h4>
            <p>
              We provide safe, effective and personalized
              healthcare for you and your family.
            </p>
          </div>
        </div>

        <div className="promiseItem">
          <span>🤍</span>
          <div>
            <h4>Patient First</h4>
            <p>Your health is our priority</p>
          </div>
        </div>

        <div className="promiseItem">
          <span>🏅</span>
          <div>
            <h4>Quality Care</h4>
            <p>Excellence in every treatment</p>
          </div>
        </div>

        <div className="promiseItem">
          <span>💻</span>
          <div>
            <h4>Advanced Technology</h4>
            <p>Modern equipment for better outcomes</p>
          </div>
        </div>

        <div className="promiseItem">
          <span>👨‍👩‍👧</span>
          <div>
            <h4>Ethical Practice</h4>
            <p>Honest, transparent care</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Impact;