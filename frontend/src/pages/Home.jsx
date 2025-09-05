import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const features = [
    {
      icon: '🧠',
      title: 'AI-Powered Understanding',
      description: 'Our fine-tuned LLaMA 2 model specializes in medical terminology and discharge summaries'
    },
    {
      icon: '💬',
      title: 'Natural Conversation',
      description: 'Ask questions in plain English and get clear, understandable explanations'
    },
    {
      icon: '📋',
      title: 'Medical Accuracy',
      description: 'Trained on medical literature to provide reliable information about your care'
    },
    {
      icon: '🔒',
      title: 'Privacy Focused',
      description: 'Your medical information stays secure and private'
    },
    {
      icon: '📱',
      title: 'Easy to Use',
      description: 'Simple interface designed for patients and families'
    },
    {
      icon: '⚡',
      title: 'Instant Answers',
      description: 'Get immediate clarification on medical terms and instructions'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Patient',
      text: 'Finally understood my discharge instructions clearly. This AI made complex medical terms so much easier to comprehend.'
    },
    {
      name: 'Dr. James K.',
      role: 'Healthcare Provider',
      text: 'Great tool for patient education. Helps bridge the communication gap between medical professionals and patients.'
    },
    {
      name: 'Maria L.',
      role: 'Family Caregiver',
      text: 'Helped me understand my mothers medication schedule and follow-up care requirements perfectly.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            MediChat AI
            <span className="highlight">Your Medical Discharge Assistant</span>
          </h1>
          <p className="hero-description">
            Understand your medical discharge summaries with confidence. Our AI assistant, 
            powered by fine-tuned LLaMA 2 technology, transforms complex medical language 
            into clear, actionable information you can trust.
          </p>
          <div className="hero-buttons">
            <Link to="/chat" className="cta-primary">
              Start Understanding Your Discharge
            </Link>
            <Link to="/about" className="cta-secondary">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="medical-icon">🏥</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose MediChat AI?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Upload or Share</h3>
              <p>Share your discharge summary or ask questions about medical terms</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>AI Analysis</h3>
              <p>Our fine-tuned LLaMA 2 model analyzes and understands the medical content</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Clear Explanation</h3>
              <p>Receive easy-to-understand explanations in plain language</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What People Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <p>"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Understand Your Medical Care?</h2>
          <p>Get instant, clear explanations of your discharge summaries and medical instructions.</p>
          <Link to="/chat" className="cta-large">
            Start Your Conversation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;