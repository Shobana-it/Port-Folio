import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

const education = [
  {
    degree: 'B.Tech – Information Technology',
    institution: 'Easwari Engineering College, Chennai',
    period: '2023 – 2027',
    detail: 'GPA: 8.31 (up to 5th semester)',
    icon: '🎓',
  },
  {
    degree: 'HSC (Class XII)',
    institution: 'Govt. Girls Higher Secondary School, Tiruttani, Tamil Nadu',
    period: '2023',
    detail: '',
    icon: '📚',
  },
  {
    degree: 'SSLC (Class X)',
    institution: 'Govt. Girls Higher Secondary School, Tiruttani, Tamil Nadu',
    period: '2021',
    detail: '',
    icon: '🏫',
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="min-h-screen py-20 px-4">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        <motion.h2
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div variants={itemVariants}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-7xl">
                  👩‍💻
                </div>
                <div className="flex justify-center mb-4">
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 rounded-full border border-cyan-400/30">
                    <Award className="text-cyan-400" size={20} />
                    <span className="text-cyan-400 font-semibold">GPA: 8.31 / 10</span>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                    <MapPin className="text-purple-400" size={16} />
                    <span className="text-gray-300 text-sm">Tiruttani, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-300">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm <span className="text-cyan-400 font-semibold">Shobana A</span>, a passionate
                Information Technology student at Easwari Engineering College, Chennai. I love
                building impactful solutions using AI, IoT, and modern web technologies.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-300">
              <p className="text-gray-300 text-lg leading-relaxed">
                From creating document approval systems to AI-powered sports analytics platforms,
                I enjoy turning complex problems into elegant, real-world solutions. I'm also an
                active member of Youth Red Cross (YRC) and ISTE.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <GraduationCap className="text-cyan-400" size={24} />
                Education
              </h3>
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex items-start gap-4 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 hover:border-cyan-400/50 transition-all duration-300"
                >
                  <div className="text-2xl flex-shrink-0">{edu.icon}</div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{edu.degree}</h4>
                    <p className="text-gray-400 text-xs mt-1">{edu.institution}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-gray-500 text-xs">
                        <Calendar size={10} /> {edu.period}
                      </span>
                      {edu.detail && (
                        <span className="text-cyan-400 text-xs font-semibold">{edu.detail}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
