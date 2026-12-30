/* Tài khoản nhận tiền mua key. Điền số tài khoản và tên chủ tài khoản vào giữa hai dấu nháy.
   Để trống cả hai ngân hàng thì nút Mua key tự ẩn. */
window.GIA = 200000;
window.NHAN = [
  { nganHang: 'VPBank', bin: '970432', so: '', ten: '' },
  { nganHang: 'ACB',    bin: '970416', so: '', ten: '' }
].filter(function (t) { return t.so; });
