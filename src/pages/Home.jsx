import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Home.css';

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-shapes" aria-hidden="true">
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
        </div>
        <div className="container hero-content">
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            SAVE YOUR VALUABLE TIME, BY OUTSOURCING YOUR TASKS TO US..!!
          </motion.p>
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Win, Conquer and Lead with B2B Data!
          </motion.h1>
          <motion.p 
            className="hero-desc"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            Specialized in Research, Recruitment, Database Management Lead Generation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to="/contact" className="hero-cta">Contact Us</Link>
          </motion.div>
        </div>
      </section>

      <section className="solutions-section">
        <div className="container">
          <motion.div 
            className="solutions-grid"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/database-solution" className="solution-card">
              <h3>Database Solutions</h3>
              <p>Get efficient, consistent, scalable data governance with ML-prompted validation to replace traditional manual curation. Know more about our solutions.</p>
              <span className="read-more">Read More &gt;</span>
            </Link>
            <Link to="/research-solution" className="solution-card">
              <h3>Research Solutions</h3>
              <p>Our research is built on the use of best practices from around the world, with best-in-class tools assisting us in maximizing the accuracy of data analytics.</p>
              <span className="read-more">Read More &gt;</span>
            </Link>
            <Link to="/cv-formatting" className="solution-card">
              <h3>CV Formatting</h3>
              <p>Resume Formatting is not only about putting together personal data, but also the way personal and professional data is arranged to attract the attention and the interest of the prospective employer.</p>
              <span className="read-more">Read More &gt;</span>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Mission And Vision
          </motion.h2>
          <div className="mission-grid">
            <motion.div 
              className="mission-card"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h4>Mission</h4>
              <p>Our mission is to empower businesses with high-quality, web-based recruitment support and data management solutions. We are committed to delivering efficient, cost-effective, and scalable services, including CV formatting, Linkedin candidate sourcing, market research, long-list generation, web research, data entry, database management, lead generation, B2B data research, and email finding. Through innovation and precision, we aim to enhance our clients' productivity and streamline their operational processes.</p>
            </motion.div>
            <motion.div 
              className="vision-card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h4>Vision</h4>
              <p>Our vision is to be a global leader in outsourcing solutions, recognized for excellence in recruitment support and data-driven services. We aspire to continually evolve with industry trends, leveraging technology and expertise to provide seamless, reliable, and customized solutions that help businesses achieve sustainable growth and success.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <motion.div 
            className="stats-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="stat-item">
              <div className="stat-icon">📊</div>
              <span className="stat-number">15</span>
              <span className="stat-label">Years in Business</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">📈</div>
              <span className="stat-number">658</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">👥</div>
              <span className="stat-number">349</span>
              <span className="stat-label">Clients</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🌟</div>
              <span className="stat-number">12</span>
              <span className="stat-label">Staff Members</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="approach-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Approach
          </motion.h2>
          <motion.p 
            className="approach-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            We follow a strategic, client-centric approach to deliver high quality outsourcing solutions tailored to your business needs.
          </motion.p>
          <motion.p 
            className="approach-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Our process is designed to ensure accuracy, efficiency, and seamless integration with your existing operations.
          </motion.p>
          <motion.div 
            className="approach-pills"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="pill">Client Centric Focus</span>
            <span className="pill">Innovative Solutions</span>
            <span className="pill">Strategic Planning</span>
            <span className="pill">Seamless Collaboration</span>
          </motion.div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="cta-text">Our Core services include: CV Formatting, Linkedin Candidates Sourcing, Market Research, Long list Generation, Web Research, Data Entry, Database Management (Data cleaning, Data extraction, Data migration), Lead Generation, B2B Data Research, Emails Finding (Personal/Business)</p>
            <div className="cta-divider"></div>
            <Link to="/contact" className="cta-btn">Get in Touch</Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
