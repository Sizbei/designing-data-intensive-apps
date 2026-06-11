import Link from "next/link";

export default function Chapter2Page() {
  return (
    <main className="min-h-screen">
      <section className="py-16 border-b border-subtle">
        <div className="content-container">
          <Link href="/part-i" className="button mb-8 inline-flex">
            ← Back to Part I
          </Link>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                <span className="text-2xl font-display font-bold text-cyan-400">2</span>
              </div>
              <div>
                <p className="text-sm text-muted tracking-widest uppercase">Chapter Two</p>
                <h1 className="text-3xl md:text-4xl font-bold">Data Models and Query Languages</h1>
              </div>
            </div>

            <p className="text-secondary text-lg leading-relaxed">
              The most visible distinguishing factor between databases from a developer&apos;s point
              of view is the data model: how the data is organized and how you can query it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl text-center">
            <span className="px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm">
              Coming Soon
            </span>
            <p className="text-secondary mt-8">
              This chapter will include interactive comparisons of relational, document, and graph data models.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-subtle">
        <div className="content-container">
          <div className="flex justify-between items-center">
            <Link href="/chapter-1" className="button">
              ← Chapter 1
            </Link>
            <Link href="/chapter-3" className="button button--primary opacity-50" tabIndex={-1}>
              Chapter 3 →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
