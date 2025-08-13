import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl h-16 px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/weidmuller-logo.svg" alt="Weidmüller" width={160} height={26} priority />
          <span className="sr-only">Weidmüller</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:underline">Whitepapers</Link>
          <a
            href="#download"
            className="rounded px-3 py-2 font-semibold text-white hover:opacity-90"
            style={{ backgroundColor: '#EF7800' }}
          >
            Get whitepaper
          </a>
        </nav>
      </div>
    </header>
  )
}


