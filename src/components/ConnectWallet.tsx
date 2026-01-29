'use client';

import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi';
import { useState, useEffect } from 'react';

const CELO_SEPOLIA_ID = 11142220;

export function ConnectWallet() {
    const { address, isConnected, chainId } = useAccount();
    const { connect, connectors } = useConnect();
    const { disconnect } = useDisconnect();
    const { switchChain } = useSwitchChain();

    // Hydration fix
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) {
        return (
            <button disabled className="bg-gray-400 text-black px-6 py-2 rounded-full font-bold opacity-50 cursor-not-allowed">
                Loading...
            </button>
        );
    }

    // Auto-Switch Logic
    useEffect(() => {
        if (isConnected && chainId !== CELO_SEPOLIA_ID && switchChain) {
            console.log("Auto-switching to Celo Sepolia...");
            switchChain({ chainId: CELO_SEPOLIA_ID });
        }
    }, [isConnected, chainId, switchChain]);

    // If connected but wrong chain (Fallback UI if auto-switch ignored/failed)
    if (isConnected && chainId !== CELO_SEPOLIA_ID) {
        return (
            <button
                onClick={() => switchChain({ chainId: CELO_SEPOLIA_ID })}
                className="bg-red-500 text-white px-6 py-2 rounded-full font-bold hover:bg-red-600 transition-all shadow-[0_0_20px_rgba(239,68,68,0.2)] animate-pulse"
            >
                Wrong Network (Switching...)
            </button>
        );
    }

    if (isConnected && address) {
        return (
            <div className="flex gap-4 items-center">
                <div className="flex flex-col text-right">
                    <span className="text-xs text-zinc-500 font-mono">Connected</span>
                    <span className="font-mono font-bold text-amber-400">{address.slice(0, 6)}...{address.slice(-4)}</span>
                </div>
                <button
                    onClick={() => disconnect()}
                    className="bg-red-500/10 text-red-500 hover:bg-red-500/20 px-4 py-2 rounded-full text-sm font-semibold transition-all border border-red-500/20"
                >
                    Disconnect
                </button>
            </div>
        );
    }

    // Connect State
    return (
        <div className="flex flex-col gap-2">
            {connectors.map((connector) => (
                <button
                    key={connector.uid}
                    onClick={async () => {
                        try {
                            // If window.ethereum is undefined, injected connector might throw or fail silently
                            await connect({ connector });
                        } catch (err: any) {
                            console.error("Connection Failed:", err);
                            // Show alert to user to inspect extensions
                            alert(`Connection Failed: ${err.message || 'Unknown error'}\n\nTip: Disable ad-blockers or conflicting wallet extensions if you see 'evmAsk' errors.`);
                        }
                    }}
                    className="bg-amber-400 text-black px-6 py-2 rounded-full font-bold hover:bg-amber-300 transition-all shadow-sm hover:translate-y-[-1px] active:translate-y-[0px]"
                >
                    Connect {connector.name}
                </button>
            ))}
            {connectors.length === 0 && <p className="text-red-400 text-xs">No wallets found</p>}
        </div>
    );
}
