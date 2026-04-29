import { CLUSTERS, DEFAULT_PROCESSES } from "./atlas-data.js";

const STORAGE_KEY = "aimaster-hr-atlas-processes";

let processes = loadProcesses();
let activeCluster = "all";
let activeScore = "all";
let searchTerm = "";

function loadProcesses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(DEFAULT_PROCESSES);
  } catch {
    return structuredClone(DEFAULT_PROCESSES);
  }
}

function persistProcesses(nextProcesses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProcesses));
  processes = nextProcesses;
  renderAll();
}

function scoreBucket(score) {
  if (score >= 9) return 9;
  if (score >= 7) return 7;
  if (score >= 5) return 5;
  return 0;
}

function scoreClass(score) {
  if (score >= 8) return "";
  if (score >= 6) return "s-mid";
  return "s-low";
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function dotMeter(score) {
  return Array.from({ length: 10 }, (_, index) => {
    const on = index + 1 <= score ? " on" : "";
    return `<span class="dot${on}"></span>`;
  }).join("");
}

function truncate(value, length = 170) {
  const text = String(value || "");
  return text.length > length ? `${text.slice(0, length)}...` : text;
}

function searchable(process) {
  return [
    process.c,
    process.n,
    process.t,
    process.what,
    process.why,
    process.pilot,
    process.risks,
    process.save,
    ...(process.tools || []),
    ...(process.fin || []),
  ]
    .join(" ")
    .toLowerCase();
}

function renderStats() {
  const total = processes.length;
  const clusters = new Set(processes.map((p) => p.c)).size;
  const average = total
    ? (processes.reduce((sum, process) => sum + process.s, 0) / total).toFixed(1)
    : "0.0";
  const quickWins = processes.filter((process) => process.s >= 8).length;
  const blockers = processes.filter((process) => process.s <= 5).length;
  const hooks = new Set(processes.flatMap((process) => process.fin || [])).size;

  document.getElementById("statStrip").innerHTML = [
    [total, "Prosessia"],
    [String(clusters).padStart(2, "0"), "Klusteria"],
    [average, "Keskipisteet"],
    [quickWins, "Pikavoitot · 8+"],
    [blockers, "Kovat esteet · ≤5"],
    [hooks, "FI-säädöstä"],
  ]
    .map(([num, label]) => `<div class="stat"><div class="num">${num}</div><div class="lab">${label}</div></div>`)
    .join("");

  document.getElementById("processCount").textContent = total;
}

function renderHeatmap() {
  const heatmap = document.getElementById("heatmap");
  heatmap.innerHTML = processes
    .map(
      (process, index) => `
        <button class="hm-cell s${process.s}" data-idx="${index}" type="button" aria-label="${escapeHtml(process.t)}">
          ${process.s}
          <span class="hm-tooltip">${escapeHtml(process.c)}${process.n} · ${escapeHtml(process.t)} · ${process.s}/10</span>
        </button>
      `,
    )
    .join("");

  heatmap.querySelectorAll(".hm-cell").forEach((cell) => {
    cell.addEventListener("click", () => {
      const process = processes[Number(cell.dataset.idx)];
      const card = document.querySelector(`[data-cardid="${process.c}-${process.n}"]`);
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("expanded");
    });
  });
}

function renderTopLists() {
  const topWins = processes
    .filter((process) => process.s >= 9)
    .sort((a, b) => b.s - a.s || a.c.localeCompare(b.c) || a.n - b.n)
    .slice(0, 12);

  const blockers = processes
    .filter((process) => process.s <= 5)
    .sort((a, b) => a.s - b.s || a.c.localeCompare(b.c) || a.n - b.n)
    .slice(0, 10);

  document.getElementById("topwins").innerHTML = topWins.map(renderPanelItem).join("");
  document.getElementById("topblockers").innerHTML = blockers.map(renderPanelItem).join("");
}

function renderPanelItem(process) {
  return `
    <li>
      <div>
        <div class="pi-name">${escapeHtml(process.t)}</div>
        <div class="pi-meta">${process.c}·${String(process.n).padStart(2, "0")} · ${escapeHtml(truncate(process.what, 150))}</div>
      </div>
      <div class="pi-score">${process.s}</div>
    </li>
  `;
}

function renderClusters() {
  const container = document.getElementById("clusters-render");
  container.innerHTML = CLUSTERS.map((cluster) => {
    const clusterProcesses = processes.filter((process) => process.c === cluster.k);
    const average = clusterProcesses.length
      ? (clusterProcesses.reduce((sum, process) => sum + process.s, 0) / clusterProcesses.length).toFixed(1)
      : "0.0";

    return `
      <div class="cluster-block" data-cluster="${cluster.k}">
        <div class="cluster-head">
          <div class="ch-letter">${cluster.k}</div>
          <div>
            <div class="ch-title">${escapeHtml(cluster.t)}</div>
            <div class="ch-meta">${clusterProcesses.length} prosessia · keskim. ${average}/10</div>
          </div>
        </div>
        <p class="cluster-context">${escapeHtml(cluster.ctx)}</p>
        <div class="grid">${clusterProcesses.map(renderCard).join("")}</div>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("expanded"));
  });
}

function renderCard(process) {
  const tools = process.tools || [];
  const fin = process.fin || [];

  return `
    <article
      class="card"
      data-cardid="${process.c}-${process.n}"
      data-cluster="${process.c}"
      data-score="${process.s}"
      data-bucket="${scoreBucket(process.s)}"
      data-search="${escapeHtml(searchable(process))}"
      tabindex="0"
    >
      <div class="card-top">
        <div class="card-heading">
          <div class="card-num">${process.c} · ${String(process.n).padStart(2, "0")}</div>
          <div class="card-title">${escapeHtml(process.t)}</div>
        </div>
        <div class="score-block">
          <div class="score-num ${scoreClass(process.s)}">${process.s}</div>
          <div class="score-tag">/10 toteutettavuus</div>
        </div>
      </div>
      <div class="card-what">${escapeHtml(process.what)}</div>
      <div class="card-meter">${dotMeter(process.s)}</div>
      <div class="card-tools">${tools.slice(0, 4).map((tool) => `<span class="tool-pill">${escapeHtml(tool)}</span>`).join("")}</div>
      ${
        fin.length
          ? `<div class="card-finregs">${fin.slice(0, 4).map((item) => `<span class="fin-tag">${escapeHtml(item)}</span>`).join("")}</div>`
          : ""
      }
      <div class="card-detail">
        <div class="detail-row"><div class="lbl">Miksi</div><div class="val">${escapeHtml(process.why)}</div></div>
        <div class="detail-row"><div class="lbl">Pilotti</div><div class="val">${escapeHtml(process.pilot)}</div></div>
        <div class="detail-row"><div class="lbl">Riskit</div><div class="val">${escapeHtml(process.risks)}</div></div>
        <div class="detail-row"><div class="lbl">Säästöt</div><div class="val">${escapeHtml(process.save)}</div></div>
        <div class="detail-row"><div class="lbl">Työkalut</div><div class="val">${escapeHtml(tools.join(" · "))}</div></div>
        ${fin.length ? `<div class="detail-row"><div class="lbl">FI-koukut</div><div class="val">${escapeHtml(fin.join(" · "))}</div></div>` : ""}
      </div>
    </article>
  `;
}

function renderTable() {
  const rows = [...processes].sort((a, b) => a.c.localeCompare(b.c) || a.n - b.n);
  document.getElementById("tablebody").innerHTML = rows
    .map((process) => {
      const scoreClassName = process.s >= 8 ? "" : process.s >= 6 ? "mid" : "low";
      return `
        <tr>
          <td>${process.c}</td>
          <td>${process.n}</td>
          <td class="tn">${escapeHtml(process.t)}</td>
          <td class="ts ${scoreClassName}">${process.s}</td>
          <td>${escapeHtml(truncate(process.why))}</td>
          <td>${escapeHtml((process.tools || []).slice(0, 3).join(" · "))}</td>
        </tr>
      `;
    })
    .join("");
}

function applyFilters() {
  let visible = 0;
  document.querySelectorAll(".card").forEach((card) => {
    const okCluster = activeCluster === "all" || card.dataset.cluster === activeCluster;
    const okScore = activeScore === "all" || card.dataset.bucket === String(activeScore);
    const okSearch = !searchTerm || card.dataset.search.includes(searchTerm);
    const show = okCluster && okScore && okSearch;
    card.classList.toggle("hide", !show);
    if (show) visible += 1;
  });

  document.querySelectorAll(".cluster-block").forEach((block) => {
    block.classList.toggle("hide", block.querySelectorAll(".card:not(.hide)").length === 0);
  });

  document.getElementById("count").textContent = `${visible} / ${processes.length}`;
}

function renderAll() {
  renderStats();
  renderHeatmap();
  renderTopLists();
  renderClusters();
  renderTable();
  applyFilters();
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function toCsv(rows) {
  const headers = ["c", "n", "t", "s", "what", "why", "pilot", "risks", "save", "tools", "fin"];
  const escapeCsv = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  return [
    headers.join(","),
    ...rows.map((row) =>
      headers
        .map((header) => {
          const value = Array.isArray(row[header]) ? row[header].join(" | ") : row[header];
          return escapeCsv(value);
        })
        .join(","),
    ),
  ].join("\n");
}

function wireControls() {
  document.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((item) => item.classList.remove("on"));
      button.classList.add("on");
      activeCluster = button.dataset.cluster;
      applyFilters();
    });
  });

  document.querySelectorAll(".sr-pill").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".sr-pill").forEach((item) => item.classList.remove("on"));
      button.classList.add("on");
      activeScore = button.dataset.score === "all" ? "all" : Number(button.dataset.score);
      applyFilters();
    });
  });

  document.getElementById("search").addEventListener("input", (event) => {
    searchTerm = event.target.value.toLowerCase().trim();
    applyFilters();
  });

  document.getElementById("downloadJson").addEventListener("click", () => {
    download("hr-atlas-processes.json", JSON.stringify(processes, null, 2), "application/json");
  });

  document.getElementById("downloadCsv").addEventListener("click", () => {
    download("hr-atlas-processes.csv", toCsv(processes), "text/csv;charset=utf-8");
  });

  document.getElementById("resetData").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    processes = structuredClone(DEFAULT_PROCESSES);
    renderAll();
  });

  document.getElementById("importJson").addEventListener("change", async (event) => {
    const [file] = event.target.files;
    if (!file) return;

    try {
      const imported = JSON.parse(await file.text());
      if (!Array.isArray(imported)) throw new Error("JSON must be an array");
      persistProcesses(imported);
    } catch (error) {
      alert(`JSON-tuonti epäonnistui: ${error.message}`);
    } finally {
      event.target.value = "";
    }
  });
}

wireControls();
renderAll();
