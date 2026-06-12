import React, { useState } from 'react';
import { useAppState } from '../context/StateContext';
import { 
  BookOpen, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  Calendar, 
  User, 
  CheckCircle, 
  LogIn, 
  Shield, 
  Clock, 
  FileText,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PublicWebsiteProps {
  onLoginSuccess: () => void;
}

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({ onLoginSuccess }) => {
  const { 
    activeSchool, 
    announcements, 
    news, 
    login,
    websiteContent,
    seedDemoData
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'contact' | 'login'>('home');
  
  // Login States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Contact States
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  // Sandbox Seeding States
  const [showSandboxConfirm, setShowSandboxConfirm] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedingSuccess, setSeedingSuccess] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!username || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }
    const success = login(username, password);
    if (success) {
      onLoginSuccess();
    } else {
      setLoginError('Invalid username or password. Please check your credentials.');
    }
  };

  const handleQuickLogin = (user: string) => {
    setUsername(user);
    setPassword('password');
    const success = login(user, 'password');
    if (success) {
      onLoginSuccess();
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(false);
    setContactError('');

    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError('Please fill out all required fields.');
      return;
    }

    // Realistic API trigger mock
    setContactSuccess(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans" id="pub-root">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm" id="pub-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-12 h-12 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md overflow-hidden">
              {activeSchool.logoUrl ? (
                <img src={activeSchool.logoUrl} alt="Logo" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              ) : (
                <BookOpen className="w-6 h-6" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight tracking-tight">{activeSchool.name}</h1>
              <p className="text-xs text-indigo-600 font-medium italic tracking-wider">{activeSchool.motto}</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-1" id="pub-nav">
            {(['home', 'about', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                id={`nav-${tab}`}
                onClick={() => { setActiveTab(tab); setLoginError(''); }}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeTab === tab 
                    ? 'bg-indigo-50 text-indigo-700' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
            <button
              id="nav-login"
              onClick={() => setActiveTab('login')}
              className={`ml-4 px-5 py-2 rounded-lg text-sm font-semibold shadow-sm transition-all flex items-center space-x-1.5 ${
                activeTab === 'login'
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-100'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Portal Login</span>
            </button>
          </nav>

          {/* Mobile responsive toggler */}
          <div className="md:hidden">
            <button
              id="mobile-portal-button"
              onClick={() => setActiveTab(activeTab === 'login' ? 'home' : 'login')}
              className="text-indigo-600 font-semibold text-sm flex items-center space-x-1 px-3 py-1.5 bg-indigo-50 rounded-lg"
            >
              <LogIn className="w-4 h-4" />
              <span>{activeTab === 'login' ? 'Dismiss Login' : 'Login'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10" id="pub-main">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              {/* Dynamic Announcement Banner */}
              {announcements.length > 0 && (
                <div id="announcement-banner" className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between shadow-xs">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-amber-500 rounded-xl text-white mt-1 md:mt-0 shadow-sm">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200 text-amber-800 mb-2">
                        {announcements[0].category.toUpperCase()} NOTICE
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">{announcements[0].title}</h3>
                      <p className="text-slate-600 text-sm mt-1 max-w-3xl">{announcements[0].content}</p>
                      <div className="flex space-x-3 text-xs text-slate-500 font-medium mt-3">
                        <span>By: {announcements[0].author}</span>
                        <span>•</span>
                        <span>Date: {announcements[0].date}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    id="trigger-view-all-notices"
                    onClick={() => setActiveTab('about')}
                    className="mt-4 md:mt-0 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold tracking-wide transition-colors whitespace-nowrap self-end md:self-center"
                  >
                    View Announcements
                  </button>
                </div>
              )}

              {/* Cover Hero Banner */}
              <div id="hero-banner" className="relative bg-indigo-950 text-white rounded-3xl overflow-hidden shadow-xl min-h-[360px] flex items-center">
                <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30" style={{ backgroundImage: `url('${websiteContent.homeHeroImageUrl}')` }} />
                <div className="relative max-w-3xl px-8 sm:px-12 py-12 space-y-6">
                  <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/20 font-mono">
                    {websiteContent.homeHeroBadge}
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                    {websiteContent.homeHeroTitle}
                  </h2>
                  <p className="text-lg text-slate-200 leading-relaxed max-w-2xl">
                    {websiteContent.homeHeroDescription}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button
                      id="hero-portal-btn"
                      onClick={() => setActiveTab('login')}
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-md transition-all flex items-center space-x-2"
                    >
                      <LogIn className="w-5 h-5" />
                      <span>Access Student Portal</span>
                    </button>
                    <button
                      id="hero-about-btn"
                      onClick={() => setActiveTab('about')}
                      className="px-6 py-3 bg-white/10 hover:bg-white/25 text-white font-bold rounded-xl transition-all border border-white/20"
                    >
                      Explore Academy
                    </button>
                  </div>
                </div>
              </div>

              {/* News & Updates Section */}
              <div id="news-section" className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">Recent Campus News & Media</h3>
                    <p className="text-slate-500 text-sm mt-1">Stay updated with classroom progress, sports, and regional contests.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {news.map((item) => (
                    <article key={item.id} id={`news-card-${item.id}`} className="bg-white border border-slate-200 hover:border-indigo-200 rounded-2xl overflow-hidden transition-all hover:scale-[1.01] hover:shadow-lg flex flex-col">
                      <div className="h-56 bg-slate-100 overflow-hidden relative">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-indigo-200 bg-indigo-50">
                            <Award className="w-16 h-16 animate-pulse" />
                          </div>
                        )}
                        <span className="absolute bottom-3 left-3 px-3 py-1 text-xs font-bold leading-none bg-indigo-600 text-white rounded-full">
                          CAMPUS ADVISORY
                        </span>
                      </div>
                      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <span className="text-indigo-600/80 text-xs font-bold font-mono uppercase tracking-wider block">
                            {item.date}
                          </span>
                          <h4 className="text-lg font-bold text-slate-900 leading-snug hover:text-indigo-600 transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                        <p className="text-xs text-slate-500 border-t border-slate-100 pt-4 font-medium italic">
                          Published by Journalism Club
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              {/* About Header */}
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <span className="text-indigo-600 font-extrabold text-sm tracking-widest font-mono uppercase">
                  OUR PHILOSOPHY
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {websiteContent.aboutTitle}
                </h2>
                <p className="text-slate-500 text-[15px] sm:text-lg leading-relaxed">
                  {websiteContent.aboutSubtitle}
                </p>
              </div>

              {/* Core Values Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div id="about-card-one" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs ring-offset-4 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{websiteContent.aboutVal1Title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {websiteContent.aboutVal1Desc}
                  </p>
                </div>
                <div id="about-card-two" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{websiteContent.aboutVal2Title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {websiteContent.aboutVal2Desc}
                  </p>
                </div>
                <div id="about-card-three" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{websiteContent.aboutVal3Title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {websiteContent.aboutVal3Desc}
                  </p>
                </div>
              </div>

              {/* School Leadership */}
              <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-md">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  <div className="space-y-6">
                    <span className="text-indigo-400 font-bold text-xs uppercase tracking-widest font-mono">
                      PRINCIPAL ADDRESS
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {websiteContent.aboutPrincipalTitle}
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic border-l-2 border-indigo-500 pl-4">
                      "{websiteContent.aboutPrincipalQuote}"
                    </p>
                    <div>
                      <h4 className="font-bold text-white">{websiteContent.aboutPrincipalName}</h4>
                      <p className="text-slate-400 text-xs font-mono">{websiteContent.aboutPrincipalCredentials}</p>
                    </div>
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-video border border-white/10 relative shadow-inner">
                    <div className="absolute inset-0 bg-indigo-500/20 mix-blend-color" />
                    <img 
                      src={websiteContent.aboutPrincipalImageUrl} 
                      alt="Academy Library Lecture" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'contact' && (
            <motion.div
              key="contact-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Contact Info */}
              <div className="lg:col-span-5 space-y-8" id="contact-details">
                <div>
                  <span className="text-indigo-600 font-extrabold text-xs tracking-widest uppercase block">
                    CONTACT INFORMATION
                  </span>
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1 animate-fade-in">
                    {websiteContent.contactTitle}
                  </h2>
                  <p className="text-slate-500 text-sm sm:text-base mt-2">
                    {websiteContent.contactDescription}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Physical Campus Address</h4>
                      <p className="text-slate-600 text-sm mt-1">{activeSchool.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Telephone Contacts</h4>
                      <p className="text-slate-600 text-sm mt-1">{activeSchool.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Email Inquiries</h4>
                      <p className="text-slate-600 text-sm mt-1">{activeSchool.email}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-900 text-indigo-100 p-6 rounded-2xl space-y-3 shadow-inner">
                  <h4 className="font-bold text-white text-md">Office Hours</h4>
                  <ul className="text-xs space-y-1.5 font-mono">
                    <li className="flex justify-between border-b border-indigo-800 py-1">
                      <span>Monday - Friday</span>
                      <span>{websiteContent.contactOfficeHoursMonFri}</span>
                    </li>
                    <li className="flex justify-between border-b border-indigo-800 py-1">
                      <span>Saturday Office</span>
                      <span>{websiteContent.contactOfficeHoursSat}</span>
                    </li>
                    <li className="flex justify-between py-1">
                      <span>Sunday</span>
                      <span className="text-indigo-400">{websiteContent.contactOfficeHoursSun}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                <form id="contact-form-node" onSubmit={handleContactSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Send a Secure Message</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Fill out this form and a school advisor will respond within 24 business hours as aligned with security desk policies.
                  </p>

                  {contactSuccess && (
                    <div id="contact-success" className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2.5 text-sm">
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>Message successfully dispatched! Thank you for contacting the registrar registry.</span>
                    </div>
                  )}

                  {contactError && (
                    <div id="contact-fail" className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center space-x-2.5 text-sm">
                      <AlertCircle className="w-5 h-5 text-rose-600" />
                      <span>{contactError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-slate-700 text-xs font-semibold uppercase tracking-wider block">Your Full Name <span className="text-rose-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Samuel Alabi"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-indigo-500 text-sm bg-slate-50 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-slate-700 text-xs font-semibold uppercase tracking-wider block">Email Address <span className="text-rose-500">*</span></label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="e.g. samuel@example.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-indigo-500 text-sm bg-slate-50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-slate-700 text-xs font-semibold uppercase tracking-wider block">Subject of Inquiry</label>
                    <input
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder="e.g. JSS1 Admission requirements"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-indigo-500 text-sm bg-slate-50 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-slate-700 text-xs font-semibold uppercase tracking-wider block">Message Details <span className="text-rose-500">*</span></label>
                    <textarea
                      rows={5}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Please write details..."
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-indigo-500 text-sm bg-slate-50 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {activeTab === 'login' && (
            <motion.div
              key="login-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Credentials / Quick Demo Guide Desk */}
              <div className="lg:col-span-5 bg-indigo-900 text-indigo-100 rounded-3xl p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-indigo-400 font-extrabold text-xs tracking-widest uppercase block font-mono">
                    DEMO ACCESS DECK
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight text-white leading-tight">
                    Instant Simulation Role Toggles
                  </h3>
                  <p className="text-indigo-200/90 text-xs sm:text-sm leading-relaxed">
                    To make testing or evaluation of different school layers simple, use the one-click quick login suggestions below or enter passwords.
                  </p>
                  
                  <div className="pt-2">
                    <button
                      onClick={() => setShowSandboxConfirm(true)}
                      className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-extrabold rounded-xl text-xxs tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-lg transition-all border border-emerald-600 cursor-pointer animate-pulse focus:animate-none"
                      id="populate-sandbox-btn"
                    >
                      <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                      <span>Populate Sandbox Data</span>
                    </button>
                  </div>
                </div>

                {/* Role quick toggle buttons */}
                <div className="space-y-3" id="quick-login-grid">
                  <div className="bg-indigo-950/50 hover:bg-indigo-950/75 border border-indigo-700/50 rounded-xl p-3 flex items-center justify-between transition-colors">
                    <div className="space-y-0.5">
                      <span className="block text-xs font-bold text-white">Super Administrator</span>
                      <span className="block text-[11px] text-indigo-300 font-mono">username: superadmin</span>
                    </div>
                    <button
                      id="ql-superadmin"
                      onClick={() => handleQuickLogin('superadmin')}
                      className="px-3 py-1.5 bg-indigo-600 text-white font-semibold rounded-lg text-xs hover:bg-indigo-500 transition-colors"
                    >
                      Login Direct
                    </button>
                  </div>

                  <div className="bg-indigo-950/50 hover:bg-indigo-950/75 border border-indigo-700/50 rounded-xl p-3 flex items-center justify-between transition-colors">
                    <div className="space-y-0.5">
                      <span className="block text-xs font-bold text-white">School Administrator</span>
                      <span className="block text-[11px] text-indigo-300 font-mono">username: schooladmin</span>
                    </div>
                    <button
                      id="ql-schooladmin"
                      onClick={() => handleQuickLogin('schooladmin')}
                      className="px-3 py-1.5 bg-indigo-600 text-white font-semibold rounded-lg text-xs hover:bg-indigo-500 transition-colors"
                    >
                      Login Direct
                    </button>
                  </div>

                  <div className="bg-indigo-950/50 hover:bg-indigo-950/75 border border-indigo-700/50 rounded-xl p-3 flex items-center justify-between transition-colors">
                    <div className="space-y-0.5">
                      <span className="block text-xs font-bold text-white">Designated Class Teacher</span>
                      <span className="block text-[11px] text-indigo-300 font-mono">username: david.mensah</span>
                    </div>
                    <button
                      id="ql-teacher"
                      onClick={() => handleQuickLogin('david.mensah')}
                      className="px-3 py-1.5 bg-indigo-600 text-white font-semibold rounded-lg text-xs hover:bg-indigo-500 transition-colors"
                    >
                      Login Direct
                    </button>
                  </div>

                  <div className="bg-indigo-950/50 hover:bg-indigo-950/75 border border-indigo-700/50 rounded-xl p-3 flex items-center justify-between transition-colors">
                    <div className="space-y-0.5">
                      <span className="block text-xs font-bold text-white">Registered Student (JSS1A)</span>
                      <span className="block text-[11px] text-indigo-300 font-mono">username: std.johnson</span>
                    </div>
                    <button
                      id="ql-student"
                      onClick={() => handleQuickLogin('std.johnson')}
                      className="px-3 py-1.5 bg-indigo-600 text-white font-semibold rounded-lg text-xs hover:bg-indigo-500 transition-colors"
                    >
                      Login Direct
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-[10px] text-indigo-400 font-semibold font-mono leading-none">
                    PASSWORD FOR ALL DEMO ACCOUNTS: "password"
                  </p>
                </div>
              </div>

              {/* Login form card */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-center space-y-6 shadow-sm">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                    <LogIn className="w-6 h-6 text-indigo-600" />
                    <span>Academic Portal Login</span>
                  </h3>
                  <p className="text-slate-500 text-xs mt-1">
                    Enter your staff, administrator, or admission credentials to manage and view school files.
                  </p>
                </div>

                {loginError && (
                  <div id="login-fail" className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center gap-2.5 text-xs">
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-5" id="login-form-submit">
                  <div className="space-y-1.5">
                    <label className="text-slate-700 text-xs font-semibold uppercase tracking-wider block">Username or Email</label>
                    <input
                      type="text"
                      id="login-username-input"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. superadmin, david.mensah, std.johnson"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-indigo-500 text-sm bg-slate-50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-slate-700 text-xs font-semibold uppercase tracking-wider block">Password</label>
                      <button 
                        type="button" 
                        onClick={() => alert("Demo Password is 'password'. Simply click on one-click logins")}
                        className="text-xs text-indigo-600 hover:underline font-medium"
                      >
                        Help?
                      </button>
                    </div>
                    <input
                      type="password"
                      id="login-password-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-hidden focus:border-indigo-500 text-sm bg-slate-50"
                    />
                  </div>

                  <button
                    type="submit"
                    id="login-auth-btn"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-md transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Authenticate Account</span>
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Corporate Info Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 mt-16" id="pub-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-xs space-y-4 md:space-y-0">
          <div className="space-y-1 text-center md:text-left">
            <h5 className="font-bold text-white text-sm">{activeSchool.name}</h5>
            <p className="text-slate-500">Continuous Assessment, Performance Analytics and Records Engine </p>
          </div>
          <div>
            <p className="font-mono">SIRMS Portal • UTC Terminal • Active Academic System</p>
          </div>
          <div>
            <p>© 2026 {activeSchool.name}. All corporate rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Custom Sandbox Seeding Modal Overlay */}
      {showSandboxConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="sandbox-modal-container">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs transition-opacity" 
            onClick={() => { if (!isSeeding) setShowSandboxConfirm(false); }}
          />

          {/* Modal Card */}
          <div className="bg-white border border-slate-200 shadow-2xl rounded-3xl p-6 sm:p-8 max-w-md w-full relative z-10 overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200 text-slate-950">
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-50 -ml-10 -mb-10 pointer-events-none" />

            {!seedingSuccess ? (
              <div className="flex flex-col items-center text-center space-y-5 relative z-10">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100 text-emerald-500 shadow-inner">
                  <RefreshCw className={`w-7 h-7 text-emerald-500 ${isSeeding ? 'animate-spin' : ''}`} />
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">Run Sandbox Generator</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    This will automatically populate your database with high-fidelity, comprehensive simulation data:
                  </p>
                </div>

                <div className="w-full text-left bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 text-xxs font-mono text-slate-600 leading-normal">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>300 Student Profiles</strong> (50 students each for JSS1 to SS3)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>6 Teacher Profiles</strong> with Portal Access enabled</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Full Curriculum Assignments</strong> mappings and subjects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Precomputed Term Grades</strong> (scores for Terms 1, 2, & 3)</span>
                  </div>
                </div>

                <div className="w-full flex items-center gap-3">
                  <button
                    type="button"
                    disabled={isSeeding}
                    onClick={() => setShowSandboxConfirm(false)}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 disabled:opacity-50 text-slate-700 font-bold text-xs rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSeeding}
                    onClick={() => {
                      setIsSeeding(true);
                      setTimeout(() => {
                        const success = seedDemoData();
                        setIsSeeding(false);
                        if (success) {
                          setSeedingSuccess(true);
                        }
                      }, 1000);
                    }}
                    className="flex-1 py-2.5 bg-emerald-550 hover:bg-emerald-600 active:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-emerald-200"
                  >
                    {isSeeding ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Seeding...</span>
                      </>
                    ) : (
                      <span>Generate</span>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center space-y-5 relative z-10 animate-in fade-in duration-300">
                <div className="w-14 h-14 bg-emerald-550 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-100 animate-bounce">
                  <span className="text-2xl font-bold">✓</span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">Database Populated!</h4>
                  <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                    The portal database has been successfully seeded with 300 sandbox student credentials and completely precomputed achievements!
                  </p>
                </div>

                <div className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-emerald-800 text-xxs font-medium leading-relaxed">
                  You can now log in instantly using any of the role toggle buttons or the default logins with password: <strong>password</strong>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSeedingSuccess(false);
                    setShowSandboxConfirm(false);
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-bold text-xs rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
