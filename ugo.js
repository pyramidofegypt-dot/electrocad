const UGO = {
  isContainer(t) { return t === 'tp' || t === 'vru' || t === 'shield' || t === 'group'; },

  // Единая сетка смещений жил по X внутри любого вертикального кабеля и корпуса
  // L_in: -16, T1(зеленый): -16, T2(фиолетовый): -6, L_ret(возврат): +4, N: +12, PE: +20
  renderBuses(w, hasPE) {
    const peHtml = hasPE
      ? `<g style="cursor:pointer;" onclick="togglePE()">
           <rect x="30" y="28" width="${w - 60}" height="10" rx="2" fill="#16a34a" stroke="#eab308" stroke-width="2" stroke-dasharray="8,4"/>
           <text x="24" y="37" text-anchor="end" class="label-main" style="fill:#15803d;">PE</text>
         </g>`
      : `<text x="30" y="37" class="label-sub" style="cursor:pointer;fill:#64748b;" onclick="togglePE()">[+ Вернуть шину PE]</text>`;

    return `<g>
      <rect x="30" y="12" width="${w - 60}" height="10" rx="2" fill="#2563eb"/>
      <text x="24" y="21" text-anchor="end" class="label-main" style="fill:#2563eb;">N</text>
      ${peHtml}
    </g>`;
  },

  renderNode(n, state, sel, hasPE, ports) {
    const sc = sel ? 'node-selected' : '';
    const live = state.live;
    const col = live ? '#dc2626' : '#64748b';
    const bg = (live && n.type === 'lamp') ? '#fef08a' : '#ffffff';
    const hw = (n.w || 84) / 2;
    const hh = (n.h || 56) / 2;
    let s = '';

    if (n.type === 'tp') {
      s = `<rect x="-55" y="-24" width="110" height="48" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
           <circle cx="-12" cy="0" r="12" fill="none" stroke="#0f172a" stroke-width="1.8"/>
           <circle cx="12" cy="0" r="12" fill="none" stroke="#0f172a" stroke-width="1.8"/>
           <text x="0" y="-31" text-anchor="middle" class="label-main">${n.label}</text>
           <text x="64" y="-3" class="label-sub">${n.p1}</text>
           <text x="64" y="11" class="label-sub">${n.p2}</text>`;
    } else if (n.type === 'vru' || n.type === 'shield') {
      s = `<rect x="-50" y="-24" width="100" height="48" rx="4" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
           <line x1="-50" y1="12" x2="50" y2="-12" stroke="#94a3b8" stroke-width="1.2"/>
           <text x="0" y="4" text-anchor="middle" class="label-main">${n.label}</text>
           <text x="58" y="-4" class="label-sub">${n.p1}</text>
           <text x="58" y="10" class="label-sub">${n.p2}</text>`;
    } else if (n.type === 'group') {
      s = `<rect x="-68" y="-24" width="136" height="48" rx="6" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
           <rect x="-62" y="-19" width="124" height="17" rx="3" fill="#dbeafe"/>
           <text x="0" y="-7" text-anchor="middle" class="label-main" style="font-size:11px;fill:#1e3a8a;">${n.label}</text>
           <text x="0" y="11" text-anchor="middle" class="label-sub">${n.p1} | ${n.p2}</text>
           <text x="0" y="21" text-anchor="middle" style="font-size:9px;fill:#0284c7;font-weight:700;">[2× клик — открыть]</text>`;
    } else if (n.type === 'breaker' || n.type === 'rcd' || n.type === 'switch_1') {
      const bx = n.closed ? -12 : 2;
      const peLine = hasPE ? `<line x1="16" y1="${-hh}" x2="16" y2="${hh}" stroke="#16a34a" stroke-width="2.2"/><line x1="16" y1="${-hh}" x2="16" y2="${hh}" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/>` : '';
      s = `<rect x="${-hw}" y="${-hh}" width="${n.w}" height="${n.h}" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
           <line x1="-12" y1="${-hh}" x2="-12" y2="-13" stroke="${col}" stroke-width="2.5"/>
           <line x1="-12" y1="13" x2="-12" y2="${hh}" stroke="${n.closed ? col : '#64748b'}" stroke-width="2.5"/>
           <circle cx="-12" cy="-13" r="3" fill="${col}"/>
           <circle cx="-12" cy="13" r="3" fill="${n.closed ? col : '#64748b'}"/>
           <line x1="-12" y1="13" x2="${bx}" y2="-13" stroke="${col}" stroke-width="2.5"/>
           <line x1="4" y1="${-hh}" x2="4" y2="${hh}" stroke="#2563eb" stroke-width="2.2"/>
           ${peLine}
           <text x="${-hw - 8}" y="-2" text-anchor="end" class="label-main">${n.label}</text>
           <text x="${-hw - 8}" y="11" text-anchor="end" class="label-sub">${n.p1} (${n.closed ? 'ВКЛ' : 'ОТКЛ'})</text>`;
    } else if (n.type === 'switch_2') {
      const peLine = hasPE ? `<line x1="20" y1="${-hh}" x2="20" y2="${hh}" stroke="#16a34a" stroke-width="2.2"/><line x1="20" y1="${-hh}" x2="20" y2="${hh}" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/>` : '';
      if (state.role === 'sw2_second') {
        // Второй проходной выключатель: сверху приходят T1 (-18) и T2 (-8), снизу уходит возврат L (+2)
        const tx = n.closed ? -18 : -8;
        s = `<rect x="${-hw}" y="${-hh}" width="${n.w}" height="${n.h}" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
             <line x1="-18" y1="${-hh}" x2="-18" y2="-12" stroke="#16a34a" stroke-width="2.4"/>
             <line x1="-8" y1="${-hh}" x2="-8" y2="-12" stroke="#9333ea" stroke-width="2.4"/>
             <circle cx="-18" cy="-12" r="3.2" fill="#16a34a"/>
             <circle cx="-8" cy="-12" r="3.2" fill="#9333ea"/>
             <circle cx="-13" cy="13" r="3.2" fill="${col}"/>
             <line x1="-13" y1="13" x2="${tx}" y2="-12" stroke="${col}" stroke-width="2.6"/>
             <polyline points="-13,13 2,13 2,${hh}" fill="none" stroke="${col}" stroke-width="2.4"/>
             <line x1="11" y1="${-hh}" x2="11" y2="${hh}" stroke="#2563eb" stroke-width="2.2"/>
             ${peLine}
             <text x="${-hw - 8}" y="-2" text-anchor="end" class="label-main">${n.label}</text>
             <text x="${-hw - 8}" y="11" text-anchor="end" class="label-sub">${n.closed ? 'ПОЗ.1' : 'ПОЗ.2'}</text>`;
      } else {
        // Первый проходной выключатель: сверху фаза L (-13), снизу уходят T1 (-18) и T2 (-8)
        const tx = n.closed ? -18 : -8;
        s = `<rect x="${-hw}" y="${-hh}" width="${n.w}" height="${n.h}" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
             <line x1="-13" y1="${-hh}" x2="-13" y2="-13" stroke="${col}" stroke-width="2.5"/>
             <circle cx="-13" cy="-13" r="3.2" fill="${col}"/>
             <circle cx="-18" cy="12" r="3.2" fill="#16a34a"/>
             <circle cx="-8" cy="12" r="3.2" fill="#9333ea"/>
             <line x1="-18" y1="12" x2="-18" y2="${hh}" stroke="#16a34a" stroke-width="2.4"/>
             <line x1="-8" y1="12" x2="-8" y2="${hh}" stroke="#9333ea" stroke-width="2.4"/>
             <line x1="-13" y1="-13" x2="${tx}" y2="12" stroke="${col}" stroke-width="2.6"/>
             <line x1="11" y1="${-hh}" x2="11" y2="${hh}" stroke="#2563eb" stroke-width="2.2"/>
             ${peLine}
             <text x="${-hw - 8}" y="-2" text-anchor="end" class="label-main">${n.label}</text>
             <text x="${-hw - 8}" y="11" text-anchor="end" class="label-sub">${n.closed ? 'ПОЗ.1' : 'ПОЗ.2'}</text>`;
      }
    } else if (n.type === 'box') {
      // Коробка КР: магистраль идёт строго до самой нижней точки соединения (без висячих хвостов!)
      const hasBottom = (ports || []).some(pt => pt.side === 'bottom');
      const sidePorts = (ports || []).filter(pt => pt.side === 'left' || pt.side === 'right');
      let maxUsedY = hasBottom ? hh : -hh + 14;
      let internal = '';

      if (state.hasTravelers) {
        // Транзитные перекидные жилы T1 (-18) и T2 (-8) через коробку + возвратная L (+2)
        const endT = hasBottom ? hh : maxUsedY;
        internal += `<line x1="-18" y1="${-hh}" x2="-18" y2="${endT}" stroke="#16a34a" stroke-width="2.2"/>
                     <circle cx="-18" cy="0" r="3.5" fill="#16a34a"/>
                     <line x1="-8" y1="${-hh}" x2="-8" y2="${endT}" stroke="#9333ea" stroke-width="2.2"/>
                     <circle cx="-8" cy="0" r="3.5" fill="#9333ea"/>`;
      }

      const xL = state.hasTravelers ? 2 : -12;
      const xN = state.hasTravelers ? 11 : 2;
      const xPE = state.hasTravelers ? 20 : 14;

      sidePorts.forEach(pt => {
        const wallX = pt.side === 'left' ? -hw : hw;
        const yL = pt.oy + (pt.side === 'left' ? 6 : -6);
        const yN = pt.oy;
        const yPE = pt.oy + (pt.side === 'left' ? -6 : 6);
        maxUsedY = Math.max(maxUsedY, yL, yN, yPE);

        internal += `<line x1="${xL}" y1="${yL}" x2="${wallX}" y2="${yL}" stroke="${col}" stroke-width="2.2"/>
                     <circle cx="${xL}" cy="${yL}" r="3.6" fill="${col}"/>
                     <line x1="${xN}" y1="${yN}" x2="${wallX}" y2="${yN}" stroke="#2563eb" stroke-width="2.2"/>
                     <circle cx="${xN}" cy="${yN}" r="3.6" fill="#2563eb"/>`;
        if (hasPE) {
          internal += `<line x1="${xPE}" y1="${yPE}" x2="${wallX}" y2="${yPE}" stroke="#16a34a" stroke-width="2.2"/>
                       <line x1="${xPE}" y1="${yPE}" x2="${wallX}" y2="${yPE}" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/>
                       <circle cx="${xPE}" cy="${yPE}" r="3.6" fill="#16a34a"/>`;
        }
      });

      if (hasBottom) {
        maxUsedY = hh;
        internal += `<circle cx="${xL}" cy="0" r="3.6" fill="${col}"/><circle cx="${xN}" cy="0" r="3.6" fill="#2563eb"/>` +
                    (hasPE ? `<circle cx="${xPE}" cy="0" r="3.6" fill="#16a34a"/>` : '');
      }

      // Магистральные жилы от верха коробки (-hh) строго до maxUsedY (никаких остатков!)
      const topL = state.hasTravelers && !hasBottom ? maxUsedY : -hh;
      const botL = state.hasTravelers ? -hh : maxUsedY;
      const peMain = hasPE ? `<line x1="${xPE}" y1="${-hh}" x2="${xPE}" y2="${maxUsedY}" stroke="#16a34a" stroke-width="2.2"/><line x1="${xPE}" y1="${-hh}" x2="${xPE}" y2="${maxUsedY}" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/>` : '';

      s = `<rect x="${-hw}" y="${-hh}" width="${n.w}" height="${n.h}" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
           <line x1="${xL}" y1="${topL}" x2="${xL}" y2="${botL}" stroke="${col}" stroke-width="2.2"/>
           <line x1="${xN}" y1="${-hh}" x2="${xN}" y2="${maxUsedY}" stroke="#2563eb" stroke-width="2.2"/>
           ${peMain}${internal}
           <text x="${-hw - 8}" y="${-hh + 14}" text-anchor="end" class="label-main">${n.label}</text>`;
    } else if (n.type === 'lamp') {
      const peLamp = hasPE ? `<line x1="10" y1="-28" x2="10" y2="-16" stroke="#16a34a" stroke-width="2.2"/><line x1="10" y1="-28" x2="10" y2="-16" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/><circle cx="10" cy="-16" r="3" fill="#16a34a"/>` : '';
      s = `<line x1="-10" y1="-28" x2="-10" y2="-16" stroke="${col}" stroke-width="2.2"/>
           <line x1="0" y1="-28" x2="0" y2="-19" stroke="#2563eb" stroke-width="2.2"/>
           ${peLamp}
           <circle cx="0" cy="0" r="19" fill="${bg}" stroke="#0f172a" stroke-width="2"/>
           <line x1="-13" y1="-13" x2="13" y2="13" stroke="#0f172a" stroke-width="1.8"/>
           <line x1="13" y1="-13" x2="-13" y2="13" stroke="#0f172a" stroke-width="1.8"/>
           <circle cx="-10" cy="-16" r="3" fill="${col}"/>
           <circle cx="0" cy="-19" r="3" fill="#2563eb"/>
           <text x="26" y="4" class="label-main">${n.label}</text>
           <text x="26" y="17" class="label-sub">${n.p1}</text>`;
    } else if (n.type === 'socket') {
      const peSock = hasPE ? `<line x1="10" y1="-28" x2="10" y2="-18" stroke="#16a34a" stroke-width="2.2"/><line x1="0" y1="-7" x2="0" y2="-15" stroke="#16a34a" stroke-width="2.5"/><circle cx="10" cy="-15" r="2.8" fill="#16a34a"/>` : '';
      s = `<line x1="-10" y1="-28" x2="-10" y2="-18" stroke="${col}" stroke-width="2.2"/>
           <line x1="0" y1="-28" x2="0" y2="-18" stroke="#2563eb" stroke-width="2.2"/>
           ${peSock}
           <rect x="-24" y="-18" width="48" height="38" rx="6" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
           <path d="M -12 5 A 12 12 0 0 1 12 5" fill="none" stroke="#0f172a" stroke-width="2"/>
           <circle cx="-10" cy="-15" r="2.8" fill="${col}"/>
           <circle cx="0" cy="-15" r="2.8" fill="#2563eb"/>
           <text x="32" y="4" class="label-main">${n.label}</text>
           <text x="32" y="17" class="label-sub">${n.p1}</text>`;
    } else if (n.type === 'motor') {
      const peMot = hasPE ? `<line x1="10" y1="-28" x2="10" y2="-18" stroke="#16a34a" stroke-width="2.2"/>` : '';
      s = `<line x1="-10" y1="-28" x2="-10" y2="-18" stroke="${col}" stroke-width="2.2"/>
           <line x1="0" y1="-28" x2="0" y2="-20" stroke="#2563eb" stroke-width="2.2"/>
           ${peMot}
           <circle cx="0" cy="0" r="20" fill="${live ? '#dcfce7' : '#fff'}" stroke="#0f172a" stroke-width="2"/>
           <text x="0" y="5" text-anchor="middle" class="label-main">M</text>
           <text x="28" y="4" class="label-main">${n.label}</text>
           <text x="28" y="17" class="label-sub">${n.p1}</text>`;
    }
    return `<g class="node-group ${sc}" transform="translate(${n.x},${n.y})" onclick="onNodeClick('${n.id}')">${s}</g>`;
  },

  renderCable(a, b, port, cabLabel, state, hasPE, isSel) {
    const lc = state.live ? '#dc2626' : '#94a3b8';
    const lw = state.live ? 3 : 2.2;
    const ey = b.y - (b.h || 56) / 2;
    const sc = isSel ? 'cable-selected' : '';

    const pathFn = (dxTop, dxBot, dy) => {
      if (port.side === 'left' || port.side === 'right') {
        return `M ${port.x} ${port.y + dy} L ${b.x + dxBot} ${port.y + dy} L ${b.x + dxBot} ${ey}`;
      }
      const my = (port.y + ey) / 2;
      return `M ${port.x + dxTop} ${port.y} L ${port.x + dxTop} ${my + dy} L ${b.x + dxBot} ${my + dy} L ${b.x + dxBot} ${ey}`;
    };

    const lx = b.x - 24;
    const ly = (port.side === 'bottom' ? (port.y + ey) / 2 + ey : port.y + ey) / 2 + 4;

    // 1. Магистральный кабель с перекидными жилами (T1, T2, возврат L, N, PE)
    if (port.hasTravelers && port.side === 'bottom') {
      const sw = hasPE ? 48 : 38;
      const wT1 = state.t1Live ? 3.2 : 2;
      const wT2 = state.t2Live ? 3.2 : 2;
      const peW = hasPE ? `<path d="${pathFn(20, 20, 8)}" fill="none" stroke="#16a34a" stroke-width="2.2"/><path d="${pathFn(20, 20, 8)}" fill="none" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/>` : '';
      return `<g class="cable-group ${sc}" onclick="onCableClick('${b.id}')">
        <path class="sheath-outer" d="${pathFn(0, 0, 0)}" fill="none" stroke="#94a3b8" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="${pathFn(0, 0, 0)}" fill="none" stroke="#f8fafc" stroke-width="${sw - 4}" stroke-linejoin="round"/>
        <path d="${pathFn(-18, -18, -8)}" fill="none" stroke="#16a34a" stroke-width="${wT1}"/>
        <path d="${pathFn(-8, -8, -4)}" fill="none" stroke="#9333ea" stroke-width="${wT2}"/>
        <path d="${pathFn(2, 2, 0)}" fill="none" stroke="${lc}" stroke-width="${lw}"/>
        <path d="${pathFn(11, 11, 4)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        ${peW}
        <text x="${lx - 6}" y="${ly}" text-anchor="end" class="label-main" style="font-size:11px;">${cabLabel}</text>
      </g>`;
    }

    // 2. Обычный 3-жильный (или 2-жильный без PE) кабель
    const sw = hasPE ? 34 : 24;
    const dxL = b.type === 'lamp' || b.type === 'socket' || b.type === 'motor' ? -10 : -12;
    const dxN = b.type === 'lamp' || b.type === 'socket' || b.type === 'motor' ? 0 : 4;
    const dxPE = b.type === 'lamp' || b.type === 'socket' || b.type === 'motor' ? 10 : 16;

    const dyL = port.side === 'left' ? 6 : (port.side === 'right' ? -6 : -4);
    const dyPE = port.side === 'left' ? -6 : (port.side === 'right' ? 6 : 4);

    const peLine = hasPE
      ? `<path d="${pathFn(dxPE, dxPE, dyPE)}" fill="none" stroke="#16a34a" stroke-width="2.2"/>
         <path d="${pathFn(dxPE, dxPE, dyPE)}" fill="none" stroke="#eab308" stroke-width="2.2" stroke-dasharray="5,5"/>`
      : '';

    return `<g class="cable-group ${sc}" onclick="onCableClick('${b.id}')">
      <path class="sheath-outer" d="${pathFn(0, 0, 0)}" fill="none" stroke="#94a3b8" stroke-width="${sw}" stroke-linejoin="round"/>
      <path d="${pathFn(0, 0, 0)}" fill="none" stroke="#f8fafc" stroke-width="${sw - 4}" stroke-linejoin="round"/>
      <path d="${pathFn(dxL, dxL, dyL)}" fill="none" stroke="${lc}" stroke-width="${lw}"/>
      <path d="${pathFn(dxN, dxN, 0)}" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      ${peLine}
      <text x="${lx}" y="${ly}" text-anchor="end" class="label-main" style="font-size:11px;">${cabLabel}</text>
    </g>`;
  }
};
