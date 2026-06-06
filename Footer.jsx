import React from "react";

function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
  };

  return (
    
   <footer id="footer" className="mainFooter">
    
      <div className="footerCtaBanner">
        <div className="ctaLeftContent">
          <div className="ctaIconBox">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          </div>
          <div className="ctaText">
            <h3>Take the First Step Toward Better Health</h3>
            <p>Book your appointment today and experience world-class care.</p>
          </div>
        </div>
        <button className="ctaButton">
          Book Appointment 
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>

  
      <div className="footerMainGrid">
        
     
        <div className="footerBrandColumn">
          <div className="footerLogo">
            <div className="logoPlusIcon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00d2c4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            </div>
            <h2>MediCare <span>Clinic</span></h2>
          </div>
          <p className="brandTagline">
            Compassionate care. Advanced treatment. Healthier tomorrow.
          </p>
          
         
          <div className="footerSocialGroup">
            <a href="#fb" className="footerSocialLink">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#ig" className="footerSocialLink">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#ln" className="footerSocialLink">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#yt" className="footerSocialLink">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
\
          <div className="footerEmergencyBox">
            <div className="emergencyHeadsetIcon">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
            </div>
            <div>
              <span>24/7 Emergency Support</span>
              <h3>+91 8815800927</h3>
            </div>
          </div>
        </div>

     
        <div className="footerLinksColumn">
          <h3>Quick Links</h3>
          <div className="columnUnderline"></div>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#doctors">Doctors & Staff</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#appointment">Appointment</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
          </ul>
        </div>

        <div className="footerLinksColumn">
          <h3>Our Services</h3>
          <div className="columnUnderline"></div>
          <ul>
            <li><a href="#gen">General Medicine</a></li>
            <li><a href="#cardio">Cardiology</a></li>
            <li><a href="#derm">Dermatology</a></li>
            <li><a href="#pedia">Pediatrics</a></li>
            <li><a href="#dental">Dental Care</a></li>
            <li><a href="#physio">Physiotherapy</a></li>
            <li><a href="#lab">Laboratory Tests</a></li>
            <li><a href="#emergency">24/7 Emergency Care</a></li>
          </ul>
        </div>

       
        <div className="footerLinksColumn addressColumn">
          <h3>Our Clinic</h3>
          <div className="columnUnderline"></div>
          <div className="addressRowsStack">
            <div className="addressRow">
              <span className="infoIcon">📍</span>
              <p>123 Health Avenue, Medical District, balaghat - 481001, India</p>
            </div>
            <div className="addressRow">
              <span className="infoIcon">📞</span>
              <p>+91 8815800927</p>
            </div>
            <div className="addressRow">
              <span className="infoIcon">✉️</span>
              <p>info@medicareclinic.com</p>
            </div>
            <div className="addressRow">
              <span className="infoIcon">🕒</span>
              <p>Mon - Sat: 9:00 AM - 8:00 PM <br />Sunday: 10:00 AM - 4:00 PM</p>
            </div>
          </div>
        </div>

       
        <div className="footerLinksColumn">
          <h3>Subscribe to Our Newsletter</h3>
          <div className="columnUnderline"></div>
          <p className="newsletterText">Subscribe to get health tips, updates and offers.</p>
          <form onSubmit={handleSubscribe} className="footerSubscribeForm">
            <input type="email" placeholder="Enter your email" required />
            <button type="submit" aria-label="Subscribe">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </form>
      
          <div className="newsletterMailVector">
            <svg width="120" height="80" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          </div>
        </div>

      </div>

      <div className="footerBottomStrip">
        <div className="copyrightText">
          <span className="secureCheckIcon">🛡️</span> © 2026 MediCare Clinic. All Rights Reserved.
        </div>
        
       
        <div className="paymentMethodsLogos">
       
          <span className="payLogo fontVisa">VISA</span>
       
          <span className="payLogo fontMaster">
            <span className="circleRed"></span>
            <span className="circleOrange"></span>
            mastercard
          </span>
        
          <span className="payLogo fontRupay">RuPay<span className="rupaySlash">›</span></span>
        
          <span className="payLogo fontUpi">UPI<span className="upiPlus">✦</span></span>
        </div>

        <div className="madeWithHeart textDim">
          Made with <span className="heartIconPulse">❤️</span> for better healthcare
        </div>
      </div>

    </footer>
  );
}

export default Footer;