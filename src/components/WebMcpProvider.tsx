'use client';

import { useEffect } from 'react';

interface ModelContextTool {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

declare global {
    interface Navigator {
        modelContext?: {
            registerTool: (tool: ModelContextTool) => void;
        };
    }
}

export default function WebMcpProvider() {
    useEffect(() => {
        if (typeof navigator === 'undefined' || !navigator.modelContext?.registerTool) {
            return;
        }

        navigator.modelContext.registerTool({
            name: 'search_viora_tours',
            description:
                'Browse or filter Viora Lanka luxury tours and itineraries in Sri Lanka.',
            inputSchema: {
                type: 'object',
                properties: {
                    query: {
                        type: 'string',
                        description: 'Destination, theme, or tour name (e.g., "Galle", "island circle").',
                    },
                },
                required: ['query'],
            },
            execute: async ({ query }) => {
                const res = await fetch(
                    `https://cms.vioralanka.com/wp-json/wp/v2/posts?search=${encodeURIComponent(
                        String(query ?? '')
                    )}`
                );
                const data = await res.json();
                return {
                    results: Array.isArray(data)
                        ? data.map((item) => ({
                            title: item.title?.rendered,
                            slug: item.slug,
                            link: `https://vioralanka.com/tours/${item.slug}`,
                        }))
                        : [],
                };
            },
        });
    }, []);

    return null;
}