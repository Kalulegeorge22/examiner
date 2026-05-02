"use client"

import Image from "next/image"
import Link from "next/link"

export default function BusinessSection() {
  return (
    <section className="border-t border-[#e0e0e0] pt-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#1a6b4a]">Business</h2>
        <span className="w-5 h-5 rounded-full border border-[#1a6b4a] flex items-center justify-center">
          <svg className="w-3 h-3 text-[#1a6b4a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      {/* Main Grid */}
      <div className="flex gap-6">
        {/* Left Side - Two Large Image Stories */}
        <div className="flex-1 flex gap-5">
          {/* Story 1 */}
          <div className="flex-1">
            <Link href="#" className="group block">
              <div className="relative aspect-[4/3] mb-3 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/biz1/300/225"
                  alt="Bank of England"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-[17px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                MPs warn banks against profiteering amid mortgage rate rises
              </h3>
            </Link>
          </div>

          {/* Story 2 */}
          <div className="flex-1">
            <Link href="#" className="group block">
              <div className="relative aspect-[4/3] mb-3 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/biz2/300/225"
                  alt="Fighter jet"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-[family-name:var(--font-playfair)] text-[17px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                Ultra Electronics pays £15m to settle bribery investigation
              </h3>
            </Link>
          </div>
        </div>

        {/* Right Side - 2x2 Grid */}
        <div className="w-[340px] flex-shrink-0 border-l border-[#e0e0e0] pl-6">
          <div className="grid grid-cols-2 gap-4">
            {/* Story 1 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/biz3/160/120"
                  alt="PwC"
                  fill
                  className="object-cover"
                />
              </div>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  PwC cuts weight-loss drugs from employee health benefits
                </h4>
              </Link>
            </div>

            {/* Story 2 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/biz4/160/120"
                  alt="Barclay brothers"
                  fill
                  className="object-cover"
                />
              </div>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Inside the Barclay brothers&apos; two-year battle to avoid bankruptcy
                </h4>
              </Link>
            </div>

            {/* Story 3 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/biz5/160/120"
                  alt="Google"
                  fill
                  className="object-cover"
                />
              </div>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Tech titans fuel bubble fears with $725bn budget for AI
                </h4>
              </Link>
            </div>

            {/* Story 4 */}
            <div>
              <div className="relative aspect-[4/3] mb-2 overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/biz6/160/120"
                  alt="Pearson"
                  fill
                  className="object-cover"
                />
              </div>
              <Link href="#" className="group">
                <h4 className="font-[family-name:var(--font-playfair)] text-[14px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                  Pearson hit by shareholder revolt over chief&apos;s 45% pay rise
                </h4>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row - Author Stories */}
      <div className="flex gap-5 mt-6 pt-5 border-t border-[#e0e0e0]">
        {/* Author Story 1 */}
        <div className="flex-1 flex gap-3 items-start">
          <div className="relative w-[50px] h-[50px] flex-shrink-0 rounded-full overflow-hidden">
            <Image
              src="https://picsum.photos/seed/author1/50/50"
              alt="Dominic O'Connell"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="text-[12px] font-semibold text-[#C8102E] block mb-1">Dominic O&apos;Connell</span>
            <Link href="#" className="group">
              <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                UK wealth tax no longer looks so distant
              </h4>
            </Link>
          </div>
        </div>

        {/* Author Story 2 */}
        <div className="flex-1 flex gap-3 items-start border-l border-[#e0e0e0] pl-5">
          <div className="relative w-[50px] h-[50px] flex-shrink-0 rounded-full overflow-hidden">
            <Image
              src="https://picsum.photos/seed/author2/50/50"
              alt="Sally Gwilliam"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="text-[12px] font-semibold text-[#C8102E] block mb-1">Sally Gwilliam</span>
            <Link href="#" className="group">
              <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                Should I be concerned by employee claims written by AI?
              </h4>
            </Link>
          </div>
        </div>

        {/* Spacer for alignment */}
        <div className="w-[340px] flex-shrink-0"></div>
      </div>
    </section>
  )
}
