"use client"

import Image from "next/image"
import Link from "next/link"

export default function SportSection() {
  return (
    <section className="border-t border-[#e0e0e0] pt-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#1a6b4a]">Sport</h2>
        <span className="w-5 h-5 rounded-full border border-[#1a6b4a] flex items-center justify-center">
          <svg className="w-3 h-3 text-[#1a6b4a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      {/* Main Grid */}
      <div className="flex gap-6">
        {/* Left Column - Text Only Story */}
        <div className="w-[220px] flex-shrink-0 border-r border-[#e0e0e0] pr-6">
          <Link href="#" className="group block">
            <h3 className="font-[family-name:var(--font-playfair)] text-[26px] leading-[1.15] font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors mb-3">
              {`'Completely untrue' — DeChambeau shoots down talk of leaving LIV`}
            </h3>
            <p className="font-[family-name:var(--font-source-serif)] text-[15px] leading-relaxed text-[#555] mb-3">
              {`League's biggest name 'working as hard as I can to find a solution' despite Saudis pulling the plug as Trump tells PGA Tour to welcome players back`}
            </p>
            <span className="text-xs text-[#767676]">Golf</span>
          </Link>
        </div>

        {/* Middle Column - Large Image + 2 Stories */}
        <div className="flex-1 border-r border-[#e0e0e0] pr-6">
          {/* Main Story */}
          <Link href="#" className="group block mb-5">
            <div className="relative aspect-[16/10] mb-3 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/sport1/600/380"
                alt="Golf player"
                fill
                className="object-cover"
              />
            </div>
          </Link>

          {/* Two Sub-stories Side by Side */}
          <div className="flex gap-5">
            {/* Story 1 */}
            <div className="flex-1 flex gap-3">
              <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sport2/100/70"
                  alt="Rugby"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide">Interview</span>
                  <span className="text-[11px] text-[#767676]">Alex Lowe</span>
                </div>
                <Link href="#" className="group">
                  <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                    Russell: Get ready for rugby&apos;s answer to PSG-Bayern classic
                  </h4>
                </Link>
                <span className="text-[11px] text-[#767676] mt-1 block">Rugby union</span>
              </div>
            </div>

            {/* Story 2 */}
            <div className="flex-1 flex gap-3">
              <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sport3/100/70"
                  alt="Snooker"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">World Snooker Championship</span>
                <Link href="#" className="group">
                  <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                    Chinese prodigy edges closer to history after &apos;embarrassing&apos; 100-minute frame
                  </h4>
                </Link>
                <span className="text-[11px] text-[#767676] mt-1 block">Snooker</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - 2x2 Grid of Stories */}
        <div className="w-[340px] flex-shrink-0">
          <div className="grid grid-cols-2 gap-x-5 gap-y-5">
            {/* Story 1 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sport4/160/120"
                  alt="Cricket"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-semibold text-[#C8102E] uppercase tracking-wide">County Championship</span>
                <span className="text-[10px] text-[#767676]">Mike Atherton</span>
              </div>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Hampshire blaze trail off pitch but Baker&apos;s puppyish zest goes unrewarded
                </h4>
              </Link>
              <span className="text-[10px] text-[#767676] mt-1 block">Cricket</span>
            </div>

            {/* Story 2 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sport5/160/120"
                  alt="Tennis"
                  fill
                  className="object-cover"
                />
              </div>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Raducanu back working with coach who guided her to US Open title
                </h4>
              </Link>
              <span className="text-[10px] text-[#767676] mt-1 block">Tennis</span>
            </div>

            {/* Story 3 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sport6/160/120"
                  alt="Football"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-[10px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Analysis</span>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Managers, signings and title ambitions — what next for United and Liverpool?
                </h4>
              </Link>
              <span className="text-[10px] text-[#767676] mt-1 block">Football</span>
            </div>

            {/* Story 4 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sport7/160/120"
                  alt="Football"
                  fill
                  className="object-cover"
                />
              </div>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Arteta: PSG and Bayern benefit from weaker leagues — we&apos;re in different world
                </h4>
              </Link>
              <span className="text-[10px] text-[#767676] mt-1 block">Football</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
