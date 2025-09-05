import React, { useState } from 'react';
import '../styles/KnowledgeHub.css';

const KnowledgeHub = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeArticle, setActiveArticle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    { id: 'all', name: 'All Topics' },
    { id: 'medications', name: 'Medications' },
    { id: 'procedures', name: 'Procedures' },
    { id: 'conditions', name: 'Medical Conditions' },
    { id: 'followup', name: 'Follow-up Care' },
    { id: 'terminology', name: 'Medical Terms' }
  ];

  const articles = [
    {
      id: 1,
      title: 'Understanding Your Medication Schedule',
      category: 'medications',
      summary: 'Learn how to properly manage multiple medications after discharge',
      readTime: '5 min read',
      tags: ['medications', 'dosage', 'timing'],
      content: 'Taking medications correctly is essential for recovery. Create a schedule that aligns with meals and sleep. Use pill organizers, set reminders, and keep a medication list including names, dosages, and times. Always ask your doctor before changing doses, and watch for side effects such as dizziness, rash, or stomach upset.'
    },
    {
      id: 2,
      title: 'Post-Surgery Care Instructions',
      category: 'procedures',
      summary: 'Essential guidelines for recovery after common surgical procedures',
      readTime: '7 min read',
      tags: ['surgery', 'recovery', 'wound care'],
      content: 'Follow wound care instructions closely: keep the area clean and dry, change dressings as directed, and avoid strenuous activity until cleared. Watch for signs of infection, including redness, increasing pain, swelling, warmth, or drainage. Manage pain as prescribed and stay hydrated.'
    },
    {
      id: 3,
      title: 'Common Medical Abbreviations Explained',
      category: 'terminology',
      summary: 'Decode the medical abbreviations commonly found in discharge papers',
      readTime: '10 min read',
      tags: ['abbreviations', 'terms', 'definitions'],
      content: 'Common abbreviations include BID (twice daily), TID (three times daily), PRN (as needed), and NPO (nothing by mouth). Understanding these can help you follow instructions correctly. When in doubt, ask your provider to clarify.'
    },
    {
      id: 4,
      title: 'When to Contact Your Doctor',
      category: 'followup',
      summary: 'Warning signs and symptoms that require immediate medical attention',
      readTime: '6 min read',
      tags: ['emergency', 'symptoms', 'contact'],
      content: 'Call your doctor or seek urgent care if you experience chest pain, difficulty breathing, high fever, worsening wound redness, uncontrolled bleeding, or confusion. Keep emergency contacts handy and know the nearest urgent care or ER location.'
    },
    {
      id: 5,
      title: 'Understanding Blood Test Results',
      category: 'procedures',
      summary: 'What your lab values mean and when to be concerned',
      readTime: '8 min read',
      tags: ['blood tests', 'lab values', 'results'],
      content: 'Common labs: CBC (blood counts), BMP (electrolytes), A1c (blood sugar control), and lipid panel (cholesterol). Ask your provider for your target ranges and what changes you can make to improve results.'
    },
    {
      id: 6,
      title: 'Managing Chronic Conditions at Home',
      category: 'conditions',
      summary: 'Tips for ongoing care of diabetes, hypertension, and heart conditions',
      readTime: '12 min read',
      tags: ['chronic care', 'diabetes', 'hypertension'],
      content: 'For chronic conditions, maintain regular follow-ups, adhere to medications, and track key metrics like blood pressure or glucose. Lifestyle adjustments such as diet, exercise, and sleep hygiene have large impacts on long-term outcomes.'
    },
    {
      id: 7,
      title: 'Safe Use of Pain Medications',
      category: 'medications',
      summary: 'How to take pain meds safely and avoid common side effects',
      readTime: '6 min read',
      tags: ['pain', 'opioids', 'acetaminophen'],
      content: 'Use the lowest effective dose for the shortest duration. Avoid mixing alcohol with pain medications. Do not exceed 3,000 mg/day of acetaminophen unless directed. Store medications safely away from children.'
    },
    {
      id: 8,
      title: 'Caring for Surgical Drains',
      category: 'procedures',
      summary: 'Step-by-step guidance for measuring and emptying drains',
      readTime: '5 min read',
      tags: ['drains', 'JP drain', 'wound'],
      content: 'Strip the tubing daily if instructed, measure output in milliliters, record the amount and color, and keep the insertion site clean and dry. Call your provider if output suddenly increases or turns cloudy or foul.'
    },
    {
      id: 9,
      title: 'Understanding Hypertension',
      category: 'conditions',
      summary: 'What high blood pressure means and how to manage it',
      readTime: '9 min read',
      tags: ['blood pressure', 'lifestyle', 'medications'],
      content: 'Target blood pressure is often below 130/80 mmHg depending on your risk. Reduce sodium, maintain a healthy weight, and exercise regularly. Medications like ACE inhibitors or calcium channel blockers may be prescribed.'
    },
    {
      id: 10,
      title: 'Follow-up Appointments Explained',
      category: 'followup',
      summary: 'Why timely follow-up matters and what to bring',
      readTime: '4 min read',
      tags: ['appointments', 'checkup', 'preparation'],
      content: 'Bring your discharge papers, an updated medication list, and any home monitoring logs (e.g., blood pressure, glucose). Prepare questions about symptoms, side effects, and activity restrictions.'
    },
    {
      id: 11,
      title: 'Reading an ECG Report: The Basics',
      category: 'procedures',
      summary: 'A simple guide to waves, intervals, and what they indicate',
      readTime: '8 min read',
      tags: ['ECG', 'EKG', 'cardiology'],
      content: 'P wave reflects atrial depolarization, QRS ventricular depolarization, and T wave repolarization. Prolonged QT can be dangerous. Always ask a clinician to interpret results in context.'
    },
    {
      id: 12,
      title: 'Decoding Lab Abbreviations',
      category: 'terminology',
      summary: 'Quick reference for common shorthand on lab reports',
      readTime: '6 min read',
      tags: ['labs', 'terms', 'abbreviations'],
      content: 'Na (sodium), K (potassium), Cr (creatinine), Hgb (hemoglobin), WBC (white blood cells), PLT (platelets). Ranges vary by lab and clinical context.'
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="knowledge-hub">
      <div className="container">
        <div className="hub-header">
          <h1>Knowledge Hub</h1>
          <p>Educational resources to help you understand medical information better</p>
        </div>

        <div className="search-filters">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search articles, topics, or medical terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="articles-grid">
          {filteredArticles.map(article => (
            <div key={article.id} className="article-card">
              <div className="article-header">
                <h3>{article.title}</h3>
                <span className="read-time">{article.readTime}</span>
              </div>
              
              <p className="article-summary">{article.summary}</p>
              
              <div className="article-tags">
                {article.tags.map(tag => (
                  <span key={tag} className="tag">#{tag}</span>
                ))}
              </div>
              
              <button className="read-more-btn" onClick={() => { setActiveArticle(article); setIsModalOpen(true); }}>
                Read Article
              </button>
            </div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="no-results">
            <h3>No articles found</h3>
            <p>Try adjusting your search terms or category filter</p>
          </div>
        )}

        <div className="ai-suggestion">
          <div className="suggestion-card">
            <h3>🤖 Need Personalized Help?</h3>
            <p>Can't find what you're looking for? Chat with our AI assistant for personalized explanations of your medical documents.</p>
            <a href="/chat" className="suggestion-btn">Start AI Chat</a>
          </div>
        </div>

        {isModalOpen && activeArticle && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>{activeArticle.title}</h3>
                <button className="modal-close" onClick={() => setIsModalOpen(false)}>×</button>
              </div>
              <div className="modal-body">
                <p>{activeArticle.content}</p>
              </div>
              <div className="modal-footer">
                <button className="secondary-btn" onClick={() => setIsModalOpen(false)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeHub;