import { motion, type Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Users } from 'lucide-react';

const achievements = [
  {
    icon: Heart,
    title: 'Youth Red Cross (YRC)',
    description: 'Active Member – Contributing to community service, health awareness, and social welfare initiatives.',
    color: 'from-red-400 to-pink-500',
  },
  {
    icon: Users,
    title: 'Indian Society For Technical Education (ISTE)',
    description: 'Executive Member – Organising technical events, workshops, and promoting engineering education.',
    color: 'from-cyan-400 to-blue-500',
  },
];

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  return (
    <section id="achievements" className="py-20 px-4">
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
          Achievements & Activities
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {achievements.map((achievement) => (
            <motion.div
              key={achievement.title}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${achievement.color} rounded-xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300`}
              ></div>
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl p-8 hover:border-cyan-400/50 transition-all duration-300 h-full">
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <achievement.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{achievement.title}</h3>
                <p className="text-gray-400 leading-relaxed">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
