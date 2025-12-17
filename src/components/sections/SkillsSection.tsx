'use client';

import { motion } from 'framer-motion';

const skillCategories = [
  {
    category: 'Autonomous Systems',
    skills: ['V2X Communication', 'DSRC/C-V2X', 'Edge Computing', 'Perception Systems'],
  },
  {
    category: 'System Architecture',
    skills: ['ISO 26262', 'SOTIF', 'Functional Safety', 'ODD Design'],
  },
  {
    category: 'Frontend',
    skills: ['JavaScript', 'React', 'Angular', 'TypeScript'],
  },
  {
    category: 'Backend',
    skills: ['Python', 'Node.js', 'Django', 'Express.js'],
  },
  {
    category: 'Infrastructure',
    skills: ['RSU Integration', 'Camera Systems', 'Real-time Processing', 'AWS'],
  },
  {
    category: 'Data & Analytics',
    skills: ['Pandas', 'Data Visualization', 'Telemetry Analysis', 'PyQt5'],
  },
];

export default function SkillsSection() {
  return (
    <section className="relative flex-shrink-0 w-screen h-screen flex items-center overflow-hidden">
      <div className="w-full h-full flex">
        {/* Left decorative area */}
        <div className="w-1/3 h-full relative flex items-center justify-center">
          {/* Abstract circular pattern */}
          <motion.svg
            className="w-[80%] h-[80%]"
            viewBox="0 0 400 400"
            initial={{ opacity: 0, rotate: -90 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 2 }}
            viewport={{ once: true }}
          >
            {[...Array(8)].map((_, i) => (
              <motion.circle
                key={i}
                cx="200"
                cy="200"
                r={50 + i * 20}
                fill="none"
                stroke="#e8e4dc"
                strokeWidth="0.5"
                opacity={0.1 - i * 0.01}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, delay: i * 0.1 }}
                viewport={{ once: true }}
              />
            ))}
            <motion.text
              x="200"
              y="200"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#f5f5f0"
              fontSize="48"
              fontWeight="100"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              viewport={{ once: true }}
            >
              技
            </motion.text>
          </motion.svg>

          {/* Vertical label */}
          <div className="absolute left-8 top-1/2 -translate-y-1/2 text-vertical">
            <span className="text-xs tracking-[0.4em] text-[#e8e4dc]/30 uppercase">
              Expertise
            </span>
          </div>
        </div>

        {/* Right content area */}
        <div className="w-2/3 h-full flex flex-col justify-center pr-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-xs tracking-[0.4em] text-[#e8e4dc]/40 uppercase mb-4 block">
              Technical Arsenal
            </span>
            <h2 className="text-5xl font-light tracking-tight text-[#f5f5f0] mb-12">
              Skills & <span className="text-[#e8e4dc]/40">Expertise</span>
            </h2>
          </motion.div>

          {/* Skills grid */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-8">
            {skillCategories.map((cat, catIndex) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <h3 className="text-xs tracking-[0.3em] text-[#e8e4dc]/50 uppercase mb-4 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-[#e8e4dc]/30 group-hover:w-12 transition-all duration-300" />
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className="px-4 py-2 text-sm text-[#e8e4dc]/70 border border-[#e8e4dc]/10 hover:border-[#e8e4dc]/30 hover:text-[#f5f5f0] transition-all duration-300"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: catIndex * 0.1 + skillIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom decorative line */}
          <motion.div
            className="mt-16 h-[1px] bg-gradient-to-r from-[#e8e4dc]/20 via-[#e8e4dc]/10 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          />
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider absolute right-0 top-1/2 -translate-y-1/2" />
    </section>
  );
}
