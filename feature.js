/* Retrovo - live room timeline: every room's free and booked hours for the day; tap a free hour, choose how long, book. Linked to the studio's dashboard. */
window.FEATURE = (() => {
 const H0 = 9, H1 = 24, HRS = []; for (let h = H0; h < H1; h++) HRS.push(h);
 const st = { day: new Date().getHours() >= 21 ? 1 : 0, room: '', start: 0, len: 2, svc: 'photo' };
 const L = {
  ar: { kick: 'الأوض المتاحة', title: 'شوف كل أوضة فاضية إمتى، <em>واحجز الساعات اللي محتاجها.</em>', sub: 'الجدول ده مربوط بحجوزات الستوديو. دوس على ساعة فاضية في الأوضة اللي عايزها.', today: 'النهارده', tmr: 'بكرة', d2: 'بعد بكرة', len: 'المدة', h: 'ساعة', hs: 'ساعات', svc: 'هتعمل إيه', name: 'الاسم', phone: 'واتساب', pick: 'اختار ساعة فاضية من الجدول', book: 'احجز', need: 'اختار ساعة واكتب اسمك ورقمك', clash: 'المدة دي بتتقاطع مع حجز تاني، قلل الساعات أو غيّر البداية', ok: 'اتحجز! رقم الحجز', wa: 'تأكيد على واتساب', free: 'فاضي', busy: 'محجوز', sel: 'اختيارك' },
  en: { kick: 'Free rooms', title: 'See when every room is free, <em>book the hours you need.</em>', sub: 'This timeline is linked to the studio\'s bookings. Tap a free hour in the room you want.', today: 'Today', tmr: 'Tomorrow', d2: 'Day after', len: 'Length', h: 'hour', hs: 'hours', svc: 'Planning', name: 'Name', phone: 'WhatsApp', pick: 'Tap a free hour on the timeline', book: 'Book', need: 'Pick an hour and add your name and number', clash: 'That length overlaps another booking. Shorten it or start earlier.', ok: 'Booked! Booking no.', wa: 'Confirm on WhatsApp', free: 'Free', busy: 'Booked', sel: 'Your pick' }
 };
 const hh = h => String(h % 24).padStart(2, '0') + ':00';
 function taken(ctx) {
  const d = ctx.DB.off(st.day), m = {};
  ROOMS.forEach(r => m[r.id] = new Set());
  ctx.DB.items().filter(j => j.date === d && j.status !== 'cancel' && m[j.room]).forEach(j => { const s = parseInt(j.time) || 0; for (let k = 0; k < (+j.hours || 1); k++) m[j.room].add(s + k); });
  return m;
 }
 function draw(ctx) {
  const l = L[ctx.lang], m = taken(ctx), now = new Date().getHours();
  ctx.$('#tlGrid').innerHTML = `<div class="tl-hd"><span></span>${HRS.map(h => `<i>${h % 3 === 0 ? hh(h) : ''}</i>`).join('')}</div>` + ROOMS.map(r => `<div class="tl-row"><b>${ctx.nm(r)}</b>${HRS.map(h => { const busy = m[r.id].has(h), past = st.day === 0 && h <= now, sel = st.room === r.id && h >= st.start && h < st.start + st.len; return `<button type="button" class="tl-c ${busy ? 'x' : ''} ${past ? 'p' : ''} ${sel ? 'on' : ''}" ${busy || past ? 'disabled' : `data-rm="${r.id}" data-h="${h}"`} title="${hh(h)} · ${busy ? l.busy : l.free}"></button>`; }).join('')}</div>`).join('');
  ctx.$$('[data-rm]').forEach(b => b.onclick = () => { st.room = b.dataset.rm; st.start = +b.dataset.h; draw(ctx); });
  const lbl = ctx.$('#tlSel');
  if (st.room) { const r = ROOMS.find(x => x.id === st.room); const clash = [...Array(st.len).keys()].some(k => m[st.room].has(st.start + k) || st.start + k >= H1); lbl.innerHTML = `<b>${ctx.nm(r)}</b> · <bdi dir="ltr">${hh(st.start)} – ${hh(st.start + st.len)}</bdi>${clash ? `<em class="tl-warn">${l.clash}</em>` : ''}`; ctx.$('#tlBook').disabled = clash; ctx.$('#tlBook').textContent = l.book + ' ' + hh(st.start); }
  else { lbl.textContent = l.pick; ctx.$('#tlBook').textContent = l.book; }
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat tl-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="tl-box"><div class="tl-top"><div class="seg">${[l.today, l.tmr, l.d2].map((x, i) => `<button type="button" data-tday="${i}" class="${st.day === i ? 'on' : ''}">${x}</button>`).join('')}</div><div class="tl-key"><span><i class="k1"></i>${l.free}</span><span><i class="k2"></i>${l.busy}</span><span><i class="k3"></i>${l.sel}</span></div></div>
   <div class="tl-scroll"><div class="tl-grid" id="tlGrid"></div></div>
   <div class="tl-form"><p class="tl-sel" id="tlSel"></p>
    <label><span>${l.len}</span><select id="tlLen">${[1, 2, 3, 4, 5, 6, 8].map(n => `<option value="${n}" ${n === st.len ? 'selected' : ''}>${n} ${n === 1 ? l.h : l.hs}</option>`).join('')}</select></label>
    <label><span>${l.svc}</span><select id="tlSvc">${ctx.C.services.map(s => `<option value="${s.id}">${ctx.nm(s)}</option>`).join('')}</select></label>
    <label><span>${l.name}</span><input id="tlName" autocomplete="name"></label><label><span>${l.phone}</span><input id="tlPhone" dir="ltr" inputmode="tel"></label>
    <button type="button" class="btn pri" id="tlBook">${l.book}</button></div>
   <p class="err" id="tlErr" hidden>${l.need}</p><div class="tl-ok" id="tlOk" hidden></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-tday]').forEach(b => b.onclick = () => { st.day = +b.dataset.tday; st.room = ''; ctx.$$('[data-tday]').forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   $('#tlLen').onchange = e => { st.len = +e.target.value; draw(ctx); };
   $('#tlSvc').onchange = e => { st.svc = e.target.value; };
   $('#tlBook').onclick = () => {
    const l = L[ctx.lang], n = $('#tlName').value.trim(), ph = $('#tlPhone').value.replace(/\D/g, '');
    if (!st.room || n.length < 2 || ph.length < 8) { $('#tlErr').hidden = false; return; }
    $('#tlErr').hidden = true;
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.svc], date: ctx.DB.off(st.day), time: hh(st.start), hours: st.len, room: st.room, status: 'new', source: 'website' });
    const r = ROOMS.find(x => x.id === st.room);
    $('#tlOk').hidden = false; $('#tlOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Retrovo booking ${it.id}: ${r.en}, ${it.date} ${it.time}, ${st.len}h, ${n}`)}">${l.wa}</a>`;
    st.room = ''; draw(ctx);
   };
  }
 };
})();
