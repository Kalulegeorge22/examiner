import TopBar from "@/components/news/top-bar"
import Masthead from "@/components/news/masthead"
import StickyNav from "@/components/news/sticky-nav"
import HeroGrid from "@/components/news/hero-grid"
import HeroGridAlt from "@/components/news/hero-grid-alt"
import FourStoryStrip from "@/components/news/four-story-strip"
import OpinionSection from "@/components/news/opinion-section"
import SportSection from "@/components/news/sport-section"
import WorldSection from "@/components/news/world-section"
import BusinessSection from "@/components/news/business-section"
import MoneySection from "@/components/news/money-section"
import LatestNewsRow from "@/components/news/latest-news-row"
import NewsletterBlock from "@/components/news/newsletter-block"
import MostReadSection from "@/components/news/most-read-section"
import Footer from "@/components/news/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <TopBar />
      <Masthead />
      <StickyNav />
      
      {/* Hero Grid - Most important section */}
      <HeroGrid />
      
      {/* Second Hero Grid */}
      <HeroGridAlt />
      
      {/* 4-Story Strip */}
      <FourStoryStrip />
      
      {/* Opinion Section */}
      <div className="max-w-[1200px] mx-auto px-5 mb-10">
        <OpinionSection />
      </div>
      
      {/* Sport Section */}
      <div className="max-w-[1200px] mx-auto px-5 mb-10">
        <SportSection />
      </div>
      
      {/* World Section */}
      <div className="max-w-[1200px] mx-auto px-5 mb-10">
        <WorldSection />
      </div>
      
      {/* Business Section */}
      <div className="max-w-[1200px] mx-auto px-5 mb-10">
        <BusinessSection />
      </div>
      
      {/* Money Section */}
      <div className="max-w-[1200px] mx-auto px-5 mb-10">
        <MoneySection />
      </div>
      
      {/* Latest News Row */}
      <div className="max-w-[1200px] mx-auto px-5 mb-10">
        <LatestNewsRow />
      </div>
      
      {/* Newsletter Block */}
      <NewsletterBlock />
      
      {/* Most Read Section */}
      <div className="max-w-[1200px] mx-auto px-5 mb-10">
        <MostReadSection />
      </div>
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
