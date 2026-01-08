import { motion } from 'motion/react';
import { Users, Code, Zap } from 'lucide-react';

export function TeamSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-orange-950/5 to-black" />
      
      {/* Animated circuit lines */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <path d="M0 100 L50 100 L50 50 L100 50" stroke="#f97316" strokeWidth="1" fill="none" />
              <circle cx="50" cy="100" r="3" fill="#f97316" />
              <circle cx="50" cy="50" r="3" fill="#f97316" />
              <path d="M100 100 L150 100 L150 150 L200 150" stroke="#f97316" strokeWidth="1" fill="none" />
              <circle cx="150" cy="100" r="3" fill="#f97316" />
              <circle cx="150" cy="150" r="3" fill="#f97316" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 mb-20"
        >
          {/* Top decoration */}
          <div className="flex justify-center items-center gap-4">
            <motion.div
              animate={{ width: [0, 60, 60] }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-px bg-gradient-to-r from-transparent via-orange-500 to-orange-500"
            />
            <motion.div
              animate={{ scale: [0, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <Users className="w-6 h-6 text-orange-500" />
            </motion.div>
            <motion.div
              animate={{ width: [0, 60, 60] }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-px bg-gradient-to-l from-transparent via-orange-500 to-orange-500"
            />
          </div>

          {/* Main heading with glitch effect */}
          <div className="relative">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white relative"
            >
              <span className="relative inline-block">
                MEET OUR
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-1 -left-1 text-orange-500/30"
                >
                  MEET OUR
                </motion.span>
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600 text-transparent bg-clip-text">
                TEAM MEMBERS
              </span>
            </motion.h2>

            {/* Corner brackets */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.4, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -top-4 -left-4 md:-left-8 w-8 h-8 border-l-2 border-t-2 border-orange-500"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.4, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -top-4 -right-4 md:-right-8 w-8 h-8 border-r-2 border-t-2 border-orange-500"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.4, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-4 -left-4 md:-left-8 w-8 h-8 border-l-2 border-b-2 border-orange-500"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.4, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-4 -right-4 md:-right-8 w-8 h-8 border-r-2 border-b-2 border-orange-500"
            />
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            The brilliant minds powering{' '}
            <span className="text-orange-500 font-semibold">DevSource Universe</span>
          </motion.p>

          {/* Get to Know button/text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center pt-2"
          >
            <motion.button
              whileHover={{
                scale: 1.15,
                rotate: [0, -3, 3, -3, 0],
                x: [0, -2, 2, -2, 0],
              }}
              whileTap={{ scale: 0.9 }}
              className="group relative flex items-center gap-2 text-orange-500 text-sm font-medium uppercase tracking-wider hover:text-orange-400 transition-colors px-4 py-2 border border-orange-500/30 hover:border-orange-500 hover:bg-orange-500/10"
            >
              {/* Glitch background */}
              <motion.div
                className="absolute inset-0 bg-orange-500/20"
                animate={{ opacity: [0, 0.3, 0] }}
                transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 2 }}
              />
              
              {/* Content */}
              <span className="relative z-10 font-mono">//</span>
              <span className="relative z-10">Get to Know</span>
              
              {/* Animated line */}
              <motion.div
                animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 h-px w-10 bg-orange-500 origin-left"
              />

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          </motion.div>

          {/* Tech icons decoration */}
          <div className="flex justify-center items-center gap-8 pt-4">
            {[Code, Zap, Users].map((Icon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 0.3, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                animate={{ y: [0, -10, 0] }}
                whileHover={{ scale: 1.2, opacity: 0.6 }}
              >
                <Icon className="w-8 h-8 text-orange-500" />
              </motion.div>
            ))}
          </div>

          {/* Data stream effect */}
          <div className="flex justify-center gap-1 pt-6">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: [0, Math.random() * 30 + 10, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
                className="w-1 bg-orange-500/30"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}