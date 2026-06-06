import React from "react";

function Team() {
  const doctors = [
    {
      name: "Dr. James Carter",
      role: "Cardiologist",
      image: "/doctor1.jpg",
    },
    {
      name: "Dr. Sophia Lee",
      role: "Dermatologist",
      image: "/.doctor2.jpg",
    },
    {
      name: "Dr. Michael Brown",
      role: "Orthopedic Surgeon",
      image: "/doctor3.jpg",
    },
    {
      name: "Dr. Emily Davis",
      role: "Pediatrician",
      image: "/doctor4.jpg",
    },
  ];

  const staff = [
    {
      name: "Sarah Johnson",
      role: "Nurse",
      image: "/staff1.jpg",
    },
    {
      name: "Lisa Anderson",
      role: "Lab Technician",
      image: "/staff2.jpg",
    },
    {
      name: "Priya Sharma",
      role: "Receptionist",
      image: "/staff3.jpg",
    },
    {
      name: "David Wilson",
      role: "Admin Coordinator",
      image: "/staff4.jpg",
    },
    {
      name: "Emma Thomas",
      role: "Medical Assistant",
      image: "/staff5.jpg",
    },
  ];

  return (
    <>
      {/* Doctors Section */}
      <section className="teamSection" id="team">
        <div className="teamLeft">
          <p className="sectionTag">OUR DOCTORS</p>

          <h2>
            Meet Our <br />
            <span>Expert Doctors</span>
          </h2>

          <div className="teamLine"></div>

          <p>
            Our experienced doctors are dedicated to
            providing the highest quality care.
          </p>

          <button className="teamBtn">
            View All Doctors →
          </button>
        </div>

        <div className="doctorGrid">
          {doctors.map((doctor, index) => (
            <div className="doctorCard" key={index}>
              <img src={doctor.image} alt={doctor.name} />

              <div className="doctorInfo">
                <h3>{doctor.name}</h3>
                <p>{doctor.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Staff Section */}
      <section className="staffSection">
        <div className="teamLeft">
          <p className="sectionTag">OUR STAFF</p>

          <h2>
            Our Dedicated <br />
            <span>Team</span>
          </h2>

          <div className="teamLine"></div>

          <p>
            Our staff works together to ensure the best
            care and support.
          </p>

          <button className="teamBtn">
            View All Staff →
          </button>
        </div>

        <div className="staffGrid">
          {staff.map((member, index) => (
            <div className="staffCard" key={index}>
              <img src={member.image} alt={member.name} />

              <div className="doctorInfo">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Team;