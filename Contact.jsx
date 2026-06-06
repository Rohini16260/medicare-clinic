import React from "react";

function ContactSection() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="contactSection" id="contact">
      
      <div className="contactTopContainer">
        
        <div className="contactDetailsColumn">
          <span className="contactSubtag">CONTACT US</span>
          <h1>
            We're Here <br />
            <span>To Help You</span>
          </h1>
          <p className="contactDesc">
            Have questions or need assistance? Our team is here <br />
            to help. Reach out to us anytime.
          </p>

          <div className="infoRowsList">
            <div className="infoRowItem">
              <div className="infoRowIconBox iconBoxBlue">
                🕒
              </div>
              <div className="infoRowText">
                <h4>Working Hours</h4>
                <p>Mon - Sat : 9:00 AM - 8:00 PM</p>
                <p>Sunday : 10:00 AM - 4:00 PM</p>
              </div>
            </div>

            <div className="infoRowItem">
              <div className="infoRowIconBox iconBoxBlue">
                📞
              </div>
              <div className="infoRowText">
                <h4>Emergency Care</h4>
                <p className="highlightText">24/7 Emergency Support</p>
                <p className="highlightPhone">+91 8815800927</p>
              </div>
            </div>

            <div className="infoRowItem">
              <div className="infoRowIconBox iconBoxBlue">
                ✉️
              </div>
              <div className="infoRowText">
                <h4>Email Us</h4>
                <p>info@medicareclinic.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contactFormWrapper">
          <div className="contactFormCard">
            <h3>Send Us a Message</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="formInputRow">
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
              </div>
              
              <input type="tel" placeholder="Phone Number" required />
              <input type="text" placeholder="Subject" required />
              
              <textarea placeholder="Your Message" rows="4" required></textarea>
              
              <button type="submit" className="formSubmitBtn">
                ➡️ Send Message
              </button>
            </form>
          </div>
        </div>

      </div>

      <div className="contactBottomGrid">
        
        <div className="addressCardsStack">
          
          <div className="addressMiniCard">
            <div className="addressIconCircle">
              📍
            </div>
            <div className="addressMiniText">
              <h4>Visit Our Clinic</h4>
              <p>123 Health Avenue, Medical District,</p>
              <p>balaghat - 481001, India</p>
            </div>
          </div>

          <div className="doubleRowGrid">
            <div className="addressMiniCard">
              <div className="addressIconCircle">
                📞
              </div>
              <div className="addressMiniText">
                <h4>Call Us</h4>
                <p>+91 8319283295</p>
                <p>+91 11 22 33 44</p>
              </div>
            </div>

            <div className="addressMiniCard">
              <div className="addressIconCircle">
                ✉️
              </div>
              <div className="addressMiniText">
                <h4>Email Us</h4>
                <p>info@medicareclinic.com</p>
                <p>support@medicareclinic.com</p>
              </div>
            </div>
          </div>

          <div className="addressMiniCard socialCardRow">
            <div className="addressIconCircle">
              🌐
            </div>
            <div className="addressMiniText">
              <h4>Follow Us</h4>
              <div className="socialIconsGroup">
                <a href="#facebook" className="socialLink" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#instagram" className="socialLink" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="#linkedin" className="socialLink" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="#youtube" className="socialLink" aria-label="YouTube">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="mapFrameWrapper">
          <iframe 
            title="Clinic Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.254199925255!2d77.216721!3d28.590363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjh_MzUnMjUuMyJOIDc3wrAxMycwMC4yIkU!5e0!3m2!1sen!2sin!4v1623000000000!5m2!1sen!2sin"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            className="embeddedGoogleMap"
          ></iframe>
          
          <div className="mapFloatingPopup">
            <strong>MediCare Clinic</strong>
            <p>123 Health Avenue, Medical District,</p>
            <p>balaghat - 481001, India</p>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="directionsHyperlink">Get Directions</a>
          </div>
        </div>

      </div>

      <div className="emergencyAssistanceBanner">
        <div className="emergencyBannerLeft">
          <div className="bannerHeadsetCircle">
            🎧
          </div>
          <div className="bannerHeadlineText">
            <h3>Need Immediate Assistance?</h3>
            <p>Our support team is available 24/7 to assist you.</p>
          </div>
        </div>
        
        <a href="tel:+919876543210" className="bannerCallActionBtn">
          📞 Call Now: +91 6260784900
        </a>
      </div>

    </section>
  );
}

export default ContactSection;