'use client'

import { motion } from 'framer-motion'
import {
  CreditCard,
  Home,
  CheckSquare,
  FileText,
} from 'lucide-react'
import FloatingCard from './FloatingCard'
import PortalCard from './PortalCard'

const ICON_SIZE = 18
const ICON_STROKE = 2.2

const pills = [
  {
    id: 'billing',
    color: 'blue',
    rotation: 8,
    icon: <CreditCard size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
    label: 'Billing',
    delay: 0.1,
    className: 'top-[60px] right-[80px]',
  },
  {
    id: 'matters',
    color: 'orange',
    rotation: -12,
    icon: <Home size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
    label: 'Matters',
    delay: 0.25,
    className: 'top-[140px] left-[40px]',
  },
  {
    id: 'tasks',
    color: 'dark',
    rotation: 2,
    icon: <CheckSquare size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
    label: 'Tasks',
    delay: 0.4,
    className: 'bottom-[60px] left-[100px]',
  },
  {
    id: 'documents',
    color: 'dark',
    rotation: -5,
    icon: <FileText size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
    label: 'Documents',
    delay: 0.55,
    className: 'bottom-[60px] right-[40px]',
  },
]

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#eef0f8] dark:bg-[#12122a] transition-colors duration-500 px-6 py-16">
      <div className="max-w-5xl w-full mx-auto flex flex-col md:flex-row gap-10 md:gap-16">

        {/* ── Left: Text Content ── */}
        <div className="flex-1 md:max-w-auto">
          <motion.h1
            className="text-4xl md:text-5xl font-medium text-[#3d3d5c] dark:text-[#c8ccf0] leading-[1.2] mb-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            A single platform to{' '}
            <strong className="font-extrabold text-[#2c2c45] dark:text-white">manage</strong>{' '}
            every part of your{' '}
            <strong className="font-extrabold text-[#2c2c45] dark:text-white">legal work</strong>
          </motion.h1>

          <motion.p
            className="text-sm text-[#6b6b8a] dark:text-[#8888b0] leading-relaxed max-w-[320px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            Track matters, coordinate schedules, manage clients, centralize documents,
            and handle communication – all in one system.
          </motion.p>
        </div>

        {/* ── Right: Floating Elements ── */}
        <div className="flex relative h-[320px]">

          {/* Background blobs */}
          <div className="absolute w-[180px] h-[52px] rounded-[40px] bg-[#dde1f0] dark:bg-[#2a2a50] opacity-70 top-[10px] right-[30px]" />
          <div className="absolute w-[160px] h-[48px] rounded-[40px] bg-[#dde1f0] dark:bg-[#2a2a50] opacity-70 bottom-[30px] left-[-10px]" />

          {/* Pill cards */}
          {pills.map((pill) => (
            <FloatingCard key={pill.id} {...pill} />
          ))}

          {/* Portal card (unique variant) */}
          <PortalCard
            name="John Doe – Portal"
            message="Hey! Could you please review a document for me?"
            meta="MAT-2233 · 2 h ago"
            rotation={3}
            delay={0.35}
            className="top-[100px] right-[120px]"
          />
        </div>

        {/* ── Mobile: simplified pill list ── */}
        <div className="flex md:hidden flex-wrap gap-3 justify-center">
          {pills.map((pill) => (
            <motion.span
              key={pill.id}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: pill.delay }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-white font-semibold text-sm ${
                pill.color === 'blue'
                  ? 'bg-[#4361ee]'
                  : pill.color === 'orange'
                  ? 'bg-[#e07020]'
                  : 'bg-[#2d2d45]'
              }`}
            >
              {pill.icon}
              {pill.label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
