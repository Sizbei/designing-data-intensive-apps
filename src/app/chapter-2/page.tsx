"use client";

import Link from "next/link";
import { useState } from "react";

type DataModel = "relational" | "document" | "graph";

interface ModelInfo {
  title: string;
  description: string;
  icon: string;
  color: string;
  pros: string[];
  cons: string[];
  example: string;
  useCase: string;
}

const models: Record<DataModel, ModelInfo> = {
  relational: {
    title: "Relational Model",
    description: "Data is organized into tables (relations) with rows and columns. Relationships are expressed through foreign keys.",
    icon: "📊",
    color: "blue",
    pros: [
      "Schema enforcement ensures data consistency",
      "Joins allow flexible data relationships",
      "ACID transactions provide reliability",
      "Mature ecosystem and tooling"
    ],
    cons: [
      "Schema migrations can be complex",
      "Object-relational impedance mismatch",
      "Complex joins can impact performance"
    ],
    example: `CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(255) UNIQUE
);

CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(255),
  content TEXT
);`,
    useCase: "Financial systems, ERPs, applications with complex relationships and strict consistency requirements"
  },
  document: {
    title: "Document Model",
    description: "Data is stored as documents (typically JSON). Related data is often stored together, reducing the need for joins.",
    icon: "📄",
    color: "cyan",
    pros: [
      "Schema flexibility for rapid iteration",
      "Better performance for read-heavy workloads",
      "Natural mapping to application objects",
      "Horizontal scaling is simpler"
    ],
    cons: [
      "No schema enforcement can lead to inconsistencies",
      "Complex many-to-many relationships are awkward",
      "Document size limitations"
    ],
    example: `{
  "_id": "user123",
  "name": "Alice",
  "email": "alice@example.com",
  "posts": [
    {
      "title": "First Post",
      "content": "Hello World",
      "created": "2024-01-01"
    },
    {
      "title": "Second Post",
      "content": "More content",
      "created": "2024-01-02"
    }
  ]
}`,
    useCase: "Content management, catalogs, user profiles, analytics, and read-heavy applications"
  },
  graph: {
    title: "Graph Model",
    description: "Data is represented as nodes (entities) and edges (relationships). Optimized for querying complex connections.",
    icon: "🕸️",
    color: "purple",
    pros: [
      "Natural representation of complex relationships",
      "Efficient traversal of connected data",
      "Flexible schema that evolves with data",
      "Powerful query languages for patterns"
    ],
    cons: [
      "Not suitable for all data types",
      "Scaling writes can be challenging",
      "Smaller ecosystem compared to SQL"
    ],
    example: `// Cypher query language
CREATE (alice:Person {name: "Alice"})
CREATE (bob:Person {name: "Bob"})
CREATE (alice)-[:FRIENDS_WITH]->(bob)

// Find friends of friends
MATCH (person:Person {name: "Alice"})-[:FRIENDS_WITH]->(friend)-[:FRIENDS_WITH]->(fof)
RETURN fof.name`,
    useCase: "Social networks, recommendation engines, fraud detection, knowledge graphs"
  }
};

export default function Chapter2Page() {
  const [selectedModel, setSelectedModel] = useState<DataModel>("relational");

  const modelInfo = models[selectedModel];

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

      {/* Data Model Explorer */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Interactive: Data Model Explorer</h2>
            <p className="text-secondary text-center mb-12 max-w-2xl mx-auto">
              Explore the three major data model paradigms. Click each model to see its structure,
              advantages, and best use cases.
            </p>

            {/* Model Selection Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {Object.entries(models).map(([key, model]) => (
                <button
                  key={key}
                  onClick={() => setSelectedModel(key as DataModel)}
                  className={`glass--card p-6 text-left transition-all ${
                    selectedModel === key
                      ? `ring-2 ring-${model.color}-500/50 bg-${model.color}-500/10`
                      : "hover:ring-1 ring-subtle"
                  }`}
                >
                  <div className={`text-4xl mb-4`}>{model.icon}</div>
                  <h3 className={`text-xl font-bold mb-2 text-${model.color}-400`}>
                    {model.title}
                  </h3>
                  <p className="text-secondary text-sm">{model.description}</p>
                  {selectedModel === key && (
                    <div className={`mt-4 text-${model.color}-400 text-sm font-medium`}>
                      ← Selected
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Model Details */}
            <div className="glass--card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-${modelInfo.color}-500/20 flex items-center justify-center border border-${modelInfo.color}-500/30`}>
                  <span className="text-2xl">{modelInfo.icon}</span>
                </div>
                <h3 className={`text-2xl font-bold text-${modelInfo.color}-400`}>
                  {modelInfo.title}
                </h3>
              </div>

              <p className="text-secondary mb-8">{modelInfo.description}</p>

              {/* Pros and Cons */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
                    <span>✓</span> Advantages
                  </h4>
                  <ul className="space-y-2">
                    {modelInfo.pros.map((pro, idx) => (
                      <li key={idx} className="text-sm text-secondary flex items-start gap-2">
                        <span className="text-green-400 mt-0.5">•</span>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-400 mb-3 flex items-center gap-2">
                    <span>⚠</span> Considerations
                  </h4>
                  <ul className="space-y-2">
                    {modelInfo.cons.map((con, idx) => (
                      <li key={idx} className="text-sm text-secondary flex items-start gap-2">
                        <span className="text-amber-400 mt-0.5">•</span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Example Code */}
              <div className="mb-8">
                <h4 className="font-semibold mb-3">Example Structure</h4>
                <pre className="bg-tertiary/50 rounded-lg p-4 text-sm overflow-x-auto border border-subtle">
                  <code className="text-muted">{modelInfo.example}</code>
                </pre>
              </div>

              {/* Best Use Case */}
              <div className={`p-4 bg-${modelInfo.color}-500/10 rounded-lg border border-${modelInfo.color}-500/30`}>
                <h4 className="font-semibold text-sm mb-1">Best Use Case</h4>
                <p className="text-sm text-secondary">{modelInfo.useCase}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relational vs Document Comparison */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Relational vs Document Model</h2>

            <div className="space-y-8">
              {/* The Problem of Data Representation */}
              <div className="glass--card p-8">
                <h3 className="text-xl font-semibold mb-4">The Impedance Mismatch</h3>
                <p className="text-secondary mb-6">
                  Most application development is done in object-oriented programming languages,
                  where data is represented as objects and references. The relational model,
                  conversely, represents data as relations and foreign keys. This mismatch creates
                  friction when translating between the two representations.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                    <h4 className="font-semibold text-blue-400 mb-2">Application Layer</h4>
                    <p className="text-sm text-secondary">
                      Objects with references, nested structures, and flexible schemas
                    </p>
                  </div>
                  <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                    <h4 className="font-semibold text-cyan-400 mb-2">Relational Database</h4>
                    <p className="text-sm text-secondary">
                      Tables with rows, columns, foreign keys, and rigid schemas
                    </p>
                  </div>
                </div>
              </div>

              {/* When to Use Each */}
              <div className="glass--card p-8">
                <h3 className="text-xl font-semibold mb-6">Choosing Between Models</h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 shrink-0 mt-1">
                      <span className="text-cyan-400 text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Data Relationships</h4>
                      <p className="text-secondary text-sm">
                        For highly interconnected data with many-to-many relationships, relational
                        or graph models shine. For mostly independent documents with few relationships,
                        document databases simplify access patterns.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 shrink-0 mt-1">
                      <span className="text-cyan-400 text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Schema Evolution</h4>
                      <p className="text-secondary text-sm">
                        Document databases handle schema changes gracefully—different documents can
                        have different fields. Relational databases require migrations, but provide
                        stronger guarantees about data structure.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 shrink-0 mt-1">
                      <span className="text-cyan-400 text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Access Patterns</h4>
                      <p className="text-secondary text-sm">
                        If you typically need entire documents at once (e.g., a user profile with all
                        their settings), document storage is efficient. If you need to query and
                        aggregate across many records, relational databases excel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Query Languages Section */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Query Languages</h2>

            <p className="text-secondary mb-8">
              Data is useless if you can't find, manipulate, and analyze it. Query languages are
              the interface between humans (or applications) and the stored data.
            </p>

            {/* SQL vs NoSQL Query Examples */}
            <div className="glass--card p-8 mb-8">
              <h3 className="text-xl font-semibold mb-6">SQL vs NoSQL Query Comparison</h3>
              <p className="text-secondary text-sm mb-6">
                Same query—finding all posts by a user named "Alice"—expressed in different languages.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {/* SQL Example */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                      <span className="text-blue-400 text-xs font-bold">SQL</span>
                    </div>
                    <h4 className="font-semibold">Relational</h4>
                  </div>
                  <pre className="bg-tertiary/50 rounded-lg p-4 text-xs overflow-x-auto border border-subtle">
                    <code className="text-muted">{`SELECT p.title, p.content
FROM posts p
JOIN users u ON p.user_id = u.id
WHERE u.name = 'Alice';`}</code>
                  </pre>
                </div>

                {/* MongoDB Example */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                      <span className="text-cyan-400 text-xs font-bold">NoSQL</span>
                    </div>
                    <h4 className="font-semibold">Document (MongoDB)</h4>
                  </div>
                  <pre className="bg-tertiary/50 rounded-lg p-4 text-xs overflow-x-auto border border-subtle">
                    <code className="text-muted">{`db.users.findOne(
  { name: "Alice" }
).posts`}</code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Declarative vs Imperative */}
            <div className="glass--card p-8">
              <h3 className="text-xl font-semibold mb-4">Declarative vs Imperative Querying</h3>
              <p className="text-secondary mb-6">
                Modern query languages (like SQL) are typically <strong>declarative</strong>:
                you specify <em>what</em> you want, not <em>how</em> to get it. This allows the
                database engine to optimize the execution plan.
              </p>

              <div className="space-y-4">
                <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                  <h4 className="font-semibold text-green-400 mb-2">Declarative (SQL)</h4>
                  <p className="text-sm text-secondary">
                    "Give me all users who joined after January 2024" — The database decides how to
                    retrieve this data efficiently.
                  </p>
                </div>
                <div className="p-4 bg-amber-500/10 rounded-lg border border-amber-500/30">
                  <h4 className="font-semibold text-amber-400 mb-2">Imperative (IMS, CODASYL)</h4>
                  <p className="text-sm text-secondary">
                    "Follow pointer A to record X, then follow pointer B to record Y" — The
                    programmer must know the data structure and traversal path.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Many-to-Many Relationships */}
      <section className="py-16 bg-secondary/20">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Many-to-Many Relationships</h2>

            <p className="text-secondary mb-8">
              Different data models handle relationships between entities differently. This is
              especially important for many-to-many relationships, which are common in real-world
              applications.
            </p>

            {/* Relationship Visualization */}
            <div className="glass--card p-8 mb-8">
              <h3 className="text-xl font-semibold mb-6">Relationship Models Compared</h3>

              <div className="space-y-6">
                {/* Relational Approach */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                      <span className="text-blue-400 text-xs">R</span>
                    </div>
                    <h4 className="font-semibold">Relational: Join Table</h4>
                  </div>
                  <p className="text-secondary text-sm mb-3">
                    Requires an intermediate table to link two entities:
                  </p>
                  <pre className="bg-tertiary/50 rounded-lg p-4 text-xs overflow-x-auto border border-subtle">
                    <code className="text-muted">{`CREATE TABLE person_organization (
  person_id INTEGER REFERENCES persons(id),
  org_id INTEGER REFERENCES organizations(id),
  role VARCHAR(50),
  PRIMARY KEY (person_id, org_id)
);`}</code>
                  </pre>
                </div>

                {/* Document Approach */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                      <span className="text-cyan-400 text-xs">D</span>
                    </div>
                    <h4 className="font-semibold">Document: Array of References</h4>
                  </div>
                  <p className="text-secondary text-sm mb-3">
                    Store an array of references in one or both documents:
                  </p>
                  <pre className="bg-tertiary/50 rounded-lg p-4 text-xs overflow-x-auto border border-subtle">
                    <code className="text-muted">{`{
  "_id": "person123",
  "name": "Alice",
  "organizations": [
    { "id": "org1", "role": "Engineer" },
    { "id": "org2", "role": "Consultant" }
  ]
}`}</code>
                  </pre>
                  <p className="text-amber-400 text-xs mt-3">
                    ⚠️ Document databases have limitations here—querying "reverse" relationships
                    efficiently can be challenging.
                  </p>
                </div>

                {/* Graph Approach */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                      <span className="text-purple-400 text-xs">G</span>
                    </div>
                    <h4 className="font-semibold">Graph: First-Class Edges</h4>
                  </div>
                  <p className="text-secondary text-sm mb-3">
                    Relationships are first-class citizens with their own properties:
                  </p>
                  <pre className="bg-tertiary/50 rounded-lg p-4 text-xs overflow-x-auto border border-subtle">
                    <code className="text-muted">{`// Create relationship
CREATE (alice:Person {name: "Alice"})
CREATE (acme:Organization {name: "Acme Corp"})
CREATE (alice)-[:MEMBER_OF {role: "Engineer"}]->(acme)

// Query with relationship properties
MATCH (p:Person)-[r:MEMBER_OF]->(o:Organization)
WHERE p.name = "Alice"
RETURN p.name, o.name, r.role`}</code>
                  </pre>
                  <p className="text-green-400 text-xs mt-3">
                    ✓ Graph models handle many-to-many relationships naturally.
                  </p>
                </div>
              </div>
            </div>

            {/* When Each Approach Works */}
            <div className="glass--card p-8">
              <h3 className="text-lg font-semibold mb-4">Choosing Based on Relationship Complexity</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                  <h4 className="font-semibold text-blue-400 mb-2">Few Relationships</h4>
                  <p className="text-xs text-secondary">
                    Document model works well when relationships are simple and one-directional
                  </p>
                </div>
                <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                  <h4 className="font-semibold text-cyan-400 mb-2">Moderate Complexity</h4>
                  <p className="text-xs text-secondary">
                    Relational model with join tables handles moderate complexity reliably
                  </p>
                </div>
                <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                  <h4 className="font-semibold text-purple-400 mb-2">Highly Connected</h4>
                  <p className="text-xs text-secondary">
                    Graph model excels when traversing deep, interconnected relationships
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Graph-Like Data Models */}
      <section className="py-16">
        <div className="content-container">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-8">Graph-Like Data Models</h2>

            <p className="text-secondary mb-8">
              When your application's data naturally forms a graph—social networks, road networks,
              knowledge graphs, or recommendation engines—a graph database can dramatically
              simplify your code and improve performance.
            </p>

            {/* Graph Use Cases */}
            <div className="glass--card p-8 mb-8">
              <h3 className="text-xl font-semibold mb-6">When to Use Graph Models</h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shrink-0">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Social Networks</h4>
                    <p className="text-secondary text-sm">
                      Friends, followers, connections—naturally graph-structured
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shrink-0">
                    <span className="text-2xl">🗺️</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Route Planning</h4>
                    <p className="text-secondary text-sm">
                      Roads, intersections, distances—perfect for graph algorithms
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shrink-0">
                    <span className="text-2xl">🔗</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Knowledge Graphs</h4>
                    <p className="text-secondary text-sm">
                      Concepts, entities, and their relationships—semantic networks
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shrink-0">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Recommendations</h4>
                    <p className="text-secondary text-sm">
                      "People who bought X also bought Y"—graph-based collaborative filtering
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Graph Queries Example */}
            <div className="glass--card p-8">
              <h3 className="text-xl font-semibold mb-4">Power of Graph Queries</h3>
              <p className="text-secondary mb-6">
                Graph databases make complex multi-hop queries simple and efficient.
              </p>

              <div className="space-y-4">
                <div className="p-4 bg-tertiary/50 rounded-lg border border-subtle">
                  <h4 className="font-semibold text-sm mb-2">Query: "Friends of friends who live in San Francisco"</h4>
                  <pre className="text-xs bg-tertiary/30 rounded p-3 mt-2 overflow-x-auto">
                    <code className="text-muted">{`MATCH (me:Person {name: "Alice"})-[:FRIENDS_WITH]->(friend)-[:FRIENDS_WITH]->(fof:Person)
WHERE fof.city = "San Francisco"
RETURN DISTINCT fof.name`}</code>
                  </pre>
                </div>

                <div className="p-4 bg-tertiary/50 rounded-lg border border-subtle">
                  <h4 className="font-semibold text-sm mb-2">Query: "Shortest path between two people"</h4>
                  <pre className="text-xs bg-tertiary/30 rounded p-3 mt-2 overflow-x-auto">
                    <code className="text-muted">{`MATCH path = shortestPath(
  (alice:Person {name: "Alice"})-[*]-(bob:Person {name: "Bob"})
)
RETURN [n IN nodes(path) | n.name] AS connection_chain`}</code>
                  </pre>
                </div>
              </div>

              <div className={`mt-6 p-4 bg-purple-500/10 rounded-lg border border-purple-500/30`}>
                <p className="text-sm text-secondary">
                  <strong className="text-purple-400">Key insight:</strong> In a relational database,
                  these queries require multiple self-joins whose depth must be known in advance.
                  Graph databases handle arbitrary-depth traversals naturally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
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
