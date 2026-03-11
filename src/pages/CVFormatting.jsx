import { motion } from 'framer-motion';
import PageHero from './PageHero';
import './ServicePage.css';

const whyOutsource = [
  'Reduced overheads costs and overheads',
  'Increased Business Profitability',
  'Low risk and low cost business growth',
  'A more flexible approach to business',
  'Substantially improved Business Efficiency',
  'Increase productivity and performance',
  'Free up internal resources',
];

export default function CVFormatting() {
  return (
    <main className="service-page">
      <PageHero title="CV Formatting" />
      <section className="service-content">
        <div className="container">
          <motion.div 
            className="cv-intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p>Resume Formatting is not only about putting together personal data, but also the way personal and professional data is arranged to attract the attention and the interest of the prospective employer. Resume Formatting is an art that is perfected with time, patience, and practice. The resume creates the first impression about a candidate in a prospective employer's mind. We work diligently and at pace to furnish candidates' CVs on time and in the format required by the client.</p>
            <p>A concise structure and well-arranged CV will create the best possible first impression to a hiring manager and positively impact your candidate's chance of success. We ensure faster creation of superior quality CV in a format that your customers are familiar with. Our experts of Resume Formatting format the Resume in such a way that the ideas flow smoothly and the candidate leaves a lasting impression.</p>
          </motion.div>
          <motion.section 
            className="why-outsource"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3>WHY OUTSOURCE</h3>
            <div className="why-grid">
              <div className="why-text">
                <p>Outsourcing tasks to other highly skilled professionals allows you to grow your business without expanding your workforce. The benefits amount to substantial cost savings and higher efficiency, increased production and profitability plus a more flexible approach to meeting business objectives. Outsourcing affords you more time to focus on your core competencies and simply do what you do best.</p>
              </div>
              <ul className="why-list">
                {whyOutsource.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </motion.section>
        </div>
      </section>
    </main>
  );
}
