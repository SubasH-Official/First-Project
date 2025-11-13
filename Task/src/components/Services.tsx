import React from "react";
import "./Services.css";

interface Service {
  title: string;
  description: string;
  icon: string;
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: "Web Development",
      description:
        "We craft responsive, high-performance web applications tailored to your business needs.",
      icon: "fa-solid fa-code",
    },
    {
      title: "Mobile Apps",
      description:
        "Building fast, scalable, and user-friendly mobile apps for iOS and Android platforms.",
      icon: "fa-solid fa-mobile-screen",
    },
    {
      title: "UI/UX Design",
      description:
        "Designing beautiful interfaces that enhance usability and elevate customer experience.",
      icon: "fa-solid fa-paintbrush",
    },
    
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <h2>
          Our <span>Services</span>
        </h2>
        <p className="services-subtext">
          We provide full-stack digital solutions that empower your business to grow and scale.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <i className={service.icon}></i>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
