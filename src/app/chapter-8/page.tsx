"use client";

import Link from "next/link";
import { useState } from "react";

// Types for the network simulator
interface NodeState {
  id: string;
  status: "online" | "offline" | "timeout";
  messagesSent: number;
  messagesReceived: number;
}

interface NetworkCondition {
  latency: number;
  packetLoss: number;
  enabled: boolean;
}

export default function Chapter8Page() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [networkCondition, setNetworkCondition] = useState<NetworkCondition>({
    latency: 0,
    packetLoss: 0,
    enabled: false,
  });
  const [nodes, setNodes] = useState<NodeState[]>([
    { id: "A", status: "online", messagesSent: 0, messagesReceived: 0 },
    { id: "B", status: "online", messagesSent: 0, messagesReceived: 0 },
    { id: "C", status: "online", messagesSent: 0, messagesReceived: 0 },
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [messageLog, setMessageLog] = useState<string[]>([]);

  const simulateMessage = () => {
    if (!isSimulating) return;

    const fromNode = Math.floor(Math.random() * nodes.length);
    const toNode = Math.floor(Math.random() * nodes.length);

    if (fromNode === toNode) {
      simulateMessage();
      return;
    }

    // Simulate packet loss
    if (networkCondition.packetLoss > 0 && Math.random() < networkCondition.packetLoss / 100) {
      setMessageLog((prev) => [
        ...prev.slice(-4),
        `❌ Packet lost: Node ${nodes[fromNode].id} → Node ${nodes[toNode].id}`,
      ]);
      setTimeout(simulateMessage, Math.max(500, networkCondition.latency * 2));
      return;
    }

    // Update nodes
    setNodes((prev) =>
      prev.map((node, idx) => {
        if (idx === fromNode) {
          return { ...node, messagesSent: node.messagesSent + 1 };
        }
        if (idx === toNode) {
          return { ...node, messagesReceived: node.messagesReceived + 1 };
        }
        return node;
      })
    );

    setMessageLog((prev) => [
      ...prev.slice(-4),
      `✓ Node ${nodes[fromNode].id} → Node ${nodes[toNode].id}${networkCondition.latency > 0 ? ` (${networkCondition.latency}ms)` : ""}`,
    ]);

    setTimeout(simulateMessage, Math.max(500, networkCondition.latency * 2 + Math.random() * 1000));
  };

  const startSimulation = () => {
    setIsSimulating(true);
    setMessageLog([]);
    setNodes([
      { id: "A", status: "online", messagesSent: 0, messagesReceived: 0 },
      { id: "B", status: "online", messagesSent: 0, messagesReceived: 0 },
      { id: "C", status: "online", messagesSent: 0, messagesReceived: 0 },
    ]);
    simulateMessage();
  };

  const stopSimulation = () => {
    setIsSimulating(false);
  };

  const toggleNetworkCondition = (condition: "latency" | "packetLoss", value: number) => {
    setNetworkCondition((prev) => ({
      ...prev,
      [condition]: value,
      enabled: value > 0 || (condition === "latency" ? prev.packetLoss > 0 : prev.latency > 0),
    }));
  };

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
                <span className="text-2xl font-display font-bold text-purple-400">8</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Chapter Eight</p>
                <h1 className="text-3xl md:text-4xl font-bold">The Trouble with Distributed Systems</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed">
              In a distributed system, there are many more things that can go wrong. Networks can
              fault, clocks can desynchronize, and processes can pause unexpectedly. Understanding
              these realities is essential for building reliable distributed systems.
            </p>
          </div>
        </div>
      </section>

      {/* Unreliable Networks */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Unreliable Networks</h2>

            <p className="text-secondary mb-6">
              The network is the foundation of distributed systems, but it's fundamentally unreliable.
              Packets can be lost, delayed, duplicated, or reordered. You must design for these realities.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 text-red-400">Packet Loss</h3>
                <p className="text-secondary text-sm mb-4">
                  Networks drop packets. TCP retransmits, but timeouts and retries add latency and
                  complexity. Your application must handle both success and failure.
                </p>
                <div className="text-xs text-muted">
                  Typical loss rates: 0.1% in datacenters, 1-5% on internet
                </div>
              </div>

              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 text-amber-400">Variable Delays</h3>
                <p className="text-secondary text-sm mb-4">
                  Network latency varies wildly. A request might take 1ms or 1 second. Queuing,
                  routing changes, and congestion all contribute to unpredictability.
                </p>
                <div className="text-xs text-muted">
                  Datacenter: 0.1-1ms | Internet: 10-500ms+
                </div>
              </div>

              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 text-purple-400">Timeout Dilemma</h3>
                <p className="text-secondary text-sm mb-4">
                  How long do you wait before giving up? Too short → false failures. Too long →
                  slow error detection. There's no perfect answer.
                </p>
                <div className="text-xs text-muted">
                  Trade-off: responsiveness vs reliability
                </div>
              </div>

              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 text-cyan-400">Partial Failure</h3>
                <p className="text-secondary text-sm mb-4">
                  Some nodes succeed, others fail. Your system must handle both. This is the
                  fundamental challenge of distributed systems.
                </p>
                <div className="text-xs text-muted">
                  Design for everything that can go wrong
                </div>
              </div>
            </div>

            {/* Network Fault Simulator */}
            <div className="glass--card p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <span className="text-2xl">🌐</span>
                Network Fault Simulator
              </h3>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Nodes Visualization */}
                {nodes.map((node) => (
                  <div
                    key={node.id}
                    className={`relative p-6 rounded-xl border-2 transition-all ${
                      node.status === "online"
                        ? "bg-green-500/10 border-green-500/30"
                        : node.status === "timeout"
                        ? "bg-amber-500/10 border-amber-500/30"
                        : "bg-red-500/10 border-red-500/30"
                    }`}
                  >
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-tertiary/50 flex items-center justify-center border border-subtle">
                        <span className="text-2xl font-bold">{node.id}</span>
                      </div>
                      <div className="text-xs text-muted mb-2">
                        {node.status === "online" ? "🟢 Online" : node.status === "timeout" ? "🟡 Timeout" : "🔴 Offline"}
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted">Sent:</span>
                          <span className="text-green-400">{node.messagesSent}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted">Received:</span>
                          <span className="text-blue-400">{node.messagesReceived}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Controls */}
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center justify-between text-sm mb-2">
                      <span className="text-secondary">Latency</span>
                      <span className="text-purple-400 font-mono">{networkCondition.latency}ms</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      step="10"
                      value={networkCondition.latency}
                      onChange={(e) => toggleNetworkCondition("latency", parseInt(e.target.value))}
                      disabled={isSimulating}
                      className="w-full h-2 bg-tertiary rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                  </div>

                  <div>
                    <label className="flex items-center justify-between text-sm mb-2">
                      <span className="text-secondary">Packet Loss</span>
                      <span className="text-red-400 font-mono">{networkCondition.packetLoss}%</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      step="1"
                      value={networkCondition.packetLoss}
                      onChange={(e) => toggleNetworkCondition("packetLoss", parseInt(e.target.value))}
                      disabled={isSimulating}
                      className="w-full h-2 bg-tertiary rounded-lg appearance-none cursor-pointer accent-red-500"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-end">
                  {!isSimulating ? (
                    <button
                      onClick={startSimulation}
                      className="button button--primary w-full justify-center py-3"
                    >
                      ▶ Start Simulation
                    </button>
                  ) : (
                    <button
                      onClick={stopSimulation}
                      className="button w-full justify-center py-3 bg-red-500/20 border-red-500/50 hover:bg-red-500/30"
                    >
                      ■ Stop Simulation
                    </button>
                  )}

                  <div className="mt-4 p-4 bg-tertiary/30 rounded-lg min-h-[100px] font-mono text-xs">
                    <div className="text-muted mb-2">Message Log:</div>
                    {messageLog.length === 0 ? (
                      <div className="text-dim italic">No messages yet...</div>
                    ) : (
                      <div className="space-y-1">
                        {messageLog.map((msg, idx) => (
                          <div key={idx} className={msg.includes("❌") ? "text-red-400" : "text-green-400"}>
                            {msg}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clocks and Timing */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Clocks and Timing</h2>

            <p className="text-secondary mb-6">
              Time is surprisingly hard in distributed systems. Clocks drift, NTP fails, and
              time-of-day clocks can jump backward. Understanding clock types is critical.
            </p>

            <div className="space-y-6">
              <div className="glass--card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center border border-amber-500/30 shrink-0">
                    <span className="text-xl">🕐</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-amber-400">Time-of-Day Clocks</h3>
                    <p className="text-secondary text-sm mb-3">
                      The familiar wall-clock time. Synchronized via NTP, but can jump backward
                      if corrected. Never use for measuring elapsed time.
                    </p>
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-sm">
                      <span className="text-red-400 font-semibold">⚠️ Warning:</span>{" "}
                      <span className="text-secondary">
                        Leap seconds, timezone changes, and NTP corrections can all cause time to go
                        backward. This breaks ordering assumptions.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass--card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center border border-green-500/30 shrink-0">
                    <span className="text-xl">⏱️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-green-400">Monotonic Clocks</h3>
                    <p className="text-secondary text-sm mb-3">
                      Guaranteed to always move forward. Perfect for measuring timeouts and
                      intervals. But not comparable across nodes.
                    </p>
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded text-sm">
                      <span className="text-green-400 font-semibold">✓ Safe for:</span>{" "}
                      <span className="text-secondary">
                        Measuring elapsed time, timeouts, rate limiting — anything where you need
                        reliable intervals.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass--card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shrink-0">
                    <span className="text-xl">🔀</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-purple-400">Clock Synchronization is Hard</h3>
                    <p className="text-secondary text-sm mb-3">
                      Even with NTP, clocks drift apart by milliseconds to seconds. In distributed
                      systems, this matters. Event ordering becomes ambiguous.
                    </p>
                    <ul className="text-sm text-muted space-y-1">
                      <li>• NTP accuracy: ±10ms in good conditions</li>
                      <li>• VMs: worse due to CPU contention</li>
                      <li>• Google Spanner: uses atomic clocks for global consistency</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Pauses */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Process Pauses</h2>

            <p className="text-secondary mb-6">
              Processes don't run continuously. They can be paused for seconds or minutes due to
              garbage collection, context switching, or resource contention. During this time,
              your node appears unresponsive to others.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="glass--card p-6 text-center">
                <div className="text-4xl mb-4">🗑️</div>
                <h3 className="font-semibold mb-2 text-red-400">Garbage Collection</h3>
                <p className="text-secondary text-sm">
                  Languages with GC can pause execution for seconds. Stop-the-world GC freezes
                  everything — including heartbeat messages.
                </p>
              </div>

              <div className="glass--card p-6 text-center">
                <div className="text-4xl mb-4">🔄</div>
                <h3 className="font-semibold mb-2 text-amber-400">Context Switching</h3>
                <p className="text-secondary text-sm">
                  OS context switches are fast individually, but add up. Under load, a process
                  might not get scheduled for hundreds of milliseconds.
                </p>
              </div>

              <div className="glass--card p-6 text-center">
                <div className="text-4xl mb-4">💤</div>
                <h3 className="font-semibold mb-2 text-purple-400">Virtual Machines</h3>
                <p className="text-secondary text-sm">
                  VMs can be paused for live migration or resource rebalancing. Your process has
                  no idea it's not running.
                </p>
              </div>
            </div>

            <div className="glass--card p-6">
              <h3 className="font-semibold mb-4">The Leader Election Problem</h3>
              <p className="text-secondary text-sm mb-4">
                Consider a leader that pauses during a GC cycle. Other nodes declare it dead and
                elect a new leader. When the old leader resumes, it still thinks it's leader.
                Two leaders → split brain → data corruption.
              </p>
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded">
                <p className="text-sm text-secondary">
                  <span className="text-amber-400 font-semibold">Solution:</span> Use lease mechanisms
                  where leaders must renew their authority. If a node pauses, its lease expires and
                  it must step down before resuming work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge and Truth */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Knowledge and Truth</h2>

            <p className="text-secondary mb-6">
              In distributed systems, nodes operate with incomplete knowledge. No node has the
              global truth — each only knows what it's seen. Designing for this reality is
              essential.
            </p>

            <div className="space-y-6">
              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-3">
                  <span className="text-2xl">📊</span>
                  Majority Decisions (Quorums)
                </h3>
                <p className="text-secondary text-sm mb-4">
                  When nodes disagree, you need a way to decide. Majority voting is common: if
                  most nodes agree, proceed. This prevents split-brain but requires careful
                  coordination.
                </p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-tertiary/50 rounded">
                    <div className="text-2xl font-bold text-green-400">N/2 + 1</div>
                    <div className="text-xs text-muted">Quorum size</div>
                  </div>
                  <div className="p-3 bg-tertiary/50 rounded">
                    <div className="text-2xl font-bold text-amber-400">≤ N/2</div>
                    <div className="text-xs text-muted">Can be tolerated</div>
                  </div>
                  <div className="p-3 bg-tertiary/50 rounded">
                    <div className="text-2xl font-bold text-red-400">&gt; N/2</div>
                    <div className="text-xs text-muted">System fails</div>
                  </div>
                </div>
              </div>

              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-3">
                  <span className="text-2xl">🛡️</span>
                  Byzantine Faults
                </h3>
                <p className="text-secondary text-sm mb-4">
                  What if nodes lie? Byzantine fault tolerance handles malicious or buggy nodes
                  that send contradictory messages. Requires 3f + 1 nodes to tolerate f faulty nodes.
                </p>
                <div className="p-4 bg-tertiary/30 rounded text-sm">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <span className="text-purple-400 font-mono">1 faulty node</span>
                      <div className="text-xs text-muted">→ 4 nodes required</div>
                    </div>
                    <div>
                      <span className="text-purple-400 font-mono">2 faulty nodes</span>
                      <div className="text-xs text-muted">→ 7 nodes required</div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted mt-3">
                  Most systems assume crash faults (nodes stop responding), not Byzantine faults.
                  BFT is expensive but necessary for certain use cases (blockchains, aerospace).
                </p>
              </div>

              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-3">
                  <span className="text-2xl">🔍</span>
                  Detecting Truth: FLP Impossibility
                </h3>
                <p className="text-secondary text-sm">
                  In an asynchronous network, it's impossible to achieve consensus with even one
                  faulty node. This is the FLP result. Real systems work around it with timeouts
                  and failure detectors, but these are inherently unreliable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Model Reality */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">System Model Reality</h2>

            <p className="text-secondary mb-6">
              Theoretical models assume perfect reliability. Real systems must handle everything
                  that can go wrong. The gap between model and reality is where distributed systems
                  fail.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 text-green-400">Theoretical Model</h3>
                <ul className="text-sm text-secondary space-y-2">
                  <li>✓ Messages are delivered</li>
                  <li>✓ Clocks are synchronized</li>
                  <li>✓ Processes run continuously</li>
                  <li>✓ Network partitions don't happen</li>
                </ul>
              </div>

              <div className="glass--card p-6">
                <h3 className="font-semibold mb-3 text-red-400">Reality</h3>
                <ul className="text-sm text-secondary space-y-2">
                  <li>✗ Messages are lost, delayed, duplicated</li>
                  <li>✗ Clocks drift and jump backward</li>
                  <li>✗ Processes pause for seconds/minutes</li>
                  <li>✗ Network partitions are common</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 glass--card p-6 bg-purple-500/10 border-purple-500/30">
              <h3 className="font-semibold mb-3 text-purple-400">The Bottom Line</h3>
              <p className="text-secondary text-sm">
                Distributed systems don't work "most of the time." They work despite everything
                that can go wrong. The eight fallacies of distributed computing are all real, and
                your system must handle every one of them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container">
          <div className="flex justify-between items-center">
            <Link href="/chapter-7" className="button">
              ← Chapter 7: Transactions
            </Link>
            <Link href="/chapter-9" className="button button--primary">
              Chapter 9: Consistency and Consensus →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
