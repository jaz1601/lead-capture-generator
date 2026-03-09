import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function LandingPage() {
  const router = useRouter();
  const { slug } = router.query;
  const [pageData, setPageData] = useState(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug && typeof window !== 'undefined') {
      const pages = JSON.parse(localStorage.getItem('landingPages') || '[]');
      const page = pages.find(p => p.slug === slug);
      if (page) {
        setPageData(page);
      }
      setLoading(false);
    }
  }, [slug]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Store the lead
    const leads = JSON.parse(localStorage.getItem('leads') || '[]');
    leads.push({
      email,
      pageSlug: slug,
      pageName: pageData?.pageName,
      submittedAt: new Date().toISOString()
    });
    localStorage.setItem('leads', JSON.stringify(leads));
    
    // Send email notification (in production, this would use an email service)
    console.log('New lead captured:', { email, page: pageData?.pageName });
    
    setSubmitted(true);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!pageData) {
    return (
      <div className="container">
        <div className="not-found">
          <h1>Page Not Found</h1>
          <p>This landing page doesn't exist.</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="container">
        <Head>
          <title>Thank You! | {pageData.pageName}</title>
        </Head>
        
        <div className="success-page">
          <div className="success-icon">🎉</div>
          <h1>You're In!</h1>
          <p>Check your email for your <strong>{pageData.pageName}</strong>.</p>
          <p className="sub-text">If you don't see it in a few minutes, check your spam folder.</p>
        </div>
      </div>
    );
  }

  const features = pageData.offerDescription.split('\n').filter(line => line.trim());

  return (
    <div className="container">
      <Head>
        <title>{pageData.headline}</title>
        <meta name="description" content={pageData.subheadline} />
      </Head>

      <div className="landing-page">
        <div className="content">
          <h1>{pageData.headline}</h1>
          <p className="subheadline">{pageData.subheadline}</p>
          
          <div className="features">
            {features.map((feature, index) => (
              <div key={index} className="feature">
                <span className="check">✓</span>
                <span>{feature.trim()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="form-section">
          <div className="form-card">
            <h3>Get Instant Access</h3>
            <p className="form-subtitle">Enter your email below</p>
            
            <form onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="email-input"
              />
              <button type="submit" className="submit-btn">
                {pageData.buttonText}
              </button>
            </form>
            
            <p className="privacy">🔒 We respect your privacy. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .loading {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 18px;
        }

        .landing-page {
          max-width: 1000px;
          margin: 0 auto;
          padding: 60px 20px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          min-height: 100vh;
        }

        @media (max-width: 768px) {
          .landing-page {
            grid-template-columns: 1fr;
            gap: 40px;
            padding: 40px 20px;
          }
        }

        .content {
          color: white;
        }

        h1 {
          font-size: 42px;
          margin: 0 0 16px 0;
          line-height: 1.2;
        }

        .subheadline {
          font-size: 20px;
          opacity: 0.9;
          margin-bottom: 32px;
          line-height: 1.5;
        }

        .features {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 18px;
        }

        .check {
          width: 24px;
          height: 24px;
          background: rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }

        .form-section {
          display: flex;
          justify-content: center;
        }

        .form-card {
          background: white;
          padding: 40px;
          border-radius: 16px;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .form-card h3 {
          margin: 0 0 8px 0;
          color: #1a202c;
          font-size: 24px;
        }

        .form-subtitle {
          color: #718096;
          margin-bottom: 24px;
        }

        .email-input {
          width: 100%;
          padding: 14px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 16px;
          margin-bottom: 12px;
          box-sizing: border-box;
        }

        .email-input:focus {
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

        .privacy {
          text-align: center;
          color: #a0aec0;
          font-size: 12px;
          margin-top: 16px;
          margin-bottom: 0;
        }

        .success-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: white;
          padding: 40px;
        }

        .success-icon {
          font-size: 80px;
          margin-bottom: 24px;
        }

        .success-page h1 {
          font-size: 48px;
          margin-bottom: 16px;
        }

        .success-page p {
          font-size: 20px;
          opacity: 0.9;
          max-width: 500px;
        }

        .sub-text {
          font-size: 16px !important;
          opacity: 0.7 !important;
          margin-top: 16px;
        }

        .not-found {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
        }

        .not-found h1 {
          font-size: 36px;
          margin-bottom: 16px;
        }
      `}</style>
    </div>
  );
}
