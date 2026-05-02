import Image from "next/image"

export default function HeroGrid() {
  return (
    <section className="max-w-[1200px] mx-auto px-5 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_280px] gap-0">
        {/* Left Column - Text-Only Stacked Stories */}
        <div className="pr-0 lg:pr-5 lg:border-r border-[#e0e0e0] pb-6 lg:pb-0 order-2 lg:order-1">
          {/* Story 1 - Large headline */}
          <article className="pb-4">
            <h2 className="font-serif text-[28px] font-bold leading-[1.1] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
              My Week: King Charles III*
            </h2>
            <p className="font-sans text-[13px] text-[#555] mt-1 italic">
              *according to Hugo Rifkind
            </p>
            <span className="inline-block mt-2 font-sans text-[11px] font-bold text-[#1a1a1a]">
              Royal family
            </span>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 2 */}
          <article className="py-4">
            <h3 className="font-serif text-[18px] font-bold leading-[1.2] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
              Anger as prime minister&apos;s niece selected for safe Labour seat
            </h3>
            <p className="font-[var(--font-source-serif)] text-[13px] text-[#555] mt-2 leading-relaxed">
              Ellie Sandover, the daughter of Sir Keir Starmer&apos;s sister, is a council candidate in Bensham Manor, Croydon
            </p>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 3 */}
          <article className="py-4">
            <h3 className="font-serif text-[18px] font-bold leading-[1.2] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
              &apos;Ditching Starmer now would be disastrous for Labour and Britain&apos;
            </h3>
            <p className="font-[var(--font-source-serif)] text-[13px] text-[#555] mt-2 leading-relaxed">
              Steve Reed, the housing secretary, accepts that the local elections will be bad but believes infighting will make the party irrelevant to the electorate
            </p>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 4 - Interview */}
          <article className="py-4">
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.5px] text-[#0066CC]">
              Interview
            </span>
            <h3 className="font-serif text-[18px] font-bold leading-[1.2] text-[#1a1a1a] mt-1 headline-link cursor-pointer transition-colors">
              Rowley: Jews are at centre of &apos;ghastly Venn diagram of hate&apos;
            </h3>
            <p className="font-[var(--font-source-serif)] text-[13px] text-[#555] mt-2 leading-relaxed">
              The Metropolitan Police commissioner has spent years warning of a growing tide of antisemitism, feeding on ideas becoming more embedded in society
            </p>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 5 - Comment */}
          <article className="py-4">
            <div className="flex items-center gap-1.5">
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.5px] text-[#C8102E]">
                Comment
              </span>
              <span className="text-[#999]">|</span>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3px] text-[#555]">
                Kishwer Falkner
              </span>
            </div>
            <h3 className="font-serif text-[18px] font-bold leading-[1.2] text-[#1a1a1a] mt-1 headline-link cursor-pointer transition-colors">
              Silence on antisemitism shames us as British Muslims
            </h3>
            <p className="font-[var(--font-source-serif)] text-[13px] text-[#555] mt-2 leading-relaxed">
              Britain&apos;s social contract depends on minorities defending each other&apos;s rights, not retreating into sectarian grievance
            </p>
          </article>
        </div>

        {/* Middle Column - Main Story + Two Sub-stories */}
        <div className="px-0 lg:px-5 lg:border-r border-[#e0e0e0] pb-6 lg:pb-0 order-1 lg:order-2">
          {/* Main Story */}
          <article>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="https://picsum.photos/seed/main1/800/600"
                alt="Lead story image"
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
            <h2 className="font-serif text-[26px] font-bold leading-[1.15] text-[#1a1a1a] mt-3 headline-link cursor-pointer transition-colors">
              Golders Green residents turn to self-defence after knife attack
            </h2>
            <p className="font-[var(--font-source-serif)] text-[15px] text-[#333] mt-2 leading-relaxed">
              Martial arts classes offered to the Jewish community after stabbing of two men near a synagogue — and some ask, &apos;where are the police?&apos;
            </p>
          </article>

          {/* Two Sub-stories Side by Side */}
          <div className="grid grid-cols-2 gap-4 mt-5">
            <article>
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sub1/400/300"
                  alt="Sub story image"
                  fill
                  className="object-cover"
                  crossOrigin="anonymous"
                />
              </div>
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] mt-2 headline-link cursor-pointer transition-colors">
                Why British authorities fear attacks on Jews may be linked to Iran
              </h3>
            </article>

            <article>
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="https://picsum.photos/seed/sub2/400/300"
                  alt="Sub story image"
                  fill
                  className="object-cover"
                  crossOrigin="anonymous"
                />
              </div>
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] mt-2 headline-link cursor-pointer transition-colors">
                The Islamic sect raided by police whose leader says he &apos;can make the moon vanish&apos;
              </h3>
            </article>
          </div>
        </div>

        {/* Right Column - Stories with Thumbnails on Right */}
        <div className="pl-0 lg:pl-5 order-3">
          {/* Story 1 */}
          <article className="flex gap-3 pb-4">
            <div className="flex-1">
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
                End of an era: how 85 hereditary peers left the House of Lords for good
              </h3>
            </div>
            <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/right1/200/140"
                alt="Thumbnail"
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 2 */}
          <article className="flex gap-3 py-4">
            <div className="flex-1">
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
                The Times tests Squelch — &apos;Vinted for fine wine&apos;
              </h3>
              <span className="inline-block mt-2 font-sans text-[11px] font-bold text-[#1a1a1a]">
                Food &amp; Drink
              </span>
            </div>
            <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/right2/200/140"
                alt="Thumbnail"
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 3 */}
          <article className="flex gap-3 py-4">
            <div className="flex-1">
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
                English vineyards enjoy spike in foreign visitors
              </h3>
              <span className="inline-block mt-2 font-sans text-[11px] font-bold text-[#1a1a1a]">
                Food &amp; Drink
              </span>
            </div>
            <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/right3/200/140"
                alt="Thumbnail"
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 4 */}
          <article className="flex gap-3 py-4">
            <div className="flex-1">
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
                Can we eliminate deaths from cancer?
              </h3>
            </div>
            <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/right4/200/140"
                alt="Thumbnail"
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 5 */}
          <article className="flex gap-3 py-4">
            <div className="flex-1">
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
                Graham Linehan&apos;s conviction for damaging trans activist&apos;s phone overturned
              </h3>
            </div>
            <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/right5/200/140"
                alt="Thumbnail"
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
          </article>

          <div className="border-t border-[#e0e0e0]"></div>

          {/* Story 6 */}
          <article className="flex gap-3 py-4">
            <div className="flex-1">
              <h3 className="font-serif text-[15px] font-bold leading-[1.25] text-[#1a1a1a] headline-link cursor-pointer transition-colors">
                Twins found to have different fathers, in UK&apos;s first recorded case
              </h3>
              <span className="inline-block mt-2 font-sans text-[11px] font-bold text-[#1a1a1a]">
                Parenting
              </span>
            </div>
            <div className="relative w-[100px] h-[70px] flex-shrink-0 overflow-hidden">
              <Image
                src="https://picsum.photos/seed/right6/200/140"
                alt="Thumbnail"
                fill
                className="object-cover"
                crossOrigin="anonymous"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
