"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  ChevronRight,
  CircleHelp,
  Gauge,
  LayoutDashboard,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  WalletCards,
} from "lucide-react";

type Borrower = {
  id: string;
  name: string;
  sector: string;
  region: string;
  riskBand: string;
  riskScore: number;
  totalExposure: number;
  nextReview: string;
  status: string;
  facilities: Facility[];
  covenants: Covenant[];
  alerts: Alert[];
};
type Facility = {
  name: string;
  type: string;
  drawn: number;
  committed: number;
  maturity: string;
  rate: number;
};
type Covenant = {
  id: string;
  name: string;
  metric: string;
  threshold: number;
  operator: string;
  currentValue: number;
  headroom: number;
  status: string;
};
type Alert = {
  id: string;
  borrowerId: string;
  severity: string;
  title: string;
  detail: string;
  createdAt: string;
  acknowledged: boolean;
  note?: string | null;
};
type StressResult = {
  revenue: number;
  ebitda: number;
  leverage: number;
  coverage: number;
  liquidity: number;
  riskRating: string;
  breached: string[];
};

const money = (value: number) => `$${value.toFixed(1)}m`;
const tone = (status: string) =>
  status.toLowerCase().includes("breach") ||
  status.toLowerCase().includes("critical")
    ? "critical"
    : status.toLowerCase().includes("watch")
      ? "watch"
      : "healthy";

export default function RiskDashboard() {
  const [borrowers, setBorrowers] = useState<Borrower[]>([]);
  const [selectedId, setSelectedId] = useState("northstar");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stress, setStress] = useState({
    revenueShock: 12,
    marginCompression: 3,
    rateShock: 200,
  });
  const [stressResult, setStressResult] = useState<StressResult | null>(null);
  const [stressLoading, setStressLoading] = useState(false);
  const [note, setNote] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/portfolio");
      if (!response.ok) throw new Error("Portfolio unavailable");
      const data = await response.json();
      setBorrowers(data.portfolio);
      setError("");
    } catch {
      setError("We couldn't load the portfolio. Retry to reconnect.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    let active = true;
    const fetchPortfolio = async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/portfolio");
        if (!response.ok) throw new Error("Portfolio unavailable");
        const data = await response.json();
        if (active) setBorrowers(data.portfolio);
      } catch {
        if (active)
          setError("We couldn't load the portfolio. Retry to reconnect.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void fetchPortfolio();
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(
    () =>
      borrowers.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.sector.toLowerCase().includes(query.toLowerCase()),
      ),
    [borrowers, query],
  );
  const selected =
    borrowers.find((item) => item.id === selectedId) ?? filtered[0];
  const totalExposure = borrowers.reduce(
    (sum, item) => sum + item.totalExposure,
    0,
  );
  const breachCount = borrowers.filter(
    (item) => item.status === "Breach",
  ).length;
  const watchCount = borrowers.filter((item) => item.status === "Watch").length;

  const runStress = async () => {
    if (!selected) return;
    setStressLoading(true);
    setActionMessage("");
    try {
      const response = await fetch(`/api/borrowers/${selected.id}/stress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(stress),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error?.message ?? "Stress test failed");
      setStressResult(data.result);
    } catch (err) {
      setActionMessage(
        err instanceof Error ? err.message : "Stress test failed",
      );
    } finally {
      setStressLoading(false);
    }
  };
  const acknowledge = async (alert: Alert) => {
    if (!note.trim()) {
      setActionMessage("Add a short note before acknowledging.");
      return;
    }
    const response = await fetch(`/api/alerts/${alert.id}/acknowledge`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note }),
    });
    if (response.ok) {
      setNote("");
      setActionMessage("Alert acknowledged and monitoring note saved.");
      await load();
    } else setActionMessage("We couldn't save that action. Try again.");
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            <strong>AEGIS</strong>
            <span>Credit intelligence</span>
          </div>
        </div>
        <nav aria-label="Primary navigation">
          <p className="nav-label">Workspace</p>
          <a className="nav-item active" href="#portfolio">
            <LayoutDashboard size={17} /> Portfolio{" "}
            <span className="nav-badge">5</span>
          </a>
          <a className="nav-item" href="#watchlist">
            <ShieldCheck size={17} /> Watchlist
          </a>
          <a className="nav-item" href="#alerts">
            <Bell size={17} /> Alerts <span className="nav-badge alert">3</span>
          </a>
          <p className="nav-label spaced">Tools</p>
          <a className="nav-item" href="#stress">
            <SlidersHorizontal size={17} /> Scenario lab
          </a>
          <a className="nav-item" href="#reports">
            <WalletCards size={17} /> Reports
          </a>
        </nav>
        <div className="sidebar-footer">
          <div className="status-dot">
            <span /> Data refreshed 08:42 UTC
          </div>
          <div className="user-card">
            <div className="avatar">JM</div>
            <div>
              <strong>Jordan Malik</strong>
              <span>Portfolio team</span>
            </div>
            <ChevronRight size={15} />
          </div>
        </div>
      </aside>
      <section className="workspace" id="portfolio">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <ChevronRight size={14} />
            <strong>Portfolio overview</strong>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Help">
              <CircleHelp size={18} />
            </button>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={18} />
              <i />
            </button>
            <div className="avatar small">JM</div>
          </div>
        </header>
        <div className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">
                Monday, 31 March 2025 <span className="live-dot" /> Live book
              </p>
              <h1>Portfolio overview</h1>
              <p className="subtitle">
                Monitor risk, covenant headroom, and emerging signals across
                your book.
              </p>
            </div>
            <button className="primary-button">
              <ArrowUpRight size={16} /> Export snapshot
            </button>
          </div>
          {error && (
            <div className="error-banner" role="alert">
              <AlertTriangle size={18} /> {error}{" "}
              <button onClick={() => void load()}>Retry</button>
            </div>
          )}
          {loading ? (
            <div className="loading-card">
              Loading portfolio intelligence
              <span />
            </div>
          ) : (
            <>
              <div className="metric-grid">
                <article className="metric-card">
                  <div className="metric-icon teal">
                    <WalletCards size={18} />
                  </div>
                  <div>
                    <span>Total exposure</span>
                    <strong>{money(totalExposure)}</strong>
                    <small className="positive">
                      ↑ 2.4% <em>vs last quarter</em>
                    </small>
                  </div>
                </article>
                <article className="metric-card">
                  <div className="metric-icon blue">
                    <Gauge size={18} />
                  </div>
                  <div>
                    <span>Weighted risk score</span>
                    <strong>64.8</strong>
                    <small className="positive">
                      ↑ 1.8 <em>vs last quarter</em>
                    </small>
                  </div>
                </article>
                <article className="metric-card">
                  <div className="metric-icon amber">
                    <AlertTriangle size={18} />
                  </div>
                  <div>
                    <span>Watchlist</span>
                    <strong>{watchCount}</strong>
                    <small className="warning">
                      2 need review <em>this week</em>
                    </small>
                  </div>
                </article>
                <article className="metric-card">
                  <div className="metric-icon red">
                    <Bell size={18} />
                  </div>
                  <div>
                    <span>Open breaches</span>
                    <strong>{breachCount}</strong>
                    <small className="negative">
                      1 new <em>since Friday</em>
                    </small>
                  </div>
                </article>
              </div>
              <div className="content-grid">
                <section className="panel portfolio-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Borrower portfolio</h2>
                      <p>5 active relationships · ordered by exposure</p>
                    </div>
                    <button className="filter-button">
                      <SlidersHorizontal size={15} /> Filter
                    </button>
                  </div>
                  <div className="search-wrap">
                    <Search size={16} />
                    <input
                      aria-label="Search borrowers"
                      placeholder="Search borrowers or sectors"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                    />
                  </div>
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Borrower</th>
                          <th>Exposure</th>
                          <th>Risk band</th>
                          <th>Covenant</th>
                          <th>Next review</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((item) => (
                          <tr
                            key={item.id}
                            className={
                              selected?.id === item.id ? "selected-row" : ""
                            }
                            onClick={() => {
                              setSelectedId(item.id);
                              setStressResult(null);
                            }}
                          >
                            <td>
                              <div className="borrower-cell">
                                <div
                                  className={`company-logo ${tone(item.status)}`}
                                >
                                  {item.name
                                    .split(" ")
                                    .map((part) => part[0])
                                    .join("")
                                    .slice(0, 2)}
                                </div>
                                <div>
                                  <strong>{item.name}</strong>
                                  <span>{item.sector}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <strong>{money(item.totalExposure)}</strong>
                            </td>
                            <td>
                              <span
                                className={`risk-pill ${tone(item.status)}`}
                              >
                                {item.riskBand}
                              </span>
                            </td>
                            <td>
                              <span
                                className={`status-text ${tone(item.status)}`}
                              >
                                <i />{" "}
                                {item.status === "Breach"
                                  ? "1 breach"
                                  : item.status === "Watch"
                                    ? "Watch"
                                    : "Compliant"}
                              </span>
                            </td>
                            <td className="muted">{item.nextReview}</td>
                            <td>
                              <ChevronRight size={16} className="row-arrow" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
                <section className="panel signal-panel" id="alerts">
                  <div className="panel-heading">
                    <div>
                      <h2>Priority signals</h2>
                      <p>Requires your attention</p>
                    </div>
                    <a href="#alerts">
                      View all <ArrowUpRight size={14} />
                    </a>
                  </div>
                  <div className="signal-list">
                    {borrowers
                      .flatMap((item) =>
                        item.alerts.map((alert) => ({
                          ...alert,
                          borrower: item.name,
                        })),
                      )
                      .slice(0, 3)
                      .map((alert) => (
                        <article
                          className={`signal ${alert.severity}`}
                          key={alert.id}
                        >
                          <div className="signal-icon">
                            {alert.severity === "critical" ? (
                              <AlertTriangle size={16} />
                            ) : (
                              <Bell size={16} />
                            )}
                          </div>
                          <div>
                            <div className="signal-top">
                              <strong>{alert.title}</strong>
                              <span>{alert.createdAt.split(",")[0]}</span>
                            </div>
                            <p>
                              {alert.borrower} · {alert.detail}
                            </p>
                            {!alert.acknowledged && (
                              <button
                                className="text-button"
                                onClick={() => {
                                  setSelectedId(alert.borrowerId);
                                  setNote(
                                    "Review completed; follow-up scheduled.",
                                  );
                                }}
                              >
                                Review signal <ArrowUpRight size={13} />
                              </button>
                            )}
                          </div>
                        </article>
                      ))}
                  </div>
                </section>
              </div>
              {selected && (
                <section className="detail-layout">
                  <section className="panel borrower-detail">
                    <div className="detail-header">
                      <div className="borrower-cell">
                        <div
                          className={`company-logo large ${tone(selected.status)}`}
                        >
                          {selected.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div>
                          <p className="eyebrow">
                            Borrower profile <span>·</span> {selected.region}
                          </p>
                          <h2>{selected.name}</h2>
                          <p>
                            {selected.sector} <span className="detail-dot" />{" "}
                            Relationship since 2019
                          </p>
                        </div>
                      </div>
                      <span className={`status-tag ${tone(selected.status)}`}>
                        <i />{" "}
                        {selected.status === "Breach"
                          ? "Covenant breach"
                          : selected.status}
                      </span>
                    </div>
                    <div className="detail-stats">
                      <div>
                        <span>Total exposure</span>
                        <strong>{money(selected.totalExposure)}</strong>
                      </div>
                      <div>
                        <span>Risk score</span>
                        <strong>
                          {selected.riskScore}
                          <small>/100</small>
                        </strong>
                      </div>
                      <div>
                        <span>Risk band</span>
                        <strong>{selected.riskBand}</strong>
                      </div>
                      <div>
                        <span>Next review</span>
                        <strong>{selected.nextReview}</strong>
                      </div>
                    </div>
                    <div className="section-label">
                      <h3>Covenant headroom</h3>
                      <span>As of Q1 2025</span>
                    </div>
                    <div className="covenant-list">
                      {selected.covenants.map((covenant) => (
                        <div className="covenant-row" key={covenant.id}>
                          <div>
                            <strong>{covenant.name}</strong>
                            <span>
                              Threshold{" "}
                              {covenant.operator === "max" ? "≤" : "≥"}{" "}
                              {covenant.threshold.toFixed(2)}x
                            </span>
                          </div>
                          <div className="headroom">
                            <div className="headroom-bar">
                              <i
                                className={tone(covenant.status)}
                                style={{
                                  width: `${Math.min(100, Math.max(3, covenant.headroom))}%`,
                                }}
                              />
                            </div>
                            <strong className={tone(covenant.status)}>
                              {covenant.currentValue.toFixed(2)}x
                            </strong>
                            <span
                              className={`status-mini ${tone(covenant.status)}`}
                            >
                              {covenant.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="section-label facilities-label">
                      <h3>Facilities</h3>
                      <span>{selected.facilities.length} active</span>
                    </div>
                    <div className="facility-list">
                      {selected.facilities.map((facility) => (
                        <div className="facility-row" key={facility.name}>
                          <div>
                            <strong>{facility.name}</strong>
                            <span>
                              {facility.type} · {facility.rate.toFixed(2)}%
                              all-in
                            </span>
                          </div>
                          <div>
                            <strong>{money(facility.drawn)}</strong>
                            <span>
                              of {money(facility.committed)} ·{" "}
                              {facility.maturity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section className="panel stress-panel" id="stress">
                    <div className="panel-heading">
                      <div>
                        <div className="lab-label">
                          <span /> Scenario lab
                        </div>
                        <h2>Run a stress test</h2>
                        <p>
                          See how downside assumptions affect {selected.name}.
                        </p>
                      </div>
                      <span className="saved-label">Model v2.4</span>
                    </div>
                    <div className="scenario-controls">
                      <label>
                        Revenue shock <output>{stress.revenueShock}%</output>
                        <input
                          type="range"
                          min="0"
                          max="50"
                          value={stress.revenueShock}
                          onChange={(event) =>
                            setStress({
                              ...stress,
                              revenueShock: Number(event.target.value),
                            })
                          }
                        />
                      </label>
                      <label>
                        Margin compression{" "}
                        <output>{stress.marginCompression} pts</output>
                        <input
                          type="range"
                          min="0"
                          max="20"
                          value={stress.marginCompression}
                          onChange={(event) =>
                            setStress({
                              ...stress,
                              marginCompression: Number(event.target.value),
                            })
                          }
                        />
                      </label>
                      <label>
                        Rate shock <output>+{stress.rateShock} bps</output>
                        <input
                          type="range"
                          min="0"
                          max="1000"
                          step="50"
                          value={stress.rateShock}
                          onChange={(event) =>
                            setStress({
                              ...stress,
                              rateShock: Number(event.target.value),
                            })
                          }
                        />
                      </label>
                    </div>
                    <button
                      className="run-button"
                      onClick={() => void runStress()}
                      disabled={stressLoading}
                    >
                      {stressLoading ? "Calculating…" : "Run scenario"}{" "}
                      <ArrowUpRight size={16} />
                    </button>
                    {actionMessage && (
                      <p className="action-message" role="status">
                        {actionMessage}
                      </p>
                    )}
                    {stressResult && (
                      <div className="stress-result">
                        <div className="result-heading">
                          <span>Projected outcome</span>
                          <strong
                            className={
                              stressResult.breached.length
                                ? "critical"
                                : "healthy"
                            }
                          >
                            {stressResult.breached.length
                              ? `${stressResult.breached.length} breach${stressResult.breached.length > 1 ? "es" : ""} projected`
                              : "No breach projected"}
                          </strong>
                        </div>
                        <div className="result-grid">
                          <div>
                            <span>Net leverage</span>
                            <strong>{stressResult.leverage.toFixed(2)}x</strong>
                          </div>
                          <div>
                            <span>Interest coverage</span>
                            <strong>{stressResult.coverage.toFixed(2)}x</strong>
                          </div>
                          <div>
                            <span>Risk band</span>
                            <strong>{stressResult.riskRating}</strong>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="acknowledge">
                      <h3>Open alerts</h3>
                      {selected.alerts
                        .filter((alert) => !alert.acknowledged)
                        .map((alert) => (
                          <div className="ack-row" key={alert.id}>
                            <div>
                              <strong>{alert.title}</strong>
                              <span>{alert.detail}</span>
                            </div>
                            <div className="ack-action">
                              <input
                                aria-label="Alert note"
                                placeholder="Add action note"
                                value={note}
                                onChange={(event) =>
                                  setNote(event.target.value)
                                }
                              />
                              <button
                                onClick={() => void acknowledge(alert)}
                                aria-label={`Acknowledge ${alert.title}`}
                              >
                                Acknowledge
                              </button>
                            </div>
                          </div>
                        ))}
                      {selected.alerts.every((alert) => alert.acknowledged) && (
                        <p className="empty-state">
                          No open alerts for this borrower.
                        </p>
                      )}
                    </div>
                  </section>
                </section>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
