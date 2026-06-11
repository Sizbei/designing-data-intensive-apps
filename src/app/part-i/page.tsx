import Link from "next/link";

const chapters = [
  {
    number: 1,
    title: "Reliable, Scalable, and Maintainable Applications",
    description: "Explore the three pillars of data systems and what they mean for modern applications.",
    topics: ["Fault tolerance", "Load metrics", "Operability", "Evolvability"],
    href: "/chapter-1",
    color: "blue",
  },
  {
    number: 2,
    title: "Data Models and Query Languages",
    description: "Compare different data models and understand when to use each one.",
    topics: ["Relational vs Document", "Graph models", "Query languages", "Many-to-many relationships"],
    href: "/chapter-2",
    color: "cyan",
  },
  {
    number: 3,
    title: "Storage and Retrieval",
    description: "Dive into storage engines and understand how databases lay out data on disk.",
    topics: ["LSM-trees", "B-Trees", "Columnar storage", "Compression"],
    href: "/chapter-3",
    color: "purple",
  },
  {
    number: 4,
    title: "Encoding and Evolution",
    description: "Learn how data flows through systems and schemas evolve over time.",
    topics: ["Data formats", "Compatibility", "Service communication", "Message passing"],
    href: "/chapter-4",
    color: "green",
  },
];

const colorMap = {
  blue: { bg: "bg-blue-500/20", border: "border-blue-500/30", text: "text-blue-400", dot: "bg-blue-400" },
  cyan: { bg: "bg-cyan-500/20", border: "border-cyan-500/30", text: "text-cyan-400", dot: "bg-cyan-400" },
  purple: { bg: "bg-purple-500/20", border: "border-purple-500/30", text: "text-purple-400", dot: "bg-purple-400" },
  green: { bg: "bg-green-500/20", border: "border-green-500/30", text: "text-green-400", dot: "bg-green-400" },
};

export default function PartIPage() {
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
              <div className="w-16 h-16 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                <span className="text-3xl font-display font-bold text-blue-400">I</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Part One</p>
                <h1 className="text-4xl md:text-5xl font-bold">Foundations of Data Systems</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed mb-8">
              The first four chapters go through the fundamental ideas that apply to all data systems,
              whether running on a single machine or distributed across a cluster of machines.
              These foundations are essential for understanding the more complex distributed
              systems discussed in later parts.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-blue-400 mb-1">4</div>
                <div className="text-sm text-muted">Chapters</div>
              </div>
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-purple-400 mb-1">12+</div>
                <div className="text-sm text-muted">Interactive Demos</div>
              </div>
              <div className="glass--card p-4 text-center">
                <div className="text-2xl font-bold text-cyan-400 mb-1">~2hr</div>
                <div className="text-sm text-muted">Estimated Time</div>
              </div>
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
              {chapters.map((chapter, index) => {
                const colors = colorMap[chapter.color as keyof typeof colorMap];
                return (
                  <Link
                    key={chapter.number}
                    href={chapter.href}
                    className="glass--card p-6 block group"
                  >
                    <div className="flex items-start gap-6">
                      <div className={`w-16 h-16 rounded-xl ${colors.bg} flex items-center justify-center border ${colors.border} shrink-0`}>
                        <span className={`text-2xl font-display font-bold ${colors.text}`}>
                          {chapter.number}
                        </span>
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-400 transition-colors">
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

                      <svg
                        className="w-6 h-6 text-muted group-hover:text-blue-400 group-hover:translate-x-1 transition-all"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Recommended Learning Path</h2>

            <div className="glass--card p-8">
              <ol className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 shrink-0">
                    <span className="text-sm font-bold text-blue-400">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Start with Chapter 1</h3>
                    <p className="text-secondary text-sm">
                      Understand the core principles of reliability, scalability, and maintainability.
                      This sets the context for everything that follows.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 shrink-0">
                    <span className="text-sm font-bold text-cyan-400">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Explore Data Models (Chapter 2)</h3>
                    <p className="text-secondary text-sm">
                      Learn about different ways of modeling data and the trade-offs between them.
                      Try the interactive data model comparisons.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shrink-0">
                    <span className="text-sm font-bold text-purple-400">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Understand Storage (Chapters 3-4)</h3>
                    <p className="text-secondary text-sm">
                      Dive into how databases actually store and retrieve data. Watch the visual
                      simulations of LSM-trees and B-trees in action.
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30 shrink-0">
                    <span className="text-sm font-bold text-green-400">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Move to Distributed Systems</h3>
                    <p className="text-secondary text-sm">
                      Once you understand the foundations, proceed to Part II to learn about
                      the challenges and solutions of distributed data systems.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container text-center">
          <Link
            href="/chapter-1"
            className="button button--primary px-8 py-3 text-lg"
          >
            Begin with Chapter 1
          </Link>
        </div>
      </section>
    </main>
  );
}
