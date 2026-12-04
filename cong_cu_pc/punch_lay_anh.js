#!/usr/bin/env node
/* punch_lay_anh.js — TỰ LẤY ẢNH DÁN TAY trên Sheet Punch List lên Drive (03/12/2026)
   Vì sao có file này: máy chủ app Punch List (Apps Script) không đọc được ảnh dán trong ô / ảnh nổi trên Sheet
   (chạy mỗi giờ nhưng 0 ảnh, lỗi hết). Trang xem web (htmlview) của Sheet thì có đủ ảnh, nên script này:
     1. đọc trang htmlview của từng tab punch list (Sheet đang chia sẻ "ai có link đều xem được", không cần đăng nhập);
     2. hỏi máy chủ app mục nào có ảnh dán mà CHƯA có ảnh trên Drive (listSimple + plDiag, chỉ đọc);
     3. tải ảnh, nén JPEG <= 1600 px, gửi qua đúng lệnh "thêm ảnh" của app (punchAddPhoto) -> máy chủ lưu Drive + ghi link vào đúng dòng.
   An toàn: chỉ THÊM ảnh cho mục đang thiếu ảnh Drive của loại đó (trước / sau); mục đã có thì bỏ qua nên chạy lại không bị trùng.
            Bỏ qua dòng SID trùng và dòng không khớp chắc chắn. Không xoá, không sửa nội dung.
   Chạy tự động bằng GitHub Actions (.github/workflows/punch_lay_anh.yml), hoặc tay:  node cong_cu_pc/punch_lay_anh.js [--thu] */
const SHEET = '1B3GeWFxWwz_9_JViFDGBkavK_eD05WsKrkN1QyOxpGM';
const API = 'https://script.google.com/macros/s/AKfycbxKuGwJICnB-iVzE3ls7SYnPfrwtzWqW9v7JCCsaFrpus-VLolwMql5qebslga-w2gO/exec';
const KEY = 'PL-themy-2026-hlKXn96L';
const THU = process.argv.includes('--thu');           // chỉ lập kế hoạch, không gửi ảnh
const MAX_VIEC = 60;                                  // tối đa số lần thêm ảnh mỗi lượt chạy
const BASE = 'https://docs.google.com/spreadsheets/d/' + SHEET + '/htmlview';
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function goi(body) {
  const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, redirect: 'follow',
    body: JSON.stringify(Object.assign({ key: KEY, deviceId: 'qc-github-action', proj: '' }, body)) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
async function taiText(u) { const r = await fetch(u, { redirect: 'follow' }); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + u.slice(0, 90)); return r.text(); }
function giaiMa(s) { return s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>'); }

/* ---- đọc trang htmlview của 1 tab: dòng, ô, ảnh trong ô, ảnh nổi (posObj) ---- */
function docTab(t) {
  const rows = [];
  for (const p of t.split(/<tr[ >]/).slice(1)) {
    const m = p.match(/<th id="\d+R(\d+)"/); if (!m) continue;
    const cells = []; const re = /<td([^>]*)>([\s\S]*?)<\/td>/g; let c;
    while ((c = re.exec(p))) {
      if (/freezebar-cell/.test(c[1])) continue;
      const cs = (c[1].match(/colspan="(\d+)"/) || [])[1];
      const imgs = [...c[2].matchAll(/<img[^>]*src=["']([^"']+)["']/g)].map(x => giaiMa(x[1]));
      cells.push({ txt: giaiMa(c[2].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).trim(), imgs });
      for (let k = 1; k < (+cs || 1); k++) cells.push({ txt: '', imgs: [] });
    }
    rows.push({ r: +m[1] + 1, cells });
  }
  const emb = {};
  for (const m of t.matchAll(/<div id=['"]embed_(\d+)['"][^>]*>\s*<img src=['"]([^'"]+)['"]/g)) emb[m[1]] = giaiMa(m[2]);
  const fl = [];
  for (const m of t.matchAll(/posObj\('\d+', 'embed_(\d+)', (\d+), (\d+), (-?\d+), (-?\d+)\)/g))
    fl.push({ id: m[1], r: +m[2] + 1, c: +m[3], ox: +m[4], src: emb[m[1]] || '' });
  const i = t.indexOf('<thead'); const h = i >= 0 ? t.slice(i, t.indexOf('</thead>', i)) : '';
  const cot = [...h.matchAll(/<th id="\d+C(\d+)" style="width:(\d+)px;?">([A-Z]{1,2})</g)].map(x => ({ i: +x[1], w: +x[2], l: x[3] }));
  const W = {}; cot.forEach(o => { W[o.i] = o.w; });
  fl.forEach(f => { let x = f.ox, c = f.c, g = 0; while (g++ < 40) { const w = W[c] == null ? 0 : W[c]; if (x < w) break; x -= w; c++; } f.c = c; });   // ảnh nổi nằm trên cột nào thật sự
  return { rows, fl, L: cot.map(o => o.l) };
}
const chuCot = L => { L = String(L || '').toUpperCase(); let n = 0; for (const ch of L) n = n * 26 + (ch.charCodeAt(0) - 64); return n - 1; };
const nk = a => a.map(x => String(x == null ? '' : x).replace(/\s+/g, ' ').trim().toLowerCase()).join('|');
const ci = v => /^CellImage$/i.test(String(v == null ? '' : v).trim()) ? '' : v;

async function keHoach(proj, gid) {
  const S = docTab(await taiText(BASE + '/sheet?headers=true&gid=' + gid));
  const dg = await goi({ action: 'plDiag', proj }); const col = {}; (dg.cols || []).forEach(c => { col[c.key] = c.letter; });
  const li = k => S.L.indexOf(col[k]);
  const items = ((await goi({ action: 'listSimple', proj })).items) || [];
  const sidN = {}; items.forEach(x => { sidN[x.sid] = (sidN[x.sid] || 0) + 1; });
  const o = (row, k) => { const i = li(k); return i >= 0 && row.cells[i] ? row.cells[i].txt : ''; };
  const rk = {}; S.rows.forEach(row => { const k = nk([o(row, 'no'), o(row, 'sec'), o(row, 'part'), o(row, 'desc')]); if (k !== '|||') (rk[k] = rk[k] || []).push(row); });
  const khoa = x => nk([x.no, ci(x.section), ci(x.part), ci(x.description)]);
  const ik = {}; items.forEach(x => { const k = khoa(x); (ik[k] = ik[k] || []).push(x); });
  const pc = chuCot(col.photo), ac = chuCot(col.after), viec = [], boQua = [];
  items.forEach(x => {
    const ids = (x.photoIds || []).map(String); let nb, na;
    if (Array.isArray(x.afterIds) && x.afterIds.length) { const A = new Set(x.afterIds.map(String)); na = x.afterIds.length; nb = ids.filter(i => !A.has(i)).length; }
    else { const k = x.afterFirst ? ids.indexOf(String(x.afterFirst)) : -1; nb = k >= 0 ? k : ids.length; na = k >= 0 ? ids.length - k : 0; }
    const sT = (+x.pasteB || 0) + (+x.floatB || 0) + (+x.pasteA || 0) + (+x.floatA || 0);
    if ((nb > 0 && na > 0) || sT === 0) return;                 // đã đủ cả 2 cột ảnh, hoặc Sheet không có ảnh nào ở dòng này
    const k = khoa(x); let row = null;
    if (rk[k] && rk[k].length === 1 && ik[k].length === 1) row = rk[k][0];
    else { const m = String(x.sid).match(/^SP\d{13}_(\d+)$/);        // SID do máy chủ cấp có sẵn số dòng
      if (m) { const rr = S.rows.find(q => q.r === +m[1]); if (rr && nk([o(rr, 'desc')]) === nk([ci(x.description)])) row = rr; } }
    const ten = 'No.' + x.no + ' sec ' + x.section;
    if (!row) { boQua.push(ten + ': không khớp chắc chắn được dòng trên Sheet'); return; }
    if (sidN[x.sid] > 1) { boQua.push(ten + ' (dòng ' + row.r + '): SID trùng dòng khác'); return; }
    const oB = li('photo') >= 0 && row.cells[li('photo')] ? row.cells[li('photo')].imgs : [];
    const oA = li('after') >= 0 && row.cells[li('after')] ? row.cells[li('after')].imgs : [];
    /* 04/12: ảnh nổi thuộc cột TRƯỚC hay SAU là theo VỊ TRÍ ảnh trên Sheet (gần cột nào hơn), KHÔNG theo số đếm floatB/floatA của máy chủ
       (máy chủ đếm ảnh nổi cạnh cột "sau" thành "trước" -> ảnh sau sửa bị đưa nhầm sang ảnh lỗi). */
    const fl = S.fl.filter(f => f.r === row.r).sort((a, b) => a.c - b.c || a.ox - b.ox); let flB = [], flA = [];
    fl.forEach(f => { (Math.abs(f.c - pc) <= Math.abs(f.c - ac) ? flB : flA).push(f); });
    const sb = oB.concat(flB.map(f => f.src)).filter(Boolean).slice(0, 8), sa = oA.concat(flA.map(f => f.src)).filter(Boolean).slice(0, 8);
    const canB = nb === 0 && sb.length > 0, canA = na === 0 && sa.length > 0;   // thiếu cột nào và Sheet CÓ ảnh ở đúng cột đó thì mới lấy
    if (canB) { if (sb.length) viec.push({ proj, sid: x.sid, no: x.no, row: row.r, kind: 'before', src: sb }); else boQua.push(ten + ' (dòng ' + row.r + '): không thấy ảnh lỗi trên trang Sheet'); }
    if (canA) { if (sa.length) viec.push({ proj, sid: x.sid, no: x.no, row: row.r, kind: 'after', src: sa }); else boQua.push(ten + ' (dòng ' + row.r + '): không thấy ảnh sau trên trang Sheet'); }
  });
  return { viec, boQua };
}

async function anhB64(src) {
  if (/googleusercontent\.com/.test(src)) src = src.replace(/=[swh]\d+[^\/]*$/, '=s1600');      // ảnh trong ô: xin cỡ lớn nhất
  if (src.startsWith('/')) src = 'https://docs.google.com' + src;
  const r = await fetch(src, { redirect: 'follow' }); if (!r.ok) throw new Error('HTTP ' + r.status);
  let buf = Buffer.from(await r.arrayBuffer());
  const sharp = require('sharp');
  buf = await sharp(buf).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 80 }).toBuffer();
  return buf.toString('base64');
}

(async () => {
  const goc = await taiText(BASE);
  const tabs = [...goc.matchAll(/items\.push\(\{name: "((?:[^"\\]|\\.)*)", pageUrl: "[^"]*", gid: "(\d+)"/g)].map(m => ({ ten: JSON.parse('"' + m[1] + '"'), gid: m[2] }));
  const pl = await goi({ action: 'plProjects' });
  const das = (pl.projects || []).filter(x => x && x.name && x.tabFound !== false).map(x => String(x.name));
  if (!das.length) throw new Error('máy chủ không trả dự án nào');
  let tong = [], bq = [];
  for (const p of das) {
    try {
      const dg = await goi({ action: 'plDiag', proj: p }); const tab = tabs.find(t => t.ten.trim() === String(dg.tab || '').trim());
      if (!tab) { bq.push(p + ': không tìm thấy tab "' + dg.tab + '" trên trang web của Sheet'); continue; }
      const k = await keHoach(p, tab.gid);
      /* link ảnh trên trang web của Sheet chỉ sống vài phút -> tải ảnh NGAY sau khi đọc trang, rồi mới gửi dần */
      for (const j of k.viec) { j.imgs = []; if (THU || tong.length + k.viec.indexOf(j) >= MAX_VIEC) continue; for (const s of j.src) { try { j.imgs.push(await anhB64(s)); } catch (e) { /* ảnh hỏng: bỏ ảnh đó */ } } }
      tong = tong.concat(k.viec); bq = bq.concat(k.boQua.map(s => p + ' · ' + s));
      console.log(p + ': ' + k.viec.length + ' việc thêm ảnh, bỏ qua ' + k.boQua.length);
    } catch (e) { bq.push(p + ': lỗi đọc — ' + e.message); }
  }
  bq.forEach(s => console.log('  bỏ qua: ' + s));
  if (THU) { tong.forEach(j => console.log('  sẽ thêm: ' + j.proj + ' dòng ' + j.row + ' No.' + j.no + ' ' + j.kind + ' x' + j.src.length)); console.log('CHẾ ĐỘ THỬ — không gửi ảnh.'); return; }
  let ok = 0, anh = 0; const loi = [];
  for (const j of tong.slice(0, MAX_VIEC)) {
    const imgs = j.imgs || [];
    if (!imgs.length) { loi.push(j.proj + ' dòng ' + j.row + ' ' + j.kind + ': không tải được ảnh'); continue; }
    const body = { action: 'punchAddPhoto', sid: j.sid, kind: j.kind, images: imgs, reqId: 'add_' + j.sid + '_' + j.kind + '_' + Date.now(), user: 'Tự động (ảnh dán trên Sheet)', proj: j.proj };
    let d = null, err = '';
    for (let a = 0; a < 3; a++) { if (a) await sleep(8000); try { d = await goi(body); } catch (e) { err = e.message; d = null; continue; } if (d && d.busy) { err = 'máy chủ bận'; d = null; continue; } break; }
    if (d && d.ok) { ok++; anh += (+d.added || 0); } else loi.push(j.proj + ' dòng ' + j.row + ' ' + j.kind + ': ' + ((d && d.error) || err || 'lỗi'));
    await sleep(400);
  }
  console.log('XONG: ' + ok + ' / ' + Math.min(tong.length, MAX_VIEC) + ' mục đã thêm ảnh (' + anh + ' ảnh)' + (tong.length > MAX_VIEC ? ' — còn ' + (tong.length - MAX_VIEC) + ' mục để lượt sau' : ''));
  loi.forEach(s => console.log('  lỗi: ' + s));
})().catch(e => { console.log('LỖI: ' + e.message); process.exitCode = 1; });
