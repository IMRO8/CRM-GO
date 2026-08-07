"use client";

import { useMemo, useState } from "react";

const nav = [
  ["Home", "⌂"], ["Accounting", "↗"], ["Selling", "◎"], ["Buying", "↓"],
  ["Stock", "▦"], ["HR & Payroll", "♙"], ["Manufacturing", "◇"],
  ["Projects", "□"], ["Support", "?"], ["Build", "+"],
];

const activity = [
  ["Sales Invoice", "SINV-2026-00418", "Submitted", "₹ 1,84,500"],
  ["Purchase Order", "PO-2026-00187", "To receive", "₹ 72,240"],
  ["Work Order", "WO-2026-00063", "In progress", "68%"],
  ["Issue", "SUP-2026-00129", "Open", "High"],
];

export default function Home() {
  const [active, setActive] = useState("Home");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("Ready");
  const filtered = useMemo(
    () => activity.filter((row) => row.join(" ").toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <main className="erp-frame">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="brand"><span className="brand-mark">n</span><span>nextERP</span></div>
        <div className="site-chip"><span className="site-avatar">NC</span><span><b>Northstar</b><small>demo.nexterp.local</small></span><span>⌄</span></div>
        <nav>
          {nav.map(([label, icon]) => (
            <button className={active === label ? "nav-item active" : "nav-item"} key={label} onClick={() => { setActive(label); setNotice(`${label} workspace selected`); }}>
              <span className="nav-icon">{icon}</span>{label}{label === "Build" && <em>Admin</em>}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot"><span className="pulse" />All systems operational</div>
      </aside>

      <section className="content">
        <header className="topbar">
          <label className="global-search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search anything…" aria-label="Global search" /><kbd>⌘ K</kbd></label>
          <button className="icon-button" aria-label="Notifications">♢<span className="dot" /></button>
          <button className="profile"><span>RP</span><span><b>Rohith Papani</b><small>System Manager</small></span><i>⌄</i></button>
        </header>

        <div className="page">
          <div className="welcome-row">
            <div><p className="eyebrow">{active} workspace</p><h1>Good morning, Rohith.</h1><p>Here’s what needs your attention across Northstar Components.</p></div>
            <div className="actions"><button onClick={() => setNotice("Report builder opened")}>Build report</button><button className="primary" onClick={() => setNotice("New document menu opened")}>＋ New document</button></div>
          </div>

          <div className="metrics">
            <article><div><span>Net revenue</span><b>₹24.8L</b><small className="up">↑ 12.4% this month</small></div><div className="spark"><i/><i/><i/><i/><i/><i/></div></article>
            <article><div><span>Receivables</span><b>₹8.42L</b><small>₹1.36L overdue</small></div><div className="metric-icon amber">₹</div></article>
            <article><div><span>Open orders</span><b>42</b><small>11 due this week</small></div><div className="metric-icon blue">▤</div></article>
            <article><div><span>Active employees</span><b>186</b><small>94% attendance today</small></div><div className="metric-icon violet">♙</div></article>
          </div>

          <div className="workspace-grid">
            <article className="panel revenue-panel">
              <div className="panel-head"><div><h2>Revenue overview</h2><p>Invoices and payments · FY 2026</p></div><button>This month⌄</button></div>
              <div className="chart-wrap">
                <div className="chart-y"><span>30L</span><span>20L</span><span>10L</span><span>0</span></div>
                <div className="chart">
                  {[45,55,48,72,64,84,76,92,68,88,78,96].map((h,i)=><div className="bar-cell" key={i}><div className="bar" style={{height:`${h}%`}}/><span>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</span></div>)}
                </div>
              </div>
              <div className="chart-legend"><span><i className="legend-dot teal"/>Invoiced ₹24.8L</span><span><i className="legend-dot pale"/>Collected ₹21.2L</span></div>
            </article>

            <article className="panel approvals">
              <div className="panel-head"><div><h2>Waiting for you</h2><p>Approvals across workflows</p></div><button className="link">View all</button></div>
              {[["PO","Purchase Order","PO-2026-00191","₹ 1,24,600"],["LE","Leave Request","Meera Shah · 3 days","Annual leave"],["JE","Journal Entry","JE-2026-00344","₹ 46,200"]].map((x,i)=><button className="approval" key={x[1]} onClick={()=>setNotice(`${x[1]} opened`)}><span className={`doc-icon c${i}`}>{x[0]}</span><span><b>{x[1]}</b><small>{x[2]}</small></span><span className="approval-value"><b>{x[3]}</b><small>Review →</small></span></button>)}
            </article>
          </div>

          <article className="panel recent">
            <div className="panel-head"><div><h2>Recent activity</h2><p>{query ? `${filtered.length} search result${filtered.length === 1 ? "" : "s"}` : "Live across every application"}</p></div><div className="live"><i/>Live</div></div>
            <div className="table-head"><span>TYPE</span><span>DOCUMENT</span><span>STATUS</span><span>VALUE</span><span>UPDATED</span></div>
            {filtered.map((row,i)=><button className="table-row" key={row[1]} onClick={()=>setNotice(`${row[1]} opened`)}><span>{row[0]}</span><b>{row[1]}</b><span><i className={`status s${i}`}/>{row[2]}</span><span>{row[3]}</span><span>{["2 min ago","18 min ago","1 hr ago","2 hrs ago"][i]}</span></button>)}
          </article>
          <div className="toast" role="status"><span className="pulse" />{notice}</div>
        </div>
      </section>
    </main>
  );
}
