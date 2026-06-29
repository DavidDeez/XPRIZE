'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Sparkles, MessageSquare, ArrowRight, Share2, FileText, CheckCircle2, Zap, Smartphone, Globe, Building2, Leaf, PartyPopper, CalendarDays, ThumbsUp, Menu } from 'lucide-react';

// --- SHARED PRIMITIVES ---

function LogoMark({ className = "w-8 h-8" }) {
  return (
    <svg viewBox="0 0 256 256" fill="white" className={className}>
      <path d="M 0 128 C 70.692 128 128 185.308 128 256 L 64 256 C 64 220.654 35.346 192 0 192 Z M 256 192 C 220.654 192 192 220.654 192 256 L 128 256 C 128 185.308 185.308 128 256 128 Z M 128 0 C 128 70.692 70.692 128 0 128 L 0 64 C 35.346 64 64 35.346 64 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z" />
    </svg>
  );
}

function PrimaryButton({ label = "Start Free Trial", full = false, onClick }) {
  return (
    <button onClick={onClick} className={`group relative inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-bold text-sm md:text-base px-6 py-3.5 md:px-8 md:py-4 transition-all duration-300 hover:bg-white/90 hover:shadow-[0_0_50px_-5px_rgba(255,255,255,0.6)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0 shadow-[0_0_40px_-10px_rgba(255,255,255,0.4)] ${full ? 'w-full' : ''}`}>
      <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-brand" />
      <span>{label}</span>
      <ChevronRight className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

// --- MAIN PAGE ---

export default function LocalGeniusLanding() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPosts, setGeneratedPosts] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt) return;
    
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedPosts(true);
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <main className="relative z-10 w-full overflow-hidden min-h-screen pb-32">
      
      {/* Background Dimmer */}
      <div className="fixed inset-0 z-0 bg-[#0c0c0c]/70 pointer-events-none backdrop-blur-[3px]" />

      {/* SECTION 1: Responsive Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-6 md:pt-6 pointer-events-none flex justify-center">
        <motion.nav 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-5xl rounded-3xl md:rounded-full border border-white/10 border-t-white/20 bg-[#111111]/70 backdrop-blur-3xl shadow-[0_8px_40px_rgba(0,0,0,0.8)] px-5 py-3 md:px-4 md:py-3 flex flex-col md:flex-row md:items-center justify-between pointer-events-auto transition-all duration-500"
        >
          <div className="flex items-center justify-between w-full md:w-auto md:pl-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand to-[#a4f4fd] flex items-center justify-center shadow-[0_0_15px_rgba(61,129,227,0.5)]">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold tracking-wide text-lg text-white">LocalGenius</span>
            </div>
            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center gap-2 mt-6 md:mt-0 pb-4 md:pb-0 w-full md:w-auto`}>
            <div className="flex flex-col md:flex-row items-center gap-1 w-full md:w-auto bg-white/5 rounded-2xl md:rounded-full p-1 border border-white/5">
              {['How it Works','Dashboard','Pricing'].map((link) => (
                <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} onClick={() => setIsMenuOpen(false)} className="text-white/70 text-sm font-semibold hover:text-white hover:bg-white/10 px-5 py-2.5 rounded-full transition-all w-full md:w-auto text-center">
                  {link}
                </a>
              ))}
            </div>
            
            <div className="w-full h-px bg-white/10 md:hidden block my-2" />
            
            <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto md:ml-2">
              <button className="text-white/70 text-sm font-semibold hover:text-white transition-colors w-full md:w-auto px-4 py-2">Log In</button>
              <button className="w-full md:w-auto rounded-full bg-white text-black font-bold text-sm px-6 py-2.5 hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                Deploy Agent
              </button>
            </div>
          </div>
        </motion.nav>
      </div>

      {/* SECTION 2: Hero */}
      <section className="relative pt-36 md:pt-52 pb-16 md:pb-24 text-center flex flex-col items-center px-4 md:px-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[500px] bg-brand/20 blur-[100px] md:blur-[150px] rounded-full pointer-events-none" />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-brand/30 bg-brand/10 text-white/90 text-xs md:text-sm font-semibold mb-6 md:mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(61,129,227,0.2)]">
          <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand" /> 
          Powered by Google Cloud & Gemini AI
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.1] md:leading-[1.05] relative z-10 max-w-5xl"
        >
          <div className="text-white drop-shadow-2xl">Put your local marketing</div>
          <div 
            className="animate-shiny mt-2 md:mt-4"
            style={{
              backgroundImage: 'linear-gradient(to right, #ffffff 0%, #a4f4fd 25%, #3d81e3 50%, #a4f4fd 75%, #ffffff 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0px 0px 40px rgba(61,129,227,0.5))'
            }}
          >
            on complete auto-pilot.
          </div>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 md:mt-10 text-white/70 max-w-2xl text-base sm:text-lg md:text-xl leading-[1.6] px-4 font-medium relative z-10"
        >
          For $99/month, hire an autonomous AI agent that handles your Facebook, Google Business, and SEO blogs so you can get back to running your shop.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-10 md:mt-14 flex flex-col items-center gap-4 relative z-10 w-full sm:w-auto"
        >
          <PrimaryButton />
        </motion.div>
      </section>

      {/* SECTION 3: The Workflow */}
      <section id="how-it-works" className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How it works</h2>
          <p className="text-white/60 text-lg">A true autonomous agent handling an entire marketing workflow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            { step: '1', icon: Smartphone, title: 'You Send a Text', desc: 'Send a quick SMS to your dedicated agent number (e.g. "We have a new vegan menu").' },
            { step: '2', icon: Zap, title: 'Gemini Processes', desc: 'Our AI Brain understands context, generates images, and writes tailored copy for each platform.' },
            { step: '3', icon: Globe, title: 'Autonomous Publish', desc: 'LocalGenius automatically deploys the posts to Facebook, Google My Business, and your Blog.' }
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/10 relative overflow-hidden group hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(61,129,227,0.15)] transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-[40px] rounded-full group-hover:bg-brand/30 transition-colors duration-500" />
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-500">
                <item.icon className="w-6 h-6 md:w-7 md:h-7 text-brand" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 relative z-10">{item.title}</h3>
              <p className="text-white/60 leading-relaxed text-sm md:text-base relative z-10">{item.desc}</p>
              <div className="absolute bottom-6 right-6 text-7xl md:text-8xl font-black text-white/[0.03] pointer-events-none group-hover:text-white/[0.05] transition-colors">{item.step}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Dashboard MVP */}
      <section id="dashboard" className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="liquid-glass rounded-3xl md:rounded-[2.5rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          {/* Dashboard Header */}
          <div className="px-6 md:px-8 py-5 md:py-6 border-b border-white/10 bg-black/40 flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center justify-between backdrop-blur-md">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white">Agent Dashboard</h3>
              <p className="text-xs md:text-sm text-white/50 mt-1">Manage your connected accounts and active campaigns.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 md:gap-3 px-3 py-1.5 md:px-4 md:py-2 rounded-xl bg-[#1877F2]/10 border border-[#1877F2]/30 shadow-[0_0_15px_rgba(24,119,242,0.15)]">
                <Share2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#1877F2]" />
                <span className="text-xs md:text-sm font-semibold text-white">Facebook</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3 px-3 py-1.5 md:px-4 md:py-2 rounded-xl bg-[#4285F4]/10 border border-[#4285F4]/30 shadow-[0_0_15px_rgba(66,133,244,0.15)]">
                <Building2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#4285F4]" />
                <span className="text-xs md:text-sm font-semibold text-white">Google</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[550px]">
            {/* Input Column */}
            <div className="p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10 bg-black/20 flex flex-col">
              <div className="flex items-center gap-2 text-brand font-bold text-xs md:text-sm uppercase tracking-widest mb-4 md:mb-6">
                <MessageSquare className="w-4 h-4 md:w-5 md:h-5" /> Direct Prompt
              </div>
              <p className="text-white/70 text-sm md:text-base mb-6 md:mb-8 leading-relaxed">
                Don't want to use SMS? Type your raw update here and the AI will generate the cross-platform campaign immediately.
              </p>
              
              <form onSubmit={handleGenerate} className="mt-auto relative flex flex-col h-full lg:h-auto group">
                <textarea 
                  className="w-full flex-1 lg:h-48 liquid-glass rounded-2xl border border-white/20 p-5 md:p-6 text-white placeholder:text-white/30 resize-none outline-none focus:ring-2 focus:ring-brand/50 focus:border-transparent transition-all duration-300 shadow-inner text-base md:text-lg leading-relaxed"
                  placeholder="e.g. We just launched a brand new vegan menu! Come try it..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <button type="submit" disabled={isGenerating || !prompt} className="absolute bottom-4 right-4 md:bottom-5 md:right-5 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white text-black flex items-center justify-center hover:bg-brand hover:text-white disabled:opacity-50 disabled:bg-white/10 disabled:text-white/40 transition-all duration-300 shadow-xl hover:shadow-[0_0_20px_rgba(61,129,227,0.5)] hover:scale-105 active:scale-95">
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </form>
            </div>

            {/* Output Column */}
            <div className="p-6 md:p-12 bg-[#0c0c0c]/60 relative flex flex-col min-h-[400px]">
              <div className="flex items-center justify-between mb-6 md:mb-8">
                <span className="text-white/50 text-xs md:text-sm font-bold uppercase tracking-widest">Recent Activity</span>
                {generatedPosts && !isGenerating && <span className="flex items-center gap-2 text-green-400 bg-green-400/10 px-3 py-1 rounded-full text-xs md:text-sm font-bold"><CheckCircle2 className="w-4 h-4"/> Published</span>}
              </div>

              <div className="flex-1 relative">
                {!generatedPosts && !isGenerating && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20">
                    <Sparkles className="w-10 h-10 md:w-12 md:h-12 mb-4 opacity-40" />
                    <p className="font-medium text-sm md:text-base">Waiting for your campaign prompt...</p>
                  </div>
                )}

                {isGenerating && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-6">
                      <div className="absolute inset-0 rounded-full border-4 border-white/5" />
                      <div className="absolute inset-0 rounded-full border-4 border-t-brand border-r-transparent border-b-transparent border-l-transparent animate-spin" />
                      <Zap className="w-6 h-6 md:w-8 md:h-8 text-brand animate-pulse" />
                    </div>
                    <p className="text-brand font-bold text-sm md:text-base tracking-wide animate-pulse">Gemini is generating copy & assets...</p>
                  </div>
                )}

                {generatedPosts && !isGenerating && (
                  <div className="absolute inset-0 overflow-y-auto space-y-4 md:space-y-5 custom-scrollbar pr-2 pb-4">
                    
                    {/* Facebook Generated Post */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="liquid-glass rounded-2xl p-5 md:p-6 border border-white/10 shadow-xl hover:border-white/20 transition-colors">
                      <div className="flex items-center gap-2 text-[#1877F2] font-bold text-xs md:text-sm uppercase tracking-wider mb-4">
                        <Share2 className="w-4 h-4 md:w-5 md:h-5" /> Facebook
                      </div>
                      <div className="text-white/90 text-sm md:text-base leading-relaxed">
                        <p className="flex items-start gap-2 mb-2">
                          <PartyPopper className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 shrink-0 mt-0.5" />
                          Exciting news! We've added a brand new Vegan Menu. Come try our fresh, plant-based options today!
                        </p>
                        <p className="flex items-start gap-2 text-white/50">
                          <Leaf className="w-4 h-4 md:w-5 md:h-5 text-green-400 shrink-0 mt-0.5" />
                          #Vegan #LocalEats #NewMenu
                        </p>
                      </div>
                    </motion.div>

                    {/* Google Generated Post */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="liquid-glass rounded-2xl p-5 md:p-6 border border-white/10 shadow-xl hover:border-white/20 transition-colors">
                      <div className="flex items-center gap-2 text-[#4285F4] font-bold text-xs md:text-sm uppercase tracking-wider mb-4">
                        <Building2 className="w-4 h-4 md:w-5 md:h-5" /> Google Business
                      </div>
                      <div className="text-white/90 text-sm md:text-base leading-relaxed">
                        <p className="flex items-start gap-2">
                          <CalendarDays className="w-4 h-4 md:w-5 md:h-5 text-blue-400 shrink-0 mt-0.5" />
                          Update: We now offer a full Vegan Menu! Stop by this week to try our delicious new plant-based dishes. Click to view the menu.
                        </p>
                      </div>
                    </motion.div>

                    {/* Blog Generated Post */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="liquid-glass rounded-2xl p-5 md:p-6 border border-white/10 shadow-xl hover:border-white/20 transition-colors">
                      <div className="flex items-center gap-2 text-brand font-bold text-xs md:text-sm uppercase tracking-wider mb-4">
                        <FileText className="w-4 h-4 md:w-5 md:h-5" /> SEO Blog
                      </div>
                      <div className="text-white/90 text-sm md:text-base leading-relaxed">
                        <h4 className="font-bold text-lg mb-2 text-white flex items-center gap-2">
                          <ThumbsUp className="w-4 h-4 md:w-5 md:h-5 text-brand" /> Exploring Our New Plant-Based Options
                        </h4>
                        <p className="text-white/70">
                          We are thrilled to announce the launch of our new vegan menu, crafted with locally sourced ingredients...
                        </p>
                      </div>
                    </motion.div>
                    
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 5: Pricing */}
      <section id="pricing" className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24 flex flex-col items-center">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Clear Path to Revenue</h2>
          <p className="text-white/60 text-base md:text-lg">A value proposition local businesses already understand.</p>
        </div>
        
        <div className="w-full max-w-md liquid-glass rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 border border-brand/40 shadow-[0_0_80px_rgba(61,129,227,0.2)] relative overflow-hidden group hover:border-brand/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_100px_rgba(61,129,227,0.3)]">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10 text-center border-b border-white/10 pb-8 mb-8">
            <h3 className="text-white/80 font-bold text-lg md:text-xl mb-4 uppercase tracking-widest">Pro Agent</h3>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-6xl md:text-7xl font-black text-white tracking-tighter">$99</span>
              <span className="text-white/50 font-semibold text-lg">/month</span>
            </div>
          </div>
          
          <ul className="space-y-5 md:space-y-6 mb-10 relative z-10">
            {[
              'Unlimited SMS Campaign Prompts', 
              'Facebook Page Auto-Publishing', 
              'Google Business Profile Integration', 
              'Automated SEO Blog Generation', 
              'Powered by Gemini AI Core'
            ].map((f, i) => (
              <li key={i} className="flex items-center gap-4 text-white/90 font-medium text-sm md:text-base">
                <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-brand/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-brand/30 transition-all duration-300">
                  <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand" />
                </div>
                {f}
              </li>
            ))}
          </ul>
          
          <div className="relative z-10">
            <PrimaryButton label="Deploy Your Agent" full={true} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 mt-10">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <LogoMark className="w-5 h-5 text-white/50" />
            <span className="text-white/50 font-medium text-sm">© 2026 LocalGenius Inc. Hackathon Submission.</span>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-6 md:gap-8 text-sm text-white/50 font-medium">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
