/* Giỏ hàng lưu trong localStorage với khóa "cart":
   [{id, name, price, img, qty}] — header.js đọc cùng khóa này để hiện số trên biểu tượng giỏ
   "cartSelected": danh sách key sản phẩm được tick (mặc định không tick gì = thanh toán cả giỏ)
   "checkout": các sản phẩm sẽ thanh toán khi bấm nút — trang thanhtoan.html đọc khóa này */
const fmt = n => n.toLocaleString("en-US") + "VND";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

const load = () => {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]")
      .map(x => ({...x, key: x.key || x.id}));
  } catch { return []; }
};
const save = cart => {
  localStorage.setItem("cart", JSON.stringify(cart));
  dispatchEvent(new Event("cart-updated"));   // để header cập nhật số lượng
};

const getSel = () => {
  try { return JSON.parse(localStorage.getItem("cartSelected") || "[]"); }
  catch { return []; }
};
const setSel = arr => localStorage.setItem("cartSelected", JSON.stringify(arr));
const qtyOf = list => list.reduce((s, p) => s + p.qty, 0);
// Có tick sản phẩm nào thì thanh toán các sản phẩm đó, không tick gì thì thanh toán cả giỏ
const checkoutItems = () => {
  const cart = load(), on = new Set(getSel());
  const picked = cart.filter(p => on.has(p.key));
  return picked.length ? picked : cart;
};

function render(){
  const cart = load();
  document.getElementById("empty").hidden = cart.length > 0;
  document.getElementById("filled").hidden = cart.length === 0;
  if (!cart.length) return;

  const on = new Set(getSel());
  const sel = cart.filter(p => on.has(p.key));
  const pay = checkoutItems();

  document.getElementById("items").innerHTML = cart.map(p => `
    <article class="item" data-key="${esc(p.key)}">
      <label class="chk"><input type="checkbox" data-act="sel" aria-label="Chọn ${esc(p.name)} để thanh toán"${on.has(p.key) ? " checked" : ""}></label>
      <div class="pic">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" onerror="this.remove()">` : ""}</div>
      <div class="info">
        <h3>${esc(p.name)}${p.size ? " - " + esc(p.size) : ""}</h3>
        <p class="unit">${fmt(p.price || 0)}</p>
      </div>
      <div class="qty" role="group" aria-label="Số lượng ${esc(p.name)}">
        <button type="button" data-act="dec" aria-label="Giảm">−</button>
        <span>${p.qty}</span>
        <button type="button" data-act="inc" aria-label="Tăng">+</button>
      </div>
      <p class="line-total">${fmt((p.price || 0) * p.qty)}</p>
      <button class="remove" type="button" data-act="rm">Xóa</button>
    </article>`).join("");

  // Chọn tất cả
  const all = document.getElementById("select-all");
  all.checked = sel.length === cart.length;
  all.indeterminate = sel.length > 0 && sel.length < cart.length;
  document.getElementById("select-all-text").textContent =
    `Chọn tất cả (${sel.length}/${cart.length})`;

  // Tổng tiền: theo sản phẩm đã tick, nếu không tick gì thì theo cả giỏ
  document.getElementById("total-label").textContent = `Tạm tính (${qtyOf(pay)} sản phẩm):`;
  document.getElementById("total").textContent = fmt(pay.reduce((s, p) => s + (p.price || 0) * p.qty, 0));

  // Nút Thanh toán (số lượng sản phẩm sẽ thanh toán)
  document.getElementById("checkout").textContent = `Thanh toán (${qtyOf(pay)})`;
}

document.getElementById("items").addEventListener("click", e => {
  const btn = e.target.closest("[data-act]");
  if (!btn || btn.dataset.act === "sel") return;
  const key = btn.closest(".item").dataset.key;
  let cart = load();
  const it = cart.find(x => x.key === key);
  if (!it) return;
  if (btn.dataset.act === "inc") it.qty++;
  if (btn.dataset.act === "dec") it.qty = Math.max(1, it.qty - 1);
  if (btn.dataset.act === "rm") {
    cart = cart.filter(x => x.key !== key);
    setSel(getSel().filter(k => k !== key));
  }
  save(cart);
  render();
});

// Tick / bỏ tick từng sản phẩm
document.getElementById("items").addEventListener("change", e => {
  if (e.target.dataset.act !== "sel") return;
  const key = e.target.closest(".item").dataset.key;
  const on = new Set(getSel());
  e.target.checked ? on.add(key) : on.delete(key);
  setSel([...on]);
  render();
});

// Chọn / bỏ chọn tất cả
document.getElementById("select-all").addEventListener("change", e => {
  setSel(e.target.checked ? load().map(x => x.key) : []);
  render();
});

// Thanh toán: gửi sản phẩm đã tick, nếu không tick gì thì gửi cả giỏ
document.getElementById("checkout").addEventListener("click", () => {
  localStorage.setItem("checkout", JSON.stringify(checkoutItems()));
});

addEventListener("storage", render);   // giỏ đổi ở tab khác
render();