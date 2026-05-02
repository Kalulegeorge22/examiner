"use client"

import Image from "next/image"
import Link from "next/link"

const mostReadStories = [
  {
    headline: "Opposition Leader Calls for National Dialogue on Electoral Reform",
    image: "https://picsum.photos/seed/most1/100/70"
  },
  {
    headline: "Mobile Money Transactions Surpass Bank Transfers for First Time",
    image: "https://picsum.photos/seed/most2/100/70"
  },
  {
    headline: "Local Football Club Signs International Players in Major Transfer Deal",
    image: "https://picsum.photos/seed/most3/100/70"
  },
  {
    headline: "Government Launches Nationwide Vaccination Campaign",
    image: "https://picsum.photos/seed/most4/100/70"
  },
  {
    headline: "Tech Hub Announces Partnership with Global Innovation Leaders",
    image: "https://picsum.photos/seed/most5/100/70"
  },
  {
    headline: "Annual Music Festival Attracts Artists from Across the Continent",
    image: "https://picsum.photos/seed/most6/100/70"
  },
  {
    headline: "New Education Policy Aims to Transform Primary Schools",
    image: "https://picsum.photos/seed/most7/100/70"
  },
  {
    headline: "Climate Change Report Warns of Severe Impact on Agriculture",
    image: "https://picsum.photos/seed/most8/100/70"
  },
  {
    headline: "Central Bank Announces New Interest Rate Decision",
    image: "https://picsum.photos/seed/most9/100/70"
  },
  {
    headline: "Infrastructure Project Set to Transform Regional Connectivity",
    image: "https://picsum.photos/seed/most10/100/70"
  }
]

export default function MostReadSection() {
  const leftColumn = mostReadStories.slice(0, 5)
  const rightColumn = mostReadStories.slice(5, 10)

  return (
    <section className="border-t border-[#e0e0e0] pt-6">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#1a6b4a]">Most Read</h2>
        <span className="w-5 h-5 rounded-full border border-[#1a6b4a] flex items-center justify-center">
          <svg className="w-3 h-3 text-[#1a6b4a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      {/* Two Column Grid */}
      <div className="flex gap-6">
        {/* Left Column */}
        <div className="flex-1 border-r border-[#e0e0e0] pr-6">
          {leftColumn.map((story, index) => (
            <div 
              key={index} 
              className={`flex gap-3 items-start py-4 ${
                index < leftColumn.length - 1 ? "border-b border-[#e0e0e0]" : ""
              } ${index === 0 ? "pt-0" : ""}`}
            >
              <span className="font-[family-name:var(--font-playfair)] text-[32px] font-bold text-[#e0e0e0] leading-none w-8 flex-shrink-0">
                {index + 1}
              </span>
              <div className="flex-1">
                <Link href="#" className="group">
                  <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                    {story.headline}
                  </h4>
                </Link>
              </div>
              <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.headline}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="flex-1">
          {rightColumn.map((story, index) => (
            <div 
              key={index} 
              className={`flex gap-3 items-start py-4 ${
                index < rightColumn.length - 1 ? "border-b border-[#e0e0e0]" : ""
              } ${index === 0 ? "pt-0" : ""}`}
            >
              <span className="font-[family-name:var(--font-playfair)] text-[32px] font-bold text-[#e0e0e0] leading-none w-8 flex-shrink-0">
                {index + 6}
              </span>
              <div className="flex-1">
                <Link href="#" className="group">
                  <h4 className="font-[family-name:var(--font-playfair)] text-[15px] leading-tight font-bold text-[#1a1a1a] group-hover:text-[#C8102E] transition-colors">
                    {story.headline}
                  </h4>
                </Link>
              </div>
              <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.headline}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
