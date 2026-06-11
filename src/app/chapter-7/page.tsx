"use client";

import Link from "next/link";
import { useState } from "react";

type IsolationLevel = "read-uncommitted" | "read-committed" | "repeatable-read" | "serializable";

type AnomalyType = "dirty-read" | "non-repeatable-read" | "phantom-read" | "write-skew" | null;

interface Transaction {
  id: string;
  operations: string[];
  status: "active" | "committed" | "aborted";
}

export default function Chapter7Page() {
  const [isolationLevel, setIsolationLevel] = useState<IsolationLevel>("read-committed");
  const [transaction1, setTransaction1] = useState<string[]>([]);
  const [transaction2, setTransaction2] = useState<string[]>([]);
  const [currentAnomaly, setCurrentAnomaly] = useState<AnomalyType>(null);

  const runWriteSkewDemo = () => {
    const ops1 = ["Read on_duty = true", "Check condition: count(doctors) >= 2", "Prepare to set on_duty = false"];
    const ops2 = ["Read on_duty = true", "Check condition: count(doctors) >= 2", "Prepare to set on_duty = false"];

    setTransaction1(ops1);
    setTransaction2(ops2);

    // Determine anomaly based on isolation level
    switch (isolationLevel) {
      case "read-uncommitted":
        setCurrentAnomaly("dirty-read");
        break;
      case "read-committed":
        setCurrentAnomaly("non-repeatable-read");
        break;
      case "repeatable-read":
        setCurrentAnomaly("write-skew");
        break;
      case "serializable":
        setCurrentAnomaly(null);
        break;
    }
  };

  const resetDemo = () => {
    setTransaction1([]);
    setTransaction2([]);
    setCurrentAnomaly(null);
  };

  const getAnomalyDescription = (anomaly: AnomalyType): string => {
    switch (anomaly) {
      case "dirty-read":
        return "Dirty Read: Transaction reads uncommitted data from another transaction";
      case "non-repeatable-read":
        return "Non-Repeatable Read: Same query returns different results within the same transaction";
      case "phantom-read":
        return "Phantom Read: New rows appear/disappear in subsequent queries";
      case "write-skew":
        return "Write Skew: Two transactions read overlapping data sets and make concurrent updates that violate a constraint";
      default:
        return "";
    }
  };

  const getIsolationLevelDescription = (level: IsolationLevel): string => {
    switch (level) {
      case "read-uncommitted":
        return "Weakest level - allows dirty reads";
      case "read-committed":
        return "No dirty reads, but non-repeatable reads possible";
      case "repeatable-read":
        return "No non-repeatable reads, but write skew possible";
      case "serializable":
        return "Strongest level - prevents all anomalies";
      default:
        return "";
    }
  };

  return (
    <div className="chapter-page">
      {/* Header */}
      <header className="chapter-header">
        <div className="chapter-number chapter-number--purple">7</div>
        <div className="chapter-header__content">
          <h1 className="chapter-header__title">Transactions</h1>
          <p className="chapter-header__subtitle">
            Explore ACID properties and isolation levels
          </p>
        </div>
      </header>

      {/* ACID Properties */}
      <section className="section">
        <h2 className="section__title">ACID Properties</h2>
        <div className="card-grid">
          <div className="glass--card">
            <div className="card__icon">⚛️</div>
            <h3 className="card__title">Atomicity</h3>
            <p className="card__description">
              All operations in a transaction succeed or fail together. No partial states.
            </p>
          </div>
          <div className="glass--card">
            <div className="card__icon">🎯</div>
            <h3 className="card__title">Consistency</h3>
            <p className="card__description">
              Transaction transforms database from one valid state to another, preserving invariants.
            </p>
          </div>
          <div className="glass--card">
            <div className="card__icon">🔒</div>
            <h3 className="card__title">Isolation</h3>
            <p className="card__description">
              Concurrent transactions don't interfere with each other.
            </p>
          </div>
          <div className="glass--card">
            <div className="card__icon">💾</div>
            <h3 className="card__title">Durability</h3>
            <p className="card__description">
              Once committed, changes persist even after system failures.
            </p>
          </div>
        </div>
      </section>

      {/* Weak Isolation Levels */}
      <section className="section">
        <h2 className="section__title">Weak Isolation Levels</h2>
        <div className="card-list">
          <div className="glass--card">
            <h3 className="card__title">Read Committed</h3>
            <ul className="card__list">
              <li>No dirty reads</li>
              <li>Still allows non-repeatable reads</li>
              <li>Most databases' default</li>
            </ul>
          </div>
          <div className="glass--card">
            <h3 className="card__title">Snapshot Isolation</h3>
            <ul className="card__list">
              <li>Each transaction sees consistent snapshot</li>
              <li>Prevents non-repeatable reads</li>
              <li>Vulnerable to write skew</li>
            </ul>
          </div>
          <div className="glass--card">
            <h3 className="card__title">Repeatable Read</h3>
            <ul className="card__list">
              <li>Same query returns same results</li>
              <li>Phantom reads still possible</li>
              <li>MVCC implementation varies</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Transaction Isolation Simulator */}
      <section className="section">
        <h2 className="section__title">Transaction Isolation Simulator</h2>
        <div className="glass--card simulator">
          <div className="simulator__controls">
            <div className="simulator__level-selector">
              <label className="simulator__label">Isolation Level:</label>
              <div className="simulator__buttons">
                {(["read-uncommitted", "read-committed", "repeatable-read", "serializable"] as IsolationLevel[]).map((level) => (
                  <button
                    key={level}
                    className={`button simulator__level-button ${
                      isolationLevel === level ? "button--primary" : "button--secondary"
                    }`}
                    onClick={() => setIsolationLevel(level)}
                  >
                    {level.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
                  </button>
                ))}
              </div>
            </div>
            <p className="simulator__description text-muted">
              {getIsolationLevelDescription(isolationLevel)}
            </p>
            <div className="simulator__actions">
              <button className="button button--primary" onClick={runWriteSkewDemo}>
                Run Write Skew Demo
              </button>
              <button className="button button--secondary" onClick={resetDemo}>
                Reset
              </button>
            </div>
          </div>

          {currentAnomaly && (
            <div className="simulator__anomaly alert alert--warning">
              <strong>⚠️ Anomaly Detected:</strong> {getAnomalyDescription(currentAnomaly)}
            </div>
          )}

          {!currentAnomaly && (transaction1.length > 0 || transaction2.length > 0) && (
            <div className="simulator__anomaly alert alert--success">
              <strong>✓ No Anomaly:</strong> Serial execution maintained
            </div>
          )}

          <div className="simulator__transactions">
            <div className="simulator__transaction">
              <h4 className="simulator__transaction-title">Transaction A</h4>
              <div className="simulator__operations">
                {transaction1.map((op, i) => (
                  <div key={i} className="simulator__operation">
                    {i + 1}. {op}
                  </div>
                ))}
                {transaction1.length === 0 && <div className="text-muted">No operations</div>}
              </div>
            </div>
            <div className="simulator__transaction">
              <h4 className="simulator__transaction-title">Transaction B</h4>
              <div className="simulator__operations">
                {transaction2.map((op, i) => (
                  <div key={i} className="simulator__operation">
                    {i + 1}. {op}
                  </div>
                ))}
                {transaction2.length === 0 && <div className="text-muted">No operations</div>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serializability */}
      <section className="section">
        <h2 className="section__title">Achieving Serializability</h2>
        <div className="card-grid">
          <div className="glass--card">
            <h3 className="card__title">Two-Phase Locking (2PL)</h3>
            <p className="card__description">
              Pessimistic concurrency control using shared and exclusive locks.
              Can cause deadlocks and reduces concurrency.
            </p>
          </div>
          <div className="glass--card">
            <h3 className="card__title">Serializable Snapshot Isolation (SSI)</h3>
            <p className="card__description">
              Optimistic concurrency control that detects conflicts using MVCC snapshots.
              PostgreSQL's default since 9.1.
            </p>
          </div>
          <div className="glass--card">
            <h3 className="card__title">Actual Serial Execution</h3>
            <p className="card__description">
              Execute transactions one at a time. Feasible with stored procedures
              and single-threaded execution.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="chapter-footer">
        <Link href="/chapter-6" className="button button--primary">
          ← Chapter 6
        </Link>
        <Link href="/chapter-8" className="button button--primary">
          Chapter 8 →
        </Link>
      </footer>
    </div>
  );
}
