'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';

export default function Chapter11() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [events, setEvents] = useState<Array<{ id: number; type: string; value: string; timestamp: number }>>([]);
  const [aggregatedData, setAggregatedData] = useState<Record<string, number>>({});
  const eventCounter = useRef<number>(0);

  const eventTypes = ['user_login', 'page_view', 'purchase', 'logout', 'search'];

  const generateEvent = () => {
    const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    const value = type === 'search' ? `query_${Math.floor(Math.random() * 100)}` : `user_${Math.floor(Math.random() * 1000)}`;
    return {
      id: eventCounter.current++,
      type,
      value,
      timestamp: Date.now(),
    };
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStreaming) {
      interval = setInterval(() => {
        const newEvent = generateEvent();
        setEvents(prev => [...prev.slice(-9), newEvent]);
        setAggregatedData(prev => ({
          ...prev,
          [newEvent.type]: (prev[newEvent.type] || 0) + 1,
        }));
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isStreaming]);

  const resetStream = () => {
    setEvents([]);
    setAggregatedData({});
    eventCounter.current = 0;
  };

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
            Part III: Derived Data — Chapter 11
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
            Stream Processing
          </h1>

          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl">
            Processing events in real-time with message passing, Kafka, change data capture, and event sourcing. Understanding how stream processing complements batch processing.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 pb-24">
        {/* Message Passing */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Message Passing</h2>
          <p className="text-slate-300 mb-6">
            Unlike batch processing which operates on bounded datasets, stream processing handles unbounded sequences of events. Message passing systems provide the foundation for asynchronous communication between producers and consumers.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20">
              <div className="text-cyan-400 font-semibold mb-2">Producer</div>
              <div className="text-slate-400 text-sm mb-3">Writes events to the stream</div>
              <div className="font-mono text-xs text-slate-300 bg-slate-900/50 p-2 rounded">
                producer.send(event)
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20">
              <div className="text-cyan-400 font-semibold mb-2">Message Broker</div>
              <div className="text-slate-400 text-sm mb-3">Buffers and routes messages</div>
              <div className="font-mono text-xs text-slate-300 bg-slate-900/50 p-2 rounded">
                kafka / rabbitmq / pulsar
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-5 border border-cyan-500/20">
              <div className="text-cyan-400 font-semibold mb-2">Consumer</div>
              <div className="text-slate-400 text-sm mb-3">Processes events from stream</div>
              <div className="font-mono text-xs text-slate-300 bg-slate-900/50 p-2 rounded">
                consumer.subscribe()
              </div>
            </div>
          </div>
        </div>

        {/* Apache Kafka */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Apache Kafka</h2>
          <p className="text-slate-300 mb-6">
            Kafka is a distributed log that provides a durable, ordered record of events. It decouples producers from consumers, allowing multiple independent consumers to process the same events at their own pace.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 mb-6">
            <div className="text-sm text-slate-400 mb-4">Kafka Topic Structure</div>
            <div className="font-mono text-sm">
              <div className="text-cyan-400 mb-2">Topic: user-events</div>
              <div className="space-y-1">
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-slate-500 w-16">Offset 0</span>
                  <span className="bg-slate-800 px-3 py-1 rounded">{`{"userId": 1, "action": "login", "ts": 1699900000}`}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-slate-500 w-16">Offset 1</span>
                  <span className="bg-slate-800 px-3 py-1 rounded">{`{"userId": 2, "action": "view", "ts": 1699900001}`}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-slate-500 w-16">Offset 2</span>
                  <span className="bg-slate-800 px-3 py-1 rounded">{`{"userId": 1, "action": "purchase", "ts": 1699900002}`}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="text-slate-500 w-16">Offset 3</span>
                  <span className="bg-cyan-900/30 border border-cyan-500/30 px-3 py-1 rounded">{`{"userId": 3, "action": "search", "ts": 1699900003}`}</span>
                  <span className="text-cyan-400 text-xs">← Consumer position</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <div className="text-white font-semibold mb-2">Key Properties</div>
              <ul className="space-y-1 text-sm text-slate-400">
                <li>• Messages are immutable</li>
                <li>• Consumers control their position</li>
                <li>• Retention based on size/time</li>
                <li>• Partitioned for parallelism</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <div className="text-white font-semibold mb-2">Use Cases</div>
              <ul className="space-y-1 text-sm text-slate-400">
                <li>• Event-driven architectures</li>
                <li>• Log aggregation</li>
                <li>• Stream processing pipelines</li>
                <li>• CQRS & event sourcing</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Change Data Capture */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Change Data Capture (CDC)</h2>
          <p className="text-slate-300 mb-6">
            CDC captures all changes made to a database and makes them available as a stream of events. This allows you to derive data from the database in a way that stays up-to-date without polluting the database.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
            <div className="text-sm text-slate-400 mb-4">CDC Event Stream Example</div>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex items-start gap-3">
                <span className="text-green-400 bg-green-900/30 px-2 py-1 rounded text-xs mt-0.5">INSERT</span>
                <span className="text-slate-300">{`{"table": "users", "row": {"id": 42, "name": "Alice"}}`}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-yellow-400 bg-yellow-900/30 px-2 py-1 rounded text-xs mt-0.5">UPDATE</span>
                <span className="text-slate-300">{`{"table": "users", "old": {"id": 42, "name": "Alice"}, "new": {"id": 42, "name": "Alice Smith"}}`}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-400 bg-red-900/30 px-2 py-1 rounded text-xs mt-0.5">DELETE</span>
                <span className="text-slate-300">{`{"table": "users", "row": {"id": 42, "name": "Alice Smith"}}`}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Event Sourcing */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Event Sourcing</h2>
          <p className="text-slate-300 mb-6">
            Event sourcing stores the sequence of events that led to the current state, rather than just the current state itself. This provides an audit log and enables temporal queries, replay, and debugging.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50 mb-6">
            <div className="text-sm text-slate-400 mb-4">State vs Event Sourcing</div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-cyan-400 mb-3">Traditional (State)</div>
                <div className="bg-slate-800 rounded-lg p-3 font-mono text-xs">
                  <div className="text-slate-400">// Current state only</div>
                  <div className="text-slate-300 mt-2">
                    balance: $450
                  </div>
                </div>
              </div>
              <div>
                <div className="text-green-400 mb-3">Event Sourcing</div>
                <div className="bg-slate-800 rounded-lg p-3 font-mono text-xs">
                  <div className="text-slate-400">// Complete history</div>
                  <div className="text-slate-300 mt-2 space-y-1">
                    <div>AccountOpened($500)</div>
                    <div>Withdrawal($50)</div>
                  </div>
                  <div className="text-green-400 mt-2">→ balance: $450</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stream Processing Demo */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Stream Processing Pipeline</h2>
          <p className="text-slate-300 mb-6">
            Watch events flow through a stream processing pipeline. The system ingests events, performs aggregations, and maintains derived state in real-time.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Live Event Stream</h3>
              <div className="flex gap-3">
                {!isStreaming ? (
                  <button
                    onClick={() => setIsStreaming(true)}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium transition-colors"
                  >
                    Start Stream
                  </button>
                ) : (
                  <button
                    onClick={() => setIsStreaming(false)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg font-medium transition-colors"
                  >
                    Stop Stream
                  </button>
                )}
                <button
                  onClick={resetStream}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Pipeline Visualization */}
            <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4">
              <div className="flex items-center gap-4 min-w-max">
                {/* Source */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-slate-800 rounded-lg border-2 border-cyan-500/50 flex items-center justify-center mb-2">
                    <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="text-xs text-slate-400">Source</div>
                </div>

                {/* Arrow */}
                <div className={`w-16 h-0.5 bg-gradient-to-r from-cyan-500 to-teal-500 ${isStreaming ? 'animate-pulse' : ''}`} />

                {/* Process */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-slate-800 rounded-lg border-2 border-teal-500/50 flex items-center justify-center mb-2">
                    <svg className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  </div>
                  <div className="text-xs text-slate-400">Process</div>
                </div>

                {/* Arrow */}
                <div className={`w-16 h-0.5 bg-gradient-to-r from-teal-500 to-green-500 ${isStreaming ? 'animate-pulse' : ''}`} />

                {/* Sink */}
                <div className="text-center">
                  <div className="w-20 h-20 bg-slate-800 rounded-lg border-2 border-green-500/50 flex items-center justify-center mb-2">
                    <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7C5 4 4 5 4 7z" />
                    </svg>
                  </div>
                  <div className="text-xs text-slate-400">Sink</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Incoming Events */}
              <div>
                <div className="text-sm text-slate-400 mb-3">Incoming Events</div>
                <div className="bg-slate-800/50 rounded-lg p-4 space-y-2 min-h-[200px] max-h-[300px] overflow-auto">
                  {events.length === 0 ? (
                    <div className="text-slate-500 text-sm text-center py-8">
                      {isStreaming ? 'Waiting for events...' : 'Start the stream to see events'}
                    </div>
                  ) : (
                    events.map((event, i) => (
                      <div
                        key={event.id}
                        className="text-xs font-mono bg-slate-900/50 p-2 rounded border border-slate-700 animate-in fade-in slide-in-from-top-2 duration-300"
                        style={{ animationDelay: `${i * 50}ms` }}
                      >
                        <span className="text-cyan-400">{event.type}</span>
                        <span className="text-slate-500 ml-2">{event.value}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Aggregated Results */}
              <div>
                <div className="text-sm text-slate-400 mb-3">Aggregated Counters</div>
                <div className="bg-slate-800/50 rounded-lg p-4 min-h-[200px]">
                  {Object.keys(aggregatedData).length === 0 ? (
                    <div className="text-slate-500 text-sm text-center py-8">
                      Waiting for data...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(aggregatedData).map(([type, count]) => (
                        <div key={type} className="flex items-center justify-between">
                          <span className="text-sm text-slate-300">{type}</span>
                          <div className="flex items-center gap-3">
                            <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-cyan-500 transition-all duration-500"
                                style={{ width: `${Math.min((count / Math.max(...Object.values(aggregatedData))) * 100, 100)}%` }}
                              />
                            </div>
                            <span className="text-cyan-400 font-mono text-sm w-8">{count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stream Joins */}
        <div className="glass-card rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Stream Joins</h2>
          <p className="text-slate-300 mb-6">
            Joining streams requires careful consideration of time windows. Stream-stream joins correlate events from multiple streams that occur within the same time interval.
          </p>

          <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
            <div className="text-sm text-slate-400 mb-4">Windowed Join Example</div>
            <div className="font-mono text-sm space-y-4">
              <div className="text-slate-300">
                <span className="text-cyan-400">Clicks Stream:</span> {`{userId, productId, ts}`}
              </div>
              <div className="text-slate-300">
                <span className="text-cyan-400">Purchases Stream:</span> {`{userId, productId, amount, ts}`}
              </div>
              <div className="text-slate-300 mt-4">
                <span className="text-green-400">Join Logic:</span> Find clicks that led to purchases within 1 hour
              </div>
              <div className="text-slate-300">
                <span className="text-yellow-400">Result:</span> {`{userId, productId, clickTs, purchaseTs, amount}`}
              </div>
            </div>
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-cyan-950/50 to-slate-900/50 border border-cyan-500/30">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Key Takeaways</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>Stream processing handles unbounded, continuous event streams rather than fixed datasets.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>Message brokers like Kafka provide durable, ordered logs that decouple producers from consumers.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>CDC and event sourcing enable building derived data systems from database changes.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0" />
              <span>Stream joins require careful handling of time windows and event ordering.</span>
            </li>
          </ul>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-800">
          <Link href="/chapter-10" className="flex items-center text-slate-400 hover:text-cyan-400 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Chapter 10: Batch Processing
          </Link>
          <Link href="/chapter-12" className="flex items-center text-cyan-400 hover:text-cyan-300 transition-colors">
            Chapter 12: The Future
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
