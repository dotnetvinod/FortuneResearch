import { motion } from 'framer-motion';
import PageHero from './PageHero';
import './ServicePage.css';

const servicesList = [
  { icon: '📄', label: 'CV Formatting' },
  { icon: '🔍', label: 'Linkedin Candidates Sourcing' },
  { icon: '📊', label: 'Market Research' },
  { icon: '📋', label: 'Long list Generation' },
  { icon: '🌐', label: 'Web Research' },
  { icon: '🔗', label: 'Linkedin Search' },
  { icon: '⌨️', label: 'Data Entry' },
  { icon: '🗄️', label: 'Database Management (Data cleaning, Data extraction, Data migration)' },
  { icon: '📈', label: 'Lead Generation' },
  { icon: '💼', label: 'B2B Data Research' },
  { icon: '⛏️', label: 'Data Mining' },
  { icon: '✉️', label: 'Emails Finding (Personal/Business)' },
];

export default function ResearchSolution() {
  return (
    <main className="service-page">
      <PageHero title="Research Solution" />
      <section className="service-content">
        <div className="container">
          <motion.div 
            className="research-intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="service-icon-dark">
              <span>🔗</span>
              <h2>Research Solution</h2>
            </div>
            <p>We provide all outsourcing solutions under one roof at economical cost. We specialize in providing services across industry segments, recruitment. We offer world class web-based recruitment support services including Marketing Lead Generation, Active and Passive Candidate Generation, Resume Processing, Job Postings, Personal Job Hunt Manager, CV Formatting, Database Management.</p>
          </motion.div>
          <motion.ul 
            className="research-services-list"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {servicesList.map((item) => (
              <li key={item.label}>
                <span className="service-item-icon">{item.icon}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>
    </main>
  );
}
