'use client';

import { useState, useTransition } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract, useSwitchChain } from 'wagmi';
import GuestBookABI from '@/abis/GuestBook.json';
import { saveMessage } from '@/lib/actions';

const CONTRACT_ADDRESS = '0xdDE92b89b54395F8C842EC1735989e52B69b2292';

type Message = {
    id: string;
    address: string;
    message: string;
    txHash: string;
    createdAt: Date;
}

const CELO_SEPOLIA_ID = 11142220;

export function GuestBook({ initialMessages }: { initialMessages: Message[] }) {
    const { address, isConnected, chainId } = useAccount();
    const { switchChain } = useSwitchChain();
    const [message, setMessage] = useState('');
    const [isSignPending, startTransition] = useTransition();

    // Write Hook
    const { data: hash, writeContract, isPending: isWalletPending, error: writeError } = useWriteContract();

    // Wait for TX
    const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
        hash,
    });

    // Read Count (Example of read)
    const { data: totalMessages } = useReadContract({
        address: CONTRACT_ADDRESS,
        abi: GuestBookABI.abi,
        functionName: 'getTotalMessages',
        chainId: CELO_SEPOLIA_ID, // Force read from correct chain
    });

    async function handleSign() {
        if (!message) return;

        // Double check network before writing
        if (chainId !== CELO_SEPOLIA_ID) {
            if (switchChain) {
                switchChain({ chainId: CELO_SEPOLIA_ID });
            } else {
                alert("Please switch your wallet to Celo Sepolia manually.");
            }
            return;
        }

        try {
            writeContract({
                address: CONTRACT_ADDRESS,
                abi: GuestBookABI.abi,
                functionName: 'writeMessage',
                args: [message],
                chainId: CELO_SEPOLIA_ID, // Explicitly request this chain
            });
        } catch (e) {
            console.error("Error signing:", e);
        }
    }

    // Trigger sync to DB when confirmed
    // Note: ideally use a cleaner useEffect or event listener logic
    if (isConfirmed && hash && address && message && !isSignPending) {
        startTransition(async () => {
            await saveMessage(address, message, hash);
            setMessage(''); // Clear message after save
        });
    }

    const isWrongNetwork = isConnected && chainId !== CELO_SEPOLIA_ID;

    return (
        <div className="flex flex-col gap-8 w-full max-w-2xl mx-auto">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-yellow-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-black/60 backdrop-blur-xl p-8 rounded-xl border border-white/10 shadow-2xl">
                    <h3 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        ✍️ Dejar huella
                    </h3>

                    {!isConnected ? (
                        <div className="text-center py-10 border-2 border-dashed border-white/10 rounded-xl bg-white/5">
                            <p className="text-slate-400 mb-2">Conecta tu wallet para firmar</p>
                            <span className="text-xs text-slate-600 block">Red: Celo Sepolia</span>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Escribe tu mensaje para la eternidad..."
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-white placeholder-gray-600 focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/50 focus:outline-none transition-all resize-none font-mono text-sm"
                                rows={4}
                                disabled={isWrongNetwork}
                            />
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-500 font-mono">
                                    {message.length}/140 chars
                                </span>

                                {isWrongNetwork ? (
                                    <button
                                        onClick={() => switchChain && switchChain({ chainId: CELO_SEPOLIA_ID })}
                                        className="bg-red-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-red-600 transition-all shadow-lg animate-pulse"
                                    >
                                        Cambiar a Celo Sepolia
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleSign}
                                        disabled={isWalletPending || isConfirming || isSignPending || !message}
                                        className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold px-8 py-3 rounded-lg hover:from-amber-300 hover:to-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-amber-400/20 transform hover:-translate-y-0.5"
                                    >
                                        {isWalletPending ? 'Confirming Wallet...' : isConfirming ? 'Mining Block...' : isSignPending ? 'Syncing...' : 'Sign GuestBook'}
                                    </button>
                                )}
                            </div>

                            {isWrongNetwork && (
                                <p className="text-red-400 text-xs text-center mt-2">⚠️ Estás conectado a una red incorrecta. Cambia a Celo Sepolia.</p>
                            )}

                            {hash && (
                                <div className="mt-2 p-3 bg-amber-400/10 border border-amber-400/20 rounded-lg flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></div>
                                    <span className="text-xs text-amber-200 font-mono truncate">TX: {hash}</span>
                                </div>
                            )}
                            {isConfirmed && !isSignPending && <p className="text-green-400 text-sm font-bold text-center mt-2">✨ Mensaje inmortalizado!</p>}
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all">
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Total Firmas</h4>
                    <p className="text-4xl font-mono text-white font-bold">{totalMessages?.toString() || '0'}</p>
                </div>
                <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all">
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">Fee Promedio</h4>
                    <p className="text-4xl font-mono text-amber-400 font-bold">~0.001 CELO</p>
                </div>
            </div>

            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <h3 className="text-xl font-bold text-white">Últimos Mensajes</h3>
                    <div className="h-px bg-white/10 flex-grow"></div>
                </div>

                <div className="grid gap-4">
                    {initialMessages.map((msg, idx) => (
                        <div key={msg.id}
                            className="group relative bg-black/40 backdrop-blur-sm p-6 rounded-xl border border-white/5 hover:border-amber-400/30 transition-all hover:bg-white/5">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-black border border-white/10 flex items-center justify-center text-xs font-mono text-amber-400">
                                        {idx + 1}
                                    </div>
                                    <span className="font-mono text-sm text-amber-400/90 group-hover:text-amber-300 transition-colors">
                                        {msg.address.slice(0, 6)}...{msg.address.slice(-4)}
                                    </span>
                                </div>
                                <span className="text-xs text-slate-600 font-mono">
                                    {new Date(msg.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="text-lg text-slate-300 font-light leading-relaxed pl-11">“{msg.message}”</p>
                            <a href={`https://alfajores.celoscan.io/tx/${msg.txHash}`} target="_blank"
                                className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] bg-white/10 px-2 py-1 rounded text-white/50 hover:bg-white/20 hover:text-white">
                                View Hash
                            </a>
                        </div>
                    ))}
                    {initialMessages.length === 0 && (
                        <div className="text-center py-10 text-slate-500 italic bg-white/5 rounded-xl border border-white/5 border-dashed">
                            Se el primero en firmar el libro de oro.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
