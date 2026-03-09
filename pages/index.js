import Head from 'next/head';
import { useState } from 'react';

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    pageName: '',
    headline: '',
    subheadline: '',
    offerDescription: '',
    email: '',
    buttonText: 'Get Instant Access'
  });
  const [generated, setGenerated] = useState(false);
  const [pageUrl, setPageUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Generate a unique URL for the landing page
    const slug = formData.pageName.toLowerCase().replace(/\s+/g, '-');
    const url = `${window.location.origin}/lp/${slug}`;
    setPageUrl(url);
    setGenerated(true);
    
    // Store in localStorage (in production, this would go to a database)
    const pages = JSON.parse(localStorage.getItem('landingPages') || '[]');
    pages.push({ ...formData, slug, createdAt: new Date().toISOString() });
    localStorage.setItem('landingPages', JSON.stringify(pages));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (generated) {
    return (
      <div className="container">
        <Head>
          <title>Page Created! | Landing Page Generator</title>
        </Head>
        
        <div className="success-card">
          <div className="success-icon">🎉</div>
          <h1>Your Landing Page is Ready!</h1>
          <p className="success-text">Share this link to start collecting leads:</p>
          
          <div className="url-box">
            <input type="text" value={pageUrl} readOnly className="url-input" />
            <button 
              onClick={() => navigator.clipboard.writeText(pageUrl)}
              className="copy-btn"
            >
              Copy Link
            </button>
          </div>
          
          <div className="preview-section">
            <h3>Page Preview:</h3>
            <div className="preview-card">
              <h2>{formData.headline}</h2>
              <p className="preview-sub">{formData.subheadline}</p>
              <ul className="preview-features">
                {formData.offerDescription.split('\n').map((line, i) => (
                  line.trim() && <li key={i}>✓ {line.trim()}</li>
                ))}
              </ul>
              <button className="preview-btn">{formData.buttonText}</button>
            </div>
          </div>
          
          <button onClick={() => {setGenerated(false); setShowForm(false);}} className="create-another">
            Create Another Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Head>
        <title>Landing Page Generator | Yasmine's Automation Suite</title>
      </Head>

      {!showForm ? (
        <div className="hero">
          <div className="logo">🚀</div>
          <h1>Landing Page Generator</h1>
          <p className="subtitle">Create high-converting lead capture pages in minutes</p>
          
          <div className="features">
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span>Build in minutes</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🎯</span>
              <span>Optimized for conversions</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <span>Track your leads</span>
            </div>
          </div>
          
          <button onClick={() => setShowForm(true)} className="cta-btn">
            Create Your First Page
          </button>
        </div>
      ) : (
        <div className="form-container">
          <button onClick={() => setShowForm(false)} className="back-btn">← Back</button>
          <h2>Create Your Landing Page</h2>
          
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label>Page Name (internal use)</label>
              <input
                type="text"
                name="pageName"
                value={formData.pageName}
                onChange={handleChange}
                placeholder="e.g., Digital Income Starter Kit"
                required
              />
            </div>

            <div className="form-group">
              <label>Main Headline</label>
              <input
                type="text"
                name="headline"
                value={formData.headline}
                onChange={handleChange}
                placeholder="e.g., The Digital Income Starter Kit (Free)"
                required
              />
            </div>

            <div className="form-group">
              <label>Subheadline</label>
              <input
                type="text"
                name="subheadline"
                value={formData.subheadline}
                onChange={handleChange}
                placeholder="e.g., 3 simple tools to start earning online—no tech skills required"
                required
              />
            </div>

            <div className="form-group">
              <label>What's Included (one item per line)</label>
              <textarea
                name="offerDescription"
                value={formData.offerDescription}
                onChange={handleChange}
                placeholder="5-Minute Confidence Checklist&#10;3 Ready-to-Use Email Templates&#10;Simple Lead Tracker Spreadsheet"
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label>Your Email (where leads go)</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Button Text</label>
              <input
                type="text"
                name="buttonText"
                value={formData.buttonText}
                onChange={handleChange}
                placeholder="Get Instant Access"
              />
            </div>

            <button type="submit" className="submit-btn">
              Generate Landing Page
            </button>
          </form>
        </div>
      )}

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .hero {
          text-align: center;
          color: white;
          max-width: 600px;
        }

        .logo {
          font-size: 64px;
          margin-bottom: 20px;
        }

        h1 {
          font-size: 48px;
          margin: 0 0 16px 0;
          font-weight: 700;
        }

        .subtitle {
          font-size: 20px;
          opacity: 0.9;
          margin-bottom: 40px;
        }

        .features {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
        }

        .feature-icon {
          font-size: 20px;
        }

        .cta-btn {
          background: white;
          color: #667eea;
          border: none;
          padding: 16px 40px;
          font-size: 18px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .form-container {
          background: white;
          padding: 40px;
          border-radius: 16px;
          width: 100%;
          max-width: 500px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .back-btn {
          background: none;
          border: none;
          color: #667eea;
          cursor: pointer;
          font-size: 14px;
          margin-bottom: 20px;
          padding: 0;
        }

        .form-container h2 {
          margin: 0 0 24px 0;
          color: #1a202c;
        }

        .form-group {
          margin-bottom: 20px;
        }

        label {
          display: block;
          margin-bottom: 6px;
          color: #4a5568;
          font-size: 14px;
          font-weight: 500;
        }

        input, textarea {
          width: 100%;
          padding: 12px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 16px;
          transition: border-color 0.2s;
          box-sizing: border-box;
        }

        input:focus, textarea:focus {
          outline: none;
          border-color: #667eea;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 16px;
          font-size: 18px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
        }

        .success-card {
          background: white;
          padding: 40px;
          border-radius: 16px;
          text-align: center;
          max-width: 600px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .success-icon {
          font-size: 64px;
          margin-bottom: 16px;
        }

        .success-card h1 {
          color: #1a202c;
          font-size: 32px;
          margin-bottom: 8px;
        }

        .success-text {
          color: #718096;
          margin-bottom: 24px;
        }

        .url-box {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
        }

        .url-input {
          flex: 1;
          padding: 12px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          background: #f7fafc;
        }

        .copy-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 12px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
        }

        .preview-section {
          text-align: left;
          margin-bottom: 24px;
        }

        .preview-section h3 {
          color: #4a5568;
          font-size: 14px;
          margin-bottom: 12px;
        }

        .preview-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 24px;
          border-radius: 12px;
        }

        .preview-card h2 {
          color: white;
          margin: 0 0 8px 0;
          font-size: 20px;
        }

        .preview-sub {
          opacity: 0.9;
          margin-bottom: 16px;
          font-size: 14px;
        }

        .preview-features {
          list-style: none;
          padding: 0;
          margin: 0 0 20px 0;
        }

        .preview-features li {
          margin-bottom: 6px;
          font-size: 14px;
        }

        .preview-btn {
          background: white;
          color: #667eea;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
        }

        .create-another {
          background: none;
          border: 2px solid #667eea;
          color: #667eea;
          padding: 12px 24px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}
