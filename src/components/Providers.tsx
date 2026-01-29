'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { WagmiProvider, createConfig, http } from 'wagmi';
import { injected, metaMask } from 'wagmi/connectors';
import { type Chain } from 'wagmi/chains';

const celoSepolia = {
    id: 11142220,
    name: 'Celo Sepolia',
    nativeCurrency: { name: 'Celo', symbol: 'CELO', decimals: 18 },
    rpcUrls: {
        default: { http: ['https://rpc.ankr.com/celo_sepolia'] },
    },
    blockExplorers: {
        default: { name: 'CeloScan', url: 'https://alfajores.celoscan.io' }, // Using Alfajores explorer as proxy or generic
    },
    testnet: true,
} as const satisfies Chain;

export const config = createConfig({
    chains: [celoSepolia],
    connectors: [
        injected(),
        metaMask(),
    ],
    transports: {
        [celoSepolia.id]: http(),
    },
});

export function Providers(props: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>
                {props.children}
            </QueryClientProvider>
        </WagmiProvider>
    );
}
