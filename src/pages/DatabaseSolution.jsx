import { motion } from 'framer-motion';
import PageHero from './PageHero';
import './ServicePage.css';

const fields = [
  { icon: '👤', label: 'Contact Name' },
  { icon: '🏢', label: 'Company Name' },
  { icon: '✉️', label: 'Email Address' },
  { icon: '💰', label: 'Revenue' },
  { icon: '📊', label: 'SIC Code' },
  { icon: '📄', label: 'Title' },
  { icon: '📞', label: 'Business Number' },
  { icon: '📍', label: 'Physical Address' },
  { icon: '👥', label: 'Company Size' },
  { icon: '🏭', label: 'Industry and More' },
];

const services = [
  { icon: '🎯', title: 'Focus Database', desc: 'Sourcing contacts as per your custom criteria / job title criteria / Regions Geo criteria) from your target accounts / target prospects known target companies.' },
  { icon: '📋', title: 'Prospects Database', desc: 'We build a list of companies as per your industry criteria / Geo-target and then source contacts as per your custom data criteria / job title criteria.' },
  { icon: '🔍', title: 'List Research', desc: 'We complete a list of incomplete contacts that you may receive from Web Forms / Web Leads / Attendees List for Past or Forthcoming events / Trade Shows / Conferences.' },
  { icon: '👥', title: 'Talent Sourcing', desc: 'Our skilled researchers can source relevant profiles from the Internet / LinkedIn for your company recruitment needs preparing a long list of candidates, Mapping talents, etc.' },
  { icon: '🗄️', title: 'Database Management', desc: 'Offline data entry, List build with a new contact, List build - verified existing contacts, Reverse email append, Data Entry with email address research and verification, OCR, file conversions, CRM data management, or any other customized requirement.' },
];

export default function DatabaseSolution() {
  return (
    <main className="service-page">
      <PageHero title="Database Solution" />
      <section className="service-content">
        <div className="container">
          <motion.div 
            className="service-intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="service-icon">🧩</div>
            <h2>Database Solutions</h2>
            <p>We provide around 50 fields of information for each data entry and our accurate research team helps in the formation of an Industry Mailing List which can help beat your competition. Our fields include but are not limited to the following:</p>
          </motion.div>
          <motion.div 
            className="fields-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {fields.map((field, i) => (
              <div key={field.label} className="field-item">
                <span className="field-icon">{field.icon}</span>
                <span>{field.label}</span>
              </div>
            ))}
          </motion.div>
          <motion.ul 
            className="services-list database-services-list"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {services.map((s, i) => (
              <li key={s.title}>
                <span className="service-item-icon">{s.icon}</span>
                <span><strong>{s.title}:</strong> {s.desc}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div 
            className="service-details"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {services.map((s, i) => (
              <div key={s.title} className="detail-block">
                <h3><span className="detail-block-icon">{s.icon}</span> {s.title}:</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
