'use client'

interface DownloadItineraryButtonProps {
    pdfUrl?: string | null
    filename?: string
    className?: string
}

export default function DownloadItineraryButton({
    pdfUrl,
    filename = 'itinerary.pdf',
    className = '',
}: DownloadItineraryButtonProps) {
    if (!pdfUrl) return null

    return (
        <a
            href={pdfUrl}
            download={filename}
            target='_blank'
            rel='noopener noreferrer'
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gold/50 bg-ivory hover:bg-gold/10 text-xs font-semibold uppercase tracking-wider text-gold-deep hover:text-ink transition-colors ${className}`}
        >
            <svg
                className='w-4 h-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
                strokeWidth={2}
            >
                <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a2 2 0 002 2h14a2 2 0 002-2v-3'
                />
            </svg>
            <span>Download PDF</span>
        </a>
    )
}