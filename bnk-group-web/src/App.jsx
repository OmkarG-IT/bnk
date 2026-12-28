// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import {
  Building2, Landmark, Recycle, HardHat, Truck, Phone, Mail, MapPin,
  Menu, X, ChevronRight, ShieldCheck, Users, Briefcase, FileText,
  CheckCircle2, Lock, Trash2, ArrowRight, MessageCircle
} from 'lucide-react';
import './App.css';

// ==========================================
// INITIAL SEED DATA (localStorage fallback)
// ==========================================
const INITIAL_ENQUIRIES = [
  {
    id: 'ENQ-101',
    fullName: 'Rahul Deshmukh',
    mobile: '9822011223',
    email: 'rahul@example.com',
    businessDivision: 'BNK Realty',
    subject: '2BHK Property Enquiry',
    message: 'Looking for a 2BHK flat near main road within 45L budget.',
    status: 'NEW',
    remarks: '',
    createdAt: new Date().toLocaleString()
  }
];

const INITIAL_VEHICLES = [
  { id: 'V-1', vehicleName: 'JCB 3DX Backhoe Loader', category: 'Construction Equipment', rentalType: 'Daily', availability: 'Available', description: 'Heavy duty backhoe loader for excavation and earthmoving.' },
  { id: 'V-2', vehicleName: 'Tata 1613 Tipper Truck', category: 'Heavy Vehicle', rentalType: 'Monthly', availability: 'Available', description: 'High payload tipper truck for construction material transport.' },
  { id: 'V-3', vehicleName: 'ACE Hydraulic Mobile Crane', category: 'Crane & Lifting', rentalType: 'Daily', availability: 'Booked', description: 'Mobile crane for structural lifting operations.' }
];

const INITIAL_PROJECTS = [
  { id: 'P-1', name: 'BNK Residential Enclave', division: 'BNK Constructions', location: 'Wardha Road', status: 'Ongoing', description: 'G+3 residential project with modern amenities.' },
  { id: 'P-2', name: 'Commercial Plaza Redevelopment', division: 'BNK Constructions', location: 'Nagpur', status: 'Completed', description: 'Turnkey commercial development.' },
  { id: 'P-3', name: 'Green Organic Waste Processing Unit', division: 'BNK Hospitality', location: 'Industrial Zone', status: 'Ongoing', description: 'Wet and dry waste segregation and organic composting facility.' }
];

const INITIAL_TEAM = [
  { id: 'T-1', name: 'Ketan Gaikwad', designation: 'Founder & Owner', department: 'Leadership & Management', division: 'BNK Group', bio: 'Established BNK Group in 2018 with a vision for diversified business growth.' },
  { id: 'T-2', name: 'Venkatesh Ghamande', designation: 'Managing Director', department: 'Leadership & Management', division: 'BNK Group', bio: '10+ years experience across VFX, corporate sales, product leadership and real estate.' },
  { id: 'T-3', name: 'Operations Lead', designation: 'Project Manager', department: 'Construction & Operations', division: 'BNK Constructions', bio: 'Handles on-site execution and vendor coordination.' }
];

const INITIAL_JOBS = [
  { id: 'J-1', title: 'Real Estate Sales Executive', department: 'Sales & Marketing', location: 'Nagpur', type: 'Full-Time', description: 'Client handling and residential property sales.' },
  { id: 'J-2', title: 'Site Civil Engineer', department: 'Construction & Operations', location: 'Nagpur', type: 'Full-Time', description: 'Supervise residential and commercial construction sites.' }
];

const DIVISIONS = [
  {
    slug: 'realty',
    name: 'BNK Realty',
    tagline: 'Real Estate & Property Solutions',
    icon: Building2,
    desc: 'Residential & commercial properties, land plots, buying, selling, investment consultancy and builder collaborations.',
    services: ['Residential Properties', 'Commercial Properties', 'Buying & Selling', 'Land & Plot Opportunities', 'Property Investment Assistance', 'Real Estate Consultancy']
  },
  {
    slug: 'finance',
    name: 'BNK Finance',
    tagline: 'Financial Services & Solutions',
    icon: Landmark,
    desc: 'Financial consultation, loan assistance, business finance solutions, planning and funding facilitation.',
    services: ['Financial Consultation', 'Loan Assistance', 'Business Finance Solutions', 'Financial Planning Support', 'Funding Facilitation']
  },
  {
    slug: 'hospitality',
    name: 'BNK Hospitality',
    tagline: 'Waste Management & Organic Processing',
    icon: Recycle,
    desc: 'Waste collection, dry/wet segregation, recyclable sorting, organic decomposition and sustainable processing.',
    services: ['Waste Collection & Management', 'Dry & Wet Waste Segregation', 'Recyclable Material Sorting', 'Organic Waste Decomposition', 'Responsible Waste Processing', 'Sustainable Practices']
  },
  {
    slug: 'constructions',
    name: 'BNK Constructions',
    tagline: 'Construction & Development',
    icon: HardHat,
    desc: 'Residential & commercial construction, building planning, execution and infrastructure development.',
    services: ['Residential Construction', 'Commercial Construction', 'Project Development', 'Building Planning & Execution', 'Infrastructure Development']
  },
  {
    slug: 'vehicles',
    name: 'BNK Heavy Vehicles & Rentals',
    tagline: 'Heavy Vehicles, Equipment & Rentals',
    icon: Truck,
    desc: 'Heavy commercial vehicles, construction equipment and flexible daily/monthly rental services.',
    services: ['Heavy Vehicle Rentals', 'Commercial Vehicle Rentals', 'Construction Equipment', 'Daily Rental Services', 'Monthly Rental Services']
  }
];

// ==========================================
// MAIN APP
// ==========================================
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiries, setEnquiries] = useState(() => {
    const saved = localStorage.getItem('bnk_enquiries');
    return saved ? JSON.parse(saved) : INITIAL_ENQUIRIES;
  });
  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('bnk_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('bnk_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });
  const [team, setTeam] = useState(() => {
    const saved = localStorage.getItem('bnk_team');
    return saved ? JSON.parse(saved) : INITIAL_TEAM;
  });
  const [jobs] = useState(INITIAL_JOBS);

  useEffect(() => {
    localStorage.setItem('bnk_enquiries', JSON.stringify(enquiries));
    localStorage.setItem('bnk_vehicles', JSON.stringify(vehicles));
    localStorage.setItem('bnk_projects', JSON.stringify(projects));
    localStorage.setItem('bnk_team', JSON.stringify(team));
  }, [enquiries, vehicles, projects, team]);

  const addEnquiry = (enq) => {
    const newEnq = {
      id: `ENQ-${Date.now().toString().slice(-5)}`,
      status: 'NEW',
      remarks: '',
      createdAt: new Date().toLocaleString(),
      ...enq
    };
    setEnquiries((prev) => [newEnq, ...prev]);
  };

  return (
    <Router>
      <ScrollToTop />
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/businesses" element={<Businesses />} />
        <Route path="/businesses/:slug" element={<BusinessDetail addEnquiry={addEnquiry} vehicles={vehicles} />} />
        <Route path="/leadership" element={<Leadership />} />
        <Route path="/team" element={<Team team={team} />} />
        <Route path="/projects" element={<Projects projects={projects} />} />
        <Route path="/careers" element={<Careers jobs={jobs} addEnquiry={addEnquiry} />} />
        <Route path="/contact" element={<Contact addEnquiry={addEnquiry} />} />
        <Route
          path="/admin/*"
          element={
            <AdminPanel
              enquiries={enquiries}
              setEnquiries={setEnquiries}
              vehicles={vehicles}
              setVehicles={setVehicles}
              projects={projects}
              setProjects={setProjects}
              team={team}
              setTeam={setTeam}
            />
          }
        />
      </Routes>

      <Footer />
    </Router>
  );
}

function ScrollToTop() {
  const { pathname } = window.location;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// ==========================================
// NAVBAR & FOOTER
// ==========================================
function Navbar({ menuOpen, setMenuOpen }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-top-bar">
        <div className="container">
          <span>BNK Group — Diversified Business Enterprise Since 2018</span>
          <span>Est. 2018 • BNK FOR EVERYONE</span>
        </div>
      </div>
      <div className="container nav-main">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          {!logoError ? (
            <img
              src="/L1.png"
              alt="BNK Group Logo"
              className="brand-logo"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="brand-fallback">BNK</div>
          )}
          <div className="brand-text">
            <h1>BNK GROUP</h1>
            <span>BNK FOR EVERYONE</span>
          </div>
        </Link>

        <ul className="nav-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About Us</NavLink></li>
          <li><NavLink to="/businesses">Our Businesses</NavLink></li>
          <li><NavLink to="/leadership">Leadership</NavLink></li>
          <li><NavLink to="/team">Our Team</NavLink></li>
          <li><NavLink to="/projects">Projects</NavLink></li>
          <li><NavLink to="/careers">Careers</NavLink></li>
          <li><NavLink to="/contact" className="nav-cta">Get in Touch</NavLink></li>
        </ul>

        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
        <Link to="/businesses" onClick={() => setMenuOpen(false)}>Our Businesses</Link>
        <Link to="/leadership" onClick={() => setMenuOpen(false)}>Leadership</Link>
        <Link to="/team" onClick={() => setMenuOpen(false)}>Our Team</Link>
        <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects & Portfolio</Link>
        <Link to="/careers" onClick={() => setMenuOpen(false)}>Careers</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        <Link to="/admin/login" onClick={() => setMenuOpen(false)} style={{ color: '#7b1e2b', fontWeight: 600 }}>
          Admin Portal
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>BNK Group</h4>
            <p style={{ fontSize: '14px', marginBottom: '14px' }}>
              A diversified multi-business corporate group operating across Realty, Finance, Hospitality, Constructions and Heavy Vehicles & Rentals.
            </p>
            <p style={{ color: '#dfc15b', fontWeight: 600, fontSize: '13px', letterSpacing: '1.5px' }}>
              BNK FOR EVERYONE
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/businesses">Our Businesses</Link></li>
              <li><Link to="/leadership">Leadership</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h4>Our Divisions</h4>
            <ul>
              <li><Link to="/businesses/realty">BNK Realty</Link></li>
              <li><Link to="/businesses/finance">BNK Finance</Link></li>
              <li><Link to="/businesses/hospitality">BNK Hospitality</Link></li>
              <li><Link to="/businesses/constructions">BNK Constructions</Link></li>
              <li><Link to="/businesses/vehicles">BNK Heavy Vehicles</Link></li>
            </ul>
          </div>
          <div>
            <h4>Corporate Office</h4>
            <ul>
              <li>Nagpur, Maharashtra, India</li>
              <li>contact@bnkgroup.in</li>
              <li>+91 98765 43210</li>
              <li style={{ marginTop: '10px' }}>
                <Link to="/admin/login" style={{ color: '#dfc15b' }}>Admin Login →</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} BNK Group. All Rights Reserved.</span>
          <span>Established 2018 by Mr. Ketan Gaikwad</span>
        </div>
      </div>
    </footer>
  );
}

// ==========================================
// HOME PAGE
// ==========================================
function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">Established 2018 • Multi-Division Corporate Group</span>
            <h1>Building Trust. <span>Creating Opportunities.</span> Growing Together.</h1>
            <p>
              BNK Group delivers reliable, transparent and quality-driven services across Real Estate,
              Finance, Waste Management & Hospitality, Construction and Heavy Vehicle Rentals.
            </p>
            <div className="hero-actions">
              <Link to="/businesses" className="btn btn-gold">
                Explore Our Businesses <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <strong>05</strong>
              <span>Business Divisions</span>
            </div>
            <div className="stat-box">
              <strong>2018</strong>
              <span>Established</span>
            </div>
            <div className="stat-box">
              <strong>360°</strong>
              <span>Service Approach</span>
            </div>
            <div className="stat-box">
              <strong>100%</strong>
              <span>Commitment</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Verticals</span>
            <h2>Five Strong Business Divisions</h2>
            <p>Each division operates with dedicated expertise while backed by the trust of BNK Group.</p>
          </div>
          <div className="divisions-grid">
            {DIVISIONS.map((d) => {
              const Icon = d.icon;
              return (
                <div className="division-card" key={d.slug}>
                  <div className="division-icon"><Icon size={26} /></div>
                  <h3>{d.name}</h3>
                  <p><strong style={{ color: '#7b1e2b', fontSize: '12.5px' }}>{d.tagline}</strong><br />{d.desc}</p>
                  <Link to={`/businesses/${d.slug}`} className="card-link">
                    View Division <ChevronRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Leadership</span>
            <h2>Guided By Visionary Leadership</h2>
          </div>
          <div className="leaders-grid">
            <div className="leader-card">
              <span className="leader-role">Founder & Owner</span>
              <h3>Mr. Ketan Gaikwad</h3>
              <p className="leader-bio">
                Established BNK Group in 2018 through determination and entrepreneurial vision.
                Began his journey taking family responsibilities at 21 and built a multi-industry enterprise.
              </p>
              <ul className="leader-points">
                <li>Recognised as the youngest millionaire in his family</li>
                <li>Focused on expansion, innovation and long-term growth</li>
                <li>Driven by hard work, leadership and opportunity creation</li>
              </ul>
            </div>

            <div className="leader-card">
              <span className="leader-role">Managing Director</span>
              <h3>Mr. Venkatesh Ghamande</h3>
              <p className="leader-bio">
                10+ years of professional experience across VFX, corporate sales, product leadership
                and real estate facilitation.
              </p>
              <ul className="leader-points">
                <li>Worked on 150+ movie projects in VFX since 2014</li>
                <li>Facilitated ~600 acres of agricultural land sales</li>
                <li>Closed ~200 deals within 8 months</li>
                <li>Oversees operations, strategy and business development</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#7b1e2b', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: '#fff', fontSize: '34px', marginBottom: '12px' }}>Ready to Partner With BNK Group?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '600px', margin: '0 auto 24px' }}>
            Whether you need a property, construction services, financial guidance, waste processing or heavy vehicles — our team is ready to assist.
          </p>
          <Link to="/contact" className="btn btn-gold">
            Send Your Enquiry <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

// ==========================================
// ABOUT PAGE
// ==========================================
function About() {
  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>About BNK Group</h1>
          <p>Established in 2018 — A diversified corporate group built on trust, integrity and sustainable growth.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Story</span>
            <h2>Building Opportunities Across Industries</h2>
            <p>
              BNK Group was established in 2018 by Mr. Ketan Gaikwad to create a professional and trusted
              business organisation offering multiple services under one corporate identity.
            </p>
          </div>

          <div className="services-grid" style={{ marginBottom: '48px' }}>
            <div className="service-item">
              <h4>Our Vision</h4>
              <p>To establish BNK Group as a trusted and respected business group by creating sustainable growth and opportunities across multiple industries.</p>
            </div>
            <div className="service-item">
              <h4>Our Mission</h4>
              <p>To deliver reliable, transparent and quality-driven services through our business divisions while building long-term relationships with customers, employees and partners.</p>
            </div>
            <div className="service-item">
              <h4>Core Values</h4>
              <p>Trust • Integrity • Innovation • Teamwork • Commitment • Growth</p>
            </div>
          </div>

          <div className="form-card">
            <h3 style={{ fontSize: '24px', marginBottom: '14px' }}>Why Choose BNK Group?</h3>
            <div className="form-grid">
              <div><strong>Multi-Sector Expertise:</strong> Five dedicated divisions under one trusted group.</div>
              <div><strong>Transparent Approach:</strong> Clear communication and honest dealings.</div>
              <div><strong>Commitment:</strong> Focused on long-term value and customer satisfaction.</div>
              <div><strong>Local & Practical:</strong> Strong execution backed by hands-on leadership.</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// BUSINESSES LIST PAGE
// ==========================================
function Businesses() {
  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Our Businesses</h1>
          <p>Explore the five specialized divisions of BNK Group.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="divisions-grid">
            {DIVISIONS.map((d) => {
              const Icon = d.icon;
              return (
                <div className="division-card" key={d.slug}>
                  <div className="division-icon"><Icon size={26} /></div>
                  <h3>{d.name}</h3>
                  <p><strong style={{ color: '#7b1e2b', fontSize: '12.5px' }}>{d.tagline}</strong><br />{d.desc}</p>
                  <Link to={`/businesses/${d.slug}`} className="card-link">
                    Open Division Page <ChevronRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// BUSINESS DETAIL & DEDICATED ENQUIRY FORM
// ==========================================
function BusinessDetail({ addEnquiry, vehicles }) {
  const { slug } = window.location.pathname.split('/').filter(Boolean).length
    ? { slug: window.location.pathname.split('/')[2] }
    : { slug: 'realty' };

  const division = DIVISIONS.find((d) => d.slug === slug) || DIVISIONS[0];
  const Icon = division.icon;

  const [form, setForm] = useState({
    fullName: '', mobile: '', email: '', subject: '', message: '', extra: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [filterCat, setFilterCat] = useState('All');

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({
      fullName: form.fullName,
      mobile: form.mobile,
      email: form.email,
      businessDivision: division.name,
      subject: form.subject || `${division.name} Enquiry`,
      message: `${form.message} ${form.extra ? '| Extra: ' + form.extra : ''}`
    });
    setSubmitted(true);
    setForm({ fullName: '', mobile: '', email: '', subject: '', message: '', extra: '' });
  };

  const filteredVehicles = filterCat === 'All'
    ? vehicles
    : vehicles.filter((v) => v.category === filterCat);

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <Icon size={38} color="#dfc15b" style={{ marginBottom: '10px' }} />
          <h1>{division.name}</h1>
          <p>{division.tagline} — {division.desc}</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Services</span>
            <h2>What We Offer Under {division.name}</h2>
          </div>
          <div className="services-grid" style={{ marginBottom: '56px' }}>
            {division.services.map((s, idx) => (
              <div className="service-item" key={idx}>
                <h4><CheckCircle2 size={16} style={{ display: 'inline', marginRight: '6px', color: '#c9a227' }} />{s}</h4>
                <p>Professional, reliable and transparent execution backed by BNK Group.</p>
              </div>
            ))}
          </div>

          {slug === 'vehicles' && (
            <div style={{ marginBottom: '56px' }}>
              <div className="section-header">
                <span className="section-tag">Fleet Catalogue</span>
                <h2>Available Heavy Vehicles & Equipment</h2>
              </div>

              <div className="filter-bar">
                {['All', ...new Set(vehicles.map((v) => v.category))].map((cat) => (
                  <button
                    key={cat}
                    className={`filter-btn ${filterCat === cat ? 'active' : ''}`}
                    onClick={() => setFilterCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="divisions-grid">
                {filteredVehicles.map((v) => (
                  <div className="division-card" key={v.id}>
                    <div className="division-icon"><Truck size={24} /></div>
                    <h3>{v.vehicleName}</h3>
                    <p><strong>Category:</strong> {v.category}<br /><strong>Rental:</strong> {v.rentalType}<br /><strong>Status:</strong> {v.availability}<br />{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="form-card" style={{ maxWidth: '840px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '26px', marginBottom: '8px' }}>Enquire About {division.name}</h3>
            <p style={{ color: '#5a5a5a', fontSize: '14px', marginBottom: '22px' }}>
              Fill out the form below and our division team will contact you shortly.
            </p>

            {submitted && (
              <div className="form-success">
                Thank you! Your enquiry has been submitted and recorded in our Admin Dashboard.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Your full name" />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="10-digit mobile number" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </div>
                <div className="form-group">
                  <label>Subject / Interest</label>
                  <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Property / Loan / Rental" />
                </div>
                <div className="form-group full">
                  <label>Additional Requirement / Budget / Location</label>
                  <input value={form.extra} onChange={(e) => setForm({ ...form, extra: e.target.value })} placeholder="Location, budget, duration or configuration" />
                </div>
                <div className="form-group full">
                  <label>Message *</label>
                  <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe your requirement..." />
                </div>
              </div>
              <button type="submit" className="btn btn-burgundy">
                Submit Enquiry <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// LEADERSHIP PAGE
// ==========================================
function Leadership() {
  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Our Leadership</h1>
          <p>Meet the people driving BNK Group's vision and operations.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="leaders-grid">
            <div className="leader-card">
              <span className="leader-role">Founder & Owner</span>
              <h3>Mr. Ketan Gaikwad</h3>
              <p className="leader-bio">
                Mr. Ketan Gaikwad established BNK Group in 2018. Starting his entrepreneurial journey
                at the age of 21 while taking on significant family responsibilities, he built the group
                through persistence, hard work and determination.
              </p>
              <ul className="leader-points">
                <li>Recognised as the youngest millionaire in his family</li>
                <li>Founded BNK Group in 2018</li>
                <li>Focuses on business expansion, creating opportunities and long-term growth</li>
                <li>Leads the group with a practical, people-first approach</li>
              </ul>
            </div>

            <div className="leader-card">
              <span className="leader-role">Managing Director</span>
              <h3>Mr. Venkatesh Ghamande</h3>
              <p className="leader-bio">
                An experienced professional with 10+ years across VFX, corporate sales, product leadership
                and real estate. Mr. Venkatesh oversees overall business operations, development and strategic growth.
              </p>
              <ul className="leader-points">
                <li>Started career in VFX in 2014; worked on 150+ movie projects</li>
                <li>Corporate sales experience at Tech Mahindra</li>
                <li>Former Product Head at MetaVale World Blockchain Services Pvt. Ltd.</li>
                <li>Facilitated ~600 acres of agricultural land sales through Agri Estate</li>
                <li>Closed ~200 deals within 8 months</li>
              </ul>
              <p style={{ fontSize: '12px', color: '#7b1e2b', marginTop: '14px', fontStyle: 'italic' }}>
                Note: Mr. Venkatesh Ghamande serves as Managing Director under a revenue-sharing arrangement
                and is not an equity partner or co-founder.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// TEAM DIRECTORY PAGE
// ==========================================
function Team({ team }) {
  const [dept, setDept] = useState('All');
  const depts = ['All', ...new Set(team.map((t) => t.department))];
  const filtered = dept === 'All' ? team : team.filter((t) => t.department === dept);

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Our Team</h1>
          <p>The people and departments powering BNK Group's five divisions.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {depts.map((d) => (
              <button
                key={d}
                className={`filter-btn ${dept === d ? 'active' : ''}`}
                onClick={() => setDept(d)}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="divisions-grid">
            {filtered.map((member) => (
              <div className="division-card" key={member.id}>
                <div className="division-icon"><Users size={24} /></div>
                <h3>{member.name}</h3>
                <p>
                  <strong>{member.designation}</strong><br />
                  <span style={{ color: '#7b1e2b', fontSize: '12px' }}>{member.department} • {member.division}</span>
                  <br /><br />
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// PROJECTS & PORTFOLIO
// ==========================================
function Projects({ projects }) {
  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Projects & Portfolio</h1>
          <p>Selected works and ongoing initiatives across BNK Group divisions.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="divisions-grid">
            {projects.map((p) => (
              <div className="division-card" key={p.id}>
                <div className="division-icon"><Briefcase size={24} /></div>
                <h3>{p.name}</h3>
                <p>
                  <strong style={{ color: '#7b1e2b' }}>{p.division}</strong> • {p.location}<br />
                  <span className="status-pill">{p.status}</span><br /><br />
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// CAREERS PAGE
// ==========================================
function Careers({ jobs, addEnquiry }) {
  const [applied, setApplied] = useState(false);
  const [app, setApp] = useState({ name: '', email: '', mobile: '', position: '', message: '' });

  const handleApply = (e) => {
    e.preventDefault();
    addEnquiry({
      fullName: app.name,
      mobile: app.mobile,
      email: app.email,
      businessDivision: 'Careers',
      subject: `Job Application: ${app.position}`,
      message: app.message
    });
    setApplied(true);
    setApp({ name: '', email: '', mobile: '', position: '', message: '' });
  };

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Careers at BNK Group</h1>
          <p>Join a growing multi-division organisation and build your future with us.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Open Positions</span>
            <h2>Current Opportunities</h2>
          </div>

          <div className="services-grid" style={{ marginBottom: '48px' }}>
            {jobs.map((j) => (
              <div className="service-item" key={j.id}>
                <h4>{j.title}</h4>
                <p><strong>{j.department}</strong> • {j.location} • {j.type}</p>
                <p style={{ marginTop: '8px' }}>{j.description}</p>
              </div>
            ))}
          </div>

          <div className="form-card" style={{ maxWidth: '780px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>Apply Now</h3>
            {applied && (
              <div className="form-success">
                Application submitted successfully! Our HR team will review your details.
              </div>
            )}
            <form onSubmit={handleApply}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input required value={app.name} onChange={(e) => setApp({ ...app, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input required type="email" value={app.email} onChange={(e) => setApp({ ...app, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Mobile *</label>
                  <input required value={app.mobile} onChange={(e) => setApp({ ...app, mobile: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Position Applying For *</label>
                  <input required value={app.position} onChange={(e) => setApp({ ...app, position: e.target.value })} placeholder="e.g. Site Engineer" />
                </div>
                <div className="form-group full">
                  <label>Cover Note / Experience Summary</label>
                  <textarea rows={3} value={app.message} onChange={(e) => setApp({ ...app, message: e.target.value })} />
                </div>
              </div>
              <button type="submit" className="btn btn-burgundy">Submit Application</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// CONTACT PAGE
// ==========================================
function Contact({ addEnquiry }) {
  const [form, setForm] = useState({ fullName: '', mobile: '', email: '', businessDivision: 'General', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({
      fullName: form.fullName,
      mobile: form.mobile,
      email: form.email,
      businessDivision: form.businessDivision,
      subject: 'General Contact Enquiry',
      message: form.message
    });
    setSent(true);
    setForm({ fullName: '', mobile: '', email: '', businessDivision: 'General', message: '' });
  };

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We're here to answer your questions and discuss your requirements.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="form-grid" style={{ marginBottom: '40px' }}>
            <div className="service-item">
              <h4><MapPin size={16} style={{ display: 'inline', marginRight: '6px' }} />Office</h4>
              <p>BNK Group Corporate Office, Nagpur, Maharashtra, India</p>
            </div>
            <div className="service-item">
              <h4><Phone size={16} style={{ display: 'inline', marginRight: '6px' }} />Phone</h4>
              <p>+91 98765 43210</p>
            </div>
            <div className="service-item">
              <h4><Mail size={16} style={{ display: 'inline', marginRight: '6px' }} />Email</h4>
              <p>contact@bnkgroup.in</p>
            </div>
          </div>

          <div className="form-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '26px', marginBottom: '16px' }}>Send Us a Message</h3>
            {sent && <div className="form-success">Your message has been recorded! Our team will contact you soon.</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Business Division</label>
                  <select value={form.businessDivision} onChange={(e) => setForm({ ...form, businessDivision: e.target.value })}>
                    <option>General</option>
                    <option>BNK Realty</option>
                    <option>BNK Finance</option>
                    <option>BNK Hospitality</option>
                    <option>BNK Constructions</option>
                    <option>BNK Heavy Vehicles & Rentals</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label>Message *</label>
                  <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
              </div>
              <button type="submit" className="btn btn-burgundy">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

// ==========================================
// ADMIN PORTAL (LOGIN + FULL DASHBOARD)
// ==========================================
function AdminPanel({ enquiries, setEnquiries, vehicles, setVehicles, projects, setProjects, team, setTeam }) {
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem('bnk_admin_auth') === 'true');
  const [tab, setTab] = useState('overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [newVehicle, setNewVehicle] = useState({ vehicleName: '', category: 'Heavy Vehicle', rentalType: 'Daily', availability: 'Available', description: '' });
  const [newProject, setNewProject] = useState({ name: '', division: 'BNK Constructions', location: '', status: 'Ongoing', description: '' });
  const [newMember, setNewMember] = useState({ name: '', designation: '', department: 'Sales & Marketing', division: 'BNK Group', bio: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@bnkgroup.in' && password === 'bnk@2026') {
      localStorage.setItem('bnk_admin_auth', 'true');
      setLoggedIn(true);
      setError('');
    } else {
      setError('Invalid credentials. Use admin@bnkgroup.in / bnk@2026');
    }
  };

  const logout = () => {
    localStorage.removeItem('bnk_admin_auth');
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return (
      <section className="section section-cream" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '460px' }}>
          <div className="form-card">
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <Lock size={32} color="#7b1e2b" />
              <h2 style={{ fontSize: '28px', marginTop: '8px' }}>Admin Login</h2>
              <p style={{ fontSize: '13px', color: '#5a5a5a' }}>BNK Group Management Portal</p>
            </div>
            {error && <div style={{ background: '#fde2e2', color: '#9b1c1c', padding: '10px', borderRadius: '6px', marginBottom: '14px', fontSize: '13px' }}>{error}</div>}
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Admin Email</label>
                <input required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@bnkgroup.in" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <button type="submit" className="btn btn-burgundy" style={{ width: '100%', justifyContent: 'center' }}>
                Sign In
              </button>
            </form>
            <p style={{ fontSize: '12px', color: '#7b1e2b', marginTop: '14px', textAlign: 'center' }}>
              Demo credentials: <strong>admin@bnkgroup.in</strong> / <strong>bnk@2026</strong>
            </p>
          </div>
        </div>
      </section>
    );
  }

  const updateStatus = (id, status) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const deleteEnquiry = (id) => {
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
  };

  const addVehicle = (e) => {
    e.preventDefault();
    setVehicles((prev) => [{ id: `V-${Date.now()}`, ...newVehicle }, ...prev]);
    setNewVehicle({ vehicleName: '', category: 'Heavy Vehicle', rentalType: 'Daily', availability: 'Available', description: '' });
  };

  const addProject = (e) => {
    e.preventDefault();
    setProjects((prev) => [{ id: `P-${Date.now()}`, ...newProject }, ...prev]);
    setNewProject({ name: '', division: 'BNK Constructions', location: '', status: 'Ongoing', description: '' });
  };

  const addMember = (e) => {
    e.preventDefault();
    setTeam((prev) => [{ id: `T-${Date.now()}`, ...newMember }, ...prev]);
    setNewMember({ name: '', designation: '', department: 'Sales & Marketing', division: 'BNK Group', bio: '' });
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h3>BNK Admin</h3>
        <div className="admin-nav">
          <button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>Dashboard Overview</button>
          <button className={tab === 'enquiries' ? 'active' : ''} onClick={() => setTab('enquiries')}>Enquiry Management</button>
          <button className={tab === 'projects' ? 'active' : ''} onClick={() => setTab('projects')}>Projects</button>
          <button className={tab === 'vehicles' ? 'active' : ''} onClick={() => setTab('vehicles')}>Vehicles & Rentals</button>
          <button className={tab === 'team' ? 'active' : ''} onClick={() => setTab('team')}>Team Directory</button>
          <button onClick={logout} style={{ marginTop: '20px', color: '#ff9d9d' }}>Logout</button>
        </div>
      </aside>

      <main className="admin-content">
        {tab === 'overview' && (
          <>
            <h2 style={{ marginBottom: '20px' }}>Dashboard Overview</h2>
            <div className="admin-stats">
              <div className="admin-stat-card"><strong>{enquiries.length}</strong><span>Total Enquiries</span></div>
              <div className="admin-stat-card"><strong>{enquiries.filter((e) => e.status === 'NEW').length}</strong><span>New Enquiries</span></div>
              <div className="admin-stat-card"><strong>{projects.length}</strong><span>Total Projects</span></div>
              <div className="admin-stat-card"><strong>{vehicles.length}</strong><span>Total Vehicles</span></div>
              <div className="admin-stat-card"><strong>{team.length}</strong><span>Team Members</span></div>
            </div>
          </>
        )}

        {tab === 'enquiries' && (
          <>
            <h2 style={{ marginBottom: '20px' }}>Enquiry Management</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th><th>Name</th><th>Mobile</th><th>Division</th><th>Message</th><th>Status</th><th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map((e) => (
                    <tr key={e.id}>
                      <td>{e.id}</td>
                      <td><strong>{e.fullName}</strong><br /><span style={{ fontSize: '11px', color: '#777' }}>{e.email}</span></td>
                      <td>{e.mobile}</td>
                      <td>{e.businessDivision}</td>
                      <td style={{ maxWidth: '260px' }}>{e.message}</td>
                      <td>
                        <select
                          value={e.status}
                          onChange={(ev) => updateStatus(e.id, ev.target.value)}
                          style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '12px' }}
                        >
                          <option>NEW</option>
                          <option>CONTACTED</option>
                          <option>IN PROGRESS</option>
                          <option>COMPLETED</option>
                          <option>CANCELLED</option>
                        </select>
                      </td>
                      <td>
                        <button onClick={() => deleteEnquiry(e.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#b91c1c' }}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'projects' && (
          <>
            <h2 style={{ marginBottom: '20px' }}>Manage Projects</h2>
            <div className="form-card" style={{ marginBottom: '24px' }}>
              <form onSubmit={addProject} className="form-grid">
                <div className="form-group"><label>Project Name</label><input required value={newProject.name} onChange={(e) => setNewProject({ ...newProject, name: e.target.value })} /></div>
                <div className="form-group"><label>Division</label>
                  <select value={newProject.division} onChange={(e) => setNewProject({ ...newProject, division: e.target.value })}>
                    {DIVISIONS.map((d) => <option key={d.slug}>{d.name}</option>)}
                  </select>
                </div>
                <div className="form-group"><label>Location</label><input required value={newProject.location} onChange={(e) => setNewProject({ ...newProject, location: e.target.value })} /></div>
                <div className="form-group"><label>Status</label>
                  <select value={newProject.status} onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}>
                    <option>Ongoing</option><option>Completed</option><option>Upcoming</option>
                  </select>
                </div>
                <div className="form-group full"><label>Description</label><input required value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} /></div>
                <button type="submit" className="btn btn-burgundy">Add Project</button>
              </form>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Division</th><th>Location</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td><strong>{p.name}</strong></td><td>{p.division}</td><td>{p.location}</td><td>{p.status}</td>
                      <td><button onClick={() => setProjects(projects.filter((x) => x.id !== p.id))} style={{ border: 'none', background: 'none', color: '#b91c1c', cursor: 'pointer' }}><Trash2 size={16} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'vehicles' && (
          <>
            <h2 style={{ marginBottom: '20px' }}>Manage Vehicles & Rentals</h2>
            <div className="form-card" style={{ marginBottom: '24px' }}>
              <form onSubmit={addVehicle} className="form-grid">
                <div className="form-group"><label>Vehicle Name</label><input required value={newVehicle.vehicleName} onChange={(e) => setNewVehicle({ ...newVehicle, vehicleName: e.target.value })} /></div>
                <div className="form-group"><label>Category</label><input required value={newVehicle.category} onChange={(e) => setNewVehicle({ ...newVehicle, category: e.target.value })} /></div>
                <div className="form-group"><label>Rental Type</label>
                  <select value={newVehicle.rentalType} onChange={(e) => setNewVehicle({ ...newVehicle, rentalType: e.target.value })}>
                    <option>Daily</option><option>Monthly</option>
                  </select>
                </div>
                <div className="form-group"><label>Availability</label>
                  <select value={newVehicle.availability} onChange={(e) => setNewVehicle({ ...newVehicle, availability: e.target.value })}>
                    <option>Available</option><option>Booked</option>
                  </select>
                </div>
                <div className="form-group full"><label>Description</label><input required value={newVehicle.description} onChange={(e) => setNewVehicle({ ...newVehicle, description: e.target.value })} /></div>
                <button type="submit" className="btn btn-burgundy">Add Vehicle</button>
              </form>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Vehicle</th><th>Category</th><th>Rental</th><th>Availability</th><th>Action</th></tr></thead>
                <tbody>
                  {vehicles.map((v) => (
                    <tr key={v.id}>
                      <td><strong>{v.vehicleName}</strong></td><td>{v.category}</td><td>{v.rentalType}</td><td>{v.availability}</td>
                      <td><button onClick={() => setVehicles(vehicles.filter((x) => x.id !== v.id))} style={{ border: 'none', background: 'none', color: '#b91c1c', cursor: 'pointer' }}><Trash2 size={16} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'team' && (
          <>
            <h2 style={{ marginBottom: '20px' }}>Manage Team Directory</h2>
            <div className="form-card" style={{ marginBottom: '24px' }}>
              <form onSubmit={addMember} className="form-grid">
                <div className="form-group"><label>Full Name</label><input required value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} /></div>
                <div className="form-group"><label>Designation</label><input required value={newMember.designation} onChange={(e) => setNewMember({ ...newMember, designation: e.target.value })} /></div>
                <div className="form-group"><label>Department</label><input required value={newMember.department} onChange={(e) => setNewMember({ ...newMember, department: e.target.value })} /></div>
                <div className="form-group"><label>Division</label>
                  <select value={newMember.division} onChange={(e) => setNewMember({ ...newMember, division: e.target.value })}>
                    <option>BNK Group</option>
                    {DIVISIONS.map((d) => <option key={d.slug}>{d.name}</option>)}
                  </select>
                </div>
                <div className="form-group full"><label>Short Bio</label><input required value={newMember.bio} onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })} /></div>
                <button type="submit" className="btn btn-burgundy">Add Member</button>
              </form>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Designation</th><th>Department</th><th>Division</th><th>Action</th></tr></thead>
                <tbody>
                  {team.map((t) => (
                    <tr key={t.id}>
                      <td><strong>{t.name}</strong></td><td>{t.designation}</td><td>{t.department}</td><td>{t.division}</td>
                      <td><button onClick={() => setTeam(team.filter((x) => x.id !== t.id))} style={{ border: 'none', background: 'none', color: '#b91c1c', cursor: 'pointer' }}><Trash2 size={16} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}