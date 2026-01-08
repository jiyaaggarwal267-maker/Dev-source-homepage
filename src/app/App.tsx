import { motion } from 'motion/react';
import { Header } from './components/Header';
import { AnimatedBackground } from './components/AnimatedBackground';
import { ProfileCircle } from './components/ProfileCircle';
import { TeamSection } from './components/TeamSection';
import { ChevronRight, Terminal, ArrowRight } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        {/* Animated Background */}
        <AnimatedBackground />

        {/* Floating tech elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 left-10 opacity-20"
        >
          <Terminal className="w-16 h-16 text-orange-500" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 right-10 opacity-20"
        >
          <svg width="80" height="80" viewBox="0 0 100 100">
            <polygon
              points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
              fill="none"
              stroke="#f97316"
              strokeWidth="2"
            />
          </svg>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 container mx-auto max-w-7xl">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center space-y-10 mb-24"
          >
            {/* Main Title with crazy moving effect */}
            <div className="relative">
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                <motion.span
                  animate={{
                    x: [0, 3, -3, 0],
                    y: [0, -2, 2, 0],
                  }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                  className="inline-block text-white"
                >
                  Dev
                </motion.span>
                <motion.span
                  animate={{
                    x: [0, -3, 3, 0],
                    y: [0, 2, -2, 0],
                    textShadow: [
                      '0 0 20px rgba(249,115,22,0.5)',
                      '0 0 40px rgba(249,115,22,0.8)',
                      '0 0 20px rgba(249,115,22,0.5)',
                    ],
                  }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2, delay: 0.1 }}
                  className="inline-block bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600 text-transparent bg-clip-text"
                >
                  Source
                </motion.span>
              </motion.h1>

              {/* Enhanced Glitch overlay effect */}
              <motion.h1
                animate={{
                  opacity: [0, 0.15, 0],
                  x: [0, -8, 8, 0],
                  y: [0, 3, -3, 0],
                }}
                transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 2.5 }}
                className="absolute inset-0 text-5xl md:text-7xl lg:text-8xl font-bold mix-blend-screen pointer-events-none"
                aria-hidden="true"
              >
                <span className="text-orange-500">Dev</span>
                <span className="text-white">Source</span>
              </motion.h1>

              {/* RGB split effect */}
              <motion.h1
                animate={{
                  opacity: [0, 0.08, 0],
                  x: [0, 5, -5, 0],
                }}
                transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3.5 }}
                className="absolute inset-0 text-5xl md:text-7xl lg:text-8xl font-bold text-cyan-500 mix-blend-screen pointer-events-none"
                aria-hidden="true"
              >
                DevSource
              </motion.h1>
            </div>

            {/* Typing indicator decoration */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center items-center gap-3"
            >
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-orange-500 to-orange-500" />
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex gap-1"
              >
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <div className="w-2 h-2 rounded-full bg-orange-400" />
                <div className="w-2 h-2 rounded-full bg-orange-300" />
              </motion.div>
              <div className="h-px w-16 bg-gradient-to-l from-transparent via-orange-500 to-orange-500" />
            </motion.div>

            {/* Description with enhanced styling */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="max-w-5xl mx-auto space-y-6 relative"
            >
              {/* Code-style brackets */}
              <div className="absolute -left-4 top-0 text-orange-500/30 text-2xl font-mono">{'{'}</div>
              <div className="absolute -right-4 bottom-0 text-orange-500/30 text-2xl font-mono">{'}'}</div>

              <div className="border-l-2 border-orange-500/30 pl-6 space-y-4">
                <p className="text-sm md:text-base lg:text-lg text-gray-300 leading-relaxed font-light">
                  DevSource is a platform built by{' '}
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="text-orange-500 font-semibold cursor-default relative inline-block"
                  >
                    developers
                    <motion.span
                      animate={{ width: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                      className="absolute bottom-0 left-0 h-px bg-orange-500"
                    />
                  </motion.span>
                  , for{' '}
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="text-orange-500 font-semibold cursor-default relative inline-block"
                  >
                    developers
                    <motion.span
                      animate={{ width: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, delay: 0.3 }}
                      className="absolute bottom-0 left-0 h-px bg-orange-500"
                    />
                  </motion.span>
                  . We aim to bridge the gap between learning and real-world development by encouraging project-based learning,{' '}
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="text-orange-500 font-semibold cursor-default relative inline-block"
                  >
                    open-source
                    <motion.span
                      animate={{ width: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, delay: 0.6 }}
                      className="absolute bottom-0 left-0 h-px bg-orange-500"
                    />
                  </motion.span>{' '}
                  culture, and collaborative growth. This project introduces the amazing members of DevSource and showcases their skills,{' '}
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    className="text-orange-500 font-semibold cursor-default relative inline-block"
                  >
                    creativity
                    <motion.span
                      animate={{ width: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, delay: 0.9 }}
                      className="absolute bottom-0 left-0 h-px bg-orange-500"
                    />
                  </motion.span>
                  , and contributions.
                </p>
              </div>

              {/* Binary code decoration */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.2 }}
                transition={{ delay: 1 }}
                className="flex justify-center gap-1 text-orange-500 font-mono text-xs"
              >
                {['01001000', '01000101', '01001100', '01001100', '01001111'].map((code, i) => (
                  <motion.span
                    key={i}
                    animate={{ opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  >
                    {code}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Leadership Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="space-y-16"
          >
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="flex justify-center"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 border border-orange-500/30 bg-orange-500/5 backdrop-blur-sm">
                <span className="text-orange-500 text-xs uppercase tracking-[0.3em] font-mono">
                  // Leadership
                </span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-orange-500"
                />
              </div>
            </motion.div>

            {/* Profile Circles - Only 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32 max-w-4xl mx-auto">
              <ProfileCircle
                title="Lead"
                name="Khushi Bhaskar"
                imageUrl="https://images.unsplash.com/photo-1712174766230-cb7304feaafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGRldmVsb3BlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NzcyODIwNHww&ixlib=rb-4.1.0&q=80&w=1080"
                delay={1.4}
              />
              <ProfileCircle
                title="Vice Lead"
                name="Krrish Khowal"
                imageUrl="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njc3MDI1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                delay={1.6}
              />
            </div>

            {/* Connection line between profiles */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 2 }}
              className="hidden md:block relative -mt-32 mb-16"
            >
              <div className="absolute top-0 left-1/2 w-64 h-px -translate-x-1/2 bg-gradient-to-r from-orange-500/0 via-orange-500/50 to-orange-500/0" />
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-1/2 w-20 h-px -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-500 to-transparent"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Members Section */}
      <TeamSection />
    </div>
  );
}