import { motion } from 'framer-motion'
import { buildWhatsAppLink } from '@/lib/whatsapp'

/** Floating WhatsApp call-to-action, fixed to the bottom-right. */
export function WhatsAppFloat() {
  return (
    <motion.a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/40"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <svg viewBox="0 0 32 32" className="relative size-7 fill-white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.745 3.046 9.38L1.05 31.3l6.13-1.96A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0Zm9.31 22.594c-.386 1.09-1.92 1.994-3.143 2.258-.836.178-1.928.32-5.604-1.204-4.703-1.948-7.73-6.727-7.966-7.037-.226-.31-1.9-2.53-1.9-4.826 0-2.296 1.166-3.42 1.636-3.9.386-.394.844-.574 1.346-.574.162 0 .31.008.442.014.386.016.58.04.834.648.314.762 1.084 2.658 1.176 2.85.094.194.156.42.026.73-.122.296-.23.426-.456.66l-.27.318c-.226.226-.32.336-.156.62.164.28.726 1.198 1.56 1.94 1.076.96 1.968 1.262 2.296 1.398.244.1.534.078.71-.094.226-.226.5-.6.78-.97.198-.262.45-.296.71-.198.262.094 1.66.782 1.946.924.286.142.474.21.546.328.07.118.07.682-.316 1.772Z" />
      </svg>
    </motion.a>
  )
}
