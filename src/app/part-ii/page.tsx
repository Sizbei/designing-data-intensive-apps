import Link from "next/link";

const chapters = [
  {
    number: 5,
    title: "Replication",
    description: "Learn how to keep data consistent across multiple nodes.",
    topics: ["Leader-follower", "Multi-leader", "Leaderless", "Consistency issues"],
    color: "purple",
  },
  {
    number: 6,
    title: "Partitioning",
    description: "Understand how to split data across nodes for scalability.",
    topics: ["Key range vs hash", "Secondary indexes", "Rebalancing", "Request routing"],
    color: "purple",
  },
  {
    number: 7,
    title: "Transactions",
    description: "Explore the concept of transactions and isolation levels.",
    topics: ["ACID properties", "Isolation levels", "Serializability", "Distributed transactions"],
    color: "purple",
  },
  {
    number: 8,
    title: "The Trouble with Distributed Systems",
    description: "Understand the fundamental challenges of distributed computing.",
    topics: ["Unreliable networks", "Clocks and time", "Process pauses", "Knowledge and truth"],
    color: "purple",
  },
  {
    number: 9,
    title: "Consistency and Consensus",
    description: "Deep dive into consistency models and consensus algorithms.",
    topics: ["Linearizability", "Causal consistency", "Consensus protocols", "Membership services"],
    color: "purple",
  },
];

const colorMap = {
  purple: { bg: "bg-purple-500/20", border: "border-purple-500/30", text: "text-purple-400", dot: "bg-purple-400" },
};

export default function PartIIPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="py-16 border-b border-subtle">
        <div className="content-container">
          <Link href="/" className="button mb-8 inline-flex">
            ← Back to Home
          </Link>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                <span className="text-3xl font-display font-bold text-purple-400">II</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Part Two</p>
                <h1 className="text-4xl md:text-5xl font-bold">Distributed Data</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed mb-8">
              In a distributed system, there are many more things that can go wrong: networks can
              fault, clocks can desynchronize, and nodes can fail independently. These chapters
              explore the techniques used to build reliable distributed systems despite these
              challenges.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-purple-400 mb-1">5</div>
                <div className="text-sm text-muted">Chapters</div>
              </div>
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-cyan-400 mb-1">20+</div>
                <div className="text-sm text-muted">Interactive Demos</div>
              </div>
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">~4hr</div>
                <div className="text-sm text-muted">Estimated Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prerequisite Warning */}
      <section className="py-8 bg-amber-500/10 border-y border-amber-500/20">
        <div className="content-container">
          <div className="max-w-4xl flex items-start gap-4">
            <svg className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="font-semibold text-amber-400 mb-1">Prerequisite: Part I Foundations</h3>
              <p className="text-secondary text-sm">
                These chapters build upon the concepts from Part I. Make sure you understand the
                foundations of data systems before diving into distributed systems.
              </p>
              <Link href="/part-i" className="text-blue-400 text-sm hover:underline mt-2 inline-block">
                Review Part I →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Chapters</h2>

            <div className="space-y-6">
              {chapters.map((chapter) => {
                const colors = colorMap[chapter.color as keyof typeof colorMap];
                return (
                  <div key={chapter.number} className="glass--card p-6 opacity-60">
                    <div className="flex items-start gap-6">
                      <div className={`w-16 h-16 rounded-xl ${colors.bg} flex items-center justify-center border ${colors.border} shrink-0`}>
                        <span className={`text-2xl font-display font-bold ${colors.text}`}>
                          {chapter.number}
                        </span>
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">
                          {chapter.title}
                        </h3>
                        <p className="text-secondary text-sm mb-4">
                          {chapter.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {chapter.topics.map((topic) => (
                            <span
                              key={topic}
                              className="px-3 py-1 text-xs rounded-full bg-tertiary border border-subtle text-muted"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <span className="px-3 py-1 text-xs rounded bg-amber-500/20 border border-amber-500/30 text-amber-400 h-fit">
                        Coming Soon
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
