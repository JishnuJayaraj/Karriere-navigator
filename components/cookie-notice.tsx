"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'

export function CookieNotice() {
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    // Check if the user has already acknowledged the cookie notice
    const cookieNoticeAcknowledged = localStorage.getItem('cookieNoticeAcknowledged')
    if (!cookieNoticeAcknowledged) {
      setVisible(true)
    }
  }, [])
  
  const handleAccept = () => {
    localStorage.setItem('cookieNoticeAcknowledged', 'true')
    setVisible(false)
  }
  
  if (!visible) {
    return null
  }
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md border-t border-white/10 z-50">
      <div className="container mx-auto py-4 px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/80 text-sm md:text-base">
            Diese Website verwendet nur technisch notwendige Cookies, um die Funktionalität zu gewährleisten. 
            Nähere Informationen finden Sie in unserer{' '}
            <Link href="/datenschutz" className="text-brand-400 hover:underline">
              Datenschutzerklärung
            </Link>.
          </p>
          <button
            onClick={handleAccept}
            className="whitespace-nowrap bg-brand-500 hover:bg-brand-600 text-white px-6 py-2 rounded-md min-w-[120px]"
          >
            Verstanden
          </button>
        </div>
      </div>
    </div>
  )
}