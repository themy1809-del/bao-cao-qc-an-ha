/* ai_qc.js — nút "Hỏi AI" cho dashboard QC (06/12/2026).
   Gọi máy chủ AI riêng (Apps Script AI_QC.gs, giữ Claude API key). Địa chỉ máy chủ + mã truy cập
   do người dùng nhập 1 lần, lưu trên trình duyệt đó (KHÔNG nằm trong mã vì repo công khai).
   AI chỉ đọc số liệu đang HIỆN trên màn hình (chữ trên trang), không đọc / ghi Google Sheet.
   Trang muốn gửi số liệu riêng: đặt window.AIQC_NGU_CANH = function(){ return 'chuỗi số liệu'; } */
(function () {
  if (window.top !== window) return;                 // trang đang nằm trong khung của qc.html: để qc.html lo
  if (window.__AIQC) return; window.__AIQC = 1;
  var LS = 'aiqc_cfg';
  function cfg() { try { return JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { return {}; } }
  function luuCfg(o) { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function veChu(t) {                                  // chữ AI trả về → HTML an toàn: xuống dòng, **đậm**
    return esc(t).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  }

  var css = document.createElement('style');
  css.textContent =
    '#aiqcNut{position:fixed;right:18px;bottom:18px;z-index:9998;font:600 13px "Be Vietnam Pro",Inter,Arial,sans-serif;background:#14213D;color:#fff;border:0;border-radius:6px;padding:10px 16px;cursor:pointer;box-shadow:0 2px 8px rgba(20,33,61,.25)}' +
    '#aiqcNut:hover{background:#22345C}' +
    '#aiqcBox{position:fixed;right:18px;bottom:66px;z-index:9999;width:400px;max-width:calc(100vw - 24px);max-height:calc(100vh - 90px);display:none;flex-direction:column;background:#fff;color:#1B2430;border:1px solid #E3E7ED;border-radius:8px;box-shadow:0 8px 28px rgba(20,33,61,.18);font:13px/1.5 "Be Vietnam Pro",Inter,Arial,sans-serif}' +
    '#aiqcBox.mo{display:flex}#aiqcBox *{box-sizing:border-box}' +
    '#aiqcBox .dau{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid #E3E7ED}#aiqcBox .dau b{flex:1;color:#14213D;font-size:14px}' +
    '#aiqcBox .nho{font-size:11.5px;color:#667085}' +
    '#aiqcBox button.l{font:inherit;font-size:12px;background:none;border:0;color:#14213D;cursor:pointer;padding:2px 4px;text-decoration:underline}' +
    '#aiqcBox .than{padding:12px 14px;overflow:auto;display:flex;flex-direction:column;gap:10px}' +
    '#aiqcBox .nhom{display:flex;gap:6px;flex-wrap:wrap}' +
    '#aiqcBox .nhom button,#aiqcBox .gui{font:inherit;font-size:12.5px;font-weight:600;border:1px solid #C9D0DA;background:#fff;color:#14213D;border-radius:6px;padding:7px 10px;cursor:pointer}' +
    '#aiqcBox .gui{background:#14213D;color:#fff;border-color:#14213D}#aiqcBox button:disabled{opacity:.5;cursor:wait}' +
    '#aiqcBox textarea,#aiqcBox input{font:inherit;font-size:13px;width:100%;border:1px solid #C9D0DA;border-radius:6px;padding:7px 9px;color:#1B2430;background:#fff}' +
    '#aiqcBox textarea{min-height:56px;resize:vertical}' +
    '#aiqcBox .kq{border:1px solid #E3E7ED;border-radius:6px;padding:10px 12px;background:#F4F6F9;white-space:normal;word-wrap:break-word}' +
    '#aiqcBox .loi{color:#B3261E}' +
    '#aiqcBox label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:#4A5568}' +
    '@media print{#aiqcNut,#aiqcBox{display:none!important}}';
  document.head.appendChild(css);

  var nut = document.createElement('button');
  nut.id = 'aiqcNut'; nut.type = 'button'; nut.textContent = 'Hỏi AI'; nut.title = 'Hỏi AI về số liệu đang xem';
  var box = document.createElement('div');
  box.id = 'aiqcBox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Hỏi AI về số liệu');
  document.body.appendChild(box); document.body.appendChild(nut);

  var dang = false, kqCuoi = '';
  function veCaiDat(thongBao) {
    var c = cfg();
    box.innerHTML = '<div class="dau"><b>Cài đặt máy chủ AI</b><button type="button" class="l" data-a="dong">Đóng</button></div>'
      + '<div class="than">' + (thongBao ? '<div class="loi">' + esc(thongBao) + '</div>' : '')
      + '<div class="nho">Dán địa chỉ /exec của Apps Script "AI QC An Hạ" và mã truy cập (xem hướng dẫn trong file cong_cu_pc/AI_QC.gs.txt). Chỉ lưu trên máy này.</div>'
      + '<label>Địa chỉ máy chủ AI<input id="aiqcUrl" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(c.url || '') + '"></label>'
      + '<label>Mã truy cập<input id="aiqcMa" type="password" value="' + esc(c.ma || '') + '"></label>'
      + '<div class="nhom"><button type="button" class="gui" data-a="luu">Lưu</button>' + (c.url ? '<button type="button" data-a="xoa">Xoá cài đặt</button>' : '') + '</div></div>';
  }
  function veChinh() {
    box.innerHTML = '<div class="dau"><b>Hỏi AI về số liệu đang xem</b><button type="button" class="l" data-a="cai">Cài đặt</button><button type="button" class="l" data-a="dong">Đóng</button></div>'
      + '<div class="than">'
      + '<div class="nhom"><button type="button" data-a="nhan_dinh">Viết nhận định</button><button type="button" data-a="tom_tat">Tóm tắt lỗi / punch / NCR</button></div>'
      + '<textarea id="aiqcCau" placeholder="Ví dụ: Xưởng nào tồn chờ nghiệm thu nhiều nhất? Section nào của VIOLA còn trễ?"></textarea>'
      + '<div class="nhom"><button type="button" class="gui" data-a="hoi">Hỏi</button><span class="nho" style="align-self:center">AI đọc chữ đang hiện trên trang này</span></div>'
      + '<div id="aiqcKq"></div>'
      + '<div class="nho">AI có thể sai. Đối chiếu số trước khi gửi sếp.</div></div>';
    if (kqCuoi) hienKq(kqCuoi);
  }
  function hienKq(html) {
    kqCuoi = html; var o = document.getElementById('aiqcKq'); if (o) o.innerHTML = html;
  }

  /* Số liệu gửi cho AI: hàm riêng của trang nếu có; không thì chữ đang hiện (qc.html: cả khung tab đang mở). */
  function layChu(doc, boQua) {
    var out = [];
    [].slice.call(doc.body.children).forEach(function (el) {
      if (boQua.indexOf(el) >= 0 || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName)) return;
      var t = el.innerText || ''; if (t.trim()) out.push(t);
    });
    return out.join('\n');
  }
  function nguCanh() {
    var t = '';
    try { if (typeof window.AIQC_NGU_CANH === 'function') t = String(window.AIQC_NGU_CANH() || ''); } catch (e) {}
    if (!t) {
      t = layChu(document, [box, nut]);
      [].slice.call(document.querySelectorAll('iframe')).forEach(function (f) {
        try {
          if (!f.offsetParent || f.getBoundingClientRect().height < 50) return;     // khung đang ẩn: bỏ
          var d = f.contentDocument; if (!d || !d.body) return;
          var ham = f.contentWindow.AIQC_NGU_CANH;
          t += '\n\n[Tab đang mở: ' + (d.title || '') + ']\n' + (typeof ham === 'function' ? String(ham() || '') : layChu(d, []));
        } catch (e) {}
      });
    }
    return t.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim().slice(0, 60000);
  }

  function goi(viec) {
    if (dang) return;
    var c = cfg(); if (!c.url || !c.ma) { veCaiDat('Chưa cài máy chủ AI.'); return; }
    var o = document.getElementById('aiqcCau'), cau = o ? o.value.trim() : '';
    if (viec === 'hoi' && !cau) { hienKq('<div class="kq loi">Nhập câu hỏi trước đã.</div>'); return; }
    dang = true; [].slice.call(box.querySelectorAll('button')).forEach(function (b) { b.disabled = true; });
    hienKq('<div class="kq nho">Đang hỏi AI…</div>');
    fetch(c.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ma: c.ma, viec: viec, cau_hoi: cau, trang: document.title, ngu_canh: nguCanh() }) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) { hienKq('<div class="kq loi">' + esc((j && j.loi) || 'Máy chủ AI không trả lời.') + '</div>'); return; }
        hienKq('<div class="kq">' + veChu(j.tra_loi || '(trống)') + '</div><div class="nhom"><button type="button" data-a="chep">Chép</button></div>');
        box.__chu = j.tra_loi || '';
      })
      .catch(function (e) { hienKq('<div class="kq loi">Không gọi được máy chủ AI (' + esc(e.message) + '). Kiểm tra địa chỉ /exec và quyền "Bất kỳ ai".</div>'); })
      .then(function () { dang = false; [].slice.call(box.querySelectorAll('button')).forEach(function (b) { b.disabled = false; }); });
  }

  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-a]'); if (!b) return; var a = b.getAttribute('data-a');
    if (a === 'dong') { box.classList.remove('mo'); nut.focus(); }
    else if (a === 'cai') veCaiDat('');
    else if (a === 'luu') {
      var u = document.getElementById('aiqcUrl').value.trim(), m = document.getElementById('aiqcMa').value.trim();
      if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(u)) { veCaiDat('Địa chỉ phải là link Apps Script kết thúc bằng /exec.'); return; }
      if (!m) { veCaiDat('Chưa nhập mã truy cập.'); return; }
      luuCfg({ url: u, ma: m }); veChinh();
    }
    else if (a === 'xoa') { luuCfg({}); veCaiDat(''); }
    else if (a === 'chep') { try { navigator.clipboard.writeText(box.__chu || ''); b.textContent = 'Đã chép'; } catch (e) {} }
    else goi(a);
  });
  box.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { box.classList.remove('mo'); nut.focus(); }
    if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && ev.target.id === 'aiqcCau') goi('hoi');
  });
  nut.addEventListener('click', function () {
    var mo = !box.classList.contains('mo');
    box.classList.toggle('mo', mo);
    if (mo) { var c = cfg(); if (c.url && c.ma) veChinh(); else veCaiDat(''); var f = box.querySelector('textarea,input'); if (f) f.focus(); }
  });
})();
