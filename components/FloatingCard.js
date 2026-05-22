'use client'

import { motion } from 'framer-motion'

/**
 * FloatingCard - reusable pill card component
 *
 * Props:
 *  color     - 'blue' | 'orange' | 'dark'
 *  rotation  - number (degrees, e.g. -8)
 *  icon      - React node (SVG / lucide icon)
 *  label     - string
 *  delay     - number (animation delay in seconds)
 *  className - extra Tailwind classes for positioning
 */

const colorMap = {
  blue: {
    bg: 'bg-[#4361ee]',
    iconBg: 'bg-white/20',
    text: 'text-white',
  },
  orange: {
    bg: 'bg-[#e07020]',
    iconBg: 'bg-white/20',
    text: 'text-white',
  },
  dark: {
    bg: 'bg-[#2d2d45]',
    iconBg: 'bg-white/15',
    text: 'text-white',
  },
}

export default function FloatingCard({
  color = 'blue',
  rotation = 0,
  icon,
  label,
  delay = 0,
  className = '',
}) {
  const scheme = colorMap[color] ?? colorMap.blue

  return (
    <motion.div
      className={`absolute flex items-center gap-3 px-5 py-3 rounded-full font-bold text-lg select-none ${scheme.bg} ${scheme.text} shadow-lg ${className}`}
      style={{ rotate: rotation }}
      initial={{ opacity: 0, y: 30, rotate: rotation }}
      animate={{ opacity: 1, y: 0, rotate: rotation }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
        className="flex items-center gap-3"
      >
        {/* Icon bubble */}
        <span
          className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${scheme.iconBg}`}
        >
          {icon}
        </span>
        <span className="whitespace-nowrap">{label}</span>
      </motion.div>
    </motion.div>
  )
}
