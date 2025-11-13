import React from "react";
import "./Members.css";

interface Member {
  name: string;
  role: string;
  image: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

const Members: React.FC = () => {
  const team: Member[] = [
    {
      name: "Kshitiz Bishwokarma",
      role: "Frontend Developer",
      image: "/12.jpg",
      linkedin: "#",
      facebook: "#",
      instagram: "#",
    },
    {
      name: "Cactus",
      role: "Backend Engineer",
      image: "/13.jpg",
      linkedin: "#",
      facebook: "#",
      instagram: "#",
    },
    {
      name: "Ramesh",
      role: "UI/UX Designer",
      image: "/14.jpg",
      linkedin: "#",
      facebook: "#",
      instagram: "#",
    },
    {
      name: "Prabhu",
      role: "Project Manager",
      image: "/15.jpg",
      linkedin: "#",
      facebook: "#",
      instagram: "#",
    },
  ];

  return (
    <section className="members-section" id="members">
      <div className="members-container">
        <h2>
          Meet Our <span>Team</span>
        </h2>
        <p className="members-subtext">
          Our talented professionals are passionate about crafting innovative solutions and delivering excellence.
        </p>

        <div className="members-grid">
          {team.map((member, index) => (
            <div key={index} className="member-card">
              <div className="member-image">
                <img src={member.image} alt={member.name} />
                <div className="overlay">
                  <div className="social-icons">
                    {member.facebook && (
                      <a href={member.facebook} target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    )}
                    {member.instagram && (
                      <a href={member.instagram} target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-instagram"></i>
                      </a>
                    )}
                    {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Members;
