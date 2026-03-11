import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from './PageHero';
import './ServicePage.css';

const services = [
  { name: 'Social Media Marketing', price: '$0.18 Per User', icon: '📱' },
  { name: 'Website Designing', price: '$0.99 Per User', icon: '🖥️' },
  { name: 'Search Engine Optimization', price: '$1.25 Per User', icon: '📈' },
  { name: 'Email Marketing', price: '$0.55 Per User', icon: '✉️' },
];

const servicesWeCater = [
  { icon: '🚀', label: 'Complete Business Growth' },
  { icon: '📱', label: 'Social Media Marketing' },
  { icon: '📈', label: 'Search Engine Optimization' },
  { icon: '✉️', label: 'Email Marketing' },
  { icon: '🖥️', label: 'Website Design' },
  { icon: '🎨', label: 'Graphic Design' },
];

export default function DigitalMarketing() {
  return (
    <main className="service-page">
      <PageHero title="Digital Marketing" />
      <section className="service-content">
        <div className="container">
          <motion.div 
            className="digital-hero"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="join-text">Join Us Now!</p>
            <h2>We Will Introduce You To New Customers.</h2>
            <div className="digital-hero-text">
              <p>We offer solutions that are specific to each company sector and yield a high return on investment. Data is the key! We collect data from your digital ecosystem using tools and automation and utilise it to make smart and effective decisions.</p>
              <p>We simply work with your internal marketing team to establish a long-term digital plan that combines your subject expertise with our marketing expertise, allowing us to function in sync with your internal procedures, decrease expenses, and increase end outcomes.</p>
              <p>We believe in having interactions with our clients that are focused on getting outcomes. From the time we start a project until the moment it's completed, it's all about seeking excellence and achieving business goals for the companies.</p>
            </div>
            <Link to="/contact" className="traffic-btn">Get More Traffic On Your Website</Link>
          </motion.div>
          <motion.div 
            className="digital-services-hero"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Digital Marketing Services We Provide</h2>
            <p>Receive a FREE Consultation from our team of Digital Marketers, all of whom have years of experience. You may reach out to your potential customers and 5X your SALES with our tried-and-true methods.</p>
            <div className="hero-buttons">
              <Link to="/contact" className="inquire-btn">INQUIRE RIGHT NOW &gt;</Link>
              <Link to="/contact" className="trial-btn">FREE TRIAL &gt;</Link>
            </div>
          </motion.div>
          <motion.div 
            className="services-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {services.map((s, i) => (
              <motion.div 
                key={s.name} 
                className="service-card digital-service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="service-card-header">
                  <span className="service-card-icon">{s.icon}</span>
                  <h3>{s.name}</h3>
                </div>
                <div className="service-card-footer">
                  <span className="price-tag">{s.price}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.section 
            className="services-cater"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="sub-label">Quality Digital Marketing Services</p>
            <h2>What Services We Cater</h2>
            <div className="cater-grid">
              {servicesWeCater.map((s, i) => (
                <motion.div 
                  key={s.label} 
                  className="cater-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="cater-icon">{s.icon}</div>
                  <h4>{s.label}</h4>
                </motion.div>
              ))}
            </div>
          </motion.section>
          <motion.section 
            className="we-believe"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="section-label">About Us</span>
            <h2>We Believe In<br />Creating Designs<br />That Are Both<br />Pleasing To The Eye<br />And Inspirational To<br />The Mind.</h2>
            <div className="we-believe-text">
              <p>Giving you peace of mind. Every design has a unique element that distinguishes us from the competitors. A good design not only improves your brand, but it also gives your brand its own distinct personality.</p>
              <p>Businesses are using E-commerce integration to get into the worldwide consumer market, thanks to the internet and improvements in mobile technology. It assists you in increasing your earnings and improving the efficiency of your job.</p>
              <p>Consumers are increasingly considering a brand's image to be an integral part of the product or service. They are purchasing not only a commodity, but also the status, prestige, and benefits that come with it. Your brand's outward appearance conveys a lot about its personality.</p>
            </div>
          </motion.section>
          <motion.section 
            className="newsletter-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="section-label white">News & Updates</span>
            <h2>Subscribe To Our Newsletter</h2>
            <form className="newsletter-form">
              <input type="email" placeholder="Email" />
              <button type="submit">SUBSCRIBE</button>
            </form>
          </motion.section>
        </div>
      </section>
    </main>
  );
}
