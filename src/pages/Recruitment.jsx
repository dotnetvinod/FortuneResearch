import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from './PageHero';
import './ServicePage.css';

const sectors = [
  'Pharmaceutical',
  'Healthcare and Life Sciences',
  'Financial and Accountancy',
  'Information Technology',
  'Semiconductor',
  'Cyber Security',
  'Construction',
  'Engineering',
  'Architecture & Design',
  'FMCG and many more...',
];

const whyDifferent = [
  'Thorough site assessment',
  'Sourcing the BEST candidates',
  'Screening candidates through in-depth analyses',
  'Selecting the top candidate and negotiating the offer',
  'Ensuring an effective onboarding process',
];

export default function Recruitment() {
  return (
    <main className="service-page">
      <PageHero title="Recruitment" />
      <section className="service-content">
        <div className="container">
          <motion.div 
            className="recruitment-overview"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">Company Overview</span>
            <h2>Our Technology Focus</h2>
            <p>Fortune Research is a leading executive search and selection company. We provide our clients with the most innovative executive search and selection methodologies, industry expertise and networking capabilities. Our services provide competitive advantage to clients through executive recruitment and high value human resource consultancy.</p>
          </motion.div>
          <motion.div 
            className="vision-mission-values"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="vmv-card">
              <div className="vmv-icon">💡</div>
              <h3>Our Vision</h3>
              <p>Fortune Research aspires to be a profitable, respected, executive search and selection consultancy. To provide comprehensive, value-added executive recruitment services to our clients through a well-rewarded, dedicated team who work in an enjoyable and challenging working environment.</p>
            </div>
            <div className="vmv-card">
              <div className="vmv-icon">📋</div>
              <h3>Our Mission</h3>
              <p>Fortune Research's mission is to make a significant commercial contribution to our clients' successes through delivery of imaginative, creative and effective consultancy solutions.</p>
            </div>
            <div className="vmv-card">
              <div className="vmv-icon">✓</div>
              <h3>Our Values</h3>
              <p>Clients and candidates are of paramount importance; this is reflected in our attention to detail, our integrity and discretion. We strive for flexibility and creativity, at all times focusing on each client's individual requirements and delivering effective, tailor-made solutions. We will provide a committed and thorough service, take nothing for granted and be rigorous in our efforts.</p>
            </div>
          </motion.div>
          <motion.div 
            className="how-we-help"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="section-label">About Us</span>
            <h2>How We Help You</h2>
            <p>We help clients find exceptional leaders who fit their culture. Our executive search consultants have national and international experience in many industries such as Finance, life sciences, consumer, healthcare, technology, engineering and many more.</p>
            <ul>
              <li>Clients retain our executive search and selection services when they are looking to achieve positive change, growth and competitive advantage</li>
              <li>Our clients range in scale from start-ups, to privately-held family firms, and to the world's largest corporations</li>
              <li>Recruitment of executives into career positions such as CEO, MD or Professional Management Jobs is our speciality</li>
              <li>Working closely with our clients we have a wealth of knowledge and experience and our executive recruitment skills are second to none</li>
              <li>Our highly developed and sophisticated executive search capability allows us to quickly identify the best individuals in the marketplace to match a specific set of defined core competencies.</li>
              <li>We also advise clients on competitive remuneration and rewards packages.</li>
            </ul>
          </motion.div>
          <motion.div 
            className="candidate-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Finding You The Best Candidate</h2>
            <p>Are we committed to finding you the best candidate? Of course we are. But we are also committed to finding the candidate that is best for your business. That means we'll look at the culture, values and beliefs of your company - and we will find an outstanding candidate that matches your company's culture. A candidate can come with an unblemished record of career progression and a tremendous track record: but if they're not going to fit with your company and your team, it won't work. We help our clients find great leaders to take their organizations to the top. If the right leaders aren't currently in your business, we look externally to identify top executives and leaders</p>
            <Link to="/contact" className="all-services-btn">ALL SERVICES</Link>
          </motion.div>
          <motion.div 
            className="sector-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Our Sector Experience</h2>
            <ul>
              {sectors.map((sector) => (
                <li key={sector}>{sector}</li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            className="why-different"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="section-label">OUR</span>
            <h2>Why we're different</h2>
            <p>At Fortune Research, we take a highly personalized and collaborative approach to executive recruiting. We don't see this as a transactional business. Rather, we focus on finding the right fit for your organization—today and into the future. First, we learn your needs, culture, and company challenges. Then we carefully evaluate potential candidates' skills and personalities to find the best match for the open position and your firm's culture. This partnership approach, combined with our tremendous passion and dedication, has led to consistently outstanding results for our clients. Our five-step search process ensures we're with you every step of the way—starting with the moment you experience pain and continuing beyond your newly hired executive's start date.</p>
            <ol>
              {whyDifferent.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <Link to="/contact" className="start-now-btn">START NOW</Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
