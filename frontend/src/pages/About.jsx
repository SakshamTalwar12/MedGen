import React from 'react';
import '../styles/About.css';

const About = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Medical Advisor',
      bio: 'Board-certified physician with 15+ years experience in patient care',
      image: '👩‍⚕️'
    },
    {
      name: 'Alex Chen',
      role: 'AI Engineer',
      bio: 'Specialist in medical AI and natural language processing',
      image: '👨‍💻'
    },
    {
      name: 'Emily Rodriguez',
      role: 'UX Designer',
      bio: 'Focused on creating intuitive healthcare technology experiences',
      image: '👩‍🎨'
    }
  ];

  const techSpecs = [
    {
      feature: 'Base Model',
      description: 'LLaMA 2 7B/13B Parameter Model'
    },
    {
      feature: 'Fine-Tuning Method',
      description: 'QLoRA (Quantized Low-Rank Adaptation)'
    },
    {
      feature: 'Training Data',
      description: 'Synthetic medical discharge summaries + Medical literature'
    },
    {
      feature: 'Accuracy',
      description: '95%+ accuracy on medical term explanation tasks'
    },
    {
      feature: 'Privacy',
      description: 'HIPAA-compliant, no data storage'
    },
    {
      feature: 'Languages',
      description: 'English (expanding to Spanish, Mandarin)'
    }
  ];

  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <section className="about-hero">
          <h1>About MediChat AI</h1>
          <p className="hero-subtitle">
            Bridging the gap between complex medical information and patient understanding
          </p>
        </section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              Medical discharge summaries are often filled with complex terminology that can be 
              overwhelming for patients and their families. Our AI assistant, built on advanced 
              LLaMA 2 technology and fine-tuned specifically for medical communication, transforms 
              these complex documents into clear, understandable information.
            </p>
            <p>
              We believe that every patient deserves to fully understand their medical care, 
              treatment plans, and follow-up instructions. By leveraging cutting-edge AI technology, 
              we're making healthcare more accessible and empowering patients to take control of their health journey.
            </p>
          </div>
        </section>

        {/* Technology Section */}
        <section className="technology-section">
          <h2>Our Technology</h2>
          <div className="tech-grid">
            {techSpecs.map((spec, index) => (
              <div key={index} className="tech-card">
                <h4>{spec.feature}</h4>
                <p>{spec.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2>Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="member-avatar">{member.image}</div>
                <h3>{member.name}</h3>
                <h4>{member.role}</h4>
                <p>{member.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
