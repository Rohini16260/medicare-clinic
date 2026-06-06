const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logoBox">
        <img src="/logo.jpeg" alt="logo" />

        <div className="logoText">
          <h2>Cure "N" Care</h2>
          <p>Dental Clinic</p>
        </div>
      </div>

      <ul className="navLinks">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#team">Doctors</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#footer">Footer</a></li>
      </ul>

      <button className="bookBtn">
        Book Appointment
      </button>

    </nav>
  );
};

export default Navbar;