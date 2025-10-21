"use client";

import { useState, useEffect, useCallback } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

interface UserData {
  points: number;
  lastCheckinDate: string | null;
  canClaim: boolean;
}

export const GameRewardUI = () => {
  const { publicKey, connected } = useWallet();
  const [userData, setUserData] = useState<UserData>({
    points: 0,
    lastCheckinDate: null,
    canClaim: false,
  });
  const [loading, setLoading] = useState(false);

  // Mock function to check if user can checkin today
  const canCheckinToday = (): boolean => {
    if (!userData.lastCheckinDate) return true;

    const today = new Date().toDateString();
    const lastCheckin = new Date(userData.lastCheckinDate).toDateString();

    return today !== lastCheckin;
  };

  // Mock checkin function
  const handleCheckin = async () => {
    if (!connected || !publicKey) {
      alert("Please connect your wallet first!");
      return;
    }

    if (!canCheckinToday()) {
      alert("You have already checked in today!");
      return;
    }

    setLoading(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // In a real app, this would call your Solana program
      const newPoints = userData.points + 1;
      const newUserData = {
        points: newPoints,
        lastCheckinDate: new Date().toISOString(),
        canClaim: newPoints >= 10, // Allow claiming reward at 10 points
      };

      setUserData(newUserData);

      // Store in localStorage for demo purposes
      localStorage.setItem("gameRewardData", JSON.stringify(newUserData));

      alert("Checkin successful! You earned 1 point.");
    } catch (error) {
      console.error("Checkin failed:", error);
      alert("Checkin failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Mock claim reward function
  const handleClaimReward = async () => {
    if (!connected || !publicKey) {
      alert("Please connect your wallet first!");
      return;
    }

    if (!userData.canClaim) {
      alert("You need at least 10 points to claim a reward!");
      return;
    }

    setLoading(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In a real app, this would transfer tokens or NFTs to the user
      const newUserData = {
        points: 0, // Reset points after claiming
        lastCheckinDate: userData.lastCheckinDate,
        canClaim: false,
      };

      setUserData(newUserData);

      // Store in localStorage for demo purposes
      localStorage.setItem("gameRewardData", JSON.stringify(newUserData));

      alert("Reward claimed successfully! 🎉");
    } catch (error) {
      console.error("Claim failed:", error);
      alert("Claim failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Load user data on wallet connection
  const loadUserData = useCallback(() => {
    if (connected && publicKey) {
      // In a real app, fetch from blockchain or backend
      const savedData = localStorage.getItem("gameRewardData");
      if (savedData) {
        setUserData(JSON.parse(savedData));
      }
    } else {
      setUserData({
        points: 0,
        lastCheckinDate: null,
        canClaim: false,
      });
    }
  }, [connected, publicKey]);

  // Load data when wallet connection changes
  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Game Reward System
      </h2>

      {connected ? (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2">Your Stats</h3>
            <p className="text-blue-600">Points: {userData.points}</p>
            <p className="text-blue-600 text-sm">
              Wallet: {publicKey?.toBase58().slice(0, 8)}...
              {publicKey?.toBase58().slice(-8)}
            </p>
          </div>

          <button
            onClick={handleCheckin}
            disabled={loading || !canCheckinToday()}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
              canCheckinToday() && !loading
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {loading
              ? "Processing..."
              : canCheckinToday()
              ? "Daily Check-in (+1 Point)"
              : "Already Checked In Today"}
          </button>

          <button
            onClick={handleClaimReward}
            disabled={loading || !userData.canClaim}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
              userData.canClaim && !loading
                ? "bg-purple-600 hover:bg-purple-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "Processing..." : `Claim Reward (Need 10 points)`}
          </button>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-semibold text-yellow-800 mb-2">
              How it works:
            </h4>
            <ul className="text-yellow-700 text-sm space-y-1">
              <li>• Check in daily to earn 1 point</li>
              <li>• Collect 10 points to claim a reward</li>
              <li>• Points reset after claiming rewards</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="text-center space-y-4">
          <p className="text-gray-600">
            Connect your Phantom wallet to start earning rewards!
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Features:</h4>
            <ul className="text-gray-600 text-sm space-y-1">
              <li>• Daily check-ins for points</li>
              <li>• Reward claiming system</li>
              <li>• Solana blockchain integration</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
