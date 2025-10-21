"use client";

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export const WalletButton = () => {
  return (
    <div className="flex justify-center">
      <WalletMultiButton className="!bg-purple-600 !hover:bg-purple-700" />
    </div>
  );
};
