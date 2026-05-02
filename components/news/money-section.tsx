"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function MoneySection() {
  return (
    <section className="py-8 border-t border-[#e0e0e0]">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="text-[#6B0F2B] text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)' }}>
          Money
        </h2>
        <Link 
          href="/money" 
          className="w-5 h-5 rounded-full border border-[#6B0F2B] flex items-center justify-center hover:bg-[#6B0F2B] hover:text-white transition-colors"
        >
          <ChevronRight className="w-3 h-3 text-[#6B0F2B] hover:text-white" />
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_400px] gap-6">
        
        {/* Left Column - Text Story */}
        <div className="pr-4">
          <h3 
            className="text-2xl font-bold text-[#1a1a1a] leading-tight mb-3 headline-link cursor-pointer"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            With credit cards, are banks ripping you off?
          </h3>
          <p className="text-sm text-[#555] leading-relaxed" style={{ fontFamily: 'var(--font-source-serif)' }}>
            While the base rate has fallen, the interest charged on borrowing has rocketed
          </p>
        </div>

        {/* Center Column - Main Image + Author Stories */}
        <div className="border-l border-r border-[#e0e0e0] px-6">
          {/* Main Illustration */}
          <div className="relative aspect-[16/10] mb-6">
            <Image
              src="https://picsum.photos/seed/money-main/800/500"
              alt="Money illustration"
              fill
              className="object-cover"
            />
          </div>

          {/* Author Stories Row */}
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#e0e0e0]">
            {/* Author 1 */}
            <div className="flex items-start gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="https://picsum.photos/seed/money-author1/200/200"
                  alt="Emma Duncan"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[#6B0F2B] text-xs font-semibold">Emma Duncan</span>
                <h4 
                  className="text-sm font-bold text-[#1a1a1a] leading-tight mt-1 headline-link cursor-pointer"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  New pensions bill is rare piece of policy gold
                </h4>
              </div>
            </div>

            {/* Author 2 */}
            <div className="flex items-start gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="https://picsum.photos/seed/money-author2/200/200"
                  alt="Marianna Hunt"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[#6B0F2B] text-xs font-semibold">Marianna Hunt</span>
                <h4 
                  className="text-sm font-bold text-[#1a1a1a] leading-tight mt-1 headline-link cursor-pointer"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  Don&apos;t let your children inherit this costly savings habit
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - 2x2 Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Story 1 - Image with headline */}
          <div>
            <div className="relative aspect-[4/3] mb-2">
              <Image
                src="https://picsum.photos/seed/money1/300/225"
                alt="Property"
                fill
                className="object-cover"
              />
            </div>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              What the Renters&apos; Rights Act means for tenants and landlords
            </h4>
            <span className="text-xs text-[#767676] mt-1 block">Property & Home</span>
          </div>

          {/* Story 2 - Columnist style */}
          <div>
            <div className="w-16 h-16 rounded-full overflow-hidden mb-2 mx-auto">
              <Image
                src="https://picsum.photos/seed/money-columnist/200/200"
                alt="Columnist"
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[#6B0F2B] text-[10px] font-semibold tracking-wide block text-center mb-1">
              MONEY PSYCHOTHERAPIST
            </span>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer text-center"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              What&apos;s your money mindset? Find the habit that is holding you back
            </h4>
          </div>

          {/* Story 3 - Image with headline */}
          <div>
            <div className="relative aspect-[4/3] mb-2">
              <Image
                src="https://picsum.photos/seed/money2/300/225"
                alt="Pension"
                fill
                className="object-cover"
              />
            </div>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              How to solve the public sector pension problem
            </h4>
          </div>

          {/* Story 4 - Feature Box (pink background) */}
          <div className="bg-[#f8e8e8] p-4">
            <div className="relative aspect-[4/3] mb-2">
              <Image
                src="https://picsum.photos/seed/money3/300/225"
                alt="Investing guide"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-[10px] font-semibold text-[#767676] tracking-wide block mb-1">
              THURSDAY JUNE 25
            </span>
            <h4 
              className="text-sm font-bold text-[#1a1a1a] leading-tight headline-link cursor-pointer"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              The Beginner&apos;s Guide to Investing with Times Money
            </h4>
          </div>
        </div>
      </div>
    </section>
  )
}
