import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const HOMEPAGE_MARKDOWN = `# Viora Lanka — The Way Through the Island

Bespoke luxury travel experiences, curated tours, and private itineraries across Sri Lanka.

## Explore
- [Tours](https://vioralanka.com/tours)
- [Itineraries](https://vioralanka.com/itineraries)
- [Destinations](https://vioralanka.com/destinations)
- [About](https://vioralanka.com/about)
- [Contact](https://vioralanka.com/contact)

## Agent Resources
- [llms.txt](https://vioralanka.com/llms.txt)
- [MCP Server Card](https://vioralanka.com/.well-known/mcp/server-card.json)
`;

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname === '/') {
        const accept = request.headers.get('accept') ?? '';

        if (accept.includes('text/markdown')) {
            return new NextResponse(HOMEPAGE_MARKDOWN, {
                status: 200,
                headers: {
                    'Content-Type': 'text/markdown; charset=utf-8',
                    Vary: 'Accept',
                    Link: '</llms.txt>; rel="alternate"; type="text/plain"',
                },
            });
        }

        const response = NextResponse.next();
        response.headers.set(
            'Link',
            '</llms.txt>; rel="alternate"; type="text/plain", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"'
        );
        return response;
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/'],
};