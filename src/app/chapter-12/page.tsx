'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Chapter12() {
  const [animationComplete, setAnimationComplete] = useState(false);
  const [showDataflow, setShowDataflow] = useState(false);
  const [activeStage, setActiveStage] = useState<0 | 1 | 2 | 3 | 4>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showDataflow) {
      const interval = setInterval(() => {
        setActiveStage(prev => (prev < 4 ? (prev + 1 as 0 | 1 | 2 | 3 | 4) : 0));
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [showDataflow]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full filter blur-[128px]" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500 rounded-full filter blur-[128px]" />
        </div>

        <div className="max-w-4xl mx-auto relative">
          <Link href="/" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            Part III: Derived Data — Chapter 12
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
            The Future of Data Systems
          </h1>

          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
            How batch and stream processing are converging. Understanding dataflow concepts, Lambda architecture, and building integrated data systems.
          </p>
        </div>
      </section>

      {/* Completion Banner */}
      <section className="max-w-4xl mx-auto px-6 mb-12">
        <div className={`glass-card rounded-2xl p-8 bg-gradient-to-r from-cyan-950/80 via-teal-950/80 to-cyan-950/80 border border-cyan-500/50 transition-all duration-1000 ${animationComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-cyan-400">Congratulations! You've Completed the Journey</h2>
              <p className="text-slate-300">
                You've explored all 12 chapters of Designing Data-Intensive Applications.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-slate-900/50 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-1">12</div>
              <div className="text-sm text-slate-400">Chapters Covered</div>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-teal-400 mb-1">3</div>
              <div className="text-sm text-slate-400">Major Parts</div>
            </div>
            <div className="bg-slate-900/50 rounded-lg p-4 text-center">
              <div className="text-3xl font-bold text-green-400 mb-1">∞</div>
              <div className="text-sm text-slate-400">Knowledge Gained</div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        {/* Data Integration */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Data Integration</h2>
          <p className="text-slate-300 mb-6">
            Modern applications need to combine data from multiple sources: databases, caches, search indexes, and analytics systems. The challenge is maintaining consistency across all these derived datasets.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
            <div className="text-sm text-slate-400 mb-4">The Data Integration Problem</div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-blue-400 text-xs">DB</span>
                  </div>
                  <span>Primary Database</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-purple-400 text-xs">IDX</span>
                  </div>
                  <span>Search Index</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-green-400 text-xs">AN</span>
                  </div>
                  <span>Analytics</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-yellow-400 text-xs">CH</span>
                  </div>
                  <span>Cache Layer</span>
                </div>
              </div>
              <div className="text-slate-400 text-sm">
                <div className="text-cyan-400 mb-2">Challenge:</div>
                <p className="mb-4">How do we keep all these systems in sync when writes occur?</p>
                <div className="text-cyan-400 mb-2">Solutions:</div>
                <ul className="space-y-1 text-slate-300">
                  <li>• Dual writes (problematic)</li>
                  <li>• Change Data Capture (CDC)</li>
                  <li>• Event sourcing + derivatives</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Lambda Architecture */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Lambda Architecture</h2>
          <p className="text-slate-300 mb-6">
            Nathan Marz&apos;s Lambda Architecture combines batch and stream processing to provide comprehensive results: batch for accuracy, stream for low latency.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 mb-6">
            <div className="text-sm text-slate-400 mb-4">Three Layers of Lambda</div>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-400">1</span>
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">Batch Layer</div>
                  <div className="text-slate-400 text-sm">Master dataset, precomputed views, handles arbitrary accuracy</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-green-400">2</span>
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">Serving Layer</div>
                  <div className="text-slate-400 text-sm">Low-latency queries, batched views indexed for quick access</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-cyan-400">3</span>
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">Speed Layer</div>
                  <div className="text-slate-400 text-sm">Real-time processing, handles recent data not yet in batch</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
            <div className="text-sm text-slate-400 mb-3">Critique</div>
            <p className="text-slate-300 text-sm">
              While Lambda architecture was influential, it requires maintaining two code paths (batch and stream). Modern systems like Apache Flink can handle both batch and stream with a single framework.
            </p>
          </div>
        </div>

        {/* Unifying Batch and Stream */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Unifying Batch and Stream</h2>
          <p className="text-slate-300 mb-6">
            The convergence of batch and stream processing reveals that streaming is the more fundamental concept. Batch is just streaming with bounded data.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
              <div className="text-white font-semibold mb-3">Old Thinking</div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>• Batch and stream are different</li>
                <li>• Batch = accurate, high latency</li>
                <li>• Stream = approximate, low latency</li>
                <li>• Need separate systems</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/30">
              <div className="text-cyan-400 font-semibold mb-3">New Thinking</div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>• Stream is fundamental</li>
                <li>• Batch = finite stream</li>
                <li>• Streaming can be exactly-once</li>
                <li>• One framework for both</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Dataflow Visualization */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Dataflow: The Unifying Concept</h2>
          <p className="text-slate-300 mb-6">
            Dataflow represents the computation as a directed acyclic graph (DAG) where nodes process data and edges represent data flowing between them.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Derived Data Computation</h3>
              <button
                onClick={() => {
                  setShowDataflow(!showDataflow);
                  setActiveStage(0);
                }}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium transition-colors"
              >
                {showDataflow ? 'Reset' : 'Animate'}
              </button>
            </div>

            {/* Dataflow Diagram */}
            <div className="relative min-h-[200px]">
              {/* Input Sources */}
              <div className="flex justify-center gap-12 mb-8">
                <div className={`text-center transition-all duration-500 ${activeStage >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <div className="w-16 h-16 bg-slate-800 rounded-lg border-2 border-blue-500/50 flex items-center justify-center mb-2 mx-auto">
                    <span className="text-blue-400 text-xs">DB</span>
                  </div>
                  <div className="text-xs text-slate-400">Database</div>
                </div>
                <div className={`text-center transition-all duration-500 delay-100 ${activeStage >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <div className="w-16 h-16 bg-slate-800 rounded-lg border-2 border-purple-500/50 flex items-center justify-center mb-2 mx-auto">
                    <span className="text-purple-400 text-xs">API</span>
                  </div>
                  <div className="text-xs text-slate-400">API Events</div>
                </div>
              </div>

              {/* Arrows to CDC */}
              <div className="flex justify-center mb-4">
                <div className={`w-0.5 h-12 bg-gradient-to-b from-blue-500 to-cyan-500 ${activeStage >= 1 ? 'animate-pulse' : 'opacity-30'}`} />
              </div>

              {/* CDC Layer */}
              <div className={`text-center mb-6 transition-all duration-500 ${activeStage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="w-24 h-16 bg-slate-800 rounded-lg border-2 border-cyan-500/50 flex items-center justify-center mb-2 mx-auto">
                  <span className="text-cyan-400 text-xs">CDC</span>
                </div>
                <div className="text-xs text-slate-400">Change Stream</div>
              </div>

              {/* Arrows to Processors */}
              <div className="flex justify-center mb-4">
                <div className={`w-0.5 h-12 bg-gradient-to-b from-cyan-500 to-teal-500 ${activeStage >= 2 ? 'animate-pulse' : 'opacity-30'}`} />
              </div>

              {/* Processing Layer */}
              <div className={`flex justify-center gap-8 mb-6 transition-all duration-500 ${activeStage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="text-center">
                  <div className="w-20 h-16 bg-slate-800 rounded-lg border-2 border-teal-500/50 flex items-center justify-center mb-2">
                    <span className="text-teal-400 text-xs">Batch</span>
                  </div>
                  <div className="text-xs text-slate-400">Batch View</div>
                </div>
                <div className="text-center">
                  <div className="w-20 h-16 bg-slate-800 rounded-lg border-2 border-green-500/50 flex items-center justify-center mb-2">
                    <span className="text-green-400 text-xs">Stream</span>
                  </div>
                  <div className="text-xs text-slate-400">Stream View</div>
                </div>
              </div>

              {/* Arrows to Outputs */}
              <div className="flex justify-center mb-4">
                <div className={`w-0.5 h-12 bg-gradient-to-b from-teal-500 to-yellow-500 ${activeStage >= 3 ? 'animate-pulse' : 'opacity-30'}`} />
              </div>

              {/* Output Stores */}
              <div className={`flex justify-center gap-8 transition-all duration-500 ${activeStage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="text-center">
                  <div className="w-20 h-16 bg-slate-800 rounded-lg border-2 border-yellow-500/50 flex items-center justify-center mb-2">
                    <span className="text-yellow-400 text-xs">IDX</span>
                  </div>
                  <div className="text-xs text-slate-400">Search Index</div>
                </div>
                <div className="text-center">
                  <div className="w-20 h-16 bg-slate-800 rounded-lg border-2 border-orange-500/50 flex items-center justify-center mb-2">
                    <span className="text-orange-400 text-xs">AN</span>
                  </div>
                  <div className="text-xs text-slate-400">Analytics</div>
                </div>
              </div>

              {/* Final indicator */}
              {activeStage >= 4 && (
                <div className="text-center mt-6 animate-pulse">
                  <div className="inline-flex items-center gap-2 bg-green-900/30 border border-green-500/50 rounded-full px-4 py-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-green-400 text-sm">System Consistent</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Final Thoughts */}
        <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-cyan-950/50 to-slate-900/50 border border-cyan-500/30 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Building Reliable Data Systems</h2>
          <p className="text-slate-300 mb-6">
            Throughout this book, we&apos;ve explored the fundamental concepts of data systems. The key insight is that many architectural decisions are trade-offs rather than absolute right or wrong choices.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50">
              <div className="text-white font-semibold mb-3">Key Principles</div>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• Understand your requirements</li>
                <li>• Embrace derived data</li>
                <li>• Design for failure</li>
                <li>• Test and measure</li>
              </ul>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50">
              <div className="text-white font-semibold mb-3">Tools Keep Evolving</div>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• Fundamentals endure</li>
                <li>• Implementations change</li>
                <li>• New paradigms emerge</li>
                <li>• Keep learning</li>
              </ul>
            </div>
          </div>

          <div className="text-center py-6">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-2">
              Thank you for joining this journey!
            </div>
            <p className="text-slate-400">
              The best way to learn is to build. Go design something amazing.
            </p>
          </div>
        </div>

        {/* Complete Journey */}
        <div className="glass-card rounded-2xl p-8 bg-gradient-to-r from-cyan-950 via-teal-950 to-cyan-950 border-2 border-cyan-500/50">
          <h2 className="text-2xl font-bold mb-6 text-center text-cyan-400">Your Complete Journey</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50">
              <div className="text-sm text-cyan-400 font-semibold mb-3">Part I: Foundations</div>
              <ul className="space-y-1 text-xs text-slate-400">
                <li>Ch 1: Reliable, Scalable, Maintainable</li>
                <li>Ch 2: Data Models</li>
                <li>Ch 3: Storage & Retrieval</li>
                <li>Ch 4: Encoding & Evolution</li>
              </ul>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50">
              <div className="text-sm text-teal-400 font-semibold mb-3">Part II: Distributed Data</div>
              <ul className="space-y-1 text-xs text-slate-400">
                <li>Ch 5: Replication</li>
                <li>Ch 6: Partitioning</li>
                <li>Ch 7: Transactions</li>
                <li>Ch 8: Problems with Distributed</li>
                <li>Ch 9: Consistency & Consensus</li>
              </ul>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50">
              <div className="text-sm text-green-400 font-semibold mb-3">Part III: Derived Data</div>
              <ul className="space-y-1 text-xs text-slate-400">
                <li>Ch 10: Batch Processing</li>
                <li>Ch 11: Stream Processing</li>
                <li>Ch 12: The Future</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link href="/" className="inline-flex items-center px-6 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium transition-colors">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Return Home
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-800">
          <Link href="/chapter-11" className="flex items-center text-slate-400 hover:text-cyan-400 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Chapter 11: Stream Processing
          </Link>
          <Link href="/" className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors">
            Home
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
