"use client";

import Link from "next/link";
import { useState } from "react";

const dataFormats = [
  {
    id: "json",
    name: "JSON",
    description: "JavaScript Object Notation - human-readable, widely supported",
    pros: ["Human readable", "Browser support", "Schema optional"],
    cons: ["Verbose", "No binary data", "Ambiguous types"],
    color: "yellow",
  },
  {
    id: "xml",
    name: "XML",
    description: "Extensible Markup Language - strict, verbose, with validation",
    pros: ["Schema validation", "Namespaces", "Mature tooling"],
    cons: ["Very verbose", "Complex parsing", "Less popular"],
    color: "orange",
  },
  {
    id: "protobuf",
    name: "Protocol Buffers",
    description: "Binary format from Google - compact, fast, with schemas",
    pros: ["Very compact", "Fast parsing", "Schema-driven", "Backward compatible"],
    cons: ["Not human readable", "Requires code generation", "Complex tooling"],
    color: "blue",
  },
  {
    id: "avro",
    name: "Avro",
    description: "Binary format from Hadoop - schema embedded with data",
    pros: ["Schema with data", "No code generation", "Dynamic typing", "Good compression"],
    cons: ["Less language support", "Complex reader semantics"],
    color: "purple",
  },
  {
    id: "thrift",
    name: "Thrift",
    description: "Cross-language RPC framework from Facebook",
    pros: ["Multi-language", "RPC integration", "Flexible"],
    cons: ["Less popular", "Complex setup"],
    color: "cyan",
  },
];

const dataflowPatterns = [
  {
    id: "database",
    name: "Database to Database",
    icon: "🗄️",
    description: "Replication, ETL, change data capture",
  },
  {
    id: "services",
    name: "Through Services",
    icon: "🔌",
    description: "REST, RPC, GraphQL APIs",
  },
  {
    id: "messages",
    name: "Message Passing",
    icon: "📨",
    description: "Kafka, RabbitMQ, event-driven",
  },
];

const colorMap = {
  yellow: { bg: "bg-yellow-500/20", border: "border-yellow-500/30", text: "text-yellow-400" },
  orange: { bg: "bg-orange-500/20", border: "border-orange-500/30", text: "text-orange-400" },
  blue: { bg: "bg-blue-500/20", border: "border-blue-500/30", text: "text-blue-400" },
  purple: { bg: "bg-purple-500/20", border: "border-purple-500/30", text: "text-purple-400" },
  cyan: { bg: "bg-cyan-500/20", border: "border-cyan-500/30", text: "text-cyan-400" },
};

export default function Chapter4Page() {
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);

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
              <div className="w-16 h-16 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
                <span className="text-2xl font-display font-bold text-amber-400">4</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Chapter Four</p>
                <h1 className="text-3xl md:text-4xl font-bold">Encoding and Evolution</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed">
              Applications change, and data formats need to evolve with them. How do we
              maintain compatibility as systems evolve? This chapter explores encoding
              formats and dataflow patterns that enable change without breaking.
            </p>
          </div>
        </div>
      </section>

      {/* Data Formats */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-6xl">
            <h2 className="text-2xl font-bold mb-8">Data Encoding Formats</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dataFormats.map((format) => {
                const colors = colorMap[format.color as keyof typeof colorMap];
                return (
                  <div
                    key={format.id}
                    onClick={() => setSelectedFormat(selectedFormat === format.id ? null : format.id)}
                    className={`glass--card p-6 cursor-pointer transition-all ${
                      selectedFormat === format.id ? "ring-2 ring-amber-500/50" : ""
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center border ${colors.border} mb-4`}>
                      <span className={`text-xl font-display font-bold ${colors.text}`}>{format.name[0]}</span>
                    </div>

                    <h3 className="text-lg font-bold mb-2">{format.name}</h3>
                    <p className="text-secondary text-sm mb-4">{format.description}</p>

                    {selectedFormat === format.id && (
                      <div className="space-y-4 pt-4 border-t border-subtle">
                        <div>
                          <span className="text-xs text-green-400 font-medium">Pros:</span>
                          <ul className="text-xs text-muted mt-1 space-y-1">
                            {format.pros.map((pro, i) => (
                              <li key={i}>• {pro}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span className="text-xs text-red-400 font-medium">Cons:</span>
                          <ul className="text-xs text-muted mt-1 space-y-1">
                            {format.cons.map((con, i) => (
                              <li key={i}>• {con}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Schema Comparison */}
            {selectedFormat && (
              <div className="mt-8 glass--card p-8">
                <h3 className="text-xl font-bold mb-4">Schema-Driven Evolution</h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                    <h4 className="font-semibold text-green-400 mb-2">Forward Compatibility</h4>
                    <p className="text-secondary text-sm">
                      Old code can read data written by new code. Critical for rolling deployments
                      where you have mixed versions running.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                    <h4 className="font-semibold text-blue-400 mb-2">Backward Compatibility</h4>
                    <p className="text-secondary text-sm">
                      New code can read data written by old code. Essential for gradual migrations
                      and zero-downtime upgrades.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Dataflow Patterns */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Modes of Dataflow</h2>

            <div className="space-y-4">
              {dataflowPatterns.map((pattern) => (
                <div
                  key={pattern.id}
                  onClick={() => setSelectedPattern(selectedPattern === pattern.id ? null : pattern.id)}
                  className={`glass--card p-6 cursor-pointer transition-all ${
                    selectedPattern === pattern.id ? "ring-2 ring-purple-500/50" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 text-2xl">
                      {pattern.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold">{pattern.name}</h3>
                      <p className="text-secondary text-sm">{pattern.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* REST vs RPC Detail */}
            {selectedPattern === "services" && (
              <div className="mt-6 glass--card p-8">
                <h3 className="text-xl font-bold mb-4">REST vs RPC vs GraphQL</h3>

                <div className="space-y-4">
                  <div className="p-4 bg-tertiary/50 rounded-lg">
                    <h4 className="font-semibold text-blue-400 mb-2">REST</h4>
                    <p className="text-secondary text-sm">
                      Resource-oriented, uses HTTP verbs, stateless. Good for public APIs
                      and caching, but can require multiple round trips.
                    </p>
                  </div>
                  <div className="p-4 bg-tertiary/50 rounded-lg">
                    <h4 className="font-semibold text-green-400 mb-2">RPC</h4>
                    <p className="text-secondary text-sm">
                      Action-oriented, local procedure call semantics. Efficient for internal
                      services but less standard than REST.
                    </p>
                  </div>
                  <div className="p-4 bg-tertiary/50 rounded-lg">
                    <h4 className="font-semibold text-purple-400 mb-2">GraphQL</h4>
                    <p className="text-secondary text-sm">
                      Query language for APIs. Clients request exactly what they need, reducing
                      over-fetching. Complex but powerful.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Compatibility Checklist */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Compatibility Checklist</h2>

            <div className="glass--card p-8">
              <p className="text-secondary mb-6">
                When evolving your data formats, consider these compatibility requirements:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-green-400">Encoding Format</h4>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Supports optional fields
                  </label>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Handles unknown fields gracefully
                  </label>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Schema versioning strategy
                  </label>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Documentation of changes
                  </label>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-blue-400">Dataflow Protocol</h4>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Version negotiation
                  </label>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Graceful degradation
                  </label>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Canaries and gradual rollout
                  </label>
                  <label className="flex items-center gap-3 text-sm text-muted cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    Monitoring compatibility
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part I Completion */}
      <section className="py-16 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 border-y border-subtle">
        <div className="content-container">
          <div className="max-w-4xl text-center">
            <div className="text-4xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-4">Part I Complete!</h2>
            <p className="text-secondary mb-8">
              You've covered the foundations of data systems: reliability, scalability,
              maintainability, data models, storage engines, and encoding evolution.
              Ready to explore distributed systems?
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/interactive-lab" className="button">
                Practice in Lab
              </Link>
              <Link href="/part-ii" className="button button--primary">
                Start Part II →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container">
          <div className="flex justify-between items-center">
            <Link href="/chapter-3" className="button">
              ← Chapter 3
            </Link>
            <Link href="/part-ii" className="button button--primary">
              Part II: Distributed Data →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
