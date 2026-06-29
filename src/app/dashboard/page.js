'use client';
import { useState } from 'react';

export default function Dashboard() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPosts, setGeneratedPosts] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt) return;
    
    setIsGenerating(true);
    // Mocking API call for now
    setTimeout(() => {
      setGeneratedPosts({
        facebook: "🎉 Exciting news! We're having a 20% off sale on haircuts this week. Come treat yourself! 💇‍♀️💇‍♂️\n\n#Haircut #Sale #LocalBusiness",
        googleBusiness: "Special Offer: 20% off haircuts all week! Stop by and get a fresh new look. Click below to book your appointment.",
        blog: "## This Week Only: 20% Off All Haircuts!\n\nAre you looking for a fresh new style? We are excited to announce a 20% off sale..."
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h2 className="animate-fade-in">Agent Dashboard</h2>
      <p className="animate-fade-in delay-100">Send a message to your LocalGenius agent to auto-generate your marketing material.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <div className="glass-panel animate-fade-in delay-200">
          <h3 style={{ marginBottom: '1rem' }}>Message Agent</h3>
          <form onSubmit={handleGenerate}>
            <textarea 
              className="input-field" 
              rows={5} 
              placeholder="Tell me what's new... e.g. We have a new vegan menu item!"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              style={{ resize: 'vertical', marginBottom: '1rem' }}
            />
            <button type="submit" className="btn btn-primary" disabled={isGenerating || !prompt}>
              {isGenerating ? 'Agent is working...' : 'Generate Content'}
            </button>
          </form>
        </div>

        <div className="glass-panel animate-fade-in delay-300">
          <h3 style={{ marginBottom: '1rem' }}>Generated Content</h3>
          {!generatedPosts && !isGenerating && (
            <p style={{ color: 'var(--text-secondary)' }}>No content generated yet. Send a message to your agent to get started.</p>
          )}
          {isGenerating && (
            <div className="flex-center" style={{ height: '200px' }}>
               <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid var(--glass-border)', borderTopColor: 'var(--accent-primary)', animation: 'spin 1s linear infinite' }}></div>
               <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
          )}
          {generatedPosts && !isGenerating && (
            <div className="animate-fade-in">
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: '600', color: '#1877F2', marginBottom: '0.5rem' }}>Facebook Post</div>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                  {generatedPosts.facebook}
                </div>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: '600', color: '#4285F4', marginBottom: '0.5rem' }}>Google Business Update</div>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                  {generatedPosts.googleBusiness}
                </div>
              </div>
              <div>
                <div style={{ fontWeight: '600', color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>SEO Blog Post</div>
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>
                  {generatedPosts.blog}
                </div>
              </div>
              
              <div style={{ marginTop: '2rem' }}>
                <button className="btn btn-primary" style={{ width: '100%' }}>Approve & Publish All</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
