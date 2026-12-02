const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Your Vision',
    description:
      'Tell our Sri Lanka specialists when you wish to travel, your pace, and what draws you to the island.',
  },
  {
    number: '02',
    title: 'Private Blueprint',
    description:
      'Receive a bespoke route pairing handpicked boutique stays, scenic transfers, and private encounters.',
  },
  {
    number: '03',
    title: 'Refined Together',
    description:
      'Every detail—from tea estate suites to dawn safari timings—is tailored until the itinerary feels effortless.',
  },
  {
    number: '04',
    title: 'Arrive & Unwind',
    description:
      'Step off the plane into the care of your dedicated chauffeur-guide and round-the-clock local concierge.',
  },
]

export default function HomeProcessStrip() {
  return (
    <section className='bg-[#FFFFFF] py-20 lg:py-28'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-2xl mb-14 lg:mb-16 space-y-3'>
          <p className='text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A24A]'>
            Bespoke Journey Planning
          </p>
          <h2 className='font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A102B] leading-[1.15] tracking-tight'>
            How Your Journey <em className='italic font-normal'>Takes Shape</em>
          </h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12'>
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className='space-y-4'>
              <span className='block font-serif text-4xl sm:text-5xl font-light text-[#1A102B]/20 leading-none tracking-tight'>
                {step.number}
              </span>
              <h3 className='font-serif text-xl sm:text-2xl font-normal text-[#1A102B]'>
                {step.title}
              </h3>
              <p className='text-sm sm:text-[15px] text-[#1A102B]/70 font-light leading-relaxed line-clamp-3'>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

