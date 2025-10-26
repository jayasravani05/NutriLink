import { motion } from 'motion/react';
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
            duration: 2,
            repeat: Infinity,
            repeatDelay: 0.5
          }}
          className="absolute -bottom-1 -left-1"
        >
          <Sparkles className="w-4 h-4 text-green-400" />
        </motion.div>
      </div>

      {/* Animated Text */}
      <div className="flex flex-col">
        <div className="flex items-baseline">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-green-700"
          >
            Nutri
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-green-600"
          >
            Link
          </motion.span>
        </div>
        
        {/* Animated Underline */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: "easeInOut"
          }}
          className="h-0.5 bg-gradient-to-r from-green-600 to-green-400 rounded-full"
        />
        
        {/* Tagline with fade in */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-green-600/80 text-xs mt-1"
        >
          Connecting food, fighting waste
        </motion.p>
      </div>
    </div>
  );
}
