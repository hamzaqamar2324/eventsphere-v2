import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiStar, FiExternalLink } from 'react-icons/fi';
import './CMS.css';

const tabs = [
  { id: 'homepage', label: 'Homepage' },
  { id: 'blog', label: 'Blog' },
  { id: 'faq', label: 'FAQ' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'sponsors', label: 'Sponsors' },
];

const INITIAL_BLOG_POSTS = [
  { id: 1, title: 'Announcing Global Tech Summit 2026', status: 'published', date: '2026-07-10', views: 2840 },
  { id: 2, title: '5 Tips for Exhibitors', status: 'published', date: '2026-07-05', views: 1240 },
  { id: 3, title: 'Interview with Keynote Speaker Dr. Chen', status: 'draft', date: '2026-07-15', views: 0 },
];

const INITIAL_FAQS = [
  { id: 1, q: 'How do I register for an event?', category: 'Registration', status: 'active' },
  { id: 2, q: 'What are the cancellation policies?', category: 'Tickets', status: 'active' },
  { id: 3, q: 'How do exhibitors apply?', category: 'Exhibition', status: 'active' },
];

const INITIAL_SPONSORS = [
  { id: 1, name: 'Microsoft', tier: 'Platinum', website: 'microsoft.com', status: 'active' },
  { id: 2, name: 'Amazon AWS', tier: 'Gold', website: 'aws.amazon.com', status: 'active' },
  { id: 3, name: 'TechNova', tier: 'Silver', website: 'technova.com', status: 'active' },
  { id: 4, name: 'CloudNest', tier: 'Bronze', website: 'cloudnest.io', status: 'inactive' },
];

export default function CMS() {
  const [tab, setTab] = useState('homepage');
  const [blogModal, setBlogModal] = useState(false);
  const [faqModal, setFaqModal] = useState(false);
  const [sponsorModal, setSponsorModal] = useState(false);

  // Dynamic state for CRUD operations
  const [blogPosts, setBlogPosts] = useState(INITIAL_BLOG_POSTS);
  const [faqs, setFaqs] = useState(INITIAL_FAQS);
  const [sponsors, setSponsors] = useState(INITIAL_SPONSORS);

  // Form input states
  const [blogTitle, setBlogTitle] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogStatus, setBlogStatus] = useState('draft');
  const [blogCategory, setBlogCategory] = useState('');

  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');
  const [faqCategory, setFaqCategory] = useState('Registration');

  const [sponsorName, setSponsorName] = useState('');
  const [sponsorWeb, setSponsorWeb] = useState('');
  const [sponsorTier, setSponsorTier] = useState('platinum');

  // Handlers
  const handleAddBlog = (e) => {
    e.preventDefault();
    const newPost = {
      id: Date.now(),
      title: blogTitle || 'Untitled Post',
      status: blogStatus || 'draft',
      date: new Date().toISOString().split('T')[0],
      views: 0,
    };
    setBlogPosts([newPost, ...blogPosts]);
    setBlogModal(false);
    setBlogTitle('');
    setBlogContent('');
  };

  const handleAddFaq = (e) => {
    e.preventDefault();
    const newFaq = {
      id: Date.now(),
      q: faqQ || 'New Question',
      category: faqCategory || 'General',
      status: 'active',
    };
    setFaqs([newFaq, ...faqs]);
    setFaqModal(false);
    setFaqQ('');
    setFaqA('');
  };

  const handleAddSponsor = (e) => {
    e.preventDefault();
    const formattedTier = sponsorTier ? sponsorTier.charAt(0).toUpperCase() + sponsorTier.slice(1) : 'Silver';
    const newSponsor = {
      id: Date.now(),
      name: sponsorName || 'New Sponsor',
      tier: formattedTier,
      website: sponsorWeb || 'example.com',
      status: 'active',
    };
    setSponsors([newSponsor, ...sponsors]);
    setSponsorModal(false);
    setSponsorName('');
    setSponsorWeb('');
  };

  const handleDeleteBlog = (id) => {
    setBlogPosts(blogPosts.filter(p => p.id !== id));
  };

  const handleDeleteFaq = (id) => {
    setFaqs(faqs.filter(f => f.id !== id));
  };

  const handleDeleteSponsor = (id) => {
    setSponsors(sponsors.filter(s => s.id !== id));
  };

  return (
    <div className="cms-page-container">
      <div className="cms-wrapper">
        
        {/* Page Header */}
        <div className="cms-page-header">
          <div>
            <div className="cms-breadcrumb">Dashboard &gt; CMS</div>
            <h1 className="cms-title">Content Management</h1>
            <p className="cms-subtitle">Manage your website content, blog, FAQ, and sponsors</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="cms-tabs-flex">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`cms-tab-btn ${tab === t.id ? 'active' : ''}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Homepage Tab */}
        {tab === 'homepage' && (
          <div className="cms-homepage-grid">
            {[
              { label: 'Hero Section', desc: 'Main banner, headline, CTA button' },
              { label: 'Featured Events', desc: 'Showcase upcoming events on home page' },
              { label: 'Sponsors Section', desc: 'Sponsor logos and tiers' },
              { label: 'Testimonials', desc: 'Visitor and exhibitor reviews' },
              { label: 'Statistics', desc: 'Platform numbers and achievements' },
              { label: 'Footer', desc: 'Links, social media, contact info' },
            ].map(section => (
              <div key={section.label} className="cms-card-item flex-row-card">
                <div>
                  <p className="cms-item-title">{section.label}</p>
                  <p className="cms-item-desc">{section.desc}</p>
                </div>
                <button className="cms-btn secondary sm">
                  <FiEdit2 size={13} /> Edit
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Blog Tab */}
        {tab === 'blog' && (
          <div>
            <div className="cms-action-bar">
              <button className="cms-btn primary" onClick={() => setBlogModal(true)}>
                <FiPlus size={16} /> New Post
              </button>
            </div>
            <div className="cms-card">
              <div className="cms-divide-list">
                {blogPosts.map(post => (
                  <div key={post.id} className="cms-list-row">
                    <div>
                      <p className="cms-item-title">{post.title}</p>
                      <div className="cms-meta-row">
                        <span className="cms-meta-date">{post.date}</span>
                        <span className={`cms-badge ${post.status === 'published' ? 'success' : 'neutral'}`}>{post.status}</span>
                        <span className="cms-meta-views">{post.views.toLocaleString()} views</span>
                      </div>
                    </div>
                    <div className="cms-actions-group">
                      <button className="cms-icon-btn"><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDeleteBlog(post.id)} className="cms-icon-btn danger"><FiTrash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {tab === 'faq' && (
          <div>
            <div className="cms-action-bar">
              <button className="cms-btn primary" onClick={() => setFaqModal(true)}>
                <FiPlus size={16} /> Add FAQ
              </button>
            </div>
            <div className="cms-card">
              <div className="cms-divide-list">
                {faqs.map(faq => (
                  <div key={faq.id} className="cms-list-row">
                    <div className="flex-1">
                      <p className="cms-item-title text-white">{faq.q}</p>
                      <div className="cms-meta-row mt-1">
                        <span className="cms-badge info">{faq.category}</span>
                        <span className={`cms-badge ${faq.status === 'active' ? 'success' : 'neutral'}`}>{faq.status}</span>
                      </div>
                    </div>
                    <div className="cms-actions-group">
                      <button className="cms-icon-btn"><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDeleteFaq(faq.id)} className="cms-icon-btn danger"><FiTrash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {tab === 'gallery' && (
          <div>
            <div className="cms-action-bar">
              <button className="cms-btn primary"><FiPlus size={16} /> Upload Media</button>
            </div>
            <div className="cms-gallery-grid">
              {[
                'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg',
                'https://images.pexels.com/photos/3760070/pexels-photo-3760070.jpeg',
                'https://images.pexels.com/photos/196667/pexels-photo-196667.jpeg',
                'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
                'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg',
                'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg',
              ].map((src, i) => (
                <div key={i} className="cms-gallery-item">
                  <img src={`${src}?w=400`} alt="Gallery item" />
                  <div className="cms-gallery-overlay">
                    <button className="cms-overlay-btn"><FiEdit2 size={14} /></button>
                    <button className="cms-overlay-btn danger"><FiTrash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sponsors Tab */}
        {tab === 'sponsors' && (
          <div>
            <div className="cms-action-bar">
              <button className="cms-btn primary" onClick={() => setSponsorModal(true)}>
                <FiPlus size={16} /> Add Sponsor
              </button>
            </div>
            <div className="cms-card">
              <div className="cms-divide-list">
                {sponsors.map(sp => (
                  <div key={sp.id} className="cms-list-row">
                    <div className="cms-sponsor-info">
                      <div className="cms-sponsor-icon-box">
                        <FiStar size={18} className={`tier-${sp.tier.toLowerCase()}`} />
                      </div>
                      <div>
                        <p className="cms-item-title">{sp.name}</p>
                        <div className="cms-sponsor-sub">
                          <span className={`cms-sponsor-tier tier-${sp.tier.toLowerCase()}`}>{sp.tier}</span>
                          <a href={`https://${sp.website}`} target="_blank" rel="noopener noreferrer" className="cms-sponsor-link">
                            {sp.website} <FiExternalLink size={10} />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="cms-actions-group">
                      <span className={`cms-badge ${sp.status === 'active' ? 'success' : 'neutral'}`}>{sp.status}</span>
                      <button className="cms-icon-btn"><FiEdit2 size={14} /></button>
                      <button onClick={() => handleDeleteSponsor(sp.id)} className="cms-icon-btn danger"><FiTrash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Blog Modal */}
        {blogModal && (
          <div className="cms-modal-backdrop">
            <div className="cms-modal-box">
              <div className="cms-modal-header">
                <h2>Create Blog Post</h2>
                <button onClick={() => setBlogModal(false)} className="cms-close-btn">&times;</button>
              </div>
              <form onSubmit={handleAddBlog} className="cms-modal-form">
                <div className="cms-form-group">
                  <label>Title</label>
                  <input type="text" placeholder="Post title" value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} required />
                </div>
                <div className="cms-form-group">
                  <label>Content</label>
                  <textarea rows={5} placeholder="Write your blog post..." value={blogContent} onChange={(e) => setBlogContent(e.target.value)} />
                </div>
                <div className="cms-form-row">
                  <div className="cms-form-group">
                    <label>Status</label>
                    value={blogStatus} onChange={(e) => setBlogStatus(e.target.value)}
                    <select value={blogStatus} onChange={(e) => setBlogStatus(e.target.value)}>
                      <option value="draft">Draft</option>
                      <option value="published">Publish</option>
                    </select>
                  </div>
                  <div className="cms-form-group">
                    <label>Category</label>
                    <input type="text" placeholder="Technology" value={blogCategory} onChange={(e) => setBlogCategory(e.target.value)} />
                  </div>
                </div>
                <div className="cms-modal-footer">
                  <button type="button" className="cms-btn secondary" onClick={() => setBlogModal(false)}>Cancel</button>
                  <button type="submit" className="cms-btn primary">Publish</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* FAQ Modal */}
        {faqModal && (
          <div className="cms-modal-backdrop">
            <div className="cms-modal-box">
              <div className="cms-modal-header">
                <h2>Add FAQ</h2>
                <button onClick={() => setFaqModal(false)} className="cms-close-btn">&times;</button>
              </div>
              <form onSubmit={handleAddFaq} className="cms-modal-form">
                <div className="cms-form-group">
                  <label>Question</label>
                  <input type="text" placeholder="What is..." value={faqQ} onChange={(e) => setFaqQ(e.target.value)} required />
                </div>
                <div className="cms-form-group">
                  <label>Answer</label>
                  <textarea rows={4} placeholder="The answer to the question..." value={faqA} onChange={(e) => setFaqA(e.target.value)} />
                </div>
                <div className="cms-form-group">
                  <label>Category</label>
                  <select value={faqCategory} onChange={(e) => setFaqCategory(e.target.value)}>
                    <option value="Registration">Registration</option>
                    <option value="Tickets">Tickets</option>
                    <option value="Exhibition">Exhibition</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div className="cms-modal-footer">
                  <button type="button" className="cms-btn secondary" onClick={() => setFaqModal(false)}>Cancel</button>
                  <button type="submit" className="cms-btn primary">Save</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Sponsor Modal */}
        {sponsorModal && (
          <div className="cms-modal-backdrop">
            <div className="cms-modal-box">
              <div className="cms-modal-header">
                <h2>Add Sponsor</h2>
                <button onClick={() => setSponsorModal(false)} className="cms-close-btn">&times;</button>
              </div>
              <form onSubmit={handleAddSponsor} className="cms-modal-form">
                <div className="cms-form-group">
                  <label>Company Name</label>
                  <input type="text" placeholder="Microsoft" value={sponsorName} onChange={(e) => setSponsorName(e.target.value)} required />
                </div>
                <div className="cms-form-group">
                  <label>Website</label>
                  <input type="text" placeholder="microsoft.com" value={sponsorWeb} onChange={(e) => setSponsorWeb(e.target.value)} />
                </div>
                <div className="cms-form-group">
                  <label>Tier</label>
                  <select value={sponsorTier} onChange={(e) => setSponsorTier(e.target.value)}>
                    <option value="platinum">Platinum</option>
                    <option value="gold">Gold</option>
                    <option value="silver">Silver</option>
                    <option value="bronze">Bronze</option>
                  </select>
                </div>
                <div className="cms-modal-footer">
                  <button type="button" className="cms-btn secondary" onClick={() => setSponsorModal(false)}>Cancel</button>
                  <button type="submit" className="cms-btn primary">Save</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}