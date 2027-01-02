/* Mã học viên Quyển 1: hỏi máy chủ, giữ chìa khoá trên máy học viên, mở bài đã khoá */
window.Q1K = (function () {
  const GIO = 36e5, HOI = 12 * GIO, MATMANG = 72 * GIO; let tam = null;
  const doc = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, ghi = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { } };
  const so = () => { if (tam) return tam; try { return JSON.parse(doc('q1-khoa')); } catch (e) { return null; } };
  const luu = o => { tam = o; ghi('q1-khoa', o && JSON.stringify(o)); };
  const may = () => { let t = doc('q1-may'); if (!t) { t = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''); ghi('q1-may', t); } return t; };
  const loai = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Mac/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'Khác'; };
  const LOI = {
    sai: 'Mã chưa đúng. Bạn kiểm tra lại 8 chữ số thầy gửi nhé.', khoa: 'Mã này đang tạm khoá. Bạn nhắn thầy để được mở lại nhé.',
    het: 'Mã này đã hết hạn. Bạn nhắn thầy để gia hạn nhé.', may: 'Mã này đã dùng đủ số thiết bị. Bạn nhắn thầy để đổi thiết bị nhé.',
    nhieu: 'Mã bị nhập sai quá nhiều lần. Bạn chờ 10 phút rồi thử lại nhé.', ban: 'Máy chủ đang bận. Bạn bấm lại sau vài giây nhé.',
    mang: 'Không kết nối được. Bạn kiểm tra mạng rồi thử lại nhé.', chua: 'Trang chưa nối với máy chủ mã học viên.'
  };
  async function hoi(ma) {
    if (!window.Q1_MAYCHU) return { ok: false, loi: 'chua' };
    const c = new AbortController(), h = setTimeout(() => c.abort(), 40000);
    try { const r = await fetch(window.Q1_MAYCHU, { method: 'POST', body: JSON.stringify({ ma: ma, tb: may(), may: loai() }), signal: c.signal }); return await r.json(); }
    catch (e) { return { ok: false, loi: 'mang' }; } finally { clearTimeout(h); }
  }
  async function nhap(ma) {
    const k = await hoi(ma);
    if (k.ok) luu({ ma: ma, ten: k.ten, han: k.han, khoa: k.khoa, luc: Date.now() });
    else if (['sai', 'khoa', 'het', 'may'].includes(k.loi) && (so() || {}).ma === ma) luu(null);
    return k;
  }
  const homNay = () => new Date(Date.now() + 7 * GIO).toISOString().slice(0, 10);
  // Hỏi lại máy chủ sau 12 giờ. Mất mạng thì vẫn học được tối đa 3 ngày kể từ lần hỏi gần nhất.
  async function xem(ep) {
    const s = so(); if (!s) return { s: null }; const qua = s.han && s.han < homNay(), t = Date.now() - s.luc;
    if (!ep && !qua && t >= 0 && t < HOI) return { s: s };
    const k = await nhap(s.ma); if (k.ok) return { s: so() };
    return !qua && !ep && t < MATMANG && so() ? { s: s } : { s: null, loi: k.loi };
  }
  const ngay = h => h ? h.split('-').reverse().join('/') : '';
  function chao() {
    const g = new Date().getHours(), c = g >= 5 && g < 9 ? ['早上好', 'zǎoshang hǎo', 'Chào buổi sáng!'] : g >= 9 && g < 11 ? ['上午好', 'shàngwǔ hǎo', 'Chào buổi sáng!'] : g >= 11 && g < 13 ? ['中午好', 'zhōngwǔ hǎo', 'Chào buổi trưa!'] : g >= 13 && g < 18 ? ['下午好', 'xiàwǔ hǎo', 'Chào buổi chiều!'] : ['晚上好', 'wǎnshang hǎo', 'Chào buổi tối!'];
    return '<p class="kch"><b lang="zh-CN">' + c[0] + '！</b><i>' + c[1] + '</i><span>' + c[2] + '</span></p>';
  }
  const CSS = '.kma{background:rgba(255,255,255,.94);border-radius:18px;box-shadow:0 3px 14px rgba(11,42,107,.09);padding:14px 20px 16px;margin-bottom:20px;color:#2f344d;font:16px/1.5 Arial,Helvetica,sans-serif}.kma *{box-sizing:border-box}.kch{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;margin:0 0 12px;padding-bottom:10px;border-bottom:1.5px dashed #e6d8b8}.kch b{font:400 25px/1.4 "LXGW WenKai",KaiTi,STKaiti,serif;color:#0b2a6b}.kch i{font:700 15px/1.4 Nunito,"Mr Thinh Pinyin","Segoe UI",Arial,sans-serif;color:#c4520c}.kch span{font-size:15px;color:#565c76}.kf{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:0}.kf label{font-weight:700;color:#0b2a6b}.kf input{flex:1 1 170px;min-width:0;height:48px;border:1.5px solid #b98a2e;border-radius:13px;background:#fff;text-align:center;font:700 21px/1 Arial,sans-serif;letter-spacing:5px;color:#0b2a6b;padding:0 8px}.kf input::placeholder{color:#a9b0c2;font-weight:400}.kma button{height:48px;border:0;border-radius:13px;background:#0b2a6b;color:#fff;font:700 16px/1 Arial,sans-serif;padding:0 22px;cursor:pointer}.kma button:hover{background:#00709e}.kma button:disabled{opacity:.6;cursor:wait}.kma button.p{background:#fff;color:#0b2a6b;box-shadow:inset 0 0 0 1.5px #0b2a6b}.kma button.p:hover{background:#eef3fb}.kma :is(input,button):focus-visible{outline:3px solid #e8610f;outline-offset:2px}.kt{margin:10px 0 0;font-size:14.5px;color:#565c76}.kt.l{color:#b3261e;font-weight:700}.kda{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}.kda p{flex:1 1 200px;margin:0}.kda p b{display:block;color:#0b2a6b;font-size:18px}.kda p span{font-size:14.5px;color:#565c76}@media(max-width:620px){.kma{padding:12px 14px 14px}.kf label{flex:1 0 100%}.kf input{letter-spacing:3px;font-size:19px}.kma button{padding:0 16px}}';
  const chen = () => { if (!document.getElementById('kcss')) { const s = document.createElement('style'); s.id = 'kcss'; s.textContent = CSS; document.head.append(s); } };
  const GOI = 'Nhập mã 8 chữ số thầy gửi để mở bài. Bài 1 và Luyện tập ngữ âm học thử miễn phí.';
  function form(o, loi, xong) {
    chen(); const s = so();
    o.innerHTML = chao() + '<form class="kf" novalidate><label for="kmi">Mã học viên</label><input id="kmi" inputmode="numeric" autocomplete="off" maxlength="11" placeholder="XXXXXXXX"><button>Mở khoá</button></form><p class="kt" role="status"></p>';
    const f = o.querySelector('form'), i = f.querySelector('input'), b = f.querySelector('button'), t = o.querySelector('.kt'), bao = (x, l) => { t.textContent = x; t.classList.toggle('l', !!l); };
    bao(loi || GOI, loi); if (s && !loi) i.value = s.ma;
    i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(0, 8); });
    f.addEventListener('submit', async e => {
      e.preventDefault(); const m = i.value.replace(/\D/g, ''); if (m.length !== 8) { bao('Mã gồm đúng 8 chữ số.', 1); return i.focus(); }
      b.disabled = true; b.textContent = 'Đang mở…'; bao('Đang kiểm tra mã, bạn chờ vài giây nhé.');
      const k = await nhap(m); b.disabled = false; b.textContent = 'Mở khoá';
      if (k.ok) xong(so()); else { bao(LOI[k.loi] || LOI.ban, 1); i.focus(); }
    });
  }

  /* Trang chủ */
  function trangChu() {
    const o = document.querySelector('.kma'), tiep = document.querySelector('.tiep'), bao = t => window.q1bao(t), $$ = s => [...document.querySelectorAll(s)]; let s0 = null;
    const cua = e => { const b = e.closest('.dongb'); if (b) return b.dataset.bai === '1' ? '' : b.dataset.bai; const h = e.getAttribute('href') || ''; return /^On_tap|^Luyen_khau/.test(h) ? 'on' : /^Kiem_tra/.test(h) ? 'thi' : ''; };
    const duoc = p => !p || !!(s0 && s0.khoa[p]);
    const ve = (s, loi) => {
      s0 = s; $$('.dongb,a.mucc').forEach(e => e.classList.toggle('kho', !duoc(cua(e)))); tiep.hidden = !s || !duoc(tiep.dataset.bai === '1' ? '' : tiep.dataset.bai);
      if (!s) return form(o, loi, x => { ve(x); bao('Đã mở khoá. Chúc bạn học vui!'); });
      chen(); const p = Object.keys(s.khoa), bai = p.filter(x => +x).map(Number).sort((a, b) => a - b), doan = []; bai.forEach(n => { const c = doan[doan.length - 1]; c && c[1] === n - 1 ? c[1] = n : doan.push([n, n]); });
      const mo = p.length === 16 ? 'Đã mở toàn bộ Quyển 1' : p.length ? 'Đã mở: ' + [bai.length ? 'Bài ' + doan.map(d => d[0] === d[1] ? d[0] : d[0] + '–' + d[1]).join(', ') : '', p.includes('on') ? 'Ôn tập' : '', p.includes('thi') ? 'Kiểm tra' : ''].filter(Boolean).join(', ') : 'Mã này chưa mở bài nào';
      o.innerHTML = chao() + '<div class="kda"><p><b></b><span></span></p><button type="button" class="p">Đổi mã</button></div>';
      o.querySelector('.kda b').textContent = s.ten ? 'Chào ' + s.ten : 'Mã ' + s.ma; o.querySelector('.kda span').textContent = mo + (s.han ? ' · Hạn đến ' + ngay(s.han) : '');
      o.querySelector('button').onclick = () => { form(o, '', x => { ve(x); bao('Đã mở khoá. Chúc bạn học vui!'); }); o.querySelector('input').value = ''; o.querySelector('input').focus(); };
    };
    document.addEventListener('click', e => {
      const a = e.target.closest('.dongb a[href],a.mucc,.tiep'); if (!a || a.matches('.tiep') || duoc(cua(a))) return;
      e.preventDefault(); e.stopImmediatePropagation(); bao(s0 ? 'Mã của bạn chưa mở phần này. Bạn nhắn thầy nhé.' : 'Phần này cần mã học viên. Bạn nhập mã ở ô Mã học viên nhé.');
      const i = o.querySelector('input'); if (i) { o.scrollIntoView({ behavior: 'smooth', block: 'center' }); i.focus({ preventScroll: true }); }
    }, true);
    const hep = matchMedia('(max-width:900px)'), xep = () => { hep.matches ? document.querySelector('.bocuc').before(o) : tiep.before(o); o.style.margin = hep.matches ? '16px 0 0' : ''; }; hep.addEventListener('change', xep); xep();
    ve(so()); if (so()) xem().then(k => { if (k.s) { if (k.s !== s0) ve(k.s); } else ve(null, LOI[k.loi]); });
    addEventListener('pageshow', e => { if (e.persisted) ve(so()); });
  }

  /* Trang bài đã khoá */
  const nap = src => new Promise((d, h) => { const s = document.createElement('script'); s.src = src; s.onload = d; s.onerror = h; document.head.append(s); });
  async function giai(tep, kh) {
    const r = await fetch(tep, { cache: 'no-cache' }); if (!r.ok) throw Error('mang'); const b = new Uint8Array(await r.arrayBuffer());
    const k = await crypto.subtle.importKey('raw', Uint8Array.from(atob(kh), c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
    let z; try { z = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, k, b.subarray(12)); } catch (e) { throw Error('chia'); }
    if (window.DecompressionStream) return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    await nap('https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.js'); return new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(z)));
  }
  async function trangBai(phan, tep) {
    const o = document.querySelector('.kma'), t = document.getElementById('ktin');
    const cho = b => { t.hidden = !b; o.hidden = b; }, hien = loi => { cho(false); form(o, loi, chay); };
    const CHUA = 'Mã của bạn chưa mở phần này. Bạn nhắn thầy nhé.';
    async function chay() {
      cho(true); let k = await xem(); if (!k.s) return hien(k.loi ? LOI[k.loi] : '');
      if (!k.s.khoa[phan] && Date.now() - k.s.luc > 5000) { k = await xem(true); if (!k.s) return hien(LOI[k.loi]); }
      if (!k.s.khoa[phan]) return hien(CHUA);
      try {
        let h; try { h = await giai(tep, k.s.khoa[phan]); } catch (e) { if (e.message !== 'chia') throw e; k = await xem(true); if (!k.s) return hien(LOI[k.loi]); h = await giai(tep, k.s.khoa[phan]); }
        document.open(); document.write(h); document.close();
      } catch (e) { hien(LOI.mang); }
    }
    if (!(window.crypto && crypto.subtle)) { cho(true); t.textContent = 'Trình duyệt này không mở được bài. Bạn mở bằng Chrome hoặc Safari bản mới nhé.'; return; }
    chay();
  }
  return { trangChu: trangChu, trangBai: trangBai };
})();
