"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  const [connected, setConnected] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold tracking-wide" >
          StackProof
        </h1>

        <button
          onClick={() => setConnected(!connected)}
          className="bg-white text-black px-4 py-2 rounded-full text-lg font-semibold hover:opacity-80 transition"
        >
          {connected ? "Wallet Connected" : "Connect Wallet"}
        </button>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-20 pb-32">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl"
        >
          Build Onchain Reputation  
          Secured by Bitcoin
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-zinc-400 mt-6 text-lg max-w-2xl"
        >
          A decentralized reputation layer for Web3 freelancers on Stacks.  
          Verify work, attach proof, and earn trust transparently.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:opacity-80 transition">
            Request Early Access
          </button>

          <button className="border border-zinc-600 px-8 py-3 rounded-full hover:bg-zinc-800 transition">
            View Demo
          </button>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          How It Works
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12 text-center">
          {[
            "Connect your Stacks wallet",
            "Attach onchain proof of work",
            "Receive verified attestations"
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-6 border border-zinc-800 rounded-2xl bg-zinc-900/40 backdrop-blur-lg"
            >
              <div className="text-3xl font-bold mb-4">0{i + 1}</div>
              <p className="text-zinc-400">{step}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DEMO PROFILE CARD */}
      <section className="px-6 pb-32 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 backdrop-blur-lg"
        >
          <h3 className="text-2xl font-bold mb-6">
            Demo Reputation Profile
          </h3>

          {connected ? (
            <div className="space-y-4 text-zinc-300">
              <p>Wallet: SP2K...93X</p>
              <p>Onchain Projects: 12</p>
              <p>Attestations: 28</p>
              <p>Trust Score: 87/100</p>
            </div>
          ) : (
            <p className="text-zinc-500">
              Connect wallet to preview your onchain reputation profile.
            </p>
          )}
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-zinc-600 text-sm">
        Built on Stacks • Secured by Bitcoin
      </footer>
    </main>
  );
}