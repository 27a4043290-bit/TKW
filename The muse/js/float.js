/* ===== NÚT NỔI (gọi điện, Messenger, lên đầu trang) — tự kèm CSS, chỉ cần 1 file này =====
   Dùng trong mỗi trang:  <script src="float.js" defer></script>
   Lưu ý: file này CHỈ chứa code JavaScript, không có dòng ```javascript hay ``` ở đầu/cuối. */
(function () {
  if (document.querySelector('.float')) return; // tránh tạo trùng


  const css = `
  .float{position:fixed;right:clamp(6px,1vw,10px);bottom:clamp(14px,4vw,70px);display:flex;flex-direction:column;gap:clamp(10px,1.4vw,20px);z-index:30}
  .float a,.float button{width:clamp(44px,4.4vw,58px);height:clamp(44px,4.4vw,58px);border-radius:50%;background:var(--ink,#0b1a33);color:#fff;display:grid;place-items:center;font-weight:500;border:0;font-size:clamp(14px,1.4vw,18px);cursor:pointer;text-decoration:none}
  .float .top{background:#fff;color:var(--ink,#0b1a33);box-shadow:0 2px 10px rgba(0,0,0,.12);font-size:clamp(18px,2vw,24px)}
  .float svg{width:clamp(22px,2.2vw,28px);height:clamp(22px,2.2vw,28px);fill:#fff}`;


  const html = `
  <div class="float">
    <a href="tel:0826590133" aria-label="Gọi điện">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M160.2 25C152.3 6.1 131.7-3.9 112.1 1.4l-5.5 1.5c-64.6 17.6-119.8 80.2-103.7 156.4 37.1 175 174.8 312.7 349.8 349.8 76.3 16.2 138.8-39.1 156.4-103.7l1.5-5.5c5.4-19.7-4.7-40.3-23.5-48.1l-97.3-40.5c-16.5-6.9-35.6-2.1-47 11.8l-38.6 47.2C233.9 335.4 177.3 277 144.8 205.3L189 169.3c13.9-11.3 18.6-30.4 11.8-47L160.2 25z"/></svg>
    </a>
    <a href="https://www.messenger.com/t/1522786784248859" target="_blank" rel="noopener" aria-label="Messenger" id="floatMessenger">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256.6 8c-140 0-248.6 102.3-248.6 240.6 0 72.3 29.7 134.8 78.1 177.9 8.3 7.5 6.6 11.9 8 58.2 .1 3.2 1 6.4 2.6 9.2s3.9 5.2 6.7 6.9 5.9 2.8 9.1 3 6.5-.3 9.5-1.6C174.9 479 175.6 477.2 184.6 479.6 337.8 521.8 504 423.7 504 248.6 504 110.3 396.6 8 256.6 8zM405.8 193.1l-73 115.6c-2.8 4.3-6.4 8.1-10.6 11s-9.1 4.8-14.1 5.8-10.3 .8-15.3-.4-9.7-3.4-13.8-6.4l-58.1-43.5c-2.6-1.9-5.8-3-9-3s-6.4 1.1-9 3l-78.4 59.4c-10.5 7.9-24.2-4.6-17.1-15.7l73-115.6c2.8-4.3 6.4-8.1 10.6-11s9.1-4.8 14.1-5.8 10.3-.8 15.3 .4 9.7 3.4 13.9 6.4l58.1 43.5c2.6 1.9 5.8 3 9 3s6.4-1.1 9-3l78.4-59.4c10.4-8 24.1 4.5 17.1 15.6z"/></svg>
    </a>
    <button class="top" type="button" aria-label="Lên đầu trang">⌃</button>
  </div>`;


  function init() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);


    document.body.insertAdjacentHTML('beforeend', html);
    // Nút lên đầu trang
document.querySelector('.float .top').addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// Nút Messenger: tự lấy mã đơn hàng nếu đang ở trang theo dõi đơn
document.getElementById('floatMessenger').addEventListener('click', async function (e) {
  const orderElement = document.getElementById('orderCode');


  // Nếu không có mã đơn hàng, mở Messenger như bình thường
  if (!orderElement) return;


  e.preventDefault();


  const code = orderElement.textContent
    .replace('Đơn hàng ', '')
    .trim();


  const message = `Xin chào The Muse! Tôi muốn hỏi về đơn hàng ${code}.`;


  try {
    await navigator.clipboard.writeText(message);
    alert('Đã sao chép mã đơn hàng! Hãy dán vào Messenger để gửi.');
  } catch (error) {
    prompt('Hãy sao chép nội dung tin nhắn:', message);
  }


  window.open(
  'https://www.messenger.com/t/1522786784248859',
  '_blank',
  'noopener'
);
});
  }
  // Chạy được dù script nằm ở <head> (có hoặc không có defer) hay cuối <body>
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();







