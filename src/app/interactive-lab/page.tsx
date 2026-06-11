import Link from "next/link";

const simulations = [
  {
    id: "reliability-simulator",
    title: "Reliability Simulator",
    description: "Inject faults into a distributed system and watch it recover in real-time",
    status: "available",
    icon: "🛡️",
  },
  {
    id: "data-model-explorer",
    title: "Data Model Explorer",
    description: "Compare relational, document, and graph data models side-by-side",
    status: "coming-soon",
    icon: "🗄️",
  },
  {
    id: "storage-engine-viz",
    title: "Storage Engine Visualizer",
    description: "Watch LSM-tree compaction and B-tree operations animated",
    status: "coming-soon",
    icon: "⚙️",
  },
  {
    id: "replication-simulator",
    title: "Replication Simulator",
    description: "Configure replication strategies and observe consistency effects",
    status: "coming-soon",
    icon: "🔄",
  },
  {
    id: "transaction-playground",
    title: "Transaction Playground",
    description: "Run concurrent transactions and see isolation levels in action",
    status: "coming-soon",
    icon: "🔐",
  },
  {
    id: "consensus-visualizer",
    title: "Consensus Visualizer",
    description: "Watch distributed consensus algorithms reach agreement",
    status: "coming-soon",
    icon: "🤝",
  },
];

export default function InteractiveLabPage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <section className="py-16 border-b border-subtle">
        <div className="content-container">
          <Link href="/" className="button mb-8 inline-flex">
            ← Back to Home
          </Link>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Interactive Lab</h1>
            <p className="text-secondary text-lg leading-relaxed">
              Hands-on simulations and visualizations that bring data system concepts to life.
              Experiment with different configurations and see how systems behave under various conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Simulations Grid */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {simulations.map((sim) => (
                <div
                  key={sim.id}
                  className={`glass--card p-6 ${
                    sim.status === "coming-soon" ? "opacity-60" : ""
                  }`}
                >
                  <div className="text-4xl mb-4">{sim.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{sim.title}</h3>
                  <p className="text-secondary text-sm mb-4">{sim.description}</p>

                  {sim.status === "available" ? (
                    <Link
                      href="/chapter-1"
                      className="button button--primary w-full justify-center text-sm"
                    >
                      Try It Now
                    </Link>
                  ) : (
                    <span className="px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm inline-block">
                      Coming Soon
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 border-t border-subtle">
        <div className="content-container text-center">
          <p className="text-secondary mb-6">
            Want to understand the concepts before experimenting?
          </p>
          <Link href="/part-i" className="button button--primary">
            Start with Part I →
          </Link>
        </div>
      </section>
    </main>
  );
}
