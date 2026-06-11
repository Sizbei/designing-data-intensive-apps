'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Chapter10() {
  const [mapPhase, setMapPhase] = useState<'idle' | 'mapping' | 'sorting' | 'reducing' | 'complete'>('idle');
  const [inputData] = useState([
    'doc1: the quick brown fox',
    'doc2: jumps over the lazy dog',
    'doc3: the quick brown dog',
  ]);

  const runMapReduce = () => {
    setMapPhase('mapping');
    setTimeout(() => setMapPhase('sorting'), 1500);
    setTimeout(() => setMapPhase('reducing'), 3000);
    setTimeout(() => setMapPhase('complete'), 5000);
  };

  const resetDemo = () => {
    setMapPhase('idle');
  };

  const mapOutput = [
    { doc: 'doc1', word: 'the' },
    { doc: 'doc1', word: 'quick' },
    { doc: 'doc1', word: 'brown' },
    { doc: 'doc1', word: 'fox' },
    { doc: 'doc2', word: 'jumps' },
    { doc: 'doc2', word: 'over' },
    { doc: 'doc2', word: 'the' },
    { doc: 'doc2', word: 'lazy' },
    { doc: 'doc2', word: 'dog' },
    { doc: 'doc3', word: 'the' },
    { doc: 'doc3', word: 'quick' },
    { doc: 'doc3', word: 'brown' },
    { doc: 'doc3', word: 'dog' },
  ];

  const reduceOutput = [
    { word: 'brown', count: 2 },
    { word: 'dog', count: 2 },
    { word: 'fox', count: 1 },
    { word: 'jumps', count: 1 },
    { word: 'lazy', count: 1 },
    { word: 'over', count: 1 },
    { word: 'quick', count: 2 },
    { word: 'the', count: 3 },
  ];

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
            Part III: Derived Data — Chapter 10
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
            Batch Processing
          </h1>

          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
            Processing large datasets with Unix philosophy, MapReduce, Hadoop, and Spark. Understanding how distributed batch processing systems transform data at scale.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        {/* Unix Philosophy */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">The Unix Philosophy</h2>
          <p className="text-slate-300 mb-6">
            Unix pioneered a powerful approach to data processing: small, focused programs that read from stdin, transform data, and write to stdout. This composability enables building complex pipelines from simple tools.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 font-mono text-sm">
            <div className="text-cyan-400 mb-2"># Example: Analyzing web server logs</div>
            <div className="text-slate-300">
              <span className="text-green-400">cat</span> access.log <span className="text-slate-500">|</span>{' '}
              <span className="text-green-400">grep</span> <span className="text-yellow-300">&apos;&quot;GET /api&quot;</span> <span className="text-slate-500">|</span>{' '}
              <span className="text-green-400">awk</span> <span className="text-yellow-300">&apos;{'{'}print $7{'}'}&apos;</span> <span className="text-slate-500">|</span>{' '}
              <span className="text-green-400">sort</span> <span className="text-slate-500">|</span>{' '}
              <span className="text-green-400">uniq</span> -c <span className="text-slate-500">|</span>{' '}
              <span className="text-green-400">sort</span> -rn
            </div>
          </div>
        </div>

        {/* MapReduce */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">MapReduce</h2>
          <p className="text-slate-300 mb-6">
            Google&apos;s MapReduce popularized distributed batch processing. It abstracts away the complexity of distributed computing: you write map and reduce functions, the framework handles parallelization, fault tolerance, and data distribution.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20">
              <div className="text-cyan-400 font-semibold mb-2">Map</div>
              <div className="text-slate-400 text-sm">Emit key-value pairs for each input record</div>
              <div className="mt-3 font-mono text-xs text-slate-300">
                (document, text) → [(word, 1), (word, 1), ...]
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20">
              <div className="text-cyan-400 font-semibold mb-2">Shuffle & Sort</div>
              <div className="text-slate-400 text-sm">Group all values by key</div>
              <div className="mt-3 font-mono text-xs text-slate-300">
                word1 → [1, 1, 1]<br/>
                word2 → [1, 1]
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20">
              <div className="text-cyan-400 font-semibold mb-2">Reduce</div>
              <div className="text-slate-400 text-sm">Aggregate values per key</div>
              <div className="mt-3 font-mono text-xs text-slate-300">
                (word, [1, 1, 1]) → (word, 3)
              </div>
            </div>
          </div>

          {/* MapReduce Visualization */}
          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Word Count Example</h3>
              <div className="flex gap-3">
                {mapPhase === 'idle' && (
                  <button
                    onClick={runMapReduce}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium transition-colors"
                  >
                    Run Job
                  </button>
                )}
                {mapPhase === 'complete' && (
                  <button
                    onClick={resetDemo}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Input */}
            <div className="mb-6">
              <div className="text-sm text-slate-400 mb-2">Input Documents</div>
              <div className="space-y-1">
                {inputData.map((doc, i) => (
                  <div key={i} className="font-mono text-sm bg-slate-800/50 px-3 py-2 rounded text-slate-300">
                    {doc}
                  </div>
                ))}
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center mb-6">
              <svg className="w-6 h-6 text-cyan-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>

            {/* Map Phase */}
            <div className={`mb-6 transition-opacity duration-500 ${mapPhase === 'idle' ? 'opacity-30' : 'opacity-100'}`}>
              <div className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <span>Map Phase</span>
                {mapPhase === 'mapping' && (
                  <span className="w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
                )}
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 font-mono text-xs text-slate-300 max-h-32 overflow-auto">
                {mapPhase !== 'idle' ? mapOutput.map((item, i) => (
                  <div key={i} className="text-slate-400">
                    Emit: ({JSON.stringify(item.word)}, 1)
                  </div>
                )) : <span className="text-slate-500">Waiting...</span>}
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center mb-6">
              <svg className={`w-6 h-6 text-cyan-500 ${mapPhase !== 'idle' && mapPhase !== 'mapping' ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>

            {/* Shuffle/Sort Phase */}
            <div className={`mb-6 transition-opacity duration-500 ${mapPhase === 'sorting' || mapPhase === 'reducing' || mapPhase === 'complete' ? 'opacity-100' : 'opacity-30'}`}>
              <div className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <span>Shuffle & Sort (by key)</span>
                {mapPhase === 'sorting' && (
                  <span className="w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
                )}
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 font-mono text-xs text-slate-300 max-h-32 overflow-auto">
                {mapPhase === 'sorting' || mapPhase === 'reducing' || mapPhase === 'complete' ? (
                  <div>
                    <div className="text-cyan-400">brown: [1, 1]</div>
                    <div className="text-cyan-400">dog: [1, 1]</div>
                    <div className="text-cyan-400">fox: [1]</div>
                    <div className="text-cyan-400">jumps: [1]</div>
                    <div className="text-cyan-400">lazy: [1]</div>
                    <div className="text-cyan-400">over: [1]</div>
                    <div className="text-cyan-400">quick: [1, 1]</div>
                    <div className="text-cyan-400">the: [1, 1, 1]</div>
                  </div>
                ) : <span className="text-slate-500">Waiting...</span>}
              </div>
            </div>

            {/* Arrow */}
            <div className="flex justify-center mb-6">
              <svg className={`w-6 h-6 text-cyan-500 ${mapPhase === 'reducing' ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>

            {/* Reduce Phase */}
            <div className={`transition-opacity duration-500 ${mapPhase === 'reducing' || mapPhase === 'complete' ? 'opacity-100' : 'opacity-30'}`}>
              <div className="text-sm text-slate-400 mb-2 flex items-center gap-2">
                <span>Reduce Phase</span>
                {mapPhase === 'reducing' && (
                  <span className="w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
                )}
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                {mapPhase === 'reducing' || mapPhase === 'complete' ? (
                  <div className="font-mono text-sm space-y-1">
                    {reduceOutput.map((item, i) => (
                      <div key={i} className="text-green-400">
                        {item.word}: {item.count}
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-500 text-sm">Waiting...</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reduce-Side Joins */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Reduce-Side Joins</h2>
          <p className="text-slate-300 mb-6">
            The most common join pattern in MapReduce. Each mapper reads one input table and emits join key-value pairs. The reducer receives all records for a key and performs the actual join logic.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 mb-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-slate-400 mb-3">Users Dataset</div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-400 border-b border-slate-700">
                      <th className="pb-2">id</th>
                      <th className="pb-2">name</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-300">
                    <tr><td className="py-2">1</td><td>Alice</td></tr>
                    <tr><td className="py-2">2</td><td>Bob</td></tr>
                    <tr><td className="py-2">3</td><td>Carol</td></tr>
                  </tbody>
                </table>
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-3">Events Dataset</div>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-400 border-b border-slate-700">
                      <th className="pb-2">user_id</th>
                      <th className="pb-2">action</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-300">
                    <tr><td className="py-2">1</td><td>login</td></tr>
                    <tr><td className="py-2">2</td><td>purchase</td></tr>
                    <tr><td className="py-2">1</td><td>logout</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="text-center text-cyan-400 mb-6">
            ↓ After MapReduce: Join by user_id ↓
          </div>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-cyan-500/30">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-cyan-400 border-b border-slate-700">
                  <th className="pb-2">user_id</th>
                  <th className="pb-2">name</th>
                  <th className="pb-2">action</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr><td className="py-2">1</td><td>Alice</td><td>login</td></tr>
                <tr><td className="py-2">1</td><td>Alice</td><td>logout</td></tr>
                <tr><td className="py-2">2</td><td>Bob</td><td>purchase</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Hadoop & Spark */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Beyond MapReduce: Hadoop & Spark</h2>
          <p className="text-slate-300 mb-6">
            While MapReduce pioneered distributed data processing, modern frameworks like Apache Spark offer more powerful abstractions and better performance for iterative algorithms.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
              <div className="text-lg font-semibold text-white mb-3">Hadoop MapReduce</div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>• Disk-based intermediate storage</li>
                <li>• High latency, fault-tolerant</li>
                <li>• Good for one-pass ETL</li>
                <li>• Mature ecosystem (Hive, Pig)</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/30">
              <div className="text-lg font-semibold text-cyan-400 mb-3">Apache Spark</div>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>• In-memory data processing</li>
                <li>• Rich APIs (SQL, streaming, ML)</li>
                <li>• Efficient for iterative workloads</li>
                <li>• Built-in DAG optimizer</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-cyan-950/50 to-slate-900/50 border border-cyan-500/30">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Key Takeaways</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>Batch processing builds derived datasets from input data — a different paradigm than transactional systems.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>MapReduce provides a simple programming model for distributed computation, handling parallelization and fault tolerance.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>Reduce-side joins are the workhorse for combining large datasets in batch jobs.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>Modern frameworks like Spark extend these concepts with richer APIs and better performance.</span>
            </li>
          </ul>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-800">
          <Link href="/chapter-9" className="flex items-center text-slate-400 hover:text-cyan-400 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Chapter 9: Consistency
          </Link>
          <Link href="/chapter-11" className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors">
            Chapter 11: Stream Processing
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
