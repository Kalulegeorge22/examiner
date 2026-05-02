import Image from "next/image"

interface FourStoryStripProps {
  variant?: "default" | "business"
}

const defaultStories = [
  {
    image: "https://picsum.photos/seed/strip1/400/267",
    category: "TECHNOLOGY",
    headline: "Tech Startups Raise Record Funding in Kampala",
    time: "2 hours ago"
  },
  {
    image: "https://picsum.photos/seed/strip2/400/267",
    category: "CULTURE",
    headline: "Traditional Dance Festival Draws International Crowds",
    time: "3 hours ago"
  },
  {
    image: "https://picsum.photos/seed/strip3/400/267",
    category: "SCIENCE",
    headline: "Local Researchers Make Breakthrough in Malaria Treatment",
    time: "4 hours ago"
  },
  {
    image: "https://picsum.photos/seed/strip4/400/267",
    category: "LIFESTYLE",
    headline: "New Culinary Scene Emerges in Capital City",
    time: "5 hours ago"
  }
]

const businessStories = [
  {
    image: "https://picsum.photos/seed/biz1/400/225",
    category: "MARKETS",
    headline: "Stock Exchange Hits All-Time High on Energy Sector Gains",
    time: "1 hour ago"
  },
  {
    image: "https://picsum.photos/seed/biz2/400/225",
    category: "BANKING",
    headline: "Central Bank Holds Interest Rates Steady Despite Inflation",
    time: "2 hours ago"
  },
  {
    image: "https://picsum.photos/seed/biz3/400/225",
    category: "TRADE",
    headline: "Export Volumes Surge as Regional Markets Open",
    time: "3 hours ago"
  },
  {
    image: "https://picsum.photos/seed/biz4/400/225",
    category: "REAL ESTATE",
    headline: "Commercial Property Boom Transforms City Skyline",
    time: "4 hours ago"
  }
]

export default function FourStoryStrip({ variant = "default" }: FourStoryStripProps) {
  const stories = variant === "business" ? businessStories : defaultStories
  const aspectRatio = variant === "business" ? "aspect-video" : "aspect-[3/2]"

  return (
    <section className={`max-w-[1200px] mx-auto px-5 ${variant === "default" ? "border-t border-b border-[#e0e0e0]" : ""} py-4`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stories.map((story, index) => (
          <article 
            key={index} 
            className={`px-0 lg:px-4 py-4 lg:py-0 ${
              index === 0 ? "lg:pl-0" : ""
            } ${
              index === stories.length - 1 ? "lg:pr-0" : ""
            } ${
              index < stories.length - 1 ? "lg:border-r border-[#e0e0e0]" : ""
            } ${
              index > 0 ? "border-t lg:border-t-0 border-[#e0e0e0]" : ""
            }`}
          >
            <div className={`relative ${aspectRatio} w-full overflow-hidden mb-2`}>
              <Image
                src={story.image}
                alt={story.headline}
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[1.5px] text-[#C8102E]">
              {story.category}
            </span>
            <h3 className="font-serif text-[15px] font-semibold leading-[1.3] text-[#1a1a1a] mt-1 headline-link cursor-pointer transition-colors">
              {story.headline}
            </h3>
            <div className="mt-1.5 font-sans text-[11px] text-[#767676]">
              {story.time}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
