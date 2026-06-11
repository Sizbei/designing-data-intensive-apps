import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Floating nodes representing distributed systems */}
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: "0s" }} />
          <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
          <div className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: "1.5s" }} />
          <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: "2s" }} />

          {/* Connection lines (subtle) */}
          <svg className="absolute inset-0 w-full h-full opacity-10" aria-hidden="true">
            <line x1="25%" y1="25%" x2="66%" y2="33%" stroke="currentColor" strokeDasharray="4 4" />
            <line x1="66%" y1="33%" x2="33%" y2="75%" stroke="currentColor" strokeDasharray="4 4" />
            <line x1="33%" y1="75%" x2="50%" y2="66%" stroke="currentColor" strokeDasharray="4 4" />
          </svg>
        </div>

        <div className="content-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Book Title */}
            <div className="mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <p className="text-sm tracking-widest uppercase text-muted mb-2">Based on the book by Martin Kleppmann</p>
            </div>

            <h1 className="mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <span className="text-gradient">Designing</span>
              <br />
              <span className="text-gradient">Data-Intensive</span>
              <br />
              <span className="text-gradient">Applications</span>
            </h1>

            <p className="text-xl md:text-2xl text-secondary mb-8 animate-fade-in max-w-2xl mx-auto" style={{ animationDelay: "0.3s" }}>
              The Big Ideas Behind Reliable, Scalable, and Maintainable Systems
            </p>

            <p className="text-secondary mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "0.4s" }}>
              An interactive journey through the principles that power modern data systems.
              Explore data models, storage engines, distributed algorithms, and stream processing
              through visualizations and hands-on simulations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <Link
                href="/part-i"
                className="button button--primary px-8 py-3 text-lg"
              >
                Begin Exploration
              </Link>
              <Link
                href="/interactive-lab"
                className="button px-8 py-3 text-lg"
              >
                Interactive Lab
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Journey Map Section */}
      <section className="py-24 relative">
        <div className="content-container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-center mb-4 animate-fade-in">Your Journey Through Data Systems</h2>
            <p className="text-center text-secondary mb-16 max-w-2xl mx-auto animate-fade-in">
              Explore twelve chapters organized into three parts, each building upon the foundations
              of the last.
            </p>

            {/* Part Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Part I */}
              <Link href="/part-i" className="glass--card p-6 block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                    <span className="text-2xl font-display font-bold text-blue-400">I</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Foundations</h3>
                    <p className="text-sm text-muted">Chapters 1-4</p>
                  </div>
                </div>
                <p className="text-secondary text-sm mb-4">
                  The fundamental ideas that apply to all data systems, from single machines to clusters.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    Reliable, Scalable, Maintainable
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    Data Models & Query Languages
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    Storage and Retrieval
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    Encoding and Evolution
                  </li>
                </ul>
              </Link>

              {/* Part II */}
              <Link href="/part-ii" className="glass--card p-6 block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                    <span className="text-2xl font-display font-bold text-purple-400">II</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Distributed Data</h3>
                    <p className="text-sm text-muted">Chapters 5-9</p>
                  </div>
                </div>
                <p className="text-secondary text-sm mb-4">
                  The particular challenges of data systems that are distributed across multiple machines.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    Replication Strategies
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    Partitioning & Sharding
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    Transactions & Isolation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    Consistency & Consensus
                  </li>
                </ul>
              </Link>

              {/* Part III */}
              <Link href="/part-iii" className="glass--card p-6 block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                    <span className="text-2xl font-display font-bold text-cyan-400">III</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Derived Data</h3>
                    <p className="text-sm text-muted">Chapters 10-12</p>
                  </div>
                </div>
                <p className="text-secondary text-sm mb-4">
                  How to combine different technologies to get the best of all worlds.
                </p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    Batch Processing Systems
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    Stream Processing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    The Future of Data Systems
                  </li>
                </ul>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="content-container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-center mb-16">Interactive Learning Features</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass--card p-6">
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center border border-green-500/30 mb-4">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Visual Simulations</h3>
                <p className="text-secondary text-sm">
                  Watch algorithms execute in real-time. See LSM-trees compact, B-trees balance,
                  and distributed systems reach consensus.
                </p>
              </div>

              <div className="glass--card p-6">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30 mb-4">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Architecture Builder</h3>
                <p className="text-secondary text-sm">
                  Drag and drop components to build data systems. Connect databases, caches, queues,
                  and processors to create your own architectures.
                </p>
              </div>

              <div className="glass--card p-6">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30 mb-4">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Comparison Playground</h3>
                <p className="text-secondary text-sm">
                  Side-by-side comparisons of data models, storage engines, and consistency models.
                  Understand trade-offs through experimentation.
                </p>
              </div>

              <div className="glass--card p-6">
                <div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center border border-amber-500/30 mb-4">
                  <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Chapter-by-Chapter</h3>
                <p className="text-secondary text-sm">
                  Structured learning path following the book&apos;s organization. Each chapter
                  builds on previous concepts for deep understanding.
                </p>
              </div>

              <div className="glass--card p-6">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30 mb-4">
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Knowledge Checks</h3>
                <p className="text-secondary text-sm">
                  Interactive quizzes at the end of each chapter. Test your understanding with
                  scenario-based questions and detailed explanations.
                </p>
              </div>

              <div className="glass--card p-6">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 mb-4">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">Visual Reference</h3>
                <p className="text-secondary text-sm">
                  Complete library of diagrams and visualizations. Quick reference for all key
                  concepts, algorithms, and architectural patterns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="content-container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-6">Ready to Explore Data Systems?</h2>
            <p className="text-secondary mb-8 text-lg">
              Begin your journey with Part I: Foundations of Data Systems
            </p>
            <Link
              href="/part-i"
              className="button button--primary px-8 py-3 text-lg"
            >
              Start Learning
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-subtle">
        <div className="content-container">
          <div className="max-w-6xl mx-auto text-center text-muted text-sm">
            <p className="mb-2">
              Interactive exploration based on{" "}
              <em>Designing Data-Intensive Applications</em> by Martin Kleppmann
            </p>
            <p>
              Published by O&apos;Reilly Media • This is an unofficial educational resource
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
