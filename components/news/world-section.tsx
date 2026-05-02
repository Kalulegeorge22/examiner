"use client"

import Image from "next/image"
import Link from "next/link"

export default function WorldSection() {
  return (
    <section className="border-t border-[#e0e0e0] pt-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#1a6b4a]">World</h2>
        <span className="w-5 h-5 rounded-full border border-[#1a6b4a] flex items-center justify-center">
          <svg className="w-3 h-3 text-[#1a6b4a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      {/* Main Grid */}
      <div className="flex gap-6">
        {/* Left Column - Text Only Stories */}
        <div className="w-[220px] flex-shrink-0 border-r border-[#e0e0e0] pr-6">
          {/* Main Story */}
          <div className="mb-6 pb-6 border-b border-[#e0e0e0]">
            <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-2">Adam Sage</span>
            <Link href="#" className="group block">
              <h3 className="font-[family-name:var(--font-playfair)] text-[26px] leading-[1.15] font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors mb-3">
                Too many bank holidays? Give us a break, say the French
              </h3>
              <p className="font-[family-name:var(--font-source-serif)] text-[14px] leading-relaxed text-[#555]">
                As politicians demand longer hours to tackle €3.4 trillion debt, defiant workers prepare for a month of long weekends and lengthy summer holidays
              </p>
            </Link>
          </div>

          {/* Secondary Story */}
          <div>
            <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-2">Inside Iran</span>
            <Link href="#" className="group block">
              <h4 className="font-[family-name:var(--font-playfair)] text-[18px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors mb-2">
                The teenagers on death row for daring to defy Tehran regime
              </h4>
            </Link>
            <span className="text-[11px] text-[#767676]">Middle East</span>
          </div>
        </div>

        {/* Middle Column - Large Image + 2 Text Stories */}
        <div className="flex-1 border-r border-[#e0e0e0] pr-6">
          {/* Main Image Story */}
          <Link href="#" className="group block mb-5">
            <div className="relative aspect-[16/10] mb-3 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/world1/600/380"
                alt="French beach"
                fill
                className="object-cover"
              />
            </div>
          </Link>

          {/* Two Text-Only Sub-stories */}
          <div className="flex gap-5">
            <div className="flex-1 border-r border-[#e0e0e0] pr-5">
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[16px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Trump: I don&apos;t need permission to &apos;blast the hell&apos; out of Iran
                </h4>
              </Link>
            </div>
            <div className="flex-1">
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[16px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Pope Leo XIV says first mass as pontiff begins healing mission
                </h4>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column - Thumbnail Stories */}
        <div className="w-[280px] flex-shrink-0">
          <div className="flex flex-col gap-5">
            {/* Story 1 */}
            <div className="flex gap-3">
              <div className="flex-1">
                <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Richard Lloyd Parry</span>
                <Link href="#" className="group">
                  <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                    On my mission to save Tuna the plushy, only Japan had the answers
                  </h4>
                </Link>
              </div>
              <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/world2/100/70"
                  alt="Japan story"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Story 2 */}
            <div className="flex gap-3 pt-5 border-t border-[#e0e0e0]">
              <div className="flex-1">
                <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Tom Kington</span>
                <Link href="#" className="group">
                  <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                    &apos;Strictly Con Dancing&apos; and a scandal rocking Italian ballroom
                  </h4>
                </Link>
              </div>
              <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/world3/100/70"
                  alt="Italy story"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Story 3 */}
            <div className="flex gap-3 pt-5 border-t border-[#e0e0e0]">
              <div className="flex-1">
                <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Anthony Loyd</span>
                <Link href="#" className="group">
                  <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                    The call of duty and a war-weary army&apos;s fight far from front lines
                  </h4>
                </Link>
                <span className="text-[11px] text-[#767676] mt-1 block">Russia-Ukraine war</span>
              </div>
              <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/world4/100/70"
                  alt="Ukraine story"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
