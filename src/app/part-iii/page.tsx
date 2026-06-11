import Link from "next/link";

const chapters = [
  {
    number: 10,
    title: "Batch Processing",
    description: "Learn how to process large datasets efficiently using batch processing.",
    topics: ["Unix philosophy", "MapReduce", "Hadoop", "Spark"],
    color: "cyan",
  },
  {
    number: 11,
    title: "Stream Processing",
    description: "Understand how to process data as it arrives with stream processing.",
    topics: ["Message queues", "Kafka", "Change data capture", "Event sourcing"],
    color: "cyan",
  },
  {
    number: 12,
    title: "The Future of Data Systems",
    description: "Explore how to combine different technologies to build robust systems.",
    topics: ["Data integration", "Lambda architecture", " correctness", "Privacy"],
    color: "cyan",
  },
];

const colorMap = {
  cyan: { bg: "bg-cyan-500/20", border: "border-cyan-500/30", text: "text-cyan-400", dot: "bg-cyan-400" },
};

export default function PartIIIPage() {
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
              <div className="w-16 h-16 rounded-xl bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                <span className="text-3xl font-display font-bold text-cyan-400">III</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Part Three</p>
                <h1 className="text-4xl md:text-5xl font-bold">Derived Data</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed mb-8">
              The final part explores how to derive datasets from others, combining batch and stream
              processing to build systems that are both robust and scalable. This is where everything
              comes together.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-cyan-400 mb-1">3</div>
                <div className="text-sm text-muted">Chapters</div>
              </div>
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-purple-400 mb-1">10+</div>
                <div className="text-sm text-muted">Interactive Demos</div>
              </div>
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-green-400 mb-1">~2hr</div>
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
              <h3 className="font-semibold text-amber-400 mb-1">Prerequisite: Parts I & II</h3>
              <p className="text-secondary text-sm">
                These chapters synthesize concepts from both previous parts. Understanding data
                foundations and distributed systems is essential before exploring derived data.
              </p>
              <Link href="/part-i" className="text-blue-400 text-sm hover:underline mt-2 inline-block mr-4">
                Review Part I →
              </Link>
              <Link href="/part-ii" className="text-blue-400 text-sm hover:underline mt-2 inline-block">
                Review Part II →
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
