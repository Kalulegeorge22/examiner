import Image from "next/image"

interface MainStory {
  image: string
  category: string
  headline: string
  excerpt: string
  author: string
  time: string
}

interface SideStory {
  category: string
  headline: string
  image: string
  time: string
}

interface TwoColumnSectionProps {
  mainStory: MainStory
  sideStories: SideStory[]
}

export default function TwoColumnSection({ mainStory, sideStories }: TwoColumnSectionProps) {
  return (
    <section className="py-4">
      <div className="grid grid-cols-1 lg:grid-cols-[60fr_40fr]">
        {/* Left Column - Main Story (60%) */}
        <article className="pr-0 lg:pr-6 pb-6 lg:pb-0 lg:border-r border-[#e0e0e0]">
          <div className="relative aspect-[3/2] w-full overflow-hidden">
            <Image
              src={mainStory.image}
              alt={mainStory.headline}
              fill
              className="object-cover"
              crossOrigin="anonymous"
            />
          </div>
          <span className="inline-block mt-2.5 font-sans text-[10px] font-bold uppercase tracking-[1.5px] text-[#C8102E]">
            {mainStory.category}
          </span>
          <h3 className="font-serif text-[22px] font-bold leading-[1.2] text-[#1a1a1a] mt-1 headline-link cursor-pointer transition-colors">
            {mainStory.headline}
          </h3>
          <p className="font-[var(--font-source-serif)] text-[14px] text-[#444] mt-2 leading-relaxed">
            {mainStory.excerpt}
          </p>
          <div className="mt-2 font-sans text-[11px]">
            <span className="font-semibold text-[#1a1a1a]">{mainStory.author}</span>
            <span className="text-[#767676]"> · {mainStory.time}</span>
          </div>
        </article>

        {/* Right Column - Story List (40%) */}
        <div className="pl-0 lg:pl-5 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#e0e0e0]">
          {sideStories.map((story, index) => (
            <article 
              key={index} 
              className={`py-2.5 ${index === 0 ? "pt-0" : ""} ${
                index < sideStories.length - 1 ? "border-b border-[#e0e0e0]" : ""
              }`}
            >
              <div className="flex justify-between gap-3">
                <div className="flex-1">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[1.5px] text-[#C8102E]">
                    {story.category}
                  </span>
                  <h4 className="font-serif text-[14px] font-semibold leading-[1.35] text-[#1a1a1a] mt-1 headline-link cursor-pointer transition-colors">
                    {story.headline}
                  </h4>
                  <div className="mt-1.5 font-sans text-[11px] text-[#767676]">
                    {story.time}
                  </div>
                </div>
                <div className="relative w-20 h-[60px] flex-shrink-0 overflow-hidden">
                  <Image
                    src={story.image}
                    alt={story.headline}
                    fill
                    className="object-cover"
                    crossOrigin="anonymous"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
