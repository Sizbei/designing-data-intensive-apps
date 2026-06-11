"use client";

import Link from "next/link";
import { useState } from "react";

export default function Chapter9Page() {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [leader, setLeader] = useState<number>(1);
  const [logEntries, setLogEntries] = useState<number[]>([1]);
  const [phase, setPhase] = useState<"election" | "replication" | "consensus">("election");

  const nodes = [1, 2, 3, 4, 5];

  const simulateElection = () => {
    setPhase("election");
    setActiveNode(null);
    const newLeader = Math.floor(Math.random() * 5) + 1;

    // Animate election process
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setActiveNode(nodes[step % 5]);
      if (step >= 5) {
        clearInterval(interval);
        setLeader(newLeader);
        setActiveNode(newLeader);
        setPhase("replication");
      }
    }, 500);
  };

  const simulateReplication = () => {
    setPhase("replication");
    setActiveNode(leader);
    const newEntry = logEntries.length + 1;

    // Simulate log replication to followers
    nodes.forEach((node, index) => {
      setTimeout(() => {
        setActiveNode(node);
        if (index === nodes.length - 1) {
          setLogEntries([...logEntries, newEntry]);
          setPhase("consensus");
          setActiveNode(null);
        }
      }, (index + 1) * 400);
    });
  };

  const resetSimulation = () => {
    setPhase("election");
    setActiveNode(null);
    setLogEntries([1]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-purple-500/30">
              9
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Consistency and Consensus</h1>
              <p className="text-purple-300 text-sm mt-1">Part II: Distributed Data — Final Chapter</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Introduction */}
        <section className="glass--card rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-4">The Consistency Landscape</h2>
          <p className="text-secondary leading-relaxed mb-4">
            As we conclude Part II, we explore the fundamental trade-offs in distributed consistency.
            From linearizability to eventual consistency, from Paxos to Raft—these algorithms form the
            backbone of reliable distributed systems.
          </p>
          <div className="bg-purple-950/30 border border-purple-500/20 rounded-lg p-4 mt-6">
            <p className="text-purple-200 text-sm italic">
              "Consistency is not a binary property—it's a spectrum of guarantees with different costs and trade-offs."
            </p>
          </div>
        </section>

        {/* Consistency Guarantees */}
        <section className="glass--card rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">1</span>
            Consistency Guarantees
          </h2>

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-purple-500/10">
              <h3 className="text-purple-300 font-semibold mb-2">Strong Consistency</h3>
              <p className="text-muted text-sm">All nodes see the same data at the same time. Reads return latest write.</p>
              <div className="mt-3 text-xs text-purple-400 font-mono">Linearizable, Serializable</div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-5 border border-purple-500/10">
              <h3 className="text-purple-300 font-semibold mb-2">Eventual Consistency</h3>
              <p className="text-muted text-sm">Nodes may temporarily diverge but converge over time. High availability.</p>
              <div className="mt-3 text-xs text-purple-400 font-mono">Causal+, Read Your Writes</div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-5 border border-purple-500/10">
              <h3 className="text-purple-300 font-semibold mb-2">Weak Consistency</h3>
              <p className="text-muted text-sm">No guarantee of immediate consistency. Updates propagate asynchronously.</p>
              <div className="mt-3 text-xs text-purple-400 font-mono">Last Write Wins, Read Committed</div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-5 border border-purple-500/10">
              <h3 className="text-purple-300 font-semibold mb-2">Causal Consistency</h3>
              <p className="text-muted text-sm">Preserves causal relationships between operations. Middle ground.</p>
              <div className="mt-3 text-xs text-purple-400 font-mono">Causal, Session Guarantees</div>
            </div>
          </div>
        </section>

        {/* Linearizability Deep Dive */}
        <section className="glass--card rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">2</span>
            Linearizability: The Gold Standard
          </h2>

          <p className="text-secondary leading-relaxed mb-6">
            Linearizability provides the strongest consistency guarantee: operations appear to occur
            instantaneously at some point between their invocation and response.
          </p>

          <div className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/10">
            <h3 className="text-purple-300 font-semibold mb-4">Example: Photo Upload</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-muted">User uploads photo (write operation)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-muted">User views profile (read operation)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-muted">Linearizable: Photo MUST appear if upload completed</span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="text-center p-4">
              <div className="text-purple-400 font-mono text-lg mb-2">O(n)</div>
              <div className="text-muted text-xs">Cost per operation</div>
            </div>
            <div className="text-center p-4">
              <div className="text-purple-400 font-mono text-lg mb-2">Low</div>
              <div className="text-muted text-xs">Availability during failure</div>
            </div>
            <div className="text-center p-4">
              <div className="text-purple-400 font-mono text-lg mb-2">Simple</div>
              <div className="text-muted text-xs">Mental model</div>
            </div>
          </div>
        </section>

        {/* Ordering Guarantees */}
        <section className="glass--card rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">3</span>
            Ordering Guarantees
          </h2>

          <div className="space-y-4">
            <div className="bg-gradient-to-r from-purple-950/50 to-slate-800/50 rounded-xl p-5 border border-purple-500/20">
              <h3 className="text-purple-300 font-semibold mb-2">Total Order Broadcast</h3>
              <p className="text-muted text-sm mb-3">
                All nodes agree on the exact same order of messages. Foundation for consensus algorithms.
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 bg-purple-500/10 rounded text-purple-300 text-xs">ZooKeeper</span>
                <span className="px-2 py-1 bg-purple-500/10 rounded text-purple-300 text-xs">etcd</span>
                <span className="px-2 py-1 bg-purple-500/10 rounded text-purple-300 text-xs">Google Spanner</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-950/50 to-slate-800/50 rounded-xl p-5 border border-purple-500/20">
              <h3 className="text-purple-300 font-semibold mb-2">Causal Order</h3>
              <p className="text-muted text-sm mb-3">
                Preserves happens-before relationships. Weaker than total order but more scalable.
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 bg-purple-500/10 rounded text-purple-300 text-xs">Vector Clocks</span>
                <span className="px-2 py-1 bg-purple-500/10 rounded text-purple-300 text-xs">Lamport Timestamps</span>
                <span className="px-2 py-1 bg-purple-500/10 rounded text-purple-300 text-xs">Causal Consistency</span>
              </div>
            </div>
          </div>
        </section>

        {/* Consensus Algorithms */}
        <section className="glass--card rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">4</span>
            Consensus Algorithms
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-purple-500/10">
              <h3 className="text-purple-300 font-semibold mb-2">Paxos (1998)</h3>
              <p className="text-muted text-xs mb-3">The foundation. Complex to understand but proven.</p>
              <div className="text-xs text-purple-400 font-mono">Multi-Paxos, Fast Paxos</div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-5 border border-purple-500/10">
              <h3 className="text-purple-300 font-semibold mb-2">Raft (2014)</h3>
              <p className="text-muted text-xs mb-3">Designed for understandability. Leader-based approach.</p>
              <div className="text-xs text-purple-400 font-mono">Leader election, Log replication</div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-5 border border-purple-500/10">
              <h3 className="text-purple-300 font-semibold mb-2">Zab (2011)</h3>
              <p className="text-muted text-xs mb-3">ZooKeeper's protocol. Atomic broadcast primitive.</p>
              <div className="text-xs text-purple-400 font-mono">Two-phase commit</div>
            </div>
          </div>

          {/* Interactive Consensus Visualization */}
          <div className="bg-slate-900/50 rounded-xl p-6 border border-purple-500/20">
            <h3 className="text-white font-semibold mb-4">Interactive: Raft Consensus Simulation</h3>

            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={simulateElection}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Simulate Leader Election
              </button>
              <button
                onClick={simulateReplication}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Replicate Log Entry
              </button>
              <button
                onClick={resetSimulation}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                Reset
              </button>
            </div>

            {/* Node Visualization */}
            <div className="flex justify-center gap-4 mb-6 flex-wrap">
              {nodes.map((node) => (
                <div
                  key={node}
                  className={`relative transition-all duration-300 ${
                    activeNode === node ? "scale-110" : "scale-100"
                  }`}
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg border-2 transition-all ${
                      node === leader
                        ? "bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/50"
                        : "bg-slate-700 border-slate-600 text-slate-300"
                    } ${activeNode === node ? "ring-4 ring-purple-500/50" : ""}`}
                  >
                    {node === leader && <span className="absolute -top-1 -right-1 text-xs">👑</span>}
                    N{node}
                  </div>
                  {activeNode === node && (
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-purple-400 whitespace-nowrap">
                      {phase === "election" ? "Voting" : phase === "replication" ? "Replicating" : "Committed"}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Phase Indicator */}
            <div className="bg-slate-800/50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-muted text-sm">Current Phase:</span>
                <span className="text-purple-300 font-mono text-sm capitalize">{phase}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-muted text-sm">Current Leader:</span>
                <span className="text-white font-mono text-sm">Node {leader}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-muted text-sm">Committed Entries:</span>
                <span className="text-white font-mono text-sm">{logEntries.length}</span>
              </div>
            </div>

            {/* Log Visualization */}
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="text-muted text-xs mb-2">Commit Log:</div>
              <div className="flex gap-2 flex-wrap">
                {logEntries.map((entry) => (
                  <div
                    key={entry}
                    className="w-10 h-10 rounded bg-purple-600/80 border border-purple-500 flex items-center justify-center text-white text-sm font-mono"
                  >
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Distributed Transactions */}
        <section className="glass--card rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm">5</span>
            Distributed Transactions: Two-Phase Commit
          </h2>

          <p className="text-secondary leading-relaxed mb-6">
            2PC ensures all participants either commit or abort together. Atomic across partitions,
            but blocking and vulnerable to coordinator failure.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-950/30 border border-green-500/20 rounded-xl p-5">
              <h3 className="text-green-300 font-semibold mb-3">Phase 1: Prepare</h3>
              <ol className="space-y-2 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-green-400">1.</span>
                  Coordinator sends prepare request
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">2.</span>
                  Participants validate & lock resources
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400">3.</span>
                  Participants vote: YES or NO
                </li>
              </ol>
            </div>

            <div className="bg-blue-950/30 border border-blue-500/20 rounded-xl p-5">
              <h3 className="text-blue-300 font-semibold mb-3">Phase 2: Commit</h3>
              <ol className="space-y-2 text-sm text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">1.</span>
                  If all YES: send commit
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">2.</span>
                  If any NO: send abort
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400">3.</span>
                  Participants finalize or rollback
                </li>
              </ol>
            </div>
          </div>

          <div className="mt-6 bg-red-950/20 border border-red-500/20 rounded-xl p-4">
            <h3 className="text-red-300 font-semibold mb-2">Blocking Problem</h3>
            <p className="text-muted text-sm">
              If coordinator fails after Phase 1, participants are blocked holding locks until recovery.
              This is why 3PC exists but is rarely used in practice.
            </p>
          </div>
        </section>

        {/* Part II Completion Banner */}
        <section className="relative overflow-hidden rounded-2xl p-8 border border-purple-500/30">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-purple-500/30 to-purple-600/20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>

          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <span className="text-2xl">🎯</span>
              </div>
              <h2 className="text-2xl font-bold text-white">Part II Complete!</h2>
            </div>

            <p className="text-purple-200 mb-6 max-w-2xl">
              You've completed the journey through distributed data fundamentals—from replication and
              partitioning to consistency and consensus. These concepts form the bedrock of modern
              distributed systems.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/chapter-8"
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors flex items-center gap-2"
              >
                <span>←</span> Review Chapter 8
              </Link>

              <Link
                href="/part-iii"
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white rounded-xl font-medium transition-all shadow-lg shadow-purple-500/30 flex items-center gap-2"
              >
                Continue to Part III
                <span>→</span>
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-purple-400 font-mono text-sm">Ch 5</div>
                <div className="text-muted text-xs">Replication</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-purple-400 font-mono text-sm">Ch 6</div>
                <div className="text-muted text-xs">Partitioning</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-purple-400 font-mono text-sm">Ch 7</div>
                <div className="text-muted text-xs">Transactions</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-purple-400 font-mono text-sm">Ch 8</div>
                <div className="text-muted text-xs">Troubles</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-purple-400 font-mono text-sm">Ch 9</div>
                <div className="text-muted text-xs">Consensus</div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="glass--card rounded-2xl p-8 border border-purple-500/20">
          <h2 className="text-2xl font-bold text-white mb-6">Key Takeaways</h2>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm font-bold mt-0.5">1</div>
              <p className="text-secondary">
                <span className="text-purple-300 font-semibold">Consistency is a spectrum:</span> Linearizability
                provides the strongest guarantee but at the cost of availability and latency.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm font-bold mt-0.5">2</div>
              <p className="text-secondary">
                <span className="text-purple-300 font-semibold">Consensus algorithms enable agreement:</span> Paxos,
                Raft, and Zab solve the fundamental problem of getting distributed nodes to agree.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm font-bold mt-0.5">3</div>
              <p className="text-secondary">
                <span className="text-purple-300 font-semibold">Leaders simplify consensus:</span> Most practical
                systems use a leader-based approach for better performance and understandability.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm font-bold mt-0.5">4</div>
              <p className="text-secondary">
                <span className="text-purple-300 font-semibold">Distributed transactions are expensive:</span> 2PC
                provides atomicity across partitions but introduces blocking and availability trade-offs.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Navigation */}
      <footer className="border-t border-purple-500/20 bg-slate-900/50 backdrop-blur-xl mt-12">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex justify-between items-center">
            <Link
              href="/chapter-8"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-colors flex items-center gap-2 border border-purple-500/20"
            >
              <span>←</span> Chapter 8
            </Link>

            <div className="text-center">
              <div className="text-purple-300 text-sm font-medium">Chapter 9 of 12</div>
              <div className="text-muted text-xs mt-1">Part II: Distributed Data</div>
            </div>

            <Link
              href="/part-iii"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white rounded-xl font-medium transition-all shadow-lg shadow-purple-500/30 flex items-center gap-2"
            >
              Part III
              <span>→</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
