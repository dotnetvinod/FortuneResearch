import { motion } from 'framer-motion';
import './PageHero.css';

export default function PageHero({ title }) {
  return (
    <section className="page-hero">
      <div className="page-hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h1>
      </div>
      <div className="wave-divider"></div>
    </section>
  );
}
