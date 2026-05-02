"use client"

import { Search } from "lucide-react"

const navItems = [
  "HOME",
  "NEWS",
  "POLITICS",
  "WORLD",
  "BUSINESS",
  "OPINION",
  "SPORTS",
  "TECHNOLOGY",
  "CULTURE"
]

export default function StickyNav() {
  return (
    <nav className="bg-[#1a1a1a] sticky top-0 z-[999] border-b-[3px] border-[#1a1a1a]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center overflow-x-auto nav-scroll">
            {navItems.map((item, index) => (
              <a
                key={item}
                href="#"
                className={`font-sans text-[13px] font-semibold uppercase text-white py-2.5 px-3.5 hover:text-[#C8102E] transition-colors whitespace-nowrap ${
                  index < navItems.length - 1 ? "border-r border-[#333]" : ""
                }`}
              >
                {item}
              </a>
            ))}
          </div>
          <button className="text-white hover:text-[#C8102E] transition-colors p-2.5">
            <Search size={18} />
          </button>
        </div>
      </div>
    </nav>
  )
}
