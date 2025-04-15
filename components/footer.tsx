import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-black/30 backdrop-blur-xl border-t border-white/10 mt-16">
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-6 md:mb-0">
            <Image src="/images/brand-icon.png" alt="Mypegasus Logo" width={32} height={32} className="mr-3" />
            <span className="text-white font-medium">MYPEGASUS Transformations-GmbH</span>
          </div>
          
          <div className="flex flex-wrap gap-x-8 gap-y-2 justify-center">
            <Link href="/impressum" className="text-white/70 hover:text-white text-sm">
              Impressum
            </Link>
            <Link href="/datenschutz" className="text-white/70 hover:text-white text-sm">
              Datenschutz
            </Link>
            <Link href="/agb" className="text-white/70 hover:text-white text-sm">
              AGB
            </Link>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} MYPEGASUS. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}