/* QUY UOC SO LIEU DUNG CHUNG cho moi trang dashboard QC An Ha.
   20/12/2026 (anh My): ton cho nghiem thu ("Chua QC") da qua 1 NAM ke tu ngay gia cong ma QC van chua pass
   thi KHONG TINH nua — vd hang cua cac to cu (tien ren, bao che...) nam lai tu 2025.
   Cach lam: bo cac dong do khoi D.rows TRUOC khi trang tinh toan; KHONG sua file qcdata.js, KHONG sua SPM.
   Doi nguong: sua QC_TON_TOI_DA_NGAY. Tat han: dat = 0. */
window.QC_TON_TOI_DA_NGAY = 365;
window.qcQuyUoc = function (D) {
  try {
    if (!D || !D.rows || !D.PL || D._quyUoc) return D;
    D._quyUoc = true;
    var N = +window.QC_TON_TOI_DA_NGAY || 0, cq = D.PL.indexOf('Chưa QC');
    var B = { ngay: N, n: 0, t: 0, x: {}, to: {}, tu: '' };
    window.QC_TON_CU = B;
    if (!N || cq < 0) return D;
    var d0 = new Date(); d0.setHours(0, 0, 0, 0); d0.setDate(d0.getDate() - N);
    var p = function (v) { return (v < 10 ? '0' : '') + v; };
    var moc = d0.getFullYear() + '-' + p(d0.getMonth() + 1) + '-' + p(d0.getDate());   /* dong co ngay < moc la qua han */
    B.tu = moc;
    var giu = [], bo = [];
    for (var i = 0; i < D.rows.length; i++) {
      var r = D.rows[i], ng = String(r[4] || '');
      if (r[6] === cq && /^\d{4}-\d{2}-\d{2}/.test(ng) && ng.slice(0, 10) < moc) {
        var t = (+r[7] || 0) + (+r[8] || 0) + (+r[9] || 0), x = (D.X || [])[r[1]] || '?', to = x + ' · ' + ((D.T || [])[r[2]] || '?');
        B.n++; B.t += t; B.x[x] = (B.x[x] || 0) + t; B.to[to] = (B.to[to] || 0) + t; bo.push(r);
      } else giu.push(r);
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
  return 'Không tính tồn chờ nghiệm thu đã quá 1 năm (gia công trước ' + B.tu.split('-').reverse().join('/') + '): ' + B.n.toLocaleString('vi-VN') + ' dòng, ' + f(B.t) + ' t — ' + xs;
};
