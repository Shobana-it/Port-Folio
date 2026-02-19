import { motion, type Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: 'Python for Beginners',
    issuer: 'Infosys Springboard',
    icon: '🐍',
  },
  {
    title: 'Getting Started with Microsoft Excel',
    issuer: 'Coursera',
    icon: '📊',
  },
  {
    title: 'Getting Started with Google Analytics',
    issuer: 'Coursera',
    icon: '📈',
  },
  {
    title: 'Build a Computer Vision App with Azure Cognitive Services',
    issuer: 'Microsoft',
    icon: '🤖',
  },
  {
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata',
    icon: '✨',
  },
];

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  return (
    <section id="certifications" className="min-h-screen py-20 px-4">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        <motion.h2
          variants={cardVariants}
          className="text-5xl md:text-6xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-300 h-full flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl flex-shrink-0">
                    {cert.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-white mb-1 leading-tight">{cert.title}</h3>
                    <p className="text-sm text-cyan-400 font-medium">{cert.issuer}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={cardVariants} className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-full border border-cyan-400/30">
            <Award className="text-cyan-400" size={20} />
            <span className="text-cyan-400 font-semibold">Committed to continuous learning</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
