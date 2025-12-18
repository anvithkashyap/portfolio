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
    <section className="relative flex-shrink-0 flex flex-col md:flex-row items-start md:items-center overflow-hidden py-16 md:py-0">
      {/* Section header */}
      <div className="flex-shrink-0 w-full md:w-[40vw] md:h-screen flex flex-col justify-center px-6 md:pl-20 md:pr-12 mb-8 md:mb-0">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-xs tracking-[0.4em] text-[#e8e4dc]/40 uppercase mb-4 md:mb-6 block">
            Selected Work
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#f5f5f0] leading-tight">
            Projects
          </h2>
          <p className="text-[#e8e4dc]/50 mt-4 md:mt-6 max-w-sm leading-relaxed text-sm md:text-base">
            A collection of work that represents my journey through different domains of technology.
          </p>
          
          {/* Abstract decorative element - hidden on mobile */}
          <svg className="hidden md:block mt-12 w-48 h-24" viewBox="0 0 200 100">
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

      {/* Projects - vertical on mobile, horizontal on desktop */}
      <div className="flex flex-col md:flex-row gap-8 md:gap-8 px-6 md:px-0 md:pr-20 w-full md:w-auto">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            className="flex-shrink-0 w-full md:w-[35vw] h-auto md:h-[70vh] relative group"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true, margin: '-50px' }}
          >
            {/* Project number */}
            <span className="absolute -left-2 md:-left-4 top-0 text-[4rem] md:text-[8rem] font-light text-[#1a1a1a] leading-none z-0">
              {String(project.id).padStart(2, '0')}
            </span>

            {/* Image container */}
            <div className="relative h-[200px] md:h-[60%] overflow-hidden bg-[#1a1a1a]">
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
              <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 flex flex-wrap gap-1 md:gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 md:px-3 py-1 text-[10px] md:text-xs tracking-wider text-[#e8e4dc]/70 border border-[#e8e4dc]/20 backdrop-blur-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="pt-4 md:pt-6 relative z-10">
              <span className="text-[10px] md:text-xs tracking-[0.3em] text-[#e8e4dc]/40 uppercase">
                {project.subtitle}
              </span>
              <h3 className="text-xl md:text-3xl font-light text-[#f5f5f0] mt-1 md:mt-2 tracking-tight">
                {project.title}
              </h3>
              <p className="text-[#e8e4dc]/50 mt-2 md:mt-3 text-xs md:text-sm leading-relaxed max-w-sm">
                {project.description}
              </p>
              
              {/* Hover line */}
              <motion.div
                className="h-[1px] bg-[#e8e4dc]/30 mt-4 md:mt-6 origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
              />
            </div>
          </motion.article>
        ))}
      </div>

      {/* Vertical text - hidden on mobile */}
      <div className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 text-vertical">
        <span className="text-xs tracking-[0.3em] text-[#e8e4dc]/20 uppercase">
          Featured Projects
        </span>
      </div>
    </section>
  );
}
