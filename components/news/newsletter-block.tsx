"use client"

import { useState } from "react"

export default function NewsletterBlock() {
  const [email, setEmail] = useState("")

  return (
    <section className="bg-[#1a1a1a] py-8 px-5 md:px-10 my-5">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="flex-1 text-center md:text-left">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[2px] text-[#C8102E] mb-2 block">
              Free Newsletter
            </span>
            <h3 className="font-serif text-[20px] font-semibold text-white leading-tight">
              Stay informed. Get the latest from The Black Examiner delivered to your inbox.
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-0 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 md:w-64 px-3.5 py-2.5 border border-[#444] bg-[#111] text-white font-sans text-[13px] placeholder:text-[#666] focus:outline-none focus:border-[#C8102E]"
            />
            <button className="bg-[#C8102E] text-white font-sans text-[12px] font-bold uppercase px-5 py-2.5 hover:bg-[#a00d24] transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
