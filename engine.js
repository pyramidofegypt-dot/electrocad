let PROJECT = {
  levels: {
    root: {
      title: "Внешняя сеть (от ТП)", isShield: false, hasPE: true,
      nodes: [
        { id: "tp1", type: "tp", label: "ТП-1", desc: "Подстанция 10/0,4 кВ", p1: "630 кВА", p2: "0,4 кВ", x: 300, y: 75, closed: true, parentId: null },
        { id: "vru1", type: "vru", label: "ВРУ-1", desc: "Вводное устройство", p1: "250 А", p2: "4×95", x: 300, y: 205, closed: true, parentId: "tp1", cab: { label: "Каб. 1", spec: "АВБбШв 4×95", len: "45 м", desc: "Питание от ТП" } },
        { id: "sh1", type: "shield", label: "ЩР-1", desc: "Распределительный щит", p1: "63 А", p2: "5×16", x: 180, y: 335, closed: true, parentId: "vru1", cab: { label: "Каб. 2", spec: "ВВГнг 5×16", len: "18 м", desc: "Питание ЩР-1" } },
        { id: "sh2", type: "shield", label: "ЩС-1", desc: "Силовой щит", p1: "100 А", p2: "5×25", x: 420, y: 335, closed: true, parentId: "vru1", cab: { label: "Каб. 3", spec: "ВВГнг 5×25", len: "22 м", desc: "Питание ЩС-1" } }
      ]
    },
    sh1: {
      title: "ЩР-1 (Отходящие ветки)", isShield: true, hasPE: true,
      nodes: [
        { id: "qf0", type: "breaker", label: "QF1 (Ввод)", desc: "Вводной автомат", p1: "C63 3P", p2: "IP20", x: 300, y: 95, closed: true, parentId: null },
        { id: "br_light1", type: "group", label: "Ветка освещения 1", desc: "Проходной свет через коробки", p1: "C10", p2: "3×1,5 / 4×1,5", x: 180, y: 235, closed: true, parentId: "qf0", cab: { label: "Линия 1", spec: "ВВГнг 3×1,5", len: "15 м", desc: "Отвод от шины" } },
        { id: "br_sock1", type: "group", label: "Розеточная группа 1", desc: "Розетки с PE", p1: "C16 30мА", p2: "3×2,5", x: 420, y: 235, closed: true, parentId: "qf0", cab: { label: "Линия 2", spec: "ВВГнг 3×2,5", len: "20 м", desc: "Отвод от шины" } }
      ]
    },
    br_light1: {
      title: "Ветка освещения 1", isShield: true, hasPE: true,
      nodes: [
        { id: "l1_qf", type: "breaker", label: "QF2", desc: "Автомат ветки света", p1: "C10 1P", p2: "IP20", x: 300, y: 95, closed: true, parentId: null },
        { id: "l1_sa1", type: "switch_2", label: "SA1", desc: "Первый проходной выключатель", p1: "10 А", p2: "IP54", x: 300, y: 235, closed: true, parentId: "l1_qf", cab: { label: "Каб. 1", spec: "ВВГнг 3×1,5", len: "4 м", desc: "От автомата к SA1" } },
        { id: "l1_kr1", type: "box", label: "КР-1", desc: "Промежуточная коробка (перекидные + лампа 1)", p1: "IP55", p2: "WAGO", x: 300, y: 380, closed: true, parentId: "l1_sa1", cab: { label: "Каб. 2", spec: "ВВГнг 5×1,5", len: "5 м", desc: "Магистраль с перекидными" } },
        { id: "l1_el1", type: "lamp", label: "EL1", desc: "Светильник 1", p1: "36 Вт", p2: "IP54", x: 140, y: 525, closed: true, parentId: "l1_kr1", cab: { label: "Каб. 3", spec: "ВВГнг 3×1,5", len: "3 м", desc: "Отвод на EL1" } },
        { id: "l1_sa2", type: "switch_2", label: "SA2", desc: "Второй проходной выключатель", p1: "10 А", p2: "IP54", x: 340, y: 525, closed: false, parentId: "l1_kr1", cab: { label: "Каб. 4", spec: "ВВГнг 5×1,5", len: "6 м", desc: "Перекидные к SA2" } }
      ]
    },
    br_sock1: {
      title: "Розеточная группа 1", isShield: true, hasPE: true,
      nodes: [
        { id: "s1_qd", type: "rcd", label: "QD1", desc: "Дифавтомат розеток", p1: "C16 30мА", p2: "IP20", x: 300, y: 95, closed: true, parentId: null },
        { id: "s1_kr", type: "box", label: "КР-1", desc: "Коробка розеток", p1: "IP55", p2: "WAGO", x: 300, y: 235, closed: true, parentId: "s1_qd", cab: { label: "Каб. 1", spec: "ВВГнг 3×2,5", len: "5 м", desc: "Магистраль" } },
        { id: "s1_xs1", type: "socket", label: "XS1", desc: "Розетка №1", p1: "16 А", p2: "IP44", x: 180, y: 385, closed: true, parentId: "s1_kr", cab: { label: "Каб. 2", spec: "ВВГнг 3×2,5", len: "3 м", desc: "Отвод 1" } },
        { id: "s1_xs2", type: "socket", label: "XS2", desc: "Розетка №2", p1: "16 А", p2: "IP44", x: 420, y: 385, closed: true, parentId: "s1_kr", cab: { label: "Каб. 3", spec: "ВВГнг 3×2,5", len: "4 м", desc: "Отвод 2" } }
      ]
    }
  }
};

let currentLevelId = "root", navStack = ["root"], selectedNodeId = null, selectedCableChildId = null;
let lastTapKey = null, lastTapTime = 0, zoomLevel = 1.0;

function changeZoom(delta) {
  zoomLevel = Math.min(2.2, Math.max(0.5, +(zoomLevel + delta).toFixed(2)));
  applyZoom();
}
function resetZoom() { zoomLevel = 1.0; applyZoom(); }
function applyZoom() {
  const svg = document.getElementById("canvas");
  if (svg) svg.style.transform = `scale(${zoomLevel})`;
}
function analyzeTopology(nodes) {
  const live = new Set(), map = {}, nodeState = {}, travelerEdges = new Set();
  nodes.forEach(n => { map[n.id] = n; nodeState[n.id] = { live: false, role: 'normal', hasTravelers: false }; });

  function hasSupply(n) {
    if (!n) return false;
    if ((n.type === "breaker" || n.type === "rcd") && n.closed === false) return false;
    if (!n.parentId) return true;
    return hasSupply(map[n.parentId]);
  }

  const sw2List = nodes.filter(n => n.type === "switch_2");
  let t1Live = false, t2Live = false;

  if (sw2List.length >= 2) {
    const first = sw2List[0], second = sw2List[1];
    nodeState[first.id].role = 'sw2_first';
    nodeState[second.id].role = 'sw2_second';
    t1Live = hasSupply(first) && first.closed;
    t2Live = hasSupply(first) && !first.closed;

    let curr = second;
    while (curr && curr.id !== first.id) {
      travelerEdges.add(curr.id);
      if (curr.type === "box") nodeState[curr.id].hasTravelers = true;
      curr = map[curr.parentId];
    }
  }

  function getBoxCluster(startBox) {
    const cluster = new Set([startBox]);
    let added = true;
    while (added) {
      added = false;
      nodes.forEach(n => {
        if (n.type === "box" && !cluster.has(n)) {
          const p = map[n.parentId];
          if ((p && cluster.has(p)) || Array.from(cluster).some(b => b.parentId === n.id)) { cluster.add(n); added = true; }
        }
      });
    }
    return cluster;
  }

  function getBranchSwitches(n) {
    const sw = new Set();
    let curr = n;
    while (curr) {
      if (curr.type === "breaker" || curr.type === "rcd") break;
      if (curr.type === "switch_1" || curr.type === "switch_2") sw.add(curr);
      if (curr.type === "box") {
        getBoxCluster(curr).forEach(box => {
          nodes.filter(x => x.parentId === box.id && (x.type === "switch_1" || x.type === "switch_2")).forEach(s => sw.add(s));
          let up = map[box.parentId];
          while (up && up.type !== "breaker" && up.type !== "rcd") {
            if (up.type === "switch_1" || up.type === "switch_2") sw.add(up);
            up = map[up.parentId];
          }
        });
      }
      curr = map[curr.parentId];
    }
    return Array.from(sw);
  }

  nodes.forEach(n => {
    if (!hasSupply(n)) return;
    if (n.type === "lamp" || n.type === "motor" || n.type === "box") {
      const switches = getBranchSwitches(n);
      const sw1 = switches.filter(s => s.type === "switch_1");
      const sw2 = switches.filter(s => s.type === "switch_2");
      if (n.type !== "box") {
        if (sw1.some(s => !s.closed)) return;
        if (sw2.length === 1 && !sw2[0].closed) return;
        if (sw2.length >= 2 && sw2[0].closed !== sw2[1].closed) return;
      } else {
        if (sw2.length >= 2 && sw2[0].closed !== sw2[1].closed) {
          nodeState[n.id].live = false;
          return;
        }
      }
    }
    live.add(n.id);
    nodeState[n.id].live = true;
  });

  return { live, nodeState, travelerEdges, t1Live, t2Live };
}
function autoLayout(nodes, isShield) {
  const kids = {}, roots = [];
  nodes.forEach(n => {
    n.w = n.type === "tp" ? 110 : (n.type === "vru" || n.type === "shield" ? 100 : (n.type === "group" ? 136 : 84));
    n.h = 56;
    if (!n.parentId || !nodes.find(p => p.id === n.parentId)) roots.push(n);
    else (kids[n.parentId] = kids[n.parentId] || []).push(n);
  });

  nodes.forEach(n => {
    const c = kids[n.id] || [];
    if (c.length > 2) n.h = Math.max(56, 26 + Math.ceil(c.length / 2) * 34);
  });

  let col = 0;
  const place = (n, d) => {
    n.y = (isShield ? 95 : 70) + d * 155;
    const c = kids[n.id] || [];
    if (!c.length) { n.x = 150 + col * 210; col++; }
    else { c.forEach(k => place(k, d + 1)); n.x = (c[0].x + c[c.length - 1].x) / 2; }
  };
  roots.forEach(r => place(r, 0));
}

function buildPorts(nodes, travelerEdges) {
  const portsByParent = {}, cableByChild = {};
  let cabNum = 1;

  nodes.forEach(parent => {
    const children = nodes.filter(x => x.parentId === parent.id).sort((a, b) => a.x - b.x);
    portsByParent[parent.id] = [];
    if (!children.length) return;

    const hw = parent.w / 2, hh = parent.h / 2;

    if (children.length === 1) {
      const ch = children[0];
      const pt = { side: 'bottom', x: parent.x, y: parent.y + hh, ox: 0, oy: hh, hasTravelers: travelerEdges.has(ch.id) };
      portsByParent[parent.id].push(pt);
      if (!ch.cab) ch.cab = { label: `Каб. ${cabNum}`, spec: pt.hasTravelers ? "ВВГнг 5×1,5" : "ВВГнг 3×1,5", len: "5 м", desc: "Участок кабеля" };
      cabNum++;
      cableByChild[ch.id] = { parent, child: ch, port: pt };
      return;
    }

    const leftKids = children.filter(c => c.x < parent.x - 10);
    const centerKids = children.filter(c => Math.abs(c.x - parent.x) <= 10);
    const rightKids = children.filter(c => c.x > parent.x + 10);

    leftKids.forEach((ch, idx) => {
      const step = (parent.h - 26) / Math.max(1, leftKids.length);
      const oy = -hh + 13 + idx * step;
      const pt = { side: 'left', x: parent.x - hw, y: parent.y + oy, ox: -hw, oy, hasTravelers: false };
      portsByParent[parent.id].push(pt);
      if (!ch.cab) ch.cab = { label: `Каб. ${cabNum}`, spec: "ВВГнг 3×1,5", len: "5 м", desc: "Участок кабеля" };
      cabNum++;
      cableByChild[ch.id] = { parent, child: ch, port: pt };
    });

    centerKids.forEach(ch => {
      const pt = { side: 'bottom', x: parent.x, y: parent.y + hh, ox: 0, oy: hh, hasTravelers: travelerEdges.has(ch.id) };
      portsByParent[parent.id].push(pt);
      if (!ch.cab) ch.cab = { label: `Каб. ${cabNum}`, spec: pt.hasTravelers ? "ВВГнг 5×1,5" : "ВВГнг 3×1,5", len: "5 м", desc: "Участок кабеля" };
      cabNum++;
      cableByChild[ch.id] = { parent, child: ch, port: pt };
    });

    rightKids.slice().reverse().forEach((ch, revIdx) => {
      const step = (parent.h - 26) / Math.max(1, rightKids.length);
      const oy = -hh + 13 + revIdx * step;
      const pt = { side: 'right', x: parent.x + hw, y: parent.y + oy, ox: hw, oy, hasTravelers: false };
      portsByParent[parent.id].push(pt);
      if (!ch.cab) ch.cab = { label: `Каб. ${cabNum}`, spec: "ВВГнг 3×1,5", len: "5 м", desc: "Участок кабеля" };
      cabNum++;
      cableByChild[ch.id] = { parent, child: ch, port: pt };
    });
  });

  return { portsByParent, cableByChild };
}
function togglePE() {
  const lvl = PROJECT.levels[currentLevelId];
  const hasPE = lvl.hasPE !== false;
  if (hasPE && !confirm("Удалить шину заземления (PE) и все её жилы?")) return;
  lvl.hasPE = !hasPE;
  render();
}

function render() {
  const lvl = PROJECT.levels[currentLevelId];
  const isShield = lvl.isShield || currentLevelId !== "root";
  const hasPE = lvl.hasPE !== false;
  autoLayout(lvl.nodes, isShield);
  const { live, nodeState, travelerEdges, t1Live, t2Live } = analyzeTopology(lvl.nodes);
  const { portsByParent, cableByChild } = buildPorts(lvl.nodes, travelerEdges);

  const svg = document.getElementById("canvas");
  const minX = Math.min(0, ...lvl.nodes.map(n => n.x - 150));
  const maxX = Math.max(480, ...lvl.nodes.map(n => n.x + 170));
  const maxY = Math.max(580, ...lvl.nodes.map(n => n.y + 110));
  const w = maxX - minX;

  svg.setAttribute("viewBox", `${minX} 0 ${w} ${maxY}`);
  svg.style.width = Math.max(window.innerWidth, w) + "px";
  svg.style.height = maxY + "px";

  let out = "";
  if (isShield) {
    out += UGO.renderBuses(w, hasPE);
    const r = lvl.nodes.find(n => !n.parentId);
    if (r) {
      const peDrop = hasPE ? `<line x1="${r.x + 16}" y1="33" x2="${r.x + 16}" y2="${r.y - r.h/2}" stroke="#16a34a" stroke-width="2.2"/><line x1="${r.x + 16}" y1="33" x2="${r.x + 16}" y2="${r.y - r.h/2}" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/><circle cx="${r.x + 16}" cy="33" r="3.5" fill="#16a34a"/>` : '';
      out += `<line x1="${r.x - 12}" y1="0" x2="${r.x - 12}" y2="${r.y - r.h/2}" stroke="#dc2626" stroke-width="3"/>
              <line x1="${r.x + 4}" y1="17" x2="${r.x + 4}" y2="${r.y - r.h/2}" stroke="#2563eb" stroke-width="2.2"/>
              <circle cx="${r.x + 4}" cy="17" r="3.5" fill="#2563eb"/>
              ${peDrop}`;
    }
  }

  Object.values(cableByChild).forEach(({ parent, child, port }) => {
    const isLive = live.has(parent.id) && (parent.type === "switch_2" || parent.closed !== false);
    out += UGO.renderCable(parent, child, port, child.cab.label, { live: isLive, t1Live, t2Live }, hasPE, selectedCableChildId === child.id);
  });

  lvl.nodes.forEach(n => {
    out += UGO.renderNode(n, nodeState[n.id], n.id === selectedNodeId, hasPE, portsByParent[n.id]);
  });

  const peLegend = hasPE ? `<line x1="100" y1="0" x2="120" y2="0" stroke="#16a34a" stroke-width="2.5"/><line x1="100" y1="0" x2="120" y2="0" stroke="#eab308" stroke-width="2.5" stroke-dasharray="5,5"/><text x="125" y="4" class="label-sub">PE</text>` : '';
  out += `<g transform="translate(${minX + 16}, ${maxY - 26})">
    <line x1="0" y1="0" x2="20" y2="0" stroke="#dc2626" stroke-width="3"/><text x="25" y="4" class="label-sub">L</text>
    <line x1="50" y1="0" x2="70" y2="0" stroke="#2563eb" stroke-width="2.5"/><text x="75" y="4" class="label-sub">N</text>
    ${peLegend}
    <line x1="160" y1="0" x2="180" y2="0" stroke="#16a34a" stroke-width="2.5"/><text x="185" y="4" class="label-sub">Перек.1</text>
    <line x1="245" y1="0" x2="265" y2="0" stroke="#9333ea" stroke-width="2.5"/><text x="270" y="4" class="label-sub">Перек.2</text>
  </g>`;

  svg.innerHTML = out;
  applyZoom();
  document.getElementById("breadcrumbs").innerHTML = navStack.map((id, i) =>
    `<span class="crumb" onclick="jumpToLevel(${i})">${PROJECT.levels[id]?.title || id}</span>${i < navStack.length - 1 ? " ❯ " : ""}`
  ).join("");
}

function jumpToLevel(i) {
  navStack = navStack.slice(0, i + 1);
  currentLevelId = navStack[i];
  selectedNodeId = null;
  selectedCableChildId = null;
  closeInspector();
  render();
}
function onNodeClick(id) {
  const now = Date.now(), key = "node_" + id;
  const isDouble = (lastTapKey === key && (now - lastTapTime) < 400);
  lastTapKey = key; lastTapTime = now;

  const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === id);
  if (!n) return;
  selectedNodeId = id; selectedCableChildId = null;

  if (isDouble) { openNodeInspector(n); render(); return; }
  if (["breaker", "rcd", "switch_1", "switch_2"].includes(n.type)) n.closed = !n.closed;
  render();
}

function onCableClick(childId) {
  const now = Date.now(), key = "cab_" + childId;
  const isDouble = (lastTapKey === key && (now - lastTapTime) < 400);
  lastTapKey = key; lastTapTime = now;

  const ch = PROJECT.levels[currentLevelId].nodes.find(x => x.id === childId);
  if (!ch) return;
  selectedCableChildId = childId; selectedNodeId = null;
  if (isDouble) openCableInspector(ch);
  render();
}

function enterSelectedNode() {
  const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedNodeId);
  if (!n) return;
  if (!PROJECT.levels[n.id]) {
    PROJECT.levels[n.id] = {
      title: n.label, isShield: true, hasPE: true,
      nodes: [{ id: n.id + "_in", type: "breaker", label: n.type === "group" ? "QF (Защита)" : "Ввод " + n.label, desc: "Аппарат защиты", p1: n.p1 || "C16", p2: n.p2 || "3×1,5", x: 300, y: 95, closed: true, parentId: null }]
    };
  }
  navStack.push(n.id); currentLevelId = n.id; selectedNodeId = null; selectedCableChildId = null; closeInspector(); render();
}

function openNodeInspector(n) {
  document.getElementById("inspector").classList.add("open");
  document.getElementById("insp-title").textContent = n.label;
  document.getElementById("f-label").value = n.label;
  document.getElementById("f-desc").value = n.desc || "";
  document.getElementById("f-p1-lbl").textContent = "Номинал / Мощность";
  document.getElementById("f-p1").value = n.p1 || "";
  document.getElementById("f-p2-lbl").textContent = "Исполнение / IP";
  document.getElementById("f-p2").value = n.p2 || "";
  document.getElementById("parent-wrap").style.display = "block";
  document.getElementById("del-btn").style.display = "block";

  const wrap = document.getElementById("drill-btn-wrap");
  if (UGO.isContainer(n.type)) {
    wrap.style.display = "block";
    document.getElementById("drill-btn").textContent = n.type === "group" ? "📂 Открыть схему ветки" : "📂 Открыть внутреннюю схему";
  } else wrap.style.display = "none";

  const lvl = PROJECT.levels[currentLevelId];
  const opts = lvl.nodes.filter(x => x.id !== n.id).map(x => `<option value="${x.id}" ${x.id === n.parentId ? "selected" : ""}>${x.label}</option>`).join("");
  document.getElementById("f-parent").innerHTML = `<option value="">— Источник —</option>` + opts;
}

function openCableInspector(ch) {
  if (!ch.cab) ch.cab = { label: "Кабель", spec: "ВВГнг 3×1,5", len: "5 м", desc: "Участок кабеля" };
  document.getElementById("inspector").classList.add("open");
  document.getElementById("insp-title").textContent = ch.cab.label;
  document.getElementById("f-label").value = ch.cab.label;
  document.getElementById("f-desc").value = ch.cab.desc || "";
  document.getElementById("f-p1-lbl").textContent = "Марка и сечение кабеля";
  document.getElementById("f-p1").value = ch.cab.spec || "";
  document.getElementById("f-p2-lbl").textContent = "Длина участка (м)";
  document.getElementById("f-p2").value = ch.cab.len || "";
  document.getElementById("drill-btn-wrap").style.display = "none";
  document.getElementById("parent-wrap").style.display = "none";
  document.getElementById("del-btn").style.display = "none";
}

function closeInspector() { document.getElementById("inspector").classList.remove("open"); }

function updateSelected() {
  if (selectedNodeId) {
    const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedNodeId);
    if (!n) return;
    n.label = document.getElementById("f-label").value; n.desc = document.getElementById("f-desc").value;
    n.p1 = document.getElementById("f-p1").value; n.p2 = document.getElementById("f-p2").value;
    document.getElementById("insp-title").textContent = n.label;
  } else if (selectedCableChildId) {
    const ch = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedCableChildId);
    if (!ch || !ch.cab) return;
    ch.cab.label = document.getElementById("f-label").value; ch.cab.desc = document.getElementById("f-desc").value;
    ch.cab.spec = document.getElementById("f-p1").value; ch.cab.len = document.getElementById("f-p2").value;
    document.getElementById("insp-title").textContent = ch.cab.label;
  }
  render();
}

function reconnectSelected() {
  const n = PROJECT.levels[currentLevelId].nodes.find(x => x.id === selectedNodeId);
  if (n) { n.parentId = document.getElementById("f-parent").value || null; render(); }
}

function addNode(type, customLabel) {
  const lvl = PROJECT.levels[currentLevelId];
  const id = "n_" + Date.now().toString(36) + Math.floor(Math.random() * 999);
  const names = { tp: "ТП", vru: "ВРУ", shield: "ЩР", group: "Ветка", breaker: "QF", rcd: "QD", switch_1: "SA", switch_2: "SA-П", box: "КР", lamp: "EL", socket: "XS", motor: "M" };
  const parentId = selectedNodeId || (lvl.nodes.length ? lvl.nodes[lvl.nodes.length - 1].id : null);
  const n = { id, type, label: customLabel || `${names[type] || "Узел"} ${lvl.nodes.length + 1}`, desc: "Элемент сети", p1: type === "tp" ? "400 кВА" : (type === "lamp" ? "24 Вт" : "C16"), p2: "IP54", closed: true, parentId, x: 300, y: 200 };
  lvl.nodes.push(n); selectedNodeId = id; selectedCableChildId = null; render();
}

function deleteSel