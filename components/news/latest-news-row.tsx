"use client"

import Image from "next/image"
import Link from "next/link"

export default function LatestNewsRow() {
  return (
    <section className="border-t border-[#e0e0e0] pt-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#1a6b4a]">Latest</h2>
        <span className="w-5 h-5 rounded-full border border-[#1a6b4a] flex items-center justify-center">
          <svg className="w-3 h-3 text-[#1a6b4a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      {/* Grid Layout */}
      <div className="flex gap-5">
        {/* Story 1 */}
        <div className="flex-1 border-r border-[#e0e0e0] pr-5">
          <Link href="#" className="group block">
            <div className="relative aspect-[16/10] mb-3 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/latest1/400/250"
                alt="Latest news"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Agriculture</span>
            <h3 className="font-[family-name:var(--font-playfair)] text-[17px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
              Coffee exports hit record levels as global demand surges
            </h3>
          </Link>
        </div>

        {/* Story 2 */}
        <div className="flex-1 border-r border-[#e0e0e0] pr-5">
          <Link href="#" className="group block">
            <div className="relative aspect-[16/10] mb-3 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/latest2/400/250"
                alt="Latest news"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Security</span>
            <h3 className="font-[family-name:var(--font-playfair)] text-[17px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
              Regional security forces conduct joint border operations
            </h3>
          </Link>
        </div>

        {/* Story 3 */}
        <div className="flex-1 border-r border-[#e0e0e0] pr-5">
          <Link href="#" className="group block">
            <div className="relative aspect-[16/10] mb-3 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/latest3/400/250"
                alt="Latest news"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Transport</span>
            <h3 className="font-[family-name:var(--font-playfair)] text-[17px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
              New international airport terminal opens to travelers
            </h3>
          </Link>
        </div>

        {/* Story 4 */}
        <div className="flex-1">
          <Link href="#" className="group block">
            <div className="relative aspect-[16/10] mb-3 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/latest4/400/250"
                alt="Latest news"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#C8102E] uppercase tracking-wide block mb-1">Technology</span>
            <h3 className="font-[family-name:var(--font-playfair)] text-[17px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
              Tech hub launches new startup accelerator programme
            </h3>
          </Link>
        </div>
      </div>
    </section>
  )
}
