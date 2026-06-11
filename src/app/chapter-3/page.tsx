"use client";

import Link from "next/link";
import { useState } from "react";

const dataStructures = [
  {
    id: "hash-index",
    name: "Hash Index",
    description: "Key-value mapping with O(1) lookups",
    pros: ["Fast lookups", "Simple implementation"],
    cons: ["No range queries", "Memory intensive"],
  },
  {
    id: "lsm-tree",
    name: "LSM-Tree",
    description: "Log-Structured Merge tree for write-heavy workloads",
    pros: ["Fast writes", "Excellent compression"],
    cons: ["Slower reads", "Compaction overhead"],
  },
  {
    id: "b-tree",
    name: "B-Tree",
    description: "Balanced tree structure for read-heavy workloads",
    pros: ["Predictable performance", "Range queries"],
    cons: ["Slower writes", "More storage"],
  },
];

const workloads = [
  {
    id: "oltp",
    name: "OLTP",
    description: "Online Transaction Processing",
    characteristics: ["Many small queries", "Random access", "User-facing"],
  },
  {
    id: "olap",
    name: "OLAP",
    description: "Online Analytics Processing",
    characteristics: ["Few large queries", "Sequential scans", "Business intelligence"],
  },
];

export default function Chapter3Page() {
  const [selectedStructure, setSelectedStructure] = useState<string | null>(null);
  const [selectedWorkload, setSelectedWorkload] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleStructureSelect = (id: string) => {
    setIsAnimating(true);
    setSelectedStructure(id);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="py-16 border-b border-subtle">
        <div className="content-container">
          <Link href="/part-i" className="button mb-8 inline-flex">
            ← Back to Part I
          </Link>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <span className="text-2xl font-display font-bold text-emerald-400">3</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Chapter Three</p>
                <h1 className="text-3xl md:text-4xl font-bold">Storage and Retrieval</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed">
              How do databases store and retrieve data on disk? Understanding storage engines
              is crucial for choosing the right database for your workload and optimizing
              performance.
            </p>
          </div>
        </div>
      </section>

      {/* Data Structures Overview */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Data Structures for Storage</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {dataStructures.map((structure) => (
                <div
                  key={structure.id}
                  onClick={() => handleStructureSelect(structure.id)}
                  className={`glass--card p-6 cursor-pointer transition-all duration-300 ${
                    selectedStructure === structure.id
                      ? "ring-2 ring-emerald-500/50 bg-emerald-500/5"
                      : ""
                  } ${isAnimating ? "scale-95" : "scale-100"}`}
                >
                  <h3 className="text-lg font-bold mb-2 text-emerald-400">{structure.name}</h3>
                  <p className="text-secondary text-sm mb-4">{structure.description}</p>

                  <div className="space-y-2">
                    <div>
                      <span className="text-xs text-green-400 font-medium">Pros:</span>
                      <ul className="text-xs text-muted mt-1 space-y-1">
                        {structure.pros.map((pro, i) => (
                          <li key={i}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-xs text-red-400 font-medium">Cons:</span>
                      <ul className="text-xs text-muted mt-1 space-y-1">
                        {structure.cons.map((con, i) => (
                          <li key={i}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Comparison */}
            {selectedStructure && (
              <div className="mt-8 glass--card p-8">
                <h3 className="text-xl font-bold mb-4">
                  {dataStructures.find((s) => s.id === selectedStructure)?.name} Details
                </h3>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-tertiary/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400 mb-1">
                      {selectedStructure === "hash-index" ? "O(1)" : selectedStructure === "lsm-tree" ? "O(log n)" : "O(log n)"}
                    </div>
                    <div className="text-sm text-muted">Read Complexity</div>
                  </div>
                  <div className="p-4 bg-tertiary/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-400 mb-1">
                      {selectedStructure === "hash-index" ? "O(1)" : selectedStructure === "lsm-tree" ? "O(1)" : "O(log n)"}
                    </div>
                    <div className="text-sm text-muted">Write Complexity</div>
                  </div>
                  <div className="p-4 bg-tertiary/50 rounded-lg">
                    <div className="text-2xl font-bold text-cyan-400 mb-1">
                      {selectedStructure === "b-tree" ? "Yes" : "No"}
                    </div>
                    <div className="text-sm text-muted">Range Queries</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Workload Types */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Transaction Processing vs Analytics</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {workloads.map((workload) => (
                <div
                  key={workload.id}
                  onClick={() => setSelectedWorkload(workload.id)}
                  className={`glass--card p-8 cursor-pointer transition-all ${
                    selectedWorkload === workload.id ? "ring-2 ring-blue-500/50" : ""
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                      <span className="text-xl font-bold text-blue-400">{workload.id}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{workload.name}</h3>
                      <p className="text-secondary text-sm">{workload.description}</p>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {workload.characteristics.map((char, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted">
                        <span className="text-blue-400">→</span>
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Column-Oriented Storage */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Column-Oriented Storage</h2>

            <div className="glass--card p-8">
              <p className="text-secondary mb-6">
                Columnar storage is optimized for analytics workloads. Instead of storing data
                row by row, it stores each column separately, enabling efficient compression
                and query performance for analytical queries.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-green-400">Advantages</h4>
                  <ul className="space-y-2 text-sm text-muted">
                    <li>• Excellent compression (similar data together)</li>
                    <li>• Fast for aggregations</li>
                    <li>• Only reads needed columns</li>
                    <li>• Efficient for wide tables</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-amber-400">Trade-offs</h4>
                  <ul className="space-y-2 text-sm text-muted">
                    <li>• Slow for single-row lookups</li>
                    <li>• Write overhead (column assembly)</li>
                    <li>• Not ideal for transactional workloads</li>
                    <li>• More complex for point queries</li>
                  </ul>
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
            <Link href="/chapter-2" className="button">
              ← Chapter 2
            </Link>
            <Link href="/chapter-4" className="button button--primary">
              Chapter 4: Encoding →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
