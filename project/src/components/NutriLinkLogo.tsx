import { motion } from 'framer-motion';
import { Leaf, Link2, Sparkles } from 'lucide-react';

export function NutriLinkLogo() {
  return (
    <div className="flex items-center justify-center gap-3">
      {/* Animated Icon Container */}
      <div className="relative">
        {/* Rotating Link Chain */}
        <motion.div
          initial={{ rotate: 0, scale: 1 }}
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          <Link2 className="w-10 h-10 text-green-600" strokeWidth={2.5} />
        </motion.div>

        {/* Animated Leaf - grows from link */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ 
            scale: [0, 1.2, 1],
            rotate: [-45, 0, -10, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
            ease: "easeOut"
          }}
          className="absolute -top-2 -right-2"
        >
          <Leaf className="w-5 h-5 text-green-500 fill-green-100" />
        </motion.div>

        {/* Sparkle Effects */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 1.5,
            ease: "easeInOut"
          }}
          className="absolute -top-1 -left-1"
        >
          <Sparkles className="w-4 h-4 text-yellow-400" />
        </motion.div>
      </div>
    </div>
  );
}