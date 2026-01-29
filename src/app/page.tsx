import { ConnectWallet } from "@/components/ConnectWallet";
import { GuestBook } from "@/components/GuestBook";
import { getMessages } from "@/lib/actions";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const messages = await getMessages();

  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-black to-black text-slate-50 overflow-x-hidden">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex mb-12">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-white/10 bg-black/50 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-white/5 lg:p-4 hover:bg-white/10 transition-colors cursor-default">
          <span className="mr-2">🌱</span> Celo Guest Book <span className="text-amber-400 ml-1">Beta</span>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-black via-black/80 lg:static lg:h-auto lg:w-auto lg:bg-none">
          <ConnectWallet />
        </div>
      </div>

      <div className="relative flex place-items-center mb-16">
        <div className="absolute w-[600px] h-[300px] bg-amber-400/20 rounded-full blur-[100px] -z-10 animate-pulse"></div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-center bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
          Celo <span className="text-amber-400">Legacy</span>
        </h1>
      </div>

      <div className="mb-32 grid text-center lg:mb-0 lg:grid-cols-1 lg:text-left w-full max-w-2xl justify-items-center">
        <GuestBook initialMessages={messages} />
      </div>
    </main>
  );
}
