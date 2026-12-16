let PROJECT = {
  levels: {
    root: { title: "Внешняя сеть (от ТП)", isShield: false, hasPE: true, nodes: [
      { id: "tp1", type: "tp", label: "ТП-1", desc: "Подстанция 10/0,4 кВ", p1: "630 кВА", p2: "0,4 кВ", x: 300, y: 75, closed: true, parentId: null },
      { id: "vru1", type: "vru", label: "ВРУ-1", desc: "Вводное устройство", p1: "250 А", p2: "4×95", x: 300, y: 205, closed: true, parentId: "tp1", cab: { label: "Каб. 1", spec: "АВБбШв 4×95", len: "45 м", desc: "" } },
      { id: "sh1", type: "shield", label: "ЩР-1", desc: "Распределительный щит", p1: "63 А", p2: "5×16", x: 180, y: 335, closed: true, parentId: "vru1", cab: { label: "Каб. 2", spec: "ВВГнг 5×16", len: "18 м", desc: "" } }
    ]},
    sh1: { title: "ЩР-1 (Отходящие ветки)", isShield: true, hasPE: true, nodes: [
      { id: "qf0", type: "breaker", label: "QF1 (Ввод)", desc: "Вводной автомат", p1: "C63 3P", p2: "IP20", x: 300, y: 95, closed: true, parentId: null },
      { id: "br_light1", type: "group", label: "Ветка освещения 1", desc: "Проходной свет", p1: "C10", p2: "3×1,5 / 4×1,5", x: 180, y: 235, closed: true, parentId: "qf0" },
      { id: "br_sock1", type: "group", label: "Розеточная группа 1", desc: "Розетки", p1: "C16", p2: "3×2,5", x: 420, y: 235, closed: true, parentId: "qf0" }
    ]},
    br_light1: { title: "Ветка освещения 1", isShield: true, hasPE: true, nodes: [
      { id: "l1_qf", type: "breaker", label: "QF2", desc: "Автомат ветки", p1: "C10 1P", p2: "IP20", x: 300, y: 95, closed: true, parentId: null },
      { id: "l1_sa1", type: "switch_2", label: "SA1", desc: "Проходной выкл. 1", p1: "10 А", p2: "IP54", x: 300, y: 235, closed: true, parentId: "l1_qf", cab: { label: "Каб. 1", spec: "3×1,5", len: "4 м", desc: "" } },
      { id: "l1_kr1", type: "box", label: "КР-1", desc: "Коробка", p1: "IP55", p2: "WAGO", x: 300, y: 380, closed: true, parentId: "l1_sa1", cab: { label: "Каб. 2", spec: "4×1,5", len: "5 м", desc: "" } },
      { id: "l1_el1", type: "lamp", label: "EL1", desc: "Светильник 1", p1: "36 Вт", p2: "IP54", x: 140, y: 525, closed: true, parentId: "l1_kr1", cab: { label: "Каб. 3", spec: "3×1,5", len: "3 м", desc: "" } },
      { id: "l1_sa2", type: "switch_2", label: "SA2", desc: "Проходной выкл. 2", p1: "10 А", p2: "IP54", x: 340, y: 525, closed: false, parentId: "l1_kr1", cab: { label: "Каб. 4", spec: "4×1,5", len: "6 м", desc: "" } }
    ]},
    br_sock1: { title: "Розеточная группа 1", isShield: true, hasPE: true, nodes: [
      { id: "s1_qd", type: "rcd", label: "QD1", desc: "Дифавтомат", p1: "C16 30мА", p2: "IP20", x: 300, y: 95, closed: true, parentId: null },
      { id: "s1_xs1", type: "socket", label: "XS1", desc: "Розетка 1", p1: "16 А", p2: "IP44", x: 300, y: 235, closed: true, parentId: "s1_qd", cab: { label: "Каб. 1", spec: "3×2,5", len: "5 м", desc: "" } }
    ]}
  }
};

let currentLevelId = "root", navStack = ["root"], selectedNodeId = null, selectedCableChildId = null, lastTapKey = null, lastTapTime = 0, zoomLevel = 1.0;

function changeZoom(d) { zoomLevel = Math.min(2.2, Math.max(0.5, +(zoomLevel + d).toFixed(2))); document.getElementById("canvas").style.transform = `scale(${zoomLevel})`; }
function resetZoom() { zoomLevel = 1.0; document.getElementById("canvas").style.transform = `scale(1)`; }
      function analyzeTopology(nodes) {
  const live = new Set(), map = {}, nodeState = {}, travelerEdges = new Set();
  nodes.forEach(n => { map[n.id] = n; nodeState[n.id] = { live: false, role: 'normal', hasTravelers: false }; });
  const hasSupply = n => !n ? false : (((n.type === "breaker" || n.type === "rcd") && n.closed === false) ? false : (!n.parentId ? true : hasSupply(map[n.parentId])));
  const sw2List = nodes.filter(n => n.type === "switch_2");
  let t1Live = false, t2Live = false;
  if (sw2List.length >= 2) {
    const first = sw2List[0], second = sw2List[1];
    nodeState[first.id].role = 'sw2_first'; nodeState[second.id].role = 'sw2_second';
    t1Live = hasSupply(first) && first.closed; t2Live = hasSupply(first) && !first.closed;
    let curr = second;
    while (curr && curr.id !== first.id) { travelerEdges.add(curr.id); if (curr.type === "box") nodeState[curr.id].hasTravelers = true; curr = map[curr.parentId]; }
  }
  const getBoxCluster = sb => { const cl = new Set([sb]); let add = true; while (add) { add = false; nodes.forEach(n => { if (n.type === "box" && !cl.has(n)) { const p = map[n.parentId]; if ((p && cl.has(p)) || Array.from(cl).some(b => b.parentId === n.id)) { cl.add(n); add = true; } } }); } return cl; };
  const getBranchSwitches = n => {
    const sw = new Set(); let curr = n;
    while (curr) {
      if (curr.type === "breaker" || curr.type === "rcd") break;
      if (curr.type === "switch_1" || curr.type === "switch_2") sw.add(curr);
      if (curr.type === "box") getBoxCluster(curr).forEach(box => { nodes.filter(x => x.parentId === box.id && (x.type === "switch_1" || x.type === "switch_2")).forEach(s => sw.add(s)); let up = map[box.parentId]; while (up && up.type !== "breaker" && up.type !== "rcd") { if (up.type === "switch_1" || up.type === "switch_2") sw.add(up); up = map[up.parentId]; } });
      curr = map[curr.parentId];
    }
    return Array.from(sw);
  };
  nodes.forEach(n => {
    if (!hasSupply(n)) return;
    if (n.type === "lamp" || n.type === "motor" || n.type === "box") {
      const sw = getBranchSwitches(n), sw1 = sw.filter(s => s.type === "switch_1"), sw2 = sw.filter(s => s.type === "switch_2");
      if (n.type !== "box") { if (sw1.some(s => !s.closed) || (sw2.length === 1 && !sw2[0].closed) || (sw2.length >= 2 && sw2[0].closed !== sw2[1].closed)) return; }
      else if (sw2.length >= 2 && sw2[0].closed !== sw2[1].closed) return;
    }
    live.add(n.id); nodeState[n.id].live = true;
  });
  return { live, nodeState, travelerEdges, t1Live, t2Live };
}

function autoLayout(nodes, isShield) {
  const kids = {}, roots = [];
  nodes.forEach(n => {
    n.w = n.type === "tp" ? 110 : (n.type === "vru" || n.type === "shield" ? 100 : (n.type === "group" ? 136 : 84)); n.h = 56;
    if (!n.parentId || !nodes.find(p => p.id === n.parentId)) roots.push(n); else (kids[n.parentId] = kids[n.parentId] || []).push(n);
  });
  nodes.forEach(n => { const c = kids[n.id] || []; if (c.length > 2) n.h = Math.max(56, 26 + Math.ceil(c.length / 2) * 34); });
  let col = 0;
  const place = (n, d) => { n.y = (isShield ? 95 : 70) + d * 155; const c = kids[n.id] || []; if (!c.length) { n.x = 150 + col * 210; col++; } else { c.forEach(k => place(k, d + 1)); n.x = (c[0].x + c[c.length - 1].x) / 2; } };
  roots.forEach(r => place(r, 0));
}

function buildPorts(nodes, travelerEdges) {
  const portsByParent = {}, cableByChild = {}; let cabNum = 1;
  nodes.forEach(parent => {
    const children = nodes.filter(x => x.parentId === parent.id).sort((a, b) => a.x - b.x);
    portsByParent[parent.id] = []; if (!children.length) return;
    const hw = parent.w / 2, hh = parent.h / 2;
    const reg = (ch, side, x, y, ox, oy) => {
      const pt = { side, x, y, ox, oy, hasTravelers: travelerEdges.has(ch.id) };
      portsByParent[parent.id].push(pt);
      if (!ch.cab) ch.cab = { label: `Каб. ${cabNum}`, spec: pt.hasTravelers ? "4×1,5" : "3×1,5", len: "5 м", desc: "" };
      cabNum++; cableByChild[ch.id] = { parent, child: ch, port: pt };
    };
    if (children.length === 1) { reg(children[0], 'bottom', parent.x, parent.y + hh, 0, hh); return; }
    const leftKids = children.filter(c => c.x < parent.x - 10), centerKids = children.filter(c => Math.abs(c.x - parent.x) <= 10), rightKids = children.filter(c => c.x > parent.x + 10);
    leftKids.forEach((ch, i) => { const oy = -hh + 14 + i * ((parent.h - 28) / Math.max(1, leftKids.length)); reg(ch, 'left', parent.x - hw, parent.y + oy, -hw, oy); });
    centerKids.forEach(ch => reg(ch, 'bottom', parent.x, parent.y + hh, 0, hh));
    rightKids.slice().reverse().forEach((ch, i) => { const oy = -hh + 14 + i * ((parent.h - 28) / Math.max(1, rightKids.length)); reg(ch, 'right', parent.x + hw, parent.y + oy, hw, oy); });
  });
  return { portsByParent, cableByChild };
                                                                                                       }
      function togglePE() { const lvl = PROJECT.levels[currentLevelId], h = lvl.hasPE !== false; if (h && !confirm("Удалить шину PE?")) return; lvl.hasPE = !h; render(); }

function render() {
  const lvl = PROJECT.levels[currentLevelId], isShield = lvl.isShield || currentLevelId !== "root", hasPE = lvl.hasPE !== false;
  autoLayout(lvl.nodes, isShield);
  const { live, nodeState, travelerEdges, t1Live, t2Live } = analyzeTopology(lvl.nodes);
  const { portsByParent, cableByChild } = buildPorts(lvl.nodes, travelerEdges);
  const svg = document.getElementById("canvas"), minX = Math.min(0, ...lvl.nodes.map(n => n.x - 150)), maxX = Math.max(480, ...lvl.nodes.map(n => n.x + 170)), maxY = Math.max(580, ...lvl.nodes.map(n => n.y + 110)), w = maxX - minX;
  svg.setAttribute("viewBox", `${minX} 0 ${w} ${maxY}`); svg.style.width = Math.max(window.innerWidth, w) + "px"; svg.style.height = maxY + "px";
  let out = "";
  if (isShield) {
    out += UGO.renderBuses(w, hasPE);
    const r = lvl.nodes.find(n => !n.parentId);
    if (r) {
      const pe = hasPE ? `<line x1="${r.x + 16}" y1="33" x2="${r.x + 16}" y2="${r.y - r.h/2}" stroke="#16a34a" stroke-width="2.2"/><line x1="${r.x + 16}" y1="33" x2="${r.x + 16}" y2="${r.y - r.h/2}" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/><circle cx="${r.x + 16}" cy="33" r="3.5" fill="#16a34a"/>` : '';
      out += `<line x1="${r.x - 12}" y1="0" x2="${r.x - 12}" y2="${r.y - r.h/2}" stroke="#dc2626" stroke-width="3"/><line x1="${r.x + 4}" y1="17" x2="${r.x + 4}" y2="${r.y - r.h/2}" stroke="#2563eb" stroke-width="2.2"/><circle cx="${r.x + 4}" cy="17" r="3.5" fill="#2563eb"/>${pe}`;
    }
  }
  Object.values(cableByChild).forEach(({ parent, child, port }) => {
    const isLive = live.has(parent.id) && (parent.type === "switch_2" || parent.closed !== false);
    out += UGO.renderCable(parent, child, port, child.cab.label, { live: isLive, t1Live, t2Live }, hasPE, selectedCableChildId === child.id);
  });
  lvl.nodes.forEach(n => { out += UGO.renderNode(n, nodeState[n.id], n.id === selectedNodeId, hasPE, portsByParent[n.id]); });
  svg.innerHTML = out;
  document.getElementById("breadcrumbs").innerHTML = navStack.map((id, i) => `<span class="crumb" onclick="jumpToLevel(${i})">${PROJECT.levels[id]?.title || id}</span>${i < navStack.length - 1 ? " ❯ " : ""}`).join("");
}

function jumpToLevel(i) { navStack = navStack.slice(0, i + 1); currentLevelId = navStack[i]; selectedNodeId = null; selectedCableChildId = null; closeInspector(); render(); }

function onNodeClick(id) {
  const now = Date.now(), key = "n_" + id, dbl = (lastTapKey === key && (now - lastTapTime) < 400); lastTapKey = key; lastTapTime = now;
  const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === id); if (!n) return;
  selectedNodeId = id; selectedCableChildId = null;
  if (dbl) { openNodeInspector(n); render(); return; }
  if (["breaker", "rcd", "switch_1", "switch_2"].includes(n.type)) n.closed = !n.closed;
  render();
}

function onCableClick(id) {
  const now = Date.now(), key = "c_" + id, dbl = (lastTapKey === key && (now - lastTapTime) < 400); lastTapKey = key; lastTapTime = now;
  const ch = PROJECT.levels[currentLevelId].nodes.find(x => x.id === id); if (!ch) return;
  selectedCableChildId = id; selectedNodeId = null;
  if (dbl) openCableInspector(ch);
  render();
}

function enterSelectedNode() {
  const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedNodeId); if (!n) return;
  if (!PROJECT.levels[n.id]) PROJECT.levels[n.id] = { title: n.label, isShield: true, hasPE: true, nodes: [{ id: n.id + "_in", type: "breaker", label: "QF", desc: "Защита", p1: "C16", p2: "3×1,5", x: 300, y: 95, closed: true, parentId: null }] };
  navStack.push(n.id); currentLevelId = n.id; selectedNodeId = null; closeInspector(); render();
}

function openNodeInspector(n) {
  document.getElementById("inspector").classList.add("open"); document.getElementById("insp-title").textContent = n.label;
  document.getElementById("f-label").value = n.label; document.getElementById("f-desc").value = n.desc || "";
  document.getElementById("f-p1").value = n.p1 || ""; document.getElementById("f-p2").value = n.p2 || "";
  document.getElementById("parent-wrap").style.display = "block"; document.getElementById("del-btn").style.display = "block";
  document.getElementById("drill-btn-wrap").style.display = UGO.isContainer(n.type) ? "block" : "none";
  const opts = PROJECT.levels[currentLevelId].nodes.filter(x => x.id !== n.id).map(x => `<option value="${x.id}" ${x.id === n.parentId ? "selected" : ""}>${x.label}</option>`).join("");
  document.getElementById("f-parent").innerHTML = `<option value="">— Источник —</option>` + opts;
}

function openCableInspector(ch) {
  document.getElementById("inspector").classList.add("open"); document.getElementById("insp-title").textContent = ch.cab.label;
  document.getElementById("f-label").value = ch.cab.label; document.getElementById("f-desc").value = ch.cab.desc || "";
  document.getElementById("f-p1").value = ch.cab.spec || ""; document.getElementById("f-p2").value = ch.cab.len || "";
  document.getElementById("drill-btn-wrap").style.display = "none"; document.getElementById("parent-wrap").style.display = "none"; document.getElementById("del-btn").style.display = "none";
}

function closeInspector() { document.getElementById("inspector").classList.remove("open"); }

function updateSelected() {
  if (selectedNodeId) { const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedNodeId); if (n) { n.label = document.getElementById("f-label").value; n.desc = document.getElementById("f-desc").value; n.p1 = document.getElementById("f-p1").value; n.p2 = document.getElementById("f-p2").value; } }
  else if (selectedCableChildId) { const ch = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedCableChildId); if (ch) { ch.cab.label = document.getElementById("f-label").value; ch.cab.desc = document.getElementById("f-desc").value; ch.cab.spec = document.getElementById("f-p1").value; ch.cab.len = document.getElementById("f-p2").value; } }
  render();
}

function reconnectSelected() { const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedNodeId); if (n) { n.parentId = document.getElementById("f-parent").value || null; render(); } }

function addNode(type) {
  const lvl = PROJECT.levels[currentLevelId], id = "n_" + Date.now().toString(36) + Math.floor(Math.random() * 999);
  const names = { tp: "ТП", vru: "ВРУ", shield: "ЩР", group: "Ветка", breaker: "QF", rcd: "QD", switch_1: "SA", switch_2: "SA-П", box: "КР", lamp: "EL", socket: "XS", motor: "M" };
  const parentId = selectedNodeId || (lvl.nodes.length ? lvl.nodes[lvl.nodes.length - 1].id : null);
  lvl.nodes.push({ id, type, label: `${names[type] || "Узел"} ${lvl.nodes.length + 1}`, desc: "", p1: type === "lamp" ? "24 Вт" : "C16", p2: "IP54", closed: true, parentId, x: 300, y: 200 });
  selectedNodeId = id; render();
}

function deleteSelected() { const lvl = PROJECT.levels[currentLevelId]; lvl.nodes.forEach(n => { if (n.parentId === selectedNodeId) n.parentId = null; }); lvl.nodes = lvl.nodes.filter(n => n.id !== selectedNodeId); selectedNodeId = null; closeInspector(); render(); }
function exportJSON() { prompt("JSON сети:", JSON.stringify(PROJECT, null, 2)); }
function resetDemo() { location.reload(); }

render();
