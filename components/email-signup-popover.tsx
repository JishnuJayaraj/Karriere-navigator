"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { EmailSignup } from "./email-signup"

interface EmailSignupPopoverProps {
  isOpen: boolean
  onClose: () => void
  onContinue: () => void
}

export function EmailSignupPopover({ isOpen, onClose, onContinue }: EmailSignupPopoverProps) {
  // Close on escape key
  useEffect(() => {
    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose()
      }
    }

    window.addEventListener("keydown", handleEscapeKey)
    return () => window.removeEventListener("keydown", handleEscapeKey)
  }, [isOpen, onClose])

  // Handle close and continue to job recommendations
  const handleClose = () => {
    // Close the popover
    onClose()
    
    // Load job recommendations
    onContinue()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-end justify-center z-50 pb-[25vh]">
          {/* Backdrop */}
          <motion.div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Modal content */}
          <motion.div 
            className="relative z-10 w-full max-w-4xl mx-4"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <EmailSignup onSubmit={handleClose} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
