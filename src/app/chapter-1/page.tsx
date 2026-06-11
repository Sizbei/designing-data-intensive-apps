"use client";

import Link from "next/link";
import { useState } from "react";

const sections = [
  {
    id: "thinking-about-data-systems",
    title: "Thinking About Data Systems",
    description: "Understanding the building blocks of modern applications",
  },
  {
    id: "reliability",
    title: "Reliability",
    description: "Continuing to work correctly even when things go wrong",
  },
  {
    id: "scalability",
    title: "Scalability",
    description: "Coping with increased load through strategic approaches",
  },
  {
    id: "maintainability",
    title: "Maintainability",
    description: "Managing complexity and enabling evolution over time",
  },
];

export default function Chapter1Page() {
  const [activeFault, setActiveFault] = useState<string | null>(null);
  const [systemHealth, setSystemHealth] = useState<"healthy" | "degraded" | "failed">("healthy");

  const handleFaultInjection = (fault: string) => {
    setActiveFault(fault);
    setSystemHealth("degraded");
    setTimeout(() => {
      setSystemHealth("healthy");
      setActiveFault(null);
    }, 2000);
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
              <div className="w-16 h-16 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                <span className="text-2xl font-display font-bold text-blue-400">1</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Chapter One</p>
                <h1 className="text-3xl md:text-4xl font-bold">Reliable, Scalable, and Maintainable Applications</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed">
              Most applications today are data-intensive. The raw CPU power is rarely the limiting
              factor — bigger problems are usually the amount of data, the complexity of data, and
              the speed at which it is changing. This chapter explores the three pillars of data
              systems: reliability, scalability, and maintainability.
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars Overview */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-12 text-center">The Three Pillars</h2>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Reliability */}
              <div className="glass--card p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-green-500/20 flex items-center justify-center border border-green-500/30">
                  <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-green-400">Reliability</h3>
                <p className="text-secondary text-sm mb-4">
                  The system should continue to work correctly, even in the face of adversity
                  (hardware or software faults, and even human error).
                </p>
                <ul className="text-left text-sm text-muted space-y-2">
                  <li>• Fault tolerance</li>
                  <li>• Error handling</li>
                  <li>• Recovery mechanisms</li>
                </ul>
              </div>

              {/* Scalability */}
              <div className="glass--card p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-blue-400">Scalability</h3>
                <p className="text-secondary text-sm mb-4">
                  As the system grows (in data volume, traffic volume, or complexity), there
                  should be reasonable ways of dealing with that growth.
                </p>
                <ul className="text-left text-sm text-muted space-y-2">
                  <li>• Load metrics</li>
                  <li>• Performance tuning</li>
                  <li>• Elastic scaling</li>
                </ul>
              </div>

              {/* Maintainability */}
              <div className="glass--card p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                  <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-purple-400">Maintainability</h3>
                <p className="text-secondary text-sm mb-4">
                  Over time, many different people will work on the system, and they should all
                  be able to work on it productively.
                </p>
                <ul className="text-left text-sm text-muted space-y-2">
                  <li>• Operability</li>
                  <li>• Simplicity</li>
                  <li>• Evolvability</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive: Reliability Simulator */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-4">Interactive: Fault Injection Simulator</h2>
            <p className="text-secondary mb-8">
              See how a fault-tolerant system handles different types of failures. Click the
              buttons below to inject faults and watch the system recover.
            </p>

            <div className="glass--card p-8">
              {/* System Status */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">System Status</h3>
                  <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                    systemHealth === "healthy"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : systemHealth === "degraded"
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                  }`}>
                    {systemHealth === "healthy" ? "✓ Healthy" : systemHealth === "degraded" ? "⚠ Degraded" : "✗ Failed"}
                  </div>
                </div>

                {/* System Diagram */}
                <div className="relative h-48 bg-tertiary/50 rounded-lg border border-subtle p-4">
                  <div className="absolute inset-0 grid grid-cols-3 gap-4 p-4">
                    {/* Nodes */}
                    {[
                      { id: 1, label: "App Server", status: activeFault === "server" ? "error" : "ok" },
                      { id: 2, label: "Database", status: activeFault === "database" ? "error" : "ok" },
                      { id: 3, label: "Cache", status: activeFault === "cache" ? "error" : "ok" },
                      { id: 4, label: "Replica DB", status: activeFault === "server" ? "ok" : "ok" },
                      { id: 5, label: "Backup Cache", status: activeFault === "cache" ? "ok" : "ok" },
                    ].map((node) => (
                      <div
                        key={node.id}
                        className={`p-3 rounded border text-center text-xs ${
                          node.status === "ok"
                            ? "bg-green-500/10 border-green-500/30 text-green-400"
                            : "bg-red-500/10 border-red-500/30 text-red-400"
                        }`}
                      >
                        {node.label}
                      </div>
                    ))}
                  </div>

                  {/* Connection Lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                    <line x1="33%" y1="50%" x2="66%" y2="50%" stroke="currentColor" strokeDasharray="4 4" className="text-muted opacity-30" />
                  </svg>
                </div>
              </div>

              {/* Fault Injection Buttons */}
              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => handleFaultInjection("server")}
                  disabled={systemHealth !== "healthy"}
                  className="button px-4 py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ⚡ Kill Server
                </button>
                <button
                  onClick={() => handleFaultInjection("database")}
                  disabled={systemHealth !== "healthy"}
                  className="button px-4 py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  💾 DB Failure
                </button>
                <button
                  onClick={() => handleFaultInjection("cache")}
                  disabled={systemHealth !== "healthy"}
                  className="button px-4 py-3 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  🗑️ Cache Miss
                </button>
              </div>

              {activeFault && (
                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-sm text-blue-400">
                    <strong>Fault detected:</strong> {activeFault}. System automatically failing over to backup...
                    {systemHealth === "healthy" && " Recovery complete! ✓"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Scalability Section */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Understanding Scalability</h2>

            <div className="space-y-8">
              {/* Describing Load */}
              <div className="glass--card p-8">
                <h3 className="text-xl font-semibold mb-4">Describing Load</h3>
                <p className="text-secondary mb-6">
                  Load can be described with various numbers. For example, it could be requests per second,
                  database read/write ratios, or the ratio of active to inactive users. Understanding your
                  load characteristics is essential for proper capacity planning.
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-tertiary/50 rounded-lg border border-subtle">
                    <div className="text-2xl font-bold text-blue-400 mb-1">RPS</div>
                    <div className="text-sm text-muted">Requests Per Second</div>
                  </div>
                  <div className="p-4 bg-tertiary/50 rounded-lg border border-subtle">
                    <div className="text-2xl font-bold text-purple-400 mb-1">R/W</div>
                    <div className="text-sm text-muted">Read/Write Ratio</div>
                  </div>
                  <div className="p-4 bg-tertiary/50 rounded-lg border border-subtle">
                    <div className="text-2xl font-bold text-green-400 mb-1">DAU</div>
                    <div className="text-sm text-muted">Daily Active Users</div>
                  </div>
                  <div className="p-4 bg-tertiary/50 rounded-lg border border-subtle">
                    <div className="text-2xl font-bold text-cyan-400 mb-1">P99</div>
                    <div className="text-sm text-muted">99th Percentile</div>
                  </div>
                </div>
              </div>

              {/* Approaches for Coping */}
              <div className="glass--card p-8">
                <h3 className="text-xl font-semibold mb-4">Approaches for Coping with Load</h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-tertiary/30 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30 shrink-0">
                      <span className="text-blue-400 font-bold">V</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Vertical Scaling (Scale Up)</h4>
                      <p className="text-secondary text-sm">
                        Move to a more powerful machine. Simple but has an upper limit.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-tertiary/30 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shrink-0">
                      <span className="text-purple-400 font-bold">H</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Horizontal Scaling (Scale Out)</h4>
                      <p className="text-secondary text-sm">
                        Distribute the load across multiple machines. More complex but theoretically unbounded.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintainability Section */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Maintainability: Three Keys</h2>

            <div className="space-y-6">
              <div className="glass--card p-6">
                <h3 className="text-lg font-semibold mb-3 text-green-400">Operability</h3>
                <p className="text-secondary text-sm">
                  Making life easy for operations teams. Good monitoring, automation, and documentation
                  ensure that the system can be maintained and debugged efficiently.
                </p>
              </div>

              <div className="glass--card p-6">
                <h3 className="text-lg font-semibold mb-3 text-blue-400">Simplicity</h3>
                <p className="text-secondary text-sm">
                  Managing complexity. Abstractions, clean code, and appropriate design patterns make
                  systems easier to understand and modify.
                </p>
              </div>

              <div className="glass--card p-6">
                <h3 className="text-lg font-semibold mb-3 text-purple-400">Evolvability</h3>
                <p className="text-secondary text-sm">
                  Making change easy. Agile design, loose coupling, and extensibility ensure that the
                  system can adapt to changing requirements over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container">
          <div className="flex justify-between items-center">
            <Link href="/part-i" className="button">
              ← Part I: Foundations
            </Link>
            <Link href="/chapter-2" className="button button--primary">
              Chapter 2: Data Models →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
