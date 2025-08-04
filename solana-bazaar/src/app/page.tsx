"use client";

import { AppBar } from "@/components/AppBar";

export default function Home() {
  return (
    <div className="bg-gray-900 min-h-screen">
      <AppBar />
      <main className="container mx-auto p-8">
        <div className="text-center mt-20">
          <h1 className="text-5xl font-extrabold text-white leading-tight mb-4">
            The Future of Decentralized Commerce
          </h1>
          <p className="text-xl text-gray-400">
            Connect your wallet to get started.
          </p>
        </div>

        {/* Product listings will go here */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {/* Example Product Card */}
            <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-gray-700"></div>
                <div className="p-4">
                    <h3 className="text-lg font-semibold text-white">Product Name</h3>
                    <p className="text-gray-400 mt-1">150 BZR</p>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
