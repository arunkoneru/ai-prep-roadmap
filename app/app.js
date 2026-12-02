/* AI Prep Roadmap: single-page app, no build step. */
(function () {
  "use strict";

  const R = window.ROADMAP;
  const STORE_KEY = "aiprep.state.v1";
  const DAY = 86400000;

  // ---------- state ----------
  const defaultState = () => ({
    settings: { hoursPerWeek: 10, startDate: nextMonday(new Date()), view: "both" },
    done: {},          // itemId -> ISO date completed
    log: [],           // {id, date, hours, phaseId, note}
    ratings: {},       // skillId -> 1..5
    notes: {},         // phaseId -> text
    updatedAt: 0
  });

  let state = loadLocal() || defaultState();
  let syncMode = "local"; // local | synced | error | offline
  let saveTimer = null;
  let currentTab = (location.hash || "#dashboard").slice(1);

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      return normalise(JSON.parse(raw));
    } catch (e) { return null; }
  }
  function normalise(s) {
    const d = defaultState();
    return {
      settings: Object.assign(d.settings, s.settings || {}),
      done: s.done || {}, log: Array.isArray(s.log) ? s.log : [],
      ratings: s.ratings || {}, notes: s.notes || {}, updatedAt: s.updatedAt || 0
    };
  }
  function save() {
    state.updatedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage blocked */ }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(pushRemote, 800);
    stampSaved();
  }

  // ---------- remote sync (Azure Static Web Apps API) ----------
  async function pullRemote() {
    if (location.protocol === "file:") return;
    try {
      const me = await fetch("/.auth/me", { cache: "no-store" });
      if (me.ok) {
        const info = await me.json();
        if (info && info.clientPrincipal) {
          const a = document.getElementById("authLink");
          a.hidden = false; a.textContent = "Sign out " + info.clientPrincipal.userDetails;
        }
      }
    } catch (e) { /* not on SWA */ }
    try {
      const res = await fetch("/api/progress", { cache: "no-store", headers: { accept: "application/json" } });
      if (res.status === 204) { syncMode = "synced"; if (state.updatedAt) pushRemote(); setSync(); return; }
      if (!res.ok || !(res.headers.get("content-type") || "").includes("json")) { syncMode = "local"; setSync(); return; }
      const remote = normalise(await res.json());
      syncMode = "synced";
      if (remote.updatedAt > state.updatedAt) {
        state = remote;
        try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
        render();
      } else if (remote.updatedAt < state.updatedAt) {
        pushRemote();
      }
    } catch (e) { syncMode = "local"; }
    setSync();
  }
  async function pushRemote() {
    if (syncMode !== "synced" && syncMode !== "error") return;
    try {
      const res = await fetch("/api/progress", {
        method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(state)
      });
      syncMode = res.ok ? "synced" : "error";
    } catch (e) { syncMode = "error"; }
    setSync();
  }
  function setSync() {
    const el = document.getElementById("syncStatus");
    const map = {
      local: ["Saved on this device", ""],
      synced: ["Synced", "ok"],
      error: ["Sync failed, saved locally", "err"]
    };
    const [t, c] = map[syncMode] || map.local;
    el.textContent = t; el.className = "chip " + c;
  }
  function stampSaved() {
    document.getElementById("lastSaved").textContent =
      state.updatedAt ? "Last change " + new Date(state.updatedAt).toLocaleString() + "." : "";
  }

  // ---------- derived numbers ----------
  function phaseItems(p) {
    const items = p.topics.map(t => ({ id: t.id, hours: t.hours, roles: t.roles }));
    if (p.project) {
      const per = p.project.hours / p.project.deliverables.length;
      p.project.deliverables.forEach(d => items.push({ id: d.id, hours: per, roles: p.roles }));
    }
    return items;
  }
  function phaseHours(p) { return phaseItems(p).reduce((a, i) => a + i.hours, 0); }
  function phaseDoneHours(p) { return phaseItems(p).reduce((a, i) => a + (state.done[i.id] ? i.hours : 0), 0); }
  const totalHours = () => R.phases.reduce((a, p) => a + phaseHours(p), 0);
  const doneHours = () => R.phases.reduce((a, p) => a + phaseDoneHours(p), 0);
  const loggedHours = () => state.log.reduce((a, l) => a + (+l.hours || 0), 0);

  function plan() {
    const hpw = Math.max(1, +state.settings.hoursPerWeek || 10);
    const start = parseDate(state.settings.startDate);
    let cum = 0;
    return R.phases.map(p => {
      const h = phaseHours(p);
      const s = new Date(start.getTime() + (cum / hpw) * 7 * DAY);
      cum += h;
      const e = new Date(start.getTime() + (cum / hpw) * 7 * DAY);
      return { phase: p, hours: h, start: s, end: e, weeks: h / hpw };
    });
  }
  function recentPace() {
    // Average logged hours per week over the last 4 full weeks (only once there is data).
    const now = Date.now();
    const cutoff = now - 28 * DAY;
    if (!state.log.length) return null;
    const earliest = Math.min(...state.log.map(l => parseDate(l.date).getTime()));
    if (now - earliest < 14 * DAY) return null; // too little history to be meaningful
    const recent = state.log.filter(l => parseDate(l.date).getTime() >= cutoff);
    const first = Math.max(cutoff, earliest);
    const weeks = Math.max(1, (now - first) / (7 * DAY));
    return recent.reduce((a, l) => a + (+l.hours || 0), 0) / weeks;
  }
  function currentPhase() {
    return R.phases.find(p => phaseDoneHours(p) < phaseHours(p) - 0.01) || R.phases[R.phases.length - 1];
  }

  // ---------- helpers ----------
  function nextMonday(d) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const add = (8 - x.getDay()) % 7;
    x.setDate(x.getDate() + add);
    return iso(x);
  }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function parseDate(s) { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); }
  function fmt(d) { return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); }
  function fmtShort(d) { return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function md(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
  const roleBadges = roles => (roles || []).map(r => `<span class="badge ${r}">${r === "AIE" ? "AI Eng" : "FDE"}</span>`).join("");
  function visible(roles) {
    const v = state.settings.view;
    return v === "both" || (roles || []).includes(v);
  }

  const svgI = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    flag: svgI('<path d="M4 22V4"/><path d="M4 4h12l-2 4 2 4H4"/>'),
    pace: svgI('<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>'),
    clock: svgI('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    layers: svgI('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>')
  };

  // ---------- views ----------
  function viewDashboard() {
    const total = totalHours(), done = doneHours();
    const hpw = +state.settings.hoursPerWeek;
    const remaining = total - done;
    const today = new Date();
    const finishPlan = new Date(today.getTime() + (remaining / hpw) * 7 * DAY);
    const pace = recentPace();
    const finishPace = pace ? new Date(today.getTime() + (remaining / pace) * 7 * DAY) : null;
    const pl = plan();
    const start = pl[0].start.getTime(), end = pl[pl.length - 1].end.getTime();
    const span = Math.max(1, end - start);
    const todayPos = Math.min(100, Math.max(0, ((today.getTime() - start) / span) * 100));
    const cur = currentPhase();
    const curPlan = pl.find(x => x.phase.id === cur.id);
    const behind = today > curPlan.end && phaseDoneHours(cur) < phaseHours(cur);

    const nextItems = [];
    for (const p of R.phases) {
      for (const t of p.topics) if (!state.done[t.id] && visible(t.roles)) nextItems.push({ p, text: t.title, hours: t.hours });
      if (p.project) for (const d of p.project.deliverables) if (!state.done[d.id]) nextItems.push({ p, text: p.project.title + ": " + d.text, hours: null });
      if (nextItems.length >= 4) break;
    }

    const overall = pct(done, total);
    const curPct = pct(phaseDoneHours(cur), phaseHours(cur));
    const phasesDone = R.phases.filter(p => phaseDoneHours(p) >= phaseHours(p) - 0.01).length;
    const curIdx = R.phases.indexOf(cur);
    const C = 2 * Math.PI * 52;
    const hour = today.getHours();
    const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

    return `
      <section class="hero">
        <div class="hero-main">
          <div class="eyebrow">${greet} · Phase ${curIdx} of ${R.phases.length - 1}</div>
          <h2 class="hero-title">${esc(cur.title)}</h2>
          <p class="hero-sub">Planned ${fmtShort(curPlan.start)} – ${fmtShort(curPlan.end)} · ${curPct}% of this phase done</p>
          <div class="hero-bar"><span style="width:${curPct}%"></span></div>
          <div class="hero-actions">
            <button class="btn light" data-go="roadmap">Continue learning</button>
            <button class="btn ghost" data-go="log">Log study time</button>
          </div>
        </div>
        <div class="ring" role="img" aria-label="Overall progress ${overall} percent">
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="ring-track"/><circle cx="60" cy="60" r="52" class="ring-fill" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - overall / 100)}"/></svg>
          <div class="ring-label"><strong>${overall}%</strong><span>${r1(done)} / ${total} h</span></div>
        </div>
      </section>

      ${behind ? `<div class="notice"><strong>You're behind the plan for ${esc(cur.title)}.</strong> That's fine. Raise hours per week in Settings or accept the later date. Don't skip the project; it's what interviews ask about.</div>` : ""}

      <div class="grid stats section">
        <div class="card stat"><div class="stat-icon">${ICON.flag}</div><div class="label">Finish at ${hpw} h/week</div><div class="value">${fmt(finishPlan)}</div>
          <div class="hint">${r1(remaining / hpw)} weeks of work left</div></div>
        <div class="card stat"><div class="stat-icon">${ICON.pace}</div><div class="label">At your logged pace</div><div class="value">${finishPace ? fmt(finishPace) : "–"}</div>
          <div class="hint">${pace ? r1(pace) + " h/week, last 4 weeks" : "Shows after 2 weeks of logging"}</div></div>
        <div class="card stat"><div class="stat-icon">${ICON.clock}</div><div class="label">Hours logged</div><div class="value">${r1(loggedHours())}</div>
          <div class="hint">${state.log.length} study session${state.log.length === 1 ? "" : "s"}</div></div>
        <div class="card stat"><div class="stat-icon">${ICON.layers}</div><div class="label">Phases complete</div><div class="value">${phasesDone}<small> / ${R.phases.length}</small></div>
          <div class="hint">${R.phases.length - phasesDone} to go</div></div>
      </div>

      <div class="grid two section">
        <div class="card">
          <div class="card-head"><h2>Up next</h2><a href="#roadmap" data-go="roadmap" class="link-more">Roadmap →</a></div>
          <ul class="next">
            ${nextItems.slice(0, 4).map(n => `<li><span class="phase-dot">P${esc(n.p.id.slice(1))}</span><span class="next-text">${md(n.text)}</span>${n.hours ? `<span class="hrs">${n.hours} h</span>` : ""}</li>`).join("") || "<li>Everything is done. Go get the offer.</li>"}
          </ul>
        </div>
        <div class="card">
          <div class="card-head"><h2>Weekly habits</h2></div>
          <ol class="habits">${R.habits.map(h => `<li>${esc(h)}</li>`).join("")}</ol>
        </div>
      </div>

      <div class="card section">
        <div class="card-head"><h2>Timeline</h2><span class="muted small">From ${fmt(pl[0].start)} · ${hpw} h/week</span></div>
        <div class="timeline">
          ${pl.map((x, i) => {
            const left = ((x.start.getTime() - start) / span) * 100;
            const width = ((x.end.getTime() - x.start.getTime()) / span) * 100;
            const p = pct(phaseDoneHours(x.phase), x.hours);
            return `<div class="tl-row">
              <div class="name" title="${esc(x.phase.title)}"><span class="tl-num">${i}</span>${esc(x.phase.title)}</div>
              <div class="tl-track" title="${fmtShort(x.start)} – ${fmtShort(x.end)} · ${x.hours} h">
                <div class="tl-seg" style="left:${left}%;width:${width}%"><span style="width:${p}%"></span></div>
                <div class="tl-today" style="left:${todayPos}%"></div>
              </div>
              <div class="pct">${p}%</div></div>`;
          }).join("")}
        </div>
        <p class="muted small" style="margin:12px 0 0">The marker is today. Change hours per week in Settings and every date moves.</p>
      </div>`;
  }

  function viewRoadmap() {
    const v = state.settings.view;
    const pl = plan();
    const cur = currentPhase();
    return `
      <div class="filters">
        <div class="seg" role="group" aria-label="Show topics for">
          ${[["both", "Both roles"], ["AIE", "AI Engineer"], ["FDE", "FDE"]].map(([k, l]) => `<button data-view="${k}" class="${v === k ? "on" : ""}">${l}</button>`).join("")}
        </div>
        <span class="muted small">${totalHours()} hours total · ${r1(totalHours() / state.settings.hoursPerWeek)} weeks at ${state.settings.hoursPerWeek} h/week</span>
      </div>
      ${pl.map((x, idx) => {
        const p = x.phase;
        const ph = phaseHours(p), pd = phaseDoneHours(p);
        const topics = p.topics.filter(t => visible(t.roles));
        return `<details class="phase" ${p.id === cur.id ? "open" : ""} data-phase="${p.id}">
          <summary>
            <div class="phase-head"><span class="phase-num ${pct(pd, ph) === 100 ? "done" : ""}">${pct(pd, ph) === 100 ? "✓" : idx}</span><div><h2>${esc(p.title)} ${roleBadges(p.roles)}</h2>
              <div class="meta">${ph} h · ~${r1(x.weeks)} weeks · ${fmtShort(x.start)} – ${fmtShort(x.end)}</div></div></div>
            <div class="meta pct-big">${pct(pd, ph)}%</div>
            <div class="bar"><span style="width:${pct(pd, ph)}%"></span></div>
          </summary>
          <div class="phase-body">
            <p style="margin-top:0">${esc(p.summary)}</p>
            <div class="callout"><strong>Your edge:</strong> ${esc(p.leverage)}</div>

            <h3>Watch & learn</h3>
            <ul class="checks">
              ${p.resources.filter(r => r.format === "video").sort((a, b) => rank(a) - rank(b)).map(resItem).join("")}
            </ul>

            <details class="refs">
              <summary>Read & reference while you build <span class="muted">(${p.resources.filter(r => r.format !== "video").length})</span></summary>
              <ul class="checks">
                ${p.resources.filter(r => r.format !== "video").sort((a, b) => rank(a) - rank(b)).map(resItem).join("")}
              </ul>
            </details>

            <h3>Skills to cover</h3>
            <ul class="checks">
              ${topics.map(t => checkItem(t.id, `${esc(t.title)} ${roleBadges(t.roles)}`, t.hours + " h")).join("") || `<li class="muted">No topics for this filter.</li>`}
            </ul>

            ${p.project ? `<h3>Phase project</h3>
            <div class="project">
              <strong>${esc(p.project.title)}</strong> <span class="muted small">· ${p.project.hours} h</span>
              <p>${esc(p.project.description)}</p>
              <ul class="checks">${p.project.deliverables.map(d => checkItem(d.id, md(d.text), "")).join("")}</ul>
            </div>` : ""}

            <h3>My notes</h3>
            <textarea data-note="${p.id}" placeholder="Links, repo URLs, what you learned, what to revisit…">${esc(state.notes[p.id] || "")}</textarea>
          </div>
        </details>`;
      }).join("")}`;
  }
  const rank = r => (r.start ? 0 : r.priority === "core" ? 1 : 2);
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h8"/></svg>';
  function resItem(r) {
    const vid = r.format === "video";
    return checkItem(r.id,
      `<span class="res-kind ${vid ? "vid" : "read"}" title="${vid ? "Video" : "Reading"}">${vid ? PLAY : BOOK}</span><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>
       ${r.start ? `<span class="badge start">Start here</span>` : `<span class="badge ${r.priority}">${r.priority === "core" ? "Core" : "Optional"}</span>`}<span class="badge cost">${esc(r.type)} · Free</span>
       ${r.note ? `<span class="note">${esc(r.note)}</span>` : ""}`, "");
  }
  function checkItem(id, labelHtml, right) {
    const done = !!state.done[id];
    return `<li class="${done ? "is-done" : ""}"><input type="checkbox" id="c_${id}" data-check="${id}" ${done ? "checked" : ""}>
      <label for="c_${id}">${labelHtml}</label>${right ? `<span class="hrs">${right}</span>` : ""}</li>`;
  }

  function viewLog() {
    const hpw = +state.settings.hoursPerWeek;
    // last 12 weeks, Monday-based
    const weeks = [];
    const mon = parseDate(nextMonday(new Date(Date.now() - 6 * DAY)));
    for (let i = 11; i >= 0; i--) {
      const s = new Date(mon.getTime() - i * 7 * DAY), e = new Date(s.getTime() + 7 * DAY);
      const h = state.log.filter(l => { const t = parseDate(l.date); return t >= s && t < e; }).reduce((a, l) => a + (+l.hours || 0), 0);
      weeks.push({ s, h });
    }
    const max = Math.max(hpw, ...weeks.map(w => w.h), 1);
    const rows = [...state.log].sort((a, b) => b.date.localeCompare(a.date));
    return `
      <div class="grid two">
        <div class="card">
          <h2>Log study time</h2>
          <form class="form" id="logForm" style="margin-top:10px">
            <div class="row">
              <label class="field">Date<input type="date" name="date" value="${iso(new Date())}" required></label>
              <label class="field">Hours<input type="number" name="hours" min="0.25" max="24" step="0.25" value="1.5" required></label>
            </div>
            <label class="field">Phase<select name="phaseId">${R.phases.map(p => `<option value="${p.id}" ${p.id === currentPhase().id ? "selected" : ""}>${esc(p.title)}</option>`).join("")}</select></label>
            <label class="field">What did you do?<input type="text" name="note" placeholder="e.g. FastAPI tutorial ch. 1–4, wrote first tests"></label>
            <div><button class="btn primary" type="submit">Add entry</button></div>
          </form>
        </div>
        <div class="card">
          <h2>Last 12 weeks</h2>
          <p class="muted small" style="margin:4px 0 0">${r1(loggedHours())} hours logged in total. Target ${hpw} h/week (dashed line).</p>
          <div style="position:relative">
            <div class="weeks">${weeks.map(w => `<div class="wk" style="height:100%" title="Week of ${fmtShort(w.s)}: ${r1(w.h)} h"><span style="height:${(w.h / max) * 100}%"></span></div>`).join("")}</div>
            <div class="weeks-target" style="position:absolute;left:0;right:0;bottom:${(hpw / max) * 90}px"></div>
          </div>
          <div class="muted small" style="display:flex;justify-content:space-between;margin-top:4px"><span>${fmtShort(weeks[0].s)}</span><span>This week</span></div>
        </div>
      </div>
      <div class="card section">
        <h2>Entries</h2>
        ${rows.length ? `<div class="table-wrap"><table>
          <thead><tr><th>Date</th><th>Phase</th><th>Note</th><th class="num">Hours</th><th></th></tr></thead>
          <tbody>${rows.map(l => `<tr><td style="white-space:nowrap">${fmtShort(parseDate(l.date))}</td>
            <td>${esc((R.phases.find(p => p.id === l.phaseId) || {}).title || "")}</td>
            <td>${esc(l.note || "")}</td><td class="num">${r1(+l.hours)}</td>
            <td class="num"><button class="btn small" data-dellog="${l.id}" aria-label="Delete entry">✕</button></td></tr>`).join("")}</tbody>
        </table></div>` : `<p class="muted">No entries yet. Logging time is what makes the "at your pace" finish date honest.</p>`}
      </div>`;
  }

  function viewSkills() {
    const labels = ["", "Never used", "Aware", "Can do with help", "Independent", "Could teach it"];
    return `
      <div class="card">
        <h2>Self-assessment</h2>
        <p class="muted small" style="margin:4px 0 12px">Rate yourself now and again at the end of each phase. 1 = never used, 3 = can do with help, 5 = could teach it.</p>
        ${R.skills.map(s => {
          const v = +state.ratings[s.id] || 0;
          return `<div class="skill-row"><div>${esc(s.name)}<div class="muted small">${v ? labels[v] : "Not rated"}</div></div>
            <div class="dots">${[1, 2, 3, 4, 5].map(n => `<button data-rate="${s.id}" data-val="${n}" class="${v === n ? "on" : ""}" aria-label="${esc(s.name)} ${n}">${n}</button>`).join("")}</div></div>`;
        }).join("")}
      </div>`;
  }

  function viewSettings() {
    const s = state.settings;
    return `
      <div class="grid two">
        <div class="card">
          <h2>Pace</h2>
          <form class="form" id="settingsForm" style="margin-top:10px">
            <label class="field">Hours per week: <strong id="hpwOut" style="color:var(--text)">${s.hoursPerWeek}</strong>
              <input type="range" name="hoursPerWeek" min="4" max="40" step="1" value="${s.hoursPerWeek}"></label>
            <label class="field">Plan start date<input type="date" name="startDate" value="${esc(s.startDate)}"></label>
            <p class="muted small" style="margin:0">At this pace the full roadmap (${totalHours()} h) takes about <strong id="wkOut">${r1(totalHours() / s.hoursPerWeek)}</strong> weeks.</p>
          </form>
        </div>
        <div class="card">
          <h2>Backup</h2>
          <p class="muted small" style="margin:4px 0 12px">${syncMode === "synced" ? "Your progress syncs to Azure across devices. A backup file is still handy." : "Progress is saved in this browser only. Export a backup, or deploy to Azure to sync across devices."}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn" id="exportBtn">Export JSON</button>
            <label class="btn">Import JSON<input type="file" id="importFile" accept="application/json" hidden></label>
            <button class="btn danger" id="resetBtn">Reset progress</button>
          </div>
        </div>
      </div>`;
  }

  // ---------- render & events ----------
  const views = { dashboard: viewDashboard, roadmap: viewRoadmap, log: viewLog, skills: viewSkills, settings: viewSettings };
  function render() {
    if (!views[currentTab]) currentTab = "dashboard";
    const openPhases = [...document.querySelectorAll("details.phase[open]")].map(d => d.dataset.phase);
    document.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === currentTab)));
    const view = document.getElementById("view");
    view.innerHTML = views[currentTab]();
    if (currentTab === "roadmap" && openPhases.length) {
      document.querySelectorAll("details.phase").forEach(d => { d.open = openPhases.includes(d.dataset.phase); });
    }
    stampSaved();
  }
  function go(tab) {
    currentTab = tab;
    history.replaceState(null, "", "#" + tab);
    render();
    window.scrollTo(0, 0);
  }

  document.querySelector(".tabs").addEventListener("click", e => {
    const b = e.target.closest("button[data-tab]"); if (b) go(b.dataset.tab);
  });
  window.addEventListener("hashchange", () => { const t = location.hash.slice(1); if (views[t] && t !== currentTab) go(t); });

  const view = document.getElementById("view");
  view.addEventListener("click", e => {
    const t = e.target;
    const goEl = t.closest("[data-go]");
    if (goEl) { e.preventDefault(); go(goEl.dataset.go); return; }
    const vb = t.closest("button[data-view]");
    if (vb) { state.settings.view = vb.dataset.view; save(); render(); return; }
    const rb = t.closest("button[data-rate]");
    if (rb) { const cur = +state.ratings[rb.dataset.rate]; const v = +rb.dataset.val; state.ratings[rb.dataset.rate] = cur === v ? 0 : v; save(); render(); return; }
    const del = t.closest("button[data-dellog]");
    if (del) { state.log = state.log.filter(l => l.id !== del.dataset.dellog); save(); render(); return; }
    if (t.id === "exportBtn") { exportJson(); return; }
    if (t.id === "resetBtn") {
      if (confirm("Reset all progress, notes, ratings and log entries? Export a backup first if unsure.")) {
        const keep = state.settings; state = defaultState(); state.settings = keep; save(); render();
      }
    }
  });
  view.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.check) {
      if (t.checked) state.done[t.dataset.check] = iso(new Date()); else delete state.done[t.dataset.check];
      save();
      const li = t.closest("li"); if (li) li.classList.toggle("is-done", t.checked);
      refreshPhaseHeader(t.closest("details.phase"));
      return;
    }
    if (t.id === "importFile" && t.files[0]) {
      t.files[0].text().then(txt => {
        try { state = normalise(JSON.parse(txt)); save(); render(); alertSoft("Imported."); }
        catch (err) { alertSoft("That file is not a valid backup."); }
      });
      return;
    }
    if (t.form && t.form.id === "settingsForm") {
      if (t.name === "startDate" && t.value) state.settings.startDate = t.value;
      save();
    }
  });
  view.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.note) { state.notes[t.dataset.note] = t.value; save(); return; }
    if (t.name === "hoursPerWeek") {
      state.settings.hoursPerWeek = +t.value;
      document.getElementById("hpwOut").textContent = t.value;
      document.getElementById("wkOut").textContent = r1(totalHours() / +t.value);
      save();
    }
  });
  view.addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    if (f.id === "logForm") {
      const fd = new FormData(f);
      state.log.push({ id: Math.random().toString(36).slice(2, 10), date: fd.get("date"), hours: +fd.get("hours"), phaseId: fd.get("phaseId"), note: String(fd.get("note") || "").trim() });
      save(); render();
    }
  });
  function refreshPhaseHeader(d) {
    if (!d) return;
    const p = R.phases.find(x => x.id === d.dataset.phase);
    const v = pct(phaseDoneHours(p), phaseHours(p));
    const metas = d.querySelectorAll("summary .meta");
    metas[metas.length - 1].textContent = v + "%";
    d.querySelector("summary .bar > span").style.width = v + "%";
  }
  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ai-prep-progress-" + iso(new Date()) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function alertSoft(msg) {
    const el = document.getElementById("syncStatus");
    const prev = el.textContent; el.textContent = msg;
    setTimeout(() => { el.textContent = prev; }, 2000);
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") pullRemote(); });

  render();
  setSync();
  pullRemote();
})();
