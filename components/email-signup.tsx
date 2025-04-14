"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
// Removed Checkbox import
import { saveEmail } from "@/app/actions"
import { Bell, CheckCircle, AlertCircle, Check } from "lucide-react"
import Image from "next/image"

export function EmailSignup({ onSubmit }: { onSubmit?: () => void } = {}) {
  const [email, setEmail] = useState("")
  const [consentGiven, setConsentGiven] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes("@")) {
      setStatus("error")
      setMessage("Bitte geben Sie eine gültige E-Mail-Adresse ein.")
      return
    }

    if (!consentGiven) {
      setStatus("error")
      setMessage("Bitte stimmen Sie den Datenschutzbestimmungen zu.")
      return
    }

    setIsSubmitting(true)

    try {
      const result = await saveEmail(email)

      if (result.success) {
        setStatus("success")
        setMessage("Vielen Dank! Wir werden Sie über unser neues Coaching-Angebot informieren.")
        setEmail("")
        
        // Call onSubmit callback if provided
        if (onSubmit) {
          setTimeout(() => {
            onSubmit()
          }, 1500) // Give user time to see success message
        }
      } else {
        setStatus("error")
        setMessage(result.message || "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.")
      }
    } catch (error) {
      setStatus("error")
      setMessage("Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      className="bg-black/50 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-8 md:p-10 border border-white/10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/3 flex justify-center">
          <Image
            src="/images/brand-icon.png"
            alt="Greple Logo"
            width={140}
            height={140}
            className="drop-shadow-[0_0_15px_rgba(249,115,22,0.3)]"
          />
        </div>

        <div className="md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Erhalten Sie personalisiertes Karriere-Coaching
          </h2>

          <p className="text-white/80 mb-6">
            Melden Sie sich für unser exklusives KI-gestütztes Coaching-Programm an. Wir informieren Sie, sobald unser
            neues Produkt verfügbar ist, und bieten Ihnen maßgeschneiderte Karriereberatung basierend auf Ihrem Profil.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <Input
                  type="email"
                  placeholder="Ihre E-Mail-Adresse"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 py-6 h-auto text-lg bg-white/10 border-white/20 rounded-xl transition-all duration-200 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-brand-500/50"
                  disabled={isSubmitting || status === "success"}
                />
                <Bell className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || status === "success"}
                className={`py-6 h-auto text-lg px-6 ${
                  status === "success" ? "bg-green-600 hover:bg-green-700" : "bg-brand-500 hover:bg-brand-600"
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Wird gesendet...
                  </span>
                ) : status === "success" ? (
                  <span className="flex items-center">
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Angemeldet
                  </span>
                ) : (
                  "Jetzt anmelden"
                )}
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              {/* Custom checkbox implementation */}
              <div
                className="relative size-4 flex items-center justify-center cursor-pointer"
                onClick={() => setConsentGiven(!consentGiven)}
              >
                <div
                  className={`size-4 rounded-[4px] border transition-all ${
                    consentGiven 
                      ? 'bg-brand-500 border-brand-500' 
                      : 'bg-white/20 border-white/30 hover:bg-white/30'
                  }`}
                />
                {consentGiven && (
                  <Check className="absolute text-white size-3" />
                )}
              </div>
              <label 
                onClick={() => setConsentGiven(!consentGiven)}
                className="text-sm text-white/50 leading-none flex items-center cursor-pointer"
              >
                Ich stimme den{" "}
                <a href="/datenschutz" className="text-brand-500 hover:text-brand-600 ml-1 mr-1">
                  Datenschutzbestimmungen
                </a>{" "}
                zu.
              </label>
            </div>

            {status !== "idle" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center p-3 rounded-lg ${
                  status === "success" ? "bg-green-500/20 text-green-200" : "bg-red-500/20 text-red-200"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                )}
                <p className="text-sm">{message}</p>
              </motion.div>
            )}

            <p className="text-xs text-white/50 pt-2">
              Durch die Anmeldung stimmen Sie zu, E-Mails über unser Coaching-Angebot zu erhalten. Sie können sich
              jederzeit abmelden.
            </p>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
