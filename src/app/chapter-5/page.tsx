"use client";

import Link from "next/link";
import { useState } from "react";

const replicationStrategies = [
  {
    id: "leader-follower",
    name: "Leader-Follower",
    description: "One leader accepts writes, followers replicate",
    icon: "👑",
    color: "purple",
  },
  {
    id: "multi-leader",
    name: "Multi-Leader",
    description: "Multiple nodes accept writes, must resolve conflicts",
    icon: "👑👑",
    color: "amber",
  },
  {
    id: "leaderless",
    name: "Leaderless",
    description: "No designated leaders, quorum-based writes",
    icon: "🌐",
    color: "cyan",
  },
];

const consistencyIssues = [
  {
    id: "read-your-writes",
    name: "Reading Your Own Writes",
    description: "User sees their own write on next read",
  },
  {
    id: "monotonic-reads",
    name: "Monotonic Reads",
    description: "User doesn't see time go backwards",
  },
  {
    id: "consistent-prefix",
    name: "Consistent Prefix",
    description: "Causal ordering of writes preserved",
  },
];

export default function Chapter5Page() {
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [showingIssue, setShowingIssue] = useState<string | null>(null);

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
                <span className="text-2xl font-display font-bold text-purple-400">5</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Chapter Five</p>
                <h1 className="text-3xl md:text-4xl font-bold">Replication</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed">
              Replication means keeping a copy of the same data on multiple nodes. It's the
              most common way to achieve reliability and scalability in distributed systems.
              But it comes with trade-offs.
            </p>
          </div>
        </div>
      </section>

      {/* Replication Strategies */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Replication Strategies</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {replicationStrategies.map((strategy) => (
                <div
                  key={strategy.id}
                  onClick={() => setSelectedStrategy(strategy.id)}
                  className={`glass--card p-6 cursor-pointer transition-all ${
                    selectedStrategy === strategy.id ? "ring-2 ring-purple-500/50" : ""
                  }`}
                >
                  <div className="text-4xl mb-4">{strategy.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{strategy.name}</h3>
                  <p className="text-secondary text-sm">{strategy.description}</p>
                </div>
              ))}
            </div>

            {/* Interactive Demo */}
            {selectedStrategy === "leader-follower" && (
              <div className="mt-8 glass--card p-8">
                <h3 className="text-xl font-bold mb-4">Leader-Follower Replication</h3>

                <div className="relative h-64 bg-tertiary/50 rounded-lg border border-subtle p-6 mb-6">
                  {/* Leader */}
                  <div className="absolute left-1/2 top-4 -translate-x-1/2">
                    <div className="w-20 h-20 rounded-xl bg-purple-500/20 flex items-center justify-center border-2 border-purple-500/50">
                      <span className="text-2xl">👑</span>
                    </div>
                    <div className="text-xs text-center mt-2 text-purple-400 font-medium">Leader</div>
                  </div>

                  {/* Followers */}
                  <div className="absolute left-8 bottom-4">
                    <div className="w-16 h-16 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                      <span className="text-xl">📖</span>
                    </div>
                    <div className="text-xs text-center mt-2 text-muted">Follower 1</div>
                  </div>
                  <div className="absolute right-8 bottom-4">
                    <div className="w-16 h-16 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                      <span className="text-xl">📖</span>
                    </div>
                    <div className="text-xs text-center mt-2 text-muted">Follower 2</div>
                  </div>

                  {/* Replication arrows */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                    <line x1="50%" y1="40%" x2="20%" y2="70%" stroke="currentColor" strokeDasharray="4 4" className="text-purple-400 opacity-50" />
                    <line x1="50%" y1="40%" x2="80%" y2="70%" stroke="currentColor" strokeDasharray="4 4" className="text-purple-400 opacity-50" />
                  </svg>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <span className="text-sm text-muted">Simple to implement and understand</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <span className="text-sm text-muted">Consistent ordering of writes</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                    <span className="text-sm text-muted">Leader is a single point of failure</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                    <span className="text-sm text-muted">Write throughput limited by single leader</span>
                  </div>
                </div>
              </div>
            )}

            {selectedStrategy === "multi-leader" && (
              <div className="mt-8 glass--card p-8">
                <h3 className="text-xl font-bold mb-4">Multi-Leader Replication</h3>

                <div className="space-y-4">
                  <p className="text-secondary">
                    Multiple nodes can accept writes. Great for multi-datacenter deployments
                    and offline work, but write conflicts must be resolved.
                  </p>

                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                    <h4 className="font-semibold text-amber-400 mb-2">The Conflict Problem</h4>
                    <p className="text-secondary text-sm">
                      When two leaders accept conflicting writes concurrently, you need conflict
                      resolution strategies: last-write-wins (timestamps), merge, or application logic.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedStrategy === "leaderless" && (
              <div className="mt-8 glass--card p-8">
                <h3 className="text-xl font-bold mb-4">Leaderless Replication (Dynamo-style)</h3>

                <div className="space-y-4">
                  <p className="text-secondary">
                    Clients send writes to multiple nodes. Reads from multiple nodes too.
                    Uses quorums: if W + R &gt; N, you&apos;re guaranteed to see the latest write.
                  </p>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-tertiary/50 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-400 mb-1">N</div>
                      <div className="text-xs text-muted">Total replicas</div>
                    </div>
                    <div className="p-4 bg-tertiary/50 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-400 mb-1">W</div>
                      <div className="text-xs text-muted">Write quorum</div>
                    </div>
                    <div className="p-4 bg-tertiary/50 rounded-lg text-center">
                      <div className="text-2xl font-bold text-purple-400 mb-1">R</div>
                      <div className="text-xs text-muted">Read quorum</div>
                    </div>
                  </div>

                  <p className="text-sm text-muted text-center">
                    If W + R &gt; N, reads are guaranteed to see the latest write.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Consistency Issues */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Replication Lag Issues</h2>

            <p className="text-secondary mb-6">
              In asynchronous replication, there's a delay between a write on the leader and
              its replication to followers. This can cause surprising effects for users.
            </p>

            <div className="space-y-4">
              {consistencyIssues.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => setShowingIssue(showingIssue === issue.id ? null : issue.id)}
                  className={`glass--card p-6 cursor-pointer transition-all ${
                    showingIssue === issue.id ? "ring-2 ring-amber-500/50" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold mb-2">{issue.name}</h3>
                      <p className="text-secondary text-sm">{issue.description}</p>
                    </div>
                    <svg
                      className={`w-5 h-5 text-muted transition-transform ${
                        showingIssue === issue.id ? "rotate-90" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>

                  {showingIssue === issue.id && (
                    <div className="mt-4 pt-4 border-t border-subtle">
                      {issue.id === "read-your-writes" && (
                        <p className="text-sm text-muted">
                          After a user posts a comment, they reload the page and expect to see it.
                          But if the read goes to a follower that hasn't replicated yet, the
                          comment appears missing. Solution: read from leader after writes.
                        </p>
                      )}
                      {issue.id === "monotonic-reads" && (
                        <p className="text-sm text-muted">
                          User sees time move backwards: first sees newer data, then older data
                          on subsequent requests. Solution: stick to one replica for a session.
                        </p>
                      )}
                      {issue.id === "consistent-prefix" && (
                        <p className="text-sm text-muted">
                          User sees a reply to a comment before seeing the original comment.
                          Causal dependencies are violated. Solution: causal session consistency.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container">
          <div className="flex justify-between items-center">
            <Link href="/chapter-4" className="button">
              ← Chapter 4
            </Link>
            <Link href="/chapter-6" className="button button--primary">
              Chapter 6: Partitioning →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
