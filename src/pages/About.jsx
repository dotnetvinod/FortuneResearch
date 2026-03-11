import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './About.css';

const team = [
  { name: 'Avinash Kamble', role: 'Managing Data Consultant & Recruitment Manager' },
  { name: 'Nelsina Uttankar', role: 'Sr. Web Researcher' },
  { name: 'Sabina Mero', role: 'Sr. Research & Recruitment Consultant' },
  { name: 'Shilpi Loyalka', role: 'Lead Generation Expert' },
  { name: 'Prathamesh Jadhav', role: 'Consultant' },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="page-hero">
        <div className="page-hero-content">
          <h1>About Us</h1>
        </div>
        <div className="wave-divider"></div>
      </section>

      <section className="intro-section">
        <div className="container">
          <motion.div 
            className="intro-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-label">INTRODUCTION</h2>
            <p className="intro-text">
              Welcome to Fortune Research, Our expertise lies in delivering, web-based recruitment support services, CV Formatting, LinkedIn Candidates Sourcing, Market Research, Long list Generation, Web Research, Data Entry, Database Management (Data cleaning, Data extraction, Data migration), Lead Generation, B2B Data Research, Emails Finding (Personal/Business).
            </p>
          </motion.div>
        </div>
      </section>

      <section className="overview-section">
        <div className="container">
          <motion.div 
            className="overview-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="overview-text">
              <span className="section-label purple">Company Overview</span>
              <h2>Our Technology Focus</h2>
              <p>We are a talent related intelligence provider. Areas of Specialization: Pharmaceuticals, Legal, IT, FMCG, Mining, Oil and Gas, Professional Services, Media, Entertainment, Automobiles, Engineering, Life Sciences, and many more.</p>
            </div>
            <div className="overview-visual">
              <div className="tech-illustration">
                <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800" alt="Technology and data" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="what-we-do-section">
        <div className="container">
          <motion.div 
            className="what-we-do-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="illustration-block">
              <div className="person-illustration">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800" alt="Team collaboration" />
              </div>
              <div className="quote-card">
                <p>Find relevant information, organizing large data sets with a goal of generating high volumes, high quality pipeline of leads to be properly stored in our staffing systems.</p>
                <div className="quote-author">
                  <span className="author-icon">F</span>
                  <span>Avinash Kamble FORTUNE RESEARCH</span>
                </div>
              </div>
            </div>
            <div className="content-block">
              <span className="section-label purple">About Us</span>
              <h2>What We Do</h2>
              <p>Our Company helps companies like yours to save lot of cost on their recruitment needs.</p>
              <p>Recently, we worked with corporate companies like yours in United States, Europe and Asia Pacific helped them to save recruitment cost up to 40%. Assuming that your recruitment needs are similar, we may be able to help you see the same results.</p>
              <p>Fortune Research is talent related intelligence provider. We cater to companies like yours in Europe and APAC.</p>
              <p>Some of the Areas of Specialization includes. Legal, IT, FMCG, Pharmaceuticals, Mining, Oil and Gas, Professional Services, Media, Entertainment, Automobiles, Engineering, Life Sciences and many more.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="solutions-cards-section">
        <div className="container">
          <div className="solutions-cards-grid">
            <motion.div 
              className="solution-card-dark"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="card-icon">📊</div>
              <h3>Database Solution</h3>
              <p>We provide around 50 fields of information for each data entry and our accurate research team helps in the formation of Industry Mailing List which can help beat your competition</p>
            </motion.div>
            <motion.div 
              className="solution-card-dark"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="card-icon">🔍</div>
              <h3>Research Solution</h3>
              <p>We offer world class web-based recruitment support services including Marketing Lead Generation, Active and Passive Candidate Generation, Resume Processing, Job Postings, Personal Job Hunt Manager & CV Formatting</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="specialities-section">
        <div className="container">
          <motion.div 
            className="specialities-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">OUR</span>
            <h2>Specialities</h2>
            <p>LinkedIn Search, Lead Generation, Database Management, Data Generation, Data Cleansing, Longlist Generation, Data Verification, CV Formatting, B2B Data Research, Recruitment, LinkedIn Sourcing, Talent Mapping, and Admin Work.</p>
            <Link to="/contact" className="start-now-btn">START NOW</Link>
          </motion.div>
        </div>
      </section>

      <section className="team-section" id="team">
        <div className="container">
          <motion.div 
            className="team-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="team-subtitle">Meet The Team</h3>
            <h2 className="team-title">Technical Team</h2>
            <p className="team-desc">Specialized team with more than 5 years of experience</p>
          </motion.div>
          <motion.div 
            className="team-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {team.map((member, i) => (
              <motion.div 
                key={member.name}
                className="team-member"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h4>{member.name}</h4>
                <span className="role-tag">{member.role}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="candidate-section">
        <div className="container">
          <motion.div 
            className="candidate-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Finding You The Best Candidate</h2>
            <p>Are we committed to finding you the best candidate? Of course we are. But we are also committed to finding the candidate that is best for your business. That means we'll look at the culture, values and beliefs of your company and we will find an outstanding candidate.</p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
