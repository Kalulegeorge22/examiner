"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function OpinionSection() {
  return (
    <section className="py-8 border-t border-[#e0e0e0]">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="text-[#6B0F2B] text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>
          Opinion
        </h2>
        <Link 
          href="/opinion" 
          className="w-5 h-5 rounded-full border border-[#6B0F2B] flex items-center justify-center hover:bg-[#6B0F2B] hover:text-white transition-colors"
        >
          <ChevronRight className="w-3 h-3 text-[#6B0F2B]" />
        </Link>
      </div>

      {/* Main Grid: Left columnist | Center cartoon | Right 2x2 columnists */}
      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr_400px] gap-6">
        
        {/* Left Column - Main Columnist */}
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full overflow-hidden mb-3">
            <Image
              src="https://picsum.photos/seed/columnist1/200/200"
              alt="Columnist"
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[#6B0F2B] text-xs font-semibold tracking-wide mb-2">
            JANICE TURNER
          </span>
          <h3 
            className="text-lg font-bold text-[#1a1a1a] leading-tight mb-2 headline-link cursor-pointer"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Be afraid, be very afraid of disingenuous Zack
          </h3>
          <p className="text-sm text-[#555] leading-relaxed" style={{ fontFamily: 'var(--font-source-serif)' }}>
            Green Party seems happy to tolerate antisemitism, Muslim sectarianism and Corbynites — it&apos;s wholly unfit for power
          </p>
        </div>

        {/* Center Column - Editorial Cartoon */}
        <div className="border-l border-r border-[#e0e0e0] px-6">
          <div className="relative aspect-[4/3] mb-2">
            <Image
              src="https://picsum.photos/seed/cartoon/800/600"
              alt="Editorial Cartoon"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-center text-sm text-[#767676] italic">
            Cartoon by Peter Brookes
          </p>
        </div>

        {/* Right Column - 2x2 Columnist Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
          {/* Columnist 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
              <Image
                src="https://picsum.photos/seed/columnist2/200/200"
                alt="Columnist"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[#6B0F2B] text-[10px] font-semibold tracking-wide mb-1">
              ANN TRENEMAN | NOTEBOOK
            </span>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Nigel Dunnett was a visionary: his urban meadows will live on
            </h4>
          </div>

          {/* Columnist 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
              <Image
                src="https://picsum.photos/seed/columnist3/200/200"
                alt="Columnist"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[#6B0F2B] text-[10px] font-semibold tracking-wide mb-1">
              TOM WHIPPLE
            </span>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Vicious pine marten may turn out to be red squirrel&apos;s best friend
            </h4>
          </div>

          {/* Columnist 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
              <Image
                src="https://picsum.photos/seed/columnist4/200/200"
                alt="Columnist"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[#6B0F2B] text-[10px] font-semibold tracking-wide mb-1">
              JOHN LEWIS-STEMPEL | NATURE NOTEBOOK
            </span>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Rare giant may become a regular in our regions
            </h4>
          </div>

          {/* Columnist 4 */}
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
              <Image
                src="https://picsum.photos/seed/columnist5/200/200"
                alt="Columnist"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[#6B0F2B] text-[10px] font-semibold tracking-wide mb-1">
              ROB NASH | FEEDBACK
            </span>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Was it &apos;off with her head&apos; or just a butchered spelling?
            </h4>
          </div>
        </div>
      </div>
    </section>
  )
}
