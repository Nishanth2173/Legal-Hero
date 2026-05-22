'use client'

import { motion } from 'framer-motion'

/**
 * PortalCard - unique variant for the "John Doe – Portal" card
 * Shows a notification-style card with avatar, name, message, and metadata.
 *
 * Props:
 *  name     - string
 *  message  - string
 *  meta     - string (e.g. "MAT-2233 · 2 h ago")
 *  rotation - number (degrees)
 *  delay    - number (animation delay)
 *  className - positioning classes
 */
export default function PortalCard({
  name = 'John Doe – Portal',
  message = 'Hey! Could you please review a document for me?',
  meta = 'MAT-2233 · 2 h ago',
  rotation = 3,
  delay = 0.5,
  className = '',
}) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <motion.div
      className={`absolute bg-[#dde4f8] dark:bg-[#2a3060] rounded-[18px] p-3 w-[210px] flex gap-2.5 items-start shadow-md ${className}`}
      style={{ rotate: rotation }}
      initial={{ opacity: 0, y: 30, rotate: rotation }}
      animate={{ opacity: 1, y: 0, rotate: rotation }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      whileHover={{ scale: 1.04 }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay }}
        className="flex gap-2.5 items-start"
      >
        {/* Orange accent bar */}
        <div className="w-1 self-stretch rounded bg-[#e07020] flex-shrink-0" />

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-[#c09070] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {initials}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-[#3d3d6a] dark:text-[#c8d0f8] text-[0.75rem] font-bold leading-tight">
            {name}
          </p>
          <p className="text-[#5a5a90] dark:text-[#9090c0] text-[0.67rem] leading-snug mt-1">
            {message}
          </p>
          <p className="text-[#9090b8] dark:text-[#6060a0] text-[0.6rem] mt-1.5">
            {meta}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
