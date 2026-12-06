export function HeroHeading() {
  return (
    <header className="flex flex-col items-center gap-3 px-4 text-center animate-in fade-in slide-in-from-top-4 duration-1000">
      <div className="flex items-center gap-4 text-xs tracking-[0.5em] text-silver">
        <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-silver md:w-16" />
        <span>OUR TEAM</span>
        <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-silver md:w-16" />
      </div>
      <h1 className="font-serif text-4xl font-bold uppercase tracking-wide text-balance sm:text-5xl md:text-7xl">
        <span className="metallic-text">Meet Our </span>
        <span className="text-primary [text-shadow:0_0_32px_color-mix(in_oklab,var(--primary)_60%,transparent)]">
          Leaders
        </span>
      </h1>
      <p className="text-xs tracking-[0.4em] text-silver sm:text-sm">THE PEOPLE BEHIND THE VISION</p>
    </header>
  )
}
