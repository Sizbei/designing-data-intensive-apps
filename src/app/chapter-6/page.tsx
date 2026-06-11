"use client";

import Link from "next/link";
import { useState } from "react";

const partitioningStrategies = [
  {
    id: "key-range",
    name: "Key Range Partitioning",
    description: "Assign contiguous ranges of keys to partitions",
    icon: "📏",
    pros: ["Efficient range queries", "Simple to understand"],
    cons: ["Hot spots", "Uneven distribution"],
  },
  {
    id: "hash",
    name: "Hash Partitioning",
    description: "Hash key to determine partition",
    icon: "#",
    pros: ["Even distribution", "No hot spots"],
    cons: ["No efficient range queries", "Rebalancing complex"],
  },
];

const rebalancingStrategies = [
  {
    id: "fixed",
    name: "Fixed Number of Partitions",
    description: "Create many more partitions than nodes, assign partitions to nodes",
    status: "recommended",
  },
  {
    id: "dynamic",
    name: "Dynamic Partitioning",
    description: "Split partitions when they grow, merge when they shrink",
    status: "works-well",
  },
  {
    id: "consistent-hashing",
    name: "Consistent Hashing",
    description: "Hash both partition key and partition ID, only move minimum data",
    status: "complex",
  },
];

export default function Chapter6Page() {
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [selectedRebalance, setSelectedRebalance] = useState<string | null>(null);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="py-16 border-b border-subtle">
        <div className="content-container">
          <Link href="/part-ii" className="button mb-8 inline-flex">
            ← Back to Part II
          </Link>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                <span className="text-2xl font-display font-bold text-purple-400">6</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Chapter Six</p>
                <h1 className="text-3xl md:text-4xl font-bold">Partitioning</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed">
              Partitioning is the process of splitting your data across multiple nodes. It's
              essential for scalability, but it introduces complexity in query routing and
              rebalancing.
            </p>
          </div>
        </div>
      </section>

      {/* Partitioning Strategies */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Partitioning Strategies</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {partitioningStrategies.map((strategy) => (
                <div
                  key={strategy.id}
                  onClick={() => setSelectedStrategy(strategy.id)}
                  className={`glass--card p-6 cursor-pointer transition-all ${
                    selectedStrategy === strategy.id ? "ring-2 ring-purple-500/50" : ""
                  }`}
                >
                  <div className="text-4xl mb-4">{strategy.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{strategy.name}</h3>
                  <p className="text-secondary text-sm mb-4">{strategy.description}</p>

                  <div className="space-y-2">
                    <div>
                      <span className="text-xs text-green-400 font-medium">Pros:</span>
                      <ul className="text-xs text-muted mt-1 space-y-1">
                        {strategy.pros.map((pro, i) => (
                          <li key={i}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-xs text-red-400 font-medium">Cons:</span>
                      <ul className="text-xs text-muted mt-1 space-y-1">
                        {strategy.cons.map((con, i) => (
                          <li key={i}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Partition Visualization */}
            {selectedStrategy && (
              <div className="mt-8 glass--card p-8">
                <h3 className="text-xl font-bold mb-4">
                  {selectedStrategy === "key-range" ? "Key Range" : "Hash"} Visualization
                </h3>

                <div className="relative h-40 bg-tertiary/50 rounded-lg border border-subtle p-4">
                  {selectedStrategy === "key-range" ? (
                    <div className="flex h-full gap-2">
                      <div className="flex-1 bg-blue-500/20 rounded flex items-center justify-center border border-blue-500/30">
                        <span className="text-xs text-muted">A-K</span>
                      </div>
                      <div className="flex-1 bg-purple-500/20 rounded flex items-center justify-center border border-purple-500/30">
                        <span className="text-xs text-muted">L-R</span>
                      </div>
                      <div className="flex-1 bg-cyan-500/20 rounded flex items-center justify-center border border-cyan-500/30">
                        <span className="text-xs text-muted">S-Z</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full gap-2">
                      <div className="flex-1 bg-green-500/20 rounded flex items-center justify-center border border-green-500/30">
                        <span className="text-xs text-muted">hash(key) % 3 = 0</span>
                      </div>
                      <div className="flex-1 bg-amber-500/20 rounded flex items-center justify-center border border-amber-500/30">
                        <span className="text-xs text-muted">hash(key) % 3 = 1</span>
                      </div>
                      <div className="flex-1 bg-red-500/20 rounded flex items-center justify-center border border-red-500/30">
                        <span className="text-xs text-muted">hash(key) % 3 = 2</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Rebalancing */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Rebalancing Partitions</h2>

            <p className="text-secondary mb-6">
              When you add or remove nodes, data must be moved to maintain balance. The
              challenge is doing this with minimal data movement.
            </p>

            <div className="space-y-4">
              {rebalancingStrategies.map((strategy) => (
                <div
                  key={strategy.id}
                  onClick={() => setSelectedRebalance(strategy.id)}
                  className={`glass--card p-6 cursor-pointer transition-all ${
                    selectedRebalance === strategy.id ? "ring-2 ring-blue-500/50" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{strategy.name}</h3>
                        {strategy.status === "recommended" && (
                          <span className="px-2 py-0.5 text-xs rounded bg-green-500/20 border border-green-500/30 text-green-400">
                            Recommended
                          </span>
                        )}
                        {strategy.status === "works-well" && (
                          <span className="px-2 py-0.5 text-xs rounded bg-blue-500/20 border border-blue-500/30 text-blue-400">
                            Works Well
                          </span>
                        )}
                        {strategy.status === "complex" && (
                          <span className="px-2 py-0.5 text-xs rounded bg-amber-500/20 border border-amber-500/30 text-amber-400">
                            Complex
                          </span>
                        )}
                      </div>
                      <p className="text-secondary text-sm">{strategy.description}</p>
                    </div>
                    <svg
                      className={`w-5 h-5 text-muted transition-transform ${
                        selectedRebalance === strategy.id ? "rotate-90" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {selectedRebalance === "fixed" && (
              <div className="mt-6 glass--card p-6">
                <h4 className="font-semibold mb-3">Why Fixed Partitions Work Best</h4>
                <ul className="space-y-2 text-sm text-muted">
                  <li>• Create many more partitions than nodes initially</li>
                  <li>• When adding nodes, assign some partitions to the new node</li>
                  <li>• Only move the assigned partitions, not all data</li>
                  <li>• Each partition is typically small enough to move efficiently</li>
                  <li>• Used by HBase, Kafka, MongoDB, and many others</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Request Routing */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Request Routing</h2>

            <div className="glass--card p-8">
              <p className="text-secondary mb-6">
                Once your data is partitioned, how do clients know which node to query?
              There are several approaches:
              </p>

              <div className="space-y-4">
                <div className="p-4 bg-tertiary/50 rounded-lg">
                  <h4 className="font-semibold text-blue-400 mb-2">1. Allow Clients to Contact Any Node</h4>
                  <p className="text-sm text-muted">
                    If the wrong node receives the request, it forwards to the correct node.
                    Simple but can add load to some nodes.
                  </p>
                </div>

                <div className="p-4 bg-tertiary/50 rounded-lg">
                  <h4 className="font-semibold text-green-400 mb-2">2. Routing Layer</h4>
                  <p className="text-sm text-muted">
                    A routing tier acts as a partition-aware load balancer. Clients contact
                    the router, which knows the partition mapping.
                  </p>
                </div>

                <div className="p-4 bg-tertiary/50 rounded-lg">
                  <h4 className="font-semibold text-purple-400 mb-2">3. Client-Aware Routing</h4>
                  <p className="text-sm text-muted">
                    Clients are aware of the partitioning and assignment. They can contact
                    the correct node directly. Requires coordination service like ZooKeeper.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container">
          <div className="flex justify-between items-center">
            <Link href="/chapter-5" className="button">
              ← Chapter 5
            </Link>
            <Link href="/chapter-7" className="button button--primary">
              Chapter 7: Transactions →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
