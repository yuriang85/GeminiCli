"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import React, { useEffect } from "react";

export const AppBar = () => {
  const { publicKey } = useWallet();

  useEffect(() => {
    if (publicKey) {
      // When wallet is connected, send public key to our API
      fetch("/api/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          walletAddress: publicKey.toBase58(),
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("User upserted:", data);
        })
        .catch(console.error);
    }
  }, [publicKey]);

  return (
    <header className="bg-gray-800 p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold text-white">Solana Bazaar</h1>
      <WalletMultiButton
        style={{
          backgroundColor: "#6d28d9",
          color: "white",
          borderRadius: "9999px",
        }}
      />
    </header>
  );
};
