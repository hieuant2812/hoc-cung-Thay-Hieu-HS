/* Chuyên đề hình học tự học THCS (web học sinh): mỗi lớp 7, 8, 9 có các chuyên đề nâng cao,
   mỗi chuyên đề gồm kiến thức cần nhớ, các dạng (phương pháp, lưu ý, ví dụ giải đủ bước, hình vẽ) và bài tự luyện có gợi ý.
   Dữ liệu: data/chuyende-hinh-<lớp>.js → CHUYENDE_HINH[lớp] = { ten, cd: [{ ten, mota, kt[], dang: [{ ten, pp[], luuY[], vd[], tl[] }] }] }
   vd: { muc, de, giai[], hinh (tikzpicture, tuỳ chọn), chuThich }; tl: { muc, de, goiY }.
   Viết bằng LaTeX như Sổ tay ($...$, tikzpicture), vẽ bằng NHD.texToHtml (assets/nhd/core.js).
   Xuất: ChuyenDeHinh.mount(el). */
(function (G) {
  "use strict";
  const CHAN = "GV: ThS Nguyễn Hoàng Minh Hiếu - GV Toán THPT An Nhơn Tây";
  const LOPS = ["7", "8", "9"];
  const MAU = [["#3b7bff", "#eef4ff"], ["#10b3a3", "#e6f8f5"], ["#ff6f4a", "#fff1ec"], ["#8a5cf6", "#f3eeff"], ["#2fb35a", "#eaf8ee"], ["#e09a12", "#fff7e6"]];
  const MUC = { NB: "Nhận biết", TH: "Thông hiểu", VD: "Vận dụng", VDC: "Vận dụng cao" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tex = s => (G.NHD ? G.NHD.texToHtml(String(s)) : esc(s)).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  const tron = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return "#" + x.map((v, i) => Math.round(v * (1 - t) + y[i] * t).toString(16).padStart(2, "0")).join(""); };
  const bien = m => `--nm:${m[0]};--nt:${m[1]};--nd:${tron(m[0], "#1d2742", .48)}`;
  const LS = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };

  const daNap = {};
  const nap = src => daNap[src] || (daNap[src] = new Promise((ok, loi) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { delete daNap[src]; loi(new Error("Không tải được " + src)); }; document.head.appendChild(s);
  }));
  const V = (G.SITE && G.SITE.phienBan) || "";
  const napLop = lop => nap(`data/chuyende-hinh-${lop}.js${V ? "?v=" + encodeURIComponent(V) : ""}`);
  const DL = lop => ((G.CHUYENDE_HINH || {})[lop]) || null;
  /* đánh dấu đã học (chỉ lưu trên máy) */
  const daHoc = () => LS.get("cdh-dahoc", {});

  const CSS = `
.cdh{display:grid;grid-template-columns:290px 1fr;gap:18px;align-items:start}
@media (max-width:880px){.cdh{grid-template-columns:1fr}.cdh-nav{position:static!important;max-height:none!important}}
.cdh-nav{position:sticky;top:84px;max-height:calc(100vh - 100px);overflow:auto;background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px;box-shadow:var(--sh)}
.cdh-lop{display:flex;gap:6px;margin-bottom:10px}
.cdh-lop button{flex:1;border:2px solid var(--line);background:#fff;border-radius:12px;padding:7px 0;font:800 15px var(--font-h);cursor:pointer;color:#445}
.cdh-lop button.on{border-color:var(--teal);background:linear-gradient(135deg,#8a5cf6,#3b7bff);color:#fff}
.cdh-ds a{display:flex;gap:8px;align-items:flex-start;padding:9px 10px;border-radius:12px;color:#334;text-decoration:none;font-size:14.5px;line-height:1.35;margin:3px 0;background:var(--nt)}
.cdh-ds a b{flex:none;background:var(--nm);color:#fff;border-radius:8px;padding:1px 7px;font-size:12px;margin-top:1px}
.cdh-ds a.on{outline:2px solid var(--nm);font-weight:700;color:var(--nm)}
.cdh-ds a em{font-style:normal;font-size:12px;margin-left:auto;flex:none}
.cdh-main{min-width:0}
.cdh-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-bottom:10px}
.cdv{background:#fff;border-radius:22px;border:1px solid var(--line);box-shadow:var(--sh);overflow:hidden;color:#1d2742}
.cdv .hd{padding:22px 26px 18px;color:#fff;background:linear-gradient(120deg,var(--nm),var(--nd))}
.cdv .hd small{display:inline-block;background:rgba(255,255,255,.2);border-radius:999px;padding:3px 12px;font-weight:700;font-size:13px}
.cdv .hd h2{font:800 27px/1.15 var(--font-h);margin:10px 0 4px;color:#fff}
.cdv .hd p{margin:0;opacity:.92;font-size:14.5px}
.cdv .hd .hoc{margin-top:12px}
.cdv .hd .hoc button{border:1.5px solid rgba(255,255,255,.7);background:rgba(255,255,255,.14);color:#fff;border-radius:999px;padding:6px 14px;font:700 13.5px var(--font);cursor:pointer}
.cdv .hd .hoc button.on{background:#fff;color:var(--nm)}
.cdv .bd{padding:18px 26px 26px}
@media (max-width:640px){.cdv .hd,.cdv .bd{padding-left:16px;padding-right:16px}}
.cdv h3.sec{display:flex;align-items:center;gap:10px;font:800 21px var(--font-h);margin:16px 0 10px;color:var(--nm)}
.cdv h3.sec i{font-style:normal;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:var(--nt);font-size:18px}
.cdv .kt{border:1px solid var(--line);border-top:4px solid var(--nm);border-radius:14px;padding:10px 14px;background:linear-gradient(180deg,var(--nt),#fff 60%)}
.cdv .kt ul{margin:0;padding-left:18px;line-height:1.75;font-size:15px}
.cdv .dg{border:1px solid var(--line);border-radius:16px;margin:12px 0;overflow:hidden;background:#fff}
.cdv .dg .t{display:flex;gap:12px;align-items:center;padding:12px 16px;background:var(--nt)}
.cdv .dg .t .so{flex:none;width:38px;height:38px;border-radius:12px;background:var(--nm);color:#fff;display:grid;place-items:center;font:800 17px var(--font-h)}
.cdv .dg .t h4{margin:0;font:700 17px/1.3 var(--font)}
.cdv .dg .t>div>span{display:block;font-size:12.5px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.4px}
.cdv .dg .c{padding:12px 16px 14px;line-height:1.7;font-size:15.5px}
.cdv .pp{background:#f2fbf7;border-left:4px solid #2fb35a;border-radius:10px;padding:8px 12px;margin-bottom:10px}
.cdv .pp b{color:#16803c}.cdv .pp ol{margin:4px 0 0;padding-left:22px}
.cdv .luuy{background:#fff4ec;border-left:4px solid #ff6f4a;border-radius:10px;padding:8px 12px;margin:10px 0}
.cdv .luuy b{color:#c0441f}.cdv .luuy ul{margin:4px 0 0;padding-left:20px}
.cdv .vdm{border-top:1px dashed #dfe3ee;padding:10px 0 4px}
.cdv .vdm .de{margin:4px 0 2px;overflow-x:auto}
.cdv b.lb{color:var(--nm)}
.cdv em.muc{font-style:normal;font-size:12px;font-weight:700;padding:1px 8px;border-radius:99px;background:#e8eefc;color:#2a4fb0;margin-left:4px}
.cdv em.m-TH{background:#fff3d6;color:#8a5a00}.cdv em.m-VD,.cdv em.m-VDC{background:#ffe5ea;color:#a3123a}
.cdv .lgbtn{margin-top:8px;border:1.5px solid var(--nm);background:#fff;color:var(--nm);border-radius:10px;padding:6px 12px;font:700 14px var(--font);cursor:pointer}
.cdv .lgbtn:hover{background:var(--nt)}
.cdv .lg{margin-top:10px;border-radius:12px;background:#f8f9fd;border:1px dashed #cfd6ea;padding:8px 12px}
.cdv .lg ol{margin:4px 0 0;padding-left:22px}.cdv .lg li{margin:3px 0;overflow-x:auto}
.cdv .lg li::marker{color:var(--nm);font-weight:800}
.cdv figure.hnv{margin:10px 0 0;display:flex;flex-direction:column;align-items:center;gap:6px;overflow-x:auto}
.cdv figure.hnv figcaption{font-size:13.5px;color:#55607a;text-align:center;max-width:60ch}
.cdv .tl{background:#f6f3ff;border-radius:12px;padding:8px 12px;margin-top:12px}
.cdv .tl>b{color:#6a3fd0}
.cdv .tl ol{margin:4px 0 0;padding-left:22px}.cdv .tl li{margin:6px 0}
.cdv .gy{margin-top:6px;font-size:14.5px;background:#fff;border:1px dashed #cbbcf5;border-radius:10px;padding:6px 10px}
.cdv .gybtn{border:0;background:none;color:#6a3fd0;font:700 13.5px var(--font);cursor:pointer;padding:2px 0;text-decoration:underline}
.cdv .nav2{display:flex;justify-content:space-between;gap:10px;margin-top:18px;flex-wrap:wrap}
.cdv .nav2 a{flex:1;min-width:200px;text-decoration:none;border:1.5px solid var(--line);border-radius:14px;padding:10px 14px;color:#334;font-size:14px}
.cdv .nav2 a b{display:block;color:var(--nm)}.cdv .nav2 a.r{text-align:right}
.cdv .ft{display:none}
@media print{
  body *{visibility:hidden}
  #cdhIn,#cdhIn *{visibility:visible}
  #cdhIn{position:absolute;left:0;top:0;width:100%}
  #cdhIn .cdv{box-shadow:none;border:0;border-radius:0}
  #cdhIn .lgbtn,#cdhIn .gybtn,#cdhIn .nav2,#cdhIn .hoc{display:none!important}
  #cdhIn .lg,#cdhIn .gy{display:block!important}
  #cdhIn .dg{break-inside:auto}#cdhIn .vdm{break-inside:avoid}
  #cdhIn .ft{display:block;position:fixed;bottom:0;left:0;right:0;text-align:center;font:600 11px var(--font);color:#55607a;border-top:1px solid #dfe3ee;padding:4px 0;background:#fff}
  #cdhIn *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  @page{margin:12mm 10mm 16mm}
  header,.top,footer,.cdh-nav,.cdh-bar,.hero{display:none!important}
}`;

  function mount(root) {
    if (!document.getElementById("cdhCss")) { const s = document.createElement("style"); s.id = "cdhCss"; s.textContent = CSS; document.head.appendChild(s); }
    let st = LS.get("cdh-vt", { lop: "7", k: 1 });
    const h = location.hash.match(/^#cd\/([789])\/(\d+)$/);
    if (h) st = { lop: h[1], k: +h[2] };
    if (!LOPS.includes(String(st.lop))) st = { lop: "7", k: 1 };
    root.innerHTML = `<div class="cdh"><aside class="cdh-nav"><div class="cdh-lop">${LOPS.map(l => `<button data-l="${l}">Lớp ${l}</button>`).join("")}</div><div class="cdh-ds"></div></aside>
      <div class="cdh-main"><div class="cdh-bar"><button class="btn sm ghost" data-a="in">🖨 In chuyên đề</button></div><div id="cdhIn"></div></div></div>`;
    const $ = s => root.querySelector(s);
    root.querySelectorAll(".cdh-lop button").forEach(b => b.onclick = () => { st = { lop: b.dataset.l, k: 1 }; ve(); });
    $('[data-a="in"]').onclick = () => { root.querySelectorAll(".lg,.gy").forEach(x => x.classList.remove("hidden")); window.print(); };
    window.addEventListener("hashchange", () => { const m = location.hash.match(/^#cd\/([789])\/(\d+)$/); if (m && (m[1] !== String(st.lop) || +m[2] !== st.k)) { st = { lop: m[1], k: +m[2] }; ve(); } });

    let luot = 0;
    function ve() {
      const l = ++luot;
      root.querySelectorAll(".cdh-lop button").forEach(b => b.classList.toggle("on", b.dataset.l === String(st.lop)));
      if (!DL(st.lop)) {
        $("#cdhIn").innerHTML = `<div class="card muted">⏳ Đang tải chuyên đề…</div>`; $(".cdh-ds").innerHTML = "";
        napLop(st.lop).then(() => { if (l === luot) ve2(); }, e => { $("#cdhIn").innerHTML = `<div class="card">⚠️ ${esc(e.message)}. Kiểm tra kết nối mạng rồi tải lại trang.</div>`; });
        return;
      }
      ve2();
    }
    function ve2() {
      const d = DL(st.lop), cds = d.cd || [];
      if (!cds.length) { $("#cdhIn").innerHTML = `<div class="card">Chưa có chuyên đề.</div>`; return; }
      if (st.k < 1 || st.k > cds.length) st.k = 1;
      LS.set("cdh-vt", st);
      const dh = daHoc();
      $(".cdh-ds").innerHTML = cds.map((c, i) => `<a href="#cd/${st.lop}/${i + 1}" data-k="${i + 1}" class="${i + 1 === st.k ? "on" : ""}" style="${bien(MAU[i % MAU.length])}"><b>${i + 1}</b><span>${tex(c.ten)}</span>${dh[st.lop + "/" + (i + 1)] ? "<em>✅</em>" : ""}</a>`).join("");
      root.querySelectorAll(".cdh-ds a").forEach(a => a.onclick = ev => { ev.preventDefault(); st.k = +a.dataset.k; history.replaceState(null, "", a.getAttribute("href")); ve2(); if (innerWidth < 880) $("#cdhIn").scrollIntoView({ behavior: "smooth" }); });
      const out = $("#cdhIn");
      out.innerHTML = htmlCD(st.lop, d, st.k);
      out.querySelectorAll(".lgbtn").forEach(b => b.onclick = () => { const lg = b.nextElementSibling; const an = lg.classList.toggle("hidden"); b.textContent = an ? "👁 Xem lời giải" : "🙈 Ẩn lời giải"; });
      out.querySelectorAll(".gybtn").forEach(b => b.onclick = () => { const g = b.nextElementSibling; const an = g.classList.toggle("hidden"); b.textContent = an ? "💡 Xem gợi ý, đáp số" : "Ẩn gợi ý"; });
      out.querySelectorAll(".nav2 a").forEach(a => a.onclick = ev => { ev.preventDefault(); st.k = +a.dataset.k; history.replaceState(null, "", a.getAttribute("href")); ve2(); out.scrollIntoView({ behavior: "smooth" }); });
      const hb = out.querySelector(".hoc button");
      if (hb) hb.onclick = () => { const m = daHoc(), ma = st.lop + "/" + st.k; if (m[ma]) delete m[ma]; else m[ma] = Date.now(); LS.set("cdh-dahoc", m); ve2(); };
    }
    function htmlCD(lop, d, k) {
      const c = d.cd[k - 1], mau = MAU[(k - 1) % MAU.length], xong = !!daHoc()[lop + "/" + k];
      const nvd = c.dang.reduce((s, x) => s + (x.vd || []).length, 0), ntl = c.dang.reduce((s, x) => s + (x.tl || []).length, 0);
      const dg = c.dang.map((x, i) => htmlDang(x, i)).join("");
      const tr = d.cd[k - 2], sau = d.cd[k];
      return `<article class="cdv" style="${bien(mau)}"><div class="hd"><small>${esc(d.ten || "Hình học " + lop)} · Chuyên đề ${k}</small><h2>${tex(c.ten)}</h2><p>${c.mota ? tex(c.mota) + " " : ""}${c.dang.length} dạng, ${nvd} ví dụ giải đủ bước, ${ntl} bài tự luyện.</p>
        <div class="hoc"><button class="${xong ? "on" : ""}">${xong ? "✅ Em đã học chuyên đề này" : "☐ Đánh dấu đã học"}</button></div></div>
        <div class="bd"><h3 class="sec"><i>📘</i>Kiến thức cần nhớ</h3><div class="kt"><ul>${(c.kt || []).map(y => `<li>${tex(y)}</li>`).join("")}</ul></div>
        <h3 class="sec"><i>✍️</i>Các dạng toán</h3>${dg}
        <div class="nav2">${tr ? `<a href="#cd/${lop}/${k - 1}" data-k="${k - 1}">← Chuyên đề trước<b>${tex(tr.ten)}</b></a>` : "<span></span>"}${sau ? `<a class="r" href="#cd/${lop}/${k + 1}" data-k="${k + 1}">Chuyên đề tiếp →<b>${tex(sau.ten)}</b></a>` : ""}</div>
        </div><div class="ft">${CHAN}</div></article>`;
    }
    function htmlDang(x, i) {
      const pp = (x.pp || []).length ? `<div class="pp"><b>Phương pháp:</b><ol>${x.pp.map(p => `<li>${tex(p)}</li>`).join("")}</ol></div>` : "";
      const lu = (x.luuY || []).length ? `<div class="luuy"><b>⚠️ Lưu ý, sai lầm hay gặp:</b><ul>${x.luuY.map(p => `<li>${tex(p)}</li>`).join("")}</ul></div>` : "";
      const vd = (x.vd || []).map((v, j) => `<div class="vdm"><div><b class="lb">Ví dụ ${j + 1}.</b>${v.muc ? ` <em class="muc m-${esc(v.muc)}">${MUC[v.muc] || esc(v.muc)}</em>` : ""}</div>
        <div class="de">${tex(v.de)}</div>${v.hinh ? `<figure class="hnv">${tex(v.hinh)}${v.chuThich ? `<figcaption>${tex(v.chuThich)}</figcaption>` : ""}</figure>` : ""}
        <button class="lgbtn">👁 Xem lời giải</button><div class="lg hidden"><b>Lời giải</b><ol>${(v.giai || []).map(g => `<li>${tex(g)}</li>`).join("")}</ol></div></div>`).join("");
      const tl = (x.tl || []).length ? `<div class="tl"><b>📝 Bài tự luyện</b><ol>${x.tl.map(t => `<li>${t.muc ? `<em class="muc m-${esc(t.muc)}">${MUC[t.muc] || esc(t.muc)}</em> ` : ""}${tex(t.de)}${t.goiY ? `<div><button class="gybtn">💡 Xem gợi ý, đáp số</button><div class="gy hidden">${tex(t.goiY)}</div></div>` : ""}</li>`).join("")}</ol></div>` : "";
      return `<div class="dg"><div class="t"><div class="so">${i + 1}</div><div><span>Dạng ${i + 1}</span><h4>${tex(x.ten)}</h4></div></div><div class="c">${pp}${vd}${lu}${tl}</div></div>`;
    }
    ve();
  }
  G.ChuyenDeHinh = { mount };
})(window);
