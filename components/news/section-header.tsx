interface SectionHeaderProps {
  title: string
}

export default function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="border-t-2 border-[#1a1a1a] border-b border-b-[#e0e0e0] py-1.5 mt-5 flex justify-between items-center">
      <span className="font-sans text-[11px] font-bold uppercase tracking-[2px] text-[#1a1a1a]">
        {title}
      </span>
      <a href="#" className="font-sans text-[11px] font-semibold text-[#C8102E] hover:underline">
        {"More ›"}
      </a>
    </div>
  )
}
