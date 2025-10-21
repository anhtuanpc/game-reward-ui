import { GameRewardUI } from "@/components/GameRewardUI";
import { WalletButton } from "@/components/WalletButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="container mx-auto">
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            🎮 Game Reward Platform
          </h1>
          <p className="text-white/80 mb-8">
            Connect your Phantom wallet and start earning rewards!
          </p>
          <WalletButton />
        </header>

        <main className="flex justify-center">
          <GameRewardUI />
        </main>

        <footer className="text-center mt-12 text-white/60">
          <p>Built with Next.js and Solana • Phantom Wallet Integration</p>
        </footer>
      </div>
    </div>
  );
}
