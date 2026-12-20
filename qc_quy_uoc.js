/* QUY UOC SO LIEU DUNG CHUNG cho moi trang dashboard QC An Ha.
   20/12/2026 (anh My): KHONG TINH ton cho nghiem thu ("Chua QC") khi roi vao 1 trong 2 truong hop:
     (1) da qua 1 NAM ke tu ngay gia cong ma QC van chua pass;
     (2) cua to KHONG CON duoc QC pass — to khong co dong "Da QC" nao trong QC_TO_CON_PASS_NGAY ngay gan day
         (vd to tien ren, bao che... da ngung tu dau nam).
   To nao QC van dang pass thi ton (trong vong 1 nam) duoc tinh du.
   Cach lam: bo cac dong do khoi D.rows TRUOC khi trang tinh toan; KHONG sua file qcdata.js, KHONG sua SPM.
   Doi nguong: sua 2 so ben duoi. Tat han: dat ca hai = 0. */
window.QC_TON_TOI_DA_NGAY = 365;
window.QC_TO_CON_PASS_NGAY = 90;
window.qcQuyUoc = function (D) {
  try {
    if (!D || !D.rows || !D.PL || D._quyUoc) return D;
    D._quyUoc = true;
    var N = +window.QC_TON_TOI_DA_NGAY || 0, M = +window.QC_TO_CON_PASS_NGAY || 0;
    var cq = D.PL.indexOf('Chưa QC'), dq = D.PL.indexOf('Đã QC (AH)');
    var B = { ngay: N, passNgay: M, n: 0, t: 0, x: {}, to: {}, tu: '', cuN: 0, cuT: 0, kpN: 0, kpT: 0, toKhongPass: {} };
    window.QC_TON_CU = B;
    if ((!N && !M) || cq < 0) return D;
    var p = function (v) { return (v < 10 ? '0' : '') + v; };
    var lui = function (n) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
    var moc = N ? lui(N) : '', mocPass = M ? lui(M) : '';
    B.tu = moc;
    /* to con duoc QC pass gan day: khoa = xuong|to */
    var con = {};
    if (M && dq >= 0) for (var j = 0; j < D.rows.length; j++) { var q = D.rows[j]; if (q[6] === dq && q[3] && String(q[3]).slice(0, 10) >= mocPass) con[q[1] + '|' + q[2]] = 1; }
    var giu = [], bo = [];
    for (var i = 0; i < D.rows.length; i++) {
      var r = D.rows[i];
      if (r[6] !== cq) { giu.push(r); continue; }
      var ng = String(r[4] || '').slice(0, 10);
      var cu = !!N && /^\d{4}-\d{2}-\d{2}$/.test(ng) && ng < moc;
      var kp = !!M && dq >= 0 && !con[r[1] + '|' + r[2]];
      if (!cu && !kp) { giu.push(r); continue; }
      var t = (+r[7] || 0) + (+r[8] || 0) + (+r[9] || 0), x = (D.X || [])[r[1]] || '?', to = x + ' · ' + ((D.T || [])[r[2]] || '?');
      B.n++; B.t += t; B.x[x] = (B.x[x] || 0) + t; B.to[to] = (B.to[to] || 0) + t;
      if (kp) { B.kpN++; B.kpT += t; B.toKhongPass[to] = (B.toKhongPass[to] || 0) + t; } else { B.cuN++; B.cuT += t; }
      bo.push(r);
    }
    if (bo.length) { D.rowsTonCu = bo; D.rows = giu; }
  } catch (e) { try { console.error('qcQuyUoc', e); } catch (e2) {} }
  return D;
};
/* cau ghi chu dung chung, de trang nao cung noi ro da loai gi */
window.qcTonCuGhiChu = function () {
  var B = window.QC_TON_CU; if (!B || !B.n) return '';
  var f = function (v) { return (Math.round(v * 10) / 10).toLocaleString('vi-VN'); };
  var xs = Object.keys(B.x).sort(function (a, b) { return B.x[b] - B.x[a]; }).map(function (k) { return k + ' ' + f(B.x[k]) + ' t'; }).join(' · ');
  return 'Không tính ' + f(B.t) + ' t tồn chờ nghiệm thu (' + B.n.toLocaleString('vi-VN') + ' dòng): ' + f(B.kpT) + ' t của tổ không còn được QC nghiệm thu trong ' + B.passNgay + ' ngày gần đây, ' + f(B.cuT) + ' t của tổ đang chạy nhưng đã quá 1 năm (gia công trước ' + B.tu.split('-').reverse().join('/') + ') — ' + xs;
};
