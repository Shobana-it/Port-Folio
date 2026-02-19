import { motion, type Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Globe, Database, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'C'],
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    title: 'Web Technologies',
    icon: Globe,
    skills: ['HTML', 'CSS', 'JavaScript (basic)', 'PHP'],
    gradient: 'from-blue-500 to-purple-600',
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['SQL', 'Joins', 'Aggregation', 'Normalization', 'MySQL'],
    gradient: 'from-purple-500 to-pink-600',
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: ['XAMPP', 'Git', 'VS Code', 'Azure Cognitive Services', 'Google Analytics'],
    gradient: 'from-pink-500 to-red-600',
  },
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  return (
    <section id="skills" className="min-h-screen py-20 px-4">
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
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="group relative"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.gradient} rounded-xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
              ></div>
              <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-300 h-full">
                <div
                  className={`w-14 h-14 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <category.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      className="px-3 py-2 bg-white/5 rounded-lg text-gray-300 text-sm hover:bg-white/10 transition-colors"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
