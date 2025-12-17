'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'JetSetGo',
    subtitle: 'Live Flight Tracker',
    description: 'Real-time flight tracking using global ADS-B data with interactive 3D globe visualization',
    image: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=600&q=80',
    tech: ['React', 'Three.js', 'WebSocket'],
  },
  {
    id: 2,
    title: 'ICECUBE',
    subtitle: 'Collaborative Music',
    description: 'MERN stack application enabling real-time collaborative music listening with synchronized playback',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    id: 3,
    title: 'RacePulse',
    subtitle: 'F1 Telemetry Analytics',
    description: 'Desktop application for Formula 1 telemetry analysis with dynamic data visualization',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80',
    tech: ['Python', 'PyQt5', 'Pandas'],
  },
  {
    id: 4,
    title: 'AI Guardian',
    subtitle: 'Intrusion Detection',
    description: 'Machine learning-powered network security system with real-time threat detection',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80',
    tech: ['Python', 'TensorFlow', 'Scikit-learn'],
  },
  {
    id: 5,
    title: 'Flight Simulator',
    subtitle: 'Primary Display',
    description: 'Interactive cockpit display simulation with real-time flight parameter visualization',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=600&q=80',
    tech: ['JavaScript', 'Canvas API', 'WebGL'],
  },
];

export default function ProjectsSection() {
  return (
    <section className="relative flex-shrink-0 flex items-center overflow-hidden">
      {/* Section header */}
      <div className="flex-shrink-0 w-[40vw] h-screen flex flex-col justify-center pl-20 pr-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-xs tracking-[0.4em] text-[#e8e4dc]/40 uppercase mb-6 block">
            Selected Work
          </span>
          <h2 className="text-6xl font-light tracking-tight text-[#f5f5f0] leading-tight">
            Projects
          </h2>
          <p className="text-[#e8e4dc]/50 mt-6 max-w-sm leading-relaxed">
            A collection of work that represents my journey through different domains of technology.
          </p>
          
          {/* Abstract decorative element */}
          <svg className="mt-12 w-48 h-24" viewBox="0 0 200 100">
            <motion.path
              d="M0,50 Q50,10 100,50 T200,50"
              stroke="#e8e4dc"
              strokeWidth="0.5"
              fill="none"
              opacity="0.3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Projects horizontal scroll */}
      <div className="flex gap-8 pr-20">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            className="flex-shrink-0 w-[35vw] h-[70vh] relative group"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            {/* Project number */}
            <span className="absolute -left-4 top-0 text-[8rem] font-light text-[#1a1a1a] leading-none z-0">
              {String(project.id).padStart(2, '0')}
            </span>

            {/* Image container */}
            <div className="relative h-[60%] overflow-hidden bg-[#1a1a1a]">
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
              
              {/* Tech tags */}
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs tracking-wider text-[#e8e4dc]/70 border border-[#e8e4dc]/20 backdrop-blur-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="pt-6 relative z-10">
              <span className="text-xs tracking-[0.3em] text-[#e8e4dc]/40 uppercase">
                {project.subtitle}
              </span>
              <h3 className="text-3xl font-light text-[#f5f5f0] mt-2 tracking-tight">
                {project.title}
              </h3>
              <p className="text-[#e8e4dc]/50 mt-3 text-sm leading-relaxed max-w-sm">
                {project.description}
              </p>
              
              {/* Hover line */}
              <motion.div
                className="h-[1px] bg-[#e8e4dc]/30 mt-6 origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
              />
            </div>
          </motion.article>
        ))}
      </div>

      {/* Vertical text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 text-vertical">
        <span className="text-xs tracking-[0.3em] text-[#e8e4dc]/20 uppercase">
          Featured Projects
        </span>
      </div>
    </section>
  );
}
