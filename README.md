# Game Reward Platform

A Next.js-based game reward system with Phantom wallet integration for Solana blockchain. Users can connect their wallet, perform daily check-ins to earn points, and claim rewards.

## Features

- 🔗 **Phantom Wallet Integration**: Secure wallet connection using Solana wallet adapters
- ⭐ **Daily Check-ins**: Earn 1 point per daily check-in
- 🎁 **Reward System**: Claim rewards when you reach 10 points
- 💾 **State Management**: Points and check-in data persisted locally
- 📱 **Responsive UI**: Modern, gradient design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Solana Web3.js
- **Wallet**: Phantom Wallet Adapter
- **State**: React hooks with localStorage

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Phantom wallet browser extension
- Basic understanding of Solana blockchain

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd game_reward_ui
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## How to Use

1. **Connect Wallet**: Click "Select Wallet" and choose Phantom
2. **Daily Check-in**: Click the check-in button to earn 1 point (once per day)
3. **Claim Rewards**: When you reach 10 points, claim your reward
4. **Track Progress**: View your current points and wallet info

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with wallet provider
│   ├── page.tsx            # Main homepage
│   └── globals.css         # Global styles
├── components/
│   ├── WalletProvider.tsx  # Solana wallet context provider
│   ├── WalletButton.tsx    # Wallet connection button
│   └── GameRewardUI.tsx    # Main game interface component
```

## Configuration

The app is configured for Solana Devnet by default. To switch to Mainnet:

1. Open `src/components/WalletProvider.tsx`
2. Change `WalletAdapterNetwork.Devnet` to `WalletAdapterNetwork.Mainnet`

## Development Notes

- **Local Storage**: User data is stored in browser localStorage for demo purposes
- **Mock Functions**: Check-in and reward claiming use mock functions
- **Wallet Required**: All features require Phantom wallet connection
- **Daily Limit**: One check-in per calendar day allowed

## Future Enhancements

- [ ] Integrate with actual Solana program
- [ ] Add NFT rewards
- [ ] Implement streak bonuses
- [ ] Add leaderboard system
- [ ] Backend API integration
- [ ] Multiple wallet support

## Dependencies

- `@solana/web3.js` - Solana blockchain interaction
- `@solana/wallet-adapter-*` - Wallet connection and UI components
- `next` - React framework
- `tailwindcss` - CSS framework
- `typescript` - Type safety

## License

MIT License - see LICENSE file for details
