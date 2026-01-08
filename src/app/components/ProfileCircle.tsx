import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ProfileCircleProps {
  title: string;
  name: string;
  imageUrl: string;
  delay?: number;
}

export function ProfileCircle({ title, name, imageUrl, delay = 0 }: ProfileCircleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      transition={{ duration: 1, delay, type: "spring" }}
      className="flex flex-col items-center gap-6 group"
    >
      {/* Glowing Circle */}
      <div className="relative">
        {/* Outer rotating hexagon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-6"
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <polygon
              points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
              fill="none"
              stroke="url(#gradient1)"
              strokeWidth="0.5"
              opacity="0.4"
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#ea580c" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4 rounded-full border border-orange-500/20"
        />
        
        {/* Outer glow ring - reduced */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 opacity-20 blur-lg group-hover:opacity-30 transition-opacity duration-500" />
        
        {/* Main circle with image */}
        <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full border border-orange-500/60 bg-black overflow-hidden group-hover:border-orange-400 transition-all duration-500 group-hover:scale-105">
          {/* Profile Image */}
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40" />
          
          {/* Tech grid overlay */}
          <div
            className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
            style={{
              backgroundImage: `
                linear-gradient(rgba(249, 115, 22, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(249, 115, 22, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '10px 10px',
            }}
          />

          {/* Scan line effect */}
          <motion.div
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
            className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-orange-500/20 to-transparent"
          />
        </div>

        {/* Orbiting particles */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
        </motion.div>
        
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute bottom-0 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
        </motion.div>

        {/* Corner brackets */}
        <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-orange-500/60 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-orange-500/60 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute -bottom-2 -left-2 w-6 h-6 border-l-2 border-b-2 border-orange-500/60 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-orange-500/60 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Text Info */}
      <div className="text-center space-y-2">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.3 }}
          className="text-orange-500 text-xs uppercase tracking-[0.2em] font-medium"
        >
          [ {title} ]
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.5 }}
          className="text-white font-bold text-xl md:text-2xl"
        >
          {name}
        </motion.p>
        
        {/* Small button below name with crazy animations */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.7 }}
          className="pt-3"
        >
          <motion.button
            whileHover={{
              scale: 1.1,
              rotate: [0, -2, 2, -2, 0],
              boxShadow: '0 0 20px rgba(249, 115, 22, 0.6)',
            }}
            whileTap={{ scale: 0.95 }}
            className="group/btn relative px-4 py-1.5 text-xs uppercase tracking-wider border border-orange-500/40 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center gap-2 mx-auto overflow-hidden"
          >
            {/* Glitch effect on hover */}
            <motion.span
              className="absolute inset-0 bg-orange-500"
              initial={{ x: '-100%' }}
              whileHover={{ x: ['100%', '-100%'] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              style={{ mixBlendMode: 'overlay' }}
            />
            
            {/* Button content */}
            <span className="relative z-10 font-mono">&gt;</span>
            <span className="relative z-10">View Profile</span>
            
            {/* Animated arrow */}
            <motion.div
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="relative z-10"
            >
              <ArrowRight className="w-3 h-3" />
            </motion.div>

            {/* Scanline */}
            <motion.div
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 h-full bg-gradient-to-b from-transparent via-white/20 to-transparent"
            />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
