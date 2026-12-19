/**
 * Logic tương tác cho Tiny Beads – Tiệm Xỏ Hạt
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5cTitEQBBCPQoL5hloTP3CRngxW-61Is",
  authDomain: "tiny-beads-2311558577.firebaseapp.com",
  projectId: "tiny-beads-2311558577",
  storageBucket: "tiny-beads-2311558577.firebasestorage.app",
  messagingSenderId: "245573282761",
  appId: "1:245573282761:web:35847854062e4fe9025618"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

(() => {
  const CART_STORAGE_KEY = "tiny_beads_cart_v1";
  const SHIPPING_FEE = 25000;
  const FREESHIP_THRESHOLD = 200000;

  let currentCategory = "all";
  let cart = loadCart();
  let toastTimer = null;
  let isSubmitting = false;

  const productsGrid = document.getElementById("products-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cartCountBadge = document.getElementById("cart-count");
  const drawerItemSummary = document.getElementById("drawer-item-summary");
  const cartDrawer = document.getElementById("cart-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const openCartBtn = document.getElementById("open-cart-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const browseProductsBtn = document.getElementById("browse-products-btn");
  const cartEmptyEl = document.getElementById("cart-empty");
  const cartListEl = document.getElementById("cart-list");
  const cartCheckoutWrap = document.getElementById("cart-checkout-wrap");
  const freeshipTextEl = document.getElementById("freeship-text");
  const freeshipFillEl = document.getElementById("freeship-fill");
  const summarySubtotalEl = document.getElementById("summary-subtotal");
  const summaryShippingEl = document.getElementById("summary-shipping");
  const summaryTotalEl = document.getElementById("summary-total");

  const checkoutForm = document.getElementById("checkout-form");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const addressInput = document.getElementById("customer-address");
  const noteInput = document.getElementById("customer-note");
  const consentInput = document.getElementById("customer-consent");

  const errorNameEl = document.getElementById("error-name");
  const errorPhoneEl = document.getElementById("error-phone");
  const errorAddressEl = document.getElementById("error-address");
  const errorConsentEl = document.getElementById("error-consent");
  const errorSubmitEl = document.getElementById("error-submit");
  const submitOrderBtn = document.getElementById("submit-order-btn");

  const orderModal = document.getElementById("order-modal");
  const modalCustomerNameEl = document.getElementById("modal-customer-name");
  const modalOrderCodeEl = document.getElementById("modal-order-code");
  const modalOrderReceiptEl = document.getElementById("modal-order-receipt");
  const closeOrderModalBtn = document.getElementById("close-order-modal-btn");

  const menuToggleBtn = document.getElementById("menu-toggle-btn");
  const mainNav = document.getElementById("main-nav");
  const toastEl = document.getElementById("toast");

  function formatVnd(amount) {
    const num = Math.max(0, Math.round(Number(amount) || 0));
    return `${String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyStoreLogo() {
    if (typeof STORE_LOGO_DATA_URI !== "string" || !STORE_LOGO_DATA_URI) return;
    document.querySelectorAll(".js-store-logo").forEach((img) => {
      img.src = STORE_LOGO_DATA_URI;
    });
    const favicon = document.querySelector(".js-store-favicon");
    if (favicon) {
      favicon.href = STORE_LOGO_DATA_URI;
    }
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const validIds = new Set(PRODUCTS.map((p) => p.id));
      return parsed
        .filter((item) => item && validIds.has(item.id) && Number(item.qty) > 0)
        .map((item) => ({ id: item.id, qty: Math.floor(Number(item.qty)) }));
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  }

  function findProduct(id) {
    return PRODUCTS.find((item) => item.id === id) || null;
  }

  function calculateTotals() {
    let totalItems = 0;
    let subtotal = 0;

    for (const entry of cart) {
      const product = findProduct(entry.id);
      if (!product) continue;
      totalItems += entry.qty;
      subtotal += product.price * entry.qty;
    }

    const shipping =
      subtotal === 0 || subtotal >= FREESHIP_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = subtotal + shipping;

    return { totalItems, subtotal, shipping, total };
  }

  function renderProducts() {
    const list =
      currentCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === currentCategory);

    productsGrid.innerHTML = list
      .map(
        (product) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" width="240" height="240" loading="lazy" decoding="async" />
          ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        </div>
        <span class="product-category">${escapeHtml(product.categoryLabel)}</span>
        <h3 class="product-title">${escapeHtml(product.name)}</h3>
        <p class="product-desc">${escapeHtml(product.description)}</p>
        <div class="product-footer">
          <span class="product-price">${formatVnd(product.price)}</span>
          <button
            type="button"
            class="add-cart-btn"
            data-add-id="${escapeHtml(product.id)}"
          >
            + Thêm vào giỏ
          </button>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderCart() {
    const { totalItems, subtotal, shipping, total } = calculateTotals();

    cartCountBadge.textContent = String(totalItems);
    drawerItemSummary.textContent = `${totalItems} sản phẩm`;

    const progress = Math.min(100, Math.round((subtotal / FREESHIP_THRESHOLD) * 100));
    freeshipFillEl.style.width = `${progress}%`;

    if (subtotal === 0) {
      freeshipTextEl.innerHTML = `Miễn phí giao hàng cho đơn từ <strong>${formatVnd(
        FREESHIP_THRESHOLD
      )}</strong>!`;
    } else if (subtotal < FREESHIP_THRESHOLD) {
      const remaining = FREESHIP_THRESHOLD - subtotal;
      freeshipTextEl.innerHTML = `Mua thêm <strong>${formatVnd(
        remaining
      )}</strong> để được miễn phí giao hàng!`;
    } else {
      freeshipTextEl.innerHTML = `🎉 Tuyệt vời! Đơn hàng của bạn được <strong>miễn phí giao hàng</strong>.`;
    }

    if (cart.length === 0) {
      cartEmptyEl.hidden = false;
      cartListEl.innerHTML = "";
      cartCheckoutWrap.hidden = true;
      return;
    }

    cartEmptyEl.hidden = true;
    cartCheckoutWrap.hidden = false;

    cartListEl.innerHTML = cart
      .map((entry) => {
        const product = findProduct(entry.id);
        if (!product) return "";
        return `
        <li class="cart-item">
          <img
            src="${product.image}"
            alt="${escapeHtml(product.name)}"
            class="cart-item-img"
          />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h4 class="cart-item-name">${escapeHtml(product.name)}</h4>
              <button
                type="button"
                class="cart-remove-btn"
                data-remove-id="${escapeHtml(product.id)}"
                aria-label="Xóa ${escapeHtml(product.name)}"
              >
                Xóa
              </button>
            </div>
            <div class="cart-item-bottom">
              <span class="cart-item-price">${formatVnd(product.price * entry.qty)}</span>
              <div class="qty-control">
                <button
                  type="button"
                  class="qty-btn"
                  data-qty-action="decrease"
                  data-id="${escapeHtml(product.id)}"
                  aria-label="Giảm số lượng ${escapeHtml(product.name)}"
                >
                  −
                </button>
                <span class="qty-value">${entry.qty}</span>
                <button
                  type="button"
                  class="qty-btn"
                  data-qty-action="increase"
                  data-id="${escapeHtml(product.id)}"
                  aria-label="Tăng số lượng ${escapeHtml(product.name)}"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </li>
      `;
      })
      .join("");

    summarySubtotalEl.textContent = formatVnd(subtotal);
    summaryShippingEl.textContent =
      shipping === 0 ? "Miễn phí (0đ)" : formatVnd(shipping);
    summaryTotalEl.textContent = formatVnd(total);
  }

  function addToCart(productId) {
    const product = findProduct(productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    saveCart();
    renderCart();
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
  }

  function updateQuantity(productId, delta) {
    const index = cart.findIndex((item) => item.id === productId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }

    saveCart();
    renderCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    saveCart();
    renderCart();
  }

  function openCart() {
    drawerBackdrop.hidden = false;
    cartDrawer.inert = false;
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartDrawer.inert = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  function clearFormErrors() {
    errorNameEl.textContent = "";
    errorPhoneEl.textContent = "";
    errorAddressEl.textContent = "";
    errorConsentEl.textContent = "";
    if (errorSubmitEl) errorSubmitEl.textContent = "";
  }

  function validateOrderForm() {
    clearFormErrors();
    let isValid = true;

    const name = nameInput.value.trim();
    const rawPhone = phoneInput.value.trim().replace(/[\s.-]/g, "");
    const address = addressInput.value.trim();

    if (name.length < 2) {
      errorNameEl.textContent = "Vui lòng nhập họ tên đầy đủ.";
      isValid = false;
    }

    if (!/^(0|\+84)\d{9,10}$/.test(rawPhone)) {
      errorPhoneEl.textContent = "Vui lòng nhập số điện thoại hợp lệ (10–11 số).";
      isValid = false;
    }

    if (address.length < 8) {
      errorAddressEl.textContent = "Vui lòng nhập địa chỉ giao hàng chi tiết.";
      isValid = false;
    }

    if (!consentInput.checked) {
      errorConsentEl.textContent =
        "Bạn cần tích xác nhận đồng ý sử dụng thông tin để giao hàng.";
      isValid = false;
    }

    return {
      isValid,
      data: {
        name,
        phone: rawPhone,
        address,
        note: noteInput.value.trim()
      }
    };
  }

  function generateOrderCode() {
    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `TB-${yy}${mm}-${rand}`;
  }

  function openOrderModal(order) {
    modalCustomerNameEl.textContent = order.name;
    modalOrderCodeEl.textContent = order.code;

    const itemsSummary = order.items
      .map((item) => `${escapeHtml(item.name)} × ${item.qty}`)
      .join(", ");

    modalOrderReceiptEl.innerHTML = `
      <p><strong>Sản phẩm:</strong> ${itemsSummary}</p>
      <p><strong>Số điện thoại:</strong> ${escapeHtml(order.phone)}</p>
      <p><strong>Địa chỉ:</strong> ${escapeHtml(order.address)}</p>
      ${order.note ? `<p><strong>Ghi chú:</strong> ${escapeHtml(order.note)}</p>` : ""}
      <p><strong>Phí giao hàng:</strong> ${
        order.shipping === 0 ? "Miễn phí (0đ)" : formatVnd(order.shipping)
      }</p>
      <p><strong>Tổng thanh toán (COD):</strong> ${formatVnd(order.total)}</p>
    `;

    orderModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeOrderModal() {
    orderModal.hidden = true;
    document.body.style.overflow = "";
  }

  // === SỰ KIỆN ===
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.category || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProducts();
    });
  });

  productsGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-id]");
    if (!addBtn) return;
    addToCart(addBtn.dataset.addId);
  });

  cartListEl.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeId);
      return;
    }

    const qtyBtn = event.target.closest("[data-qty-action]");
    if (qtyBtn) {
      const delta = qtyBtn.dataset.qtyAction === "increase" ? 1 : -1;
      updateQuantity(qtyBtn.dataset.id, delta);
    }
  });

  openCartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  drawerBackdrop.addEventListener("click", closeCart);

  browseProductsBtn.addEventListener("click", () => {
    closeCart();
    document.getElementById("san-pham").scrollIntoView({ behavior: "smooth" });
  });

  function formatFirestoreError(err) {
    const code = err && err.code ? String(err.code) : "";
    if (code === "permission-denied") {
      return "Chưa được phép gửi đơn hàng lên hệ thống. Vui lòng thử lại sau.";
    }
    if (code === "unavailable" || code === "deadline-exceeded") {
      return "Kết nối đến máy chủ đặt hàng bị gián đoạn. Vui lòng kiểm tra mạng và thử lại.";
    }
    return "Không thể gửi đơn hàng lúc này. Vui lòng thử lại sau ít phút.";
  }

  checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (cart.length === 0 || isSubmitting) return;

    const { isValid, data } = validateOrderForm();
    if (!isValid) return;

    const { subtotal, shipping, total } = calculateTotals();
    const orderItems = cart
      .map((entry) => {
        const product = findProduct(entry.id);
        return product ? { name: product.name, qty: entry.qty, price: product.price } : null;
      })
      .filter(Boolean);

    const order = {
      code: generateOrderCode(),
      ...data,
      items: orderItems,
      subtotal,
      shipping,
      total
    };

    isSubmitting = true;
    submitOrderBtn.disabled = true;
    submitOrderBtn.textContent = "Đang gửi đơn hàng...";
    if (errorSubmitEl) errorSubmitEl.textContent = "";

    try {
      await addDoc(collection(db, "donhang"), {
        orderCode: order.code,
        customerName: order.name,
        phone: order.phone,
        address: order.address,
        note: order.note,
        items: order.items,
        subtotal: order.subtotal,
        shippingFee: order.shipping,
        totalAmount: order.total,
        paymentMethod: "COD",
        consent: true,
        status: "new",
        createdAt: serverTimestamp()
      });

      cart = [];
      saveCart();
      renderCart();
      checkoutForm.reset();
      clearFormErrors();
      closeCart();
      openOrderModal(order);
    } catch (err) {
      console.error("Lỗi ghi đơn hàng lên Firestore:", err);
      const msg = formatFirestoreError(err);
      if (errorSubmitEl) errorSubmitEl.textContent = msg;
      showToast(msg);
    } finally {
      isSubmitting = false;
      submitOrderBtn.disabled = false;
      submitOrderBtn.textContent = "Đặt hàng ngay (COD)";
    }
  });

  closeOrderModalBtn.addEventListener("click", closeOrderModal);
  orderModal.addEventListener("click", (event) => {
    if (event.target === orderModal) closeOrderModal();
  });

  menuToggleBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!orderModal.hidden) closeOrderModal();
      else if (cartDrawer.classList.contains("open")) closeCart();
    }
  });

  // === KHỞI TẠO ===
  applyStoreLogo();
  renderProducts();
  renderCart();
})();
