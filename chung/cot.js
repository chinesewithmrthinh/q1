(function () {
  const C = document.currentScript.dataset, B = document.body, R = document.documentElement;
  const $ = s => document.querySelector(s), doc = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, ghi = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const h = document.createElement('div');
  h.innerHTML = `<nav id="cot" aria-label="Công cụ"><button type="button" id="nve" title="${C.ve}" aria-label="${C.ve}"><svg viewBox="0 0 24 24"><path d="M10 4.5 3 11l7 6.5V13.4h4.2a3.6 3.6 0 0 1 0 7.2H11v2h3.2a5.6 5.6 0 0 0 0-11.2H10z" transform="translate(0 -1.8)"/></svg></button><button type="button" id="npy" title="Bật hoặc tắt phiên âm" aria-label="Phiên âm"><span class="pin" lang="zh-CN">拼</span></button><button type="button" id="naa" title="Cỡ hiển thị" aria-label="Cỡ hiển thị" aria-expanded="false"><span class="aa">A<small>A</small></span></button><a href="index.html" id="nnha" title="Trang chủ Quyển 1" aria-label="Trang chủ Quyển 1, chọn bài"><svg viewBox="0 0 24 24"><path d="M12 3 2.5 11.2l1.3 1.5L5 11.7V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1v-8.3l1.2 1 1.3-1.5z"/></svg></a></nav><div id="coh" hidden><button type="button" id="cnho" aria-label="Nhỏ hơn">A−</button><output id="cso">100%</output><button type="button" id="clon" aria-label="Lớn hơn">A+</button></div><div id="tbao" role="status" hidden></div>`;
  const [cot, coh, tb] = h.children; B.append(cot, coh, tb);
  let hen; const bao = t => { tb.textContent = t; tb.hidden = false; clearTimeout(hen); hen = setTimeout(() => tb.hidden = true, 4500); };

  // phiên âm: dùng lại công tắc có sẵn của từng trang (đã ẩn)
  const les = $('.lesson'), cong = $('#pyBtn,[data-py],#gy-pyt'), bat = () => les && les.classList.contains('py-on') || !(C.kieu === 'thi') && !(les || B).classList.contains('nopy');
  const veP = () => { $('#npy').classList.toggle('tat', !bat()); $('#npy').setAttribute('aria-pressed', bat()); };
  if (C.kieu === 'thi' && doc('q1-py') === '0' && bat()) cong.click(); veP();

  // cỡ hiển thị, nhớ chung với các bài học
  const MUC = [80, 90, 100, 110, 125, 140, 160]; let co = +doc('q1-co'); if (!MUC.includes(co)) co = 100;
  const khung = $('.khungz') || $('.wrap') || les, nho = matchMedia('(max-width:620px)');
  const dat = () => { khung.style.zoom = co / 100; R.style.setProperty('--co', co / 100); R.style.setProperty('--cz', 100 / co); $('#cso').textContent = co + '%'; $('#cnho').disabled = co === MUC[0]; $('#clon').disabled = co === MUC[MUC.length - 1]; dispatchEvent(new Event('resize')); };
  const mo = o => { coh.hidden = !o; if (o && !nho.matches) { const q = $('#naa').getBoundingClientRect(); coh.style.top = q.top + q.height / 2 + 'px'; } else coh.style.top = ''; $('#naa').classList.toggle('on', o); $('#naa').setAttribute('aria-expanded', o); };
  const xep = () => { mo(false); if (nho.matches) { $('.banner').after(cot); cot.append(coh); } else tb.before(cot, coh); }; nho.addEventListener('change', xep); xep(); dat();

  // quay về
  const ve = () => {
    if (C.kieu === 'on') { const v = [...document.querySelectorAll('.view')].find(x => x.style.display !== 'none' && x.id !== 'view-home'); if (v) return goTo(v.id.endsWith('-draw') ? v.id.slice(5, -5) : 'home'); }
    location.href = C.toi;
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('#cot>button,#coh button'); if (!b) { if (!e.target.closest('#coh')) mo(false); return; }
    if (b.id === 'nve') ve();
    else if (b.id === 'npy') { cong.click(); veP(); if (C.kieu !== 'chu') ghi('q1-py', bat() ? '1' : '0'); if (C.kieu === 'thi' && !bat()) bao('Bấm vào một chữ để xem phiên âm của chữ đó'); }
    else if (b.id === 'naa') return mo(coh.hidden);
    else if (b.id === 'cnho' || b.id === 'clon') { co = MUC[Math.max(0, Math.min(MUC.length - 1, MUC.indexOf(co) + (b.id === 'clon' ? 1 : -1)))]; ghi('q1-co', co); return dat(); }
    mo(false);
  });
})();
