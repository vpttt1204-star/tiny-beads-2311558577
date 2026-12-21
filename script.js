/**
 * Logic điều hướng 5 trang, hiển thị 6 sản phẩm Shopee, Blog, E-Marketing (UTM)
 * và khung tích hợp Google Analytics 4 (GA4) cho Tiny Beads – Tiệm Xỏ Hạt.
 */

// ==========================================================
// CẤU HÌNH GOOGLE ANALYTICS 4 (GA4)
// Để trống cho đến khi bạn cung cấp mã Measurement ID thật (dạng G-XXXXXXXXXX).
// Tuyệt đối không dùng mã giả.
// ==========================================================
const GA4_MEASUREMENT_ID = "";

const UTM_STORAGE_KEY = "tiny_beads_utm_v1";

(() => {
  let activeStyle = "all";
  let searchQuery = "";
  let lastTrackedPath = "";
  let toastTimer = null;

  const pageViews = document.querySelectorAll(".page-view");
  const navLinks = document.querySelectorAll(".nav-link");
  const menuToggleBtn = document.getElementById("menu-toggle-btn");
  const mainNav = document.getElementById("main-nav");
  const toastEl = document.getElementById("toast");

  const homeFeaturedGrid = document.getElementById("home-featured-grid");
  const homeCollectionGrid = document.getElementById("home-collection-grid");
  const catalogGrid = document.getElementById("catalog-products-grid");
  const catalogCountEl = document.getElementById("catalog-result-count");
  const catalogEmptyEl = document.getElementById("catalog-empty");
  const searchInput = document.getElementById("product-search");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const resetFilterBtn = document.getElementById("reset-filter-btn");

  const detailBreadcrumbCode = document.getElementById("detail-breadcrumb-code");
  const detailContainer = document.getElementById("product-detail-container");
  const relatedProductsGrid = document.getElementById("related-products-grid");

  const blogListGrid = document.getElementById("blog-list-grid");
  const blogBreadcrumbTitle = document.getElementById("blog-breadcrumb-title");
  const blogDetailContainer = document.getElementById("blog-detail-container");
  const blogRelatedProducts = document.getElementById("blog-related-products");

  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmailInput = document.getElementById("newsletter-email");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  const contactForm = document.getElementById("contact-form");
  const contactNameInput = document.getElementById("contact-name");
  const contactEmailInput = document.getElementById("contact-email");
  const contactMessageInput = document.getElementById("contact-message");
  const errorContactName = document.getElementById("error-contact-name");
  const errorContactEmail = document.getElementById("error-contact-email");
  const errorContactMessage = document.getElementById("error-contact-message");
  const contactSuccess = document.getElementById("contact-success");

  // ==========================================================
  // TIỆN ÍCH CHUNG
  // ==========================================================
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

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // ==========================================================
  // HỖ TRỢ UTM (E-MARKETING)
  // ==========================================================
  function captureUtmParams() {
    const params = new URLSearchParams(window.location.search);
    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    const found = {};
    keys.forEach((k) => {
      const val = params.get(k);
      if (val) found[k] = val.trim();
    });
    if (Object.keys(found).length > 0) {
      try {
        sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
      } catch {
        // Bỏ qua nếu trình duyệt hạn chế sessionStorage
      }
    }
  }

  function getSavedUtmParams() {
    try {
      const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function buildShareUrl(productCode) {
    const base = `${window.location.origin}${window.location.pathname}`;
    const utm = new URLSearchParams({
      utm_source: "website",
      utm_medium: "share",
      utm_campaign: `product_${productCode.toLowerCase()}`
    });
    return `${base}?${utm.toString()}#product/${productCode}`;
  }

  // ==========================================================
  // GOOGLE ANALYTICS 4 (GA4) – KHÔNG GỬI DỮ LIỆU CÁ NHÂN
  // ==========================================================
  function initGA4() {
    if (!GA4_MEASUREMENT_ID || !/^G-[A-Z0-9]+$/i.test(GA4_MEASUREMENT_ID)) {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      GA4_MEASUREMENT_ID
    )}`;
    document.head.appendChild(script);

    window.gtag("js", new Date());
    // Tắt send_page_view tự động để tránh ghi nhận trùng page_view khi đổi trang
    window.gtag("config", GA4_MEASUREMENT_ID, {
      send_page_view: false,
      anonymize_ip: true
    });
  }

  function trackEvent(eventName, params = {}) {
    if (typeof window.gtag !== "function" || !GA4_MEASUREMENT_ID) {
      return;
    }
    const utm = getSavedUtmParams();
    window.gtag("event", eventName, {
      ...utm,
      ...params
    });
  }

  function trackPageView(pagePath, pageTitle) {
    if (pagePath === lastTrackedPath) return;
    lastTrackedPath = pagePath;
    trackEvent("page_view", {
      page_path: pagePath,
      page_title: pageTitle
    });
  }

  // ==========================================================
  // RENDER SẢN PHẨM (CHỈ ĐÚNG 6 MẪU CHARM TB01 – TB06)
  // ==========================================================
  function createProductCardHtml(product, sourceLocation) {
    return `
      <article class="product-card">
        <a
          href="#product/${escapeHtml(product.code)}"
          class="product-media js-select-product"
          data-code="${escapeHtml(product.code)}"
          data-source="${escapeHtml(sourceLocation)}"
        >
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.name)}"
            width="675"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <span class="product-code-pill">${escapeHtml(product.code)}</span>
          ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
        </a>
        <span class="product-style">${escapeHtml(product.styleLabel)}</span>
        <h3 class="product-title">${escapeHtml(product.name)}</h3>
        <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
        <div class="product-price">${formatVnd(product.price)}</div>
        <div class="product-actions">
          <a
            href="#product/${escapeHtml(product.code)}"
            class="btn btn-outline js-select-product"
            data-code="${escapeHtml(product.code)}"
            data-source="${escapeHtml(sourceLocation)}"
          >
            XEM CHI TIẾT
          </a>
          <a
            href="${escapeHtml(product.shopeeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-shopee js-shopee-buy"
            data-code="${escapeHtml(product.code)}"
            data-source="${escapeHtml(sourceLocation)}"
          >
            MUA NGAY TRÊN SHOPEE
          </a>
        </div>
      </article>
    `;
  }

  function renderHomeProducts() {
    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
    homeFeaturedGrid.innerHTML = featured
      .map((p) => createProductCardHtml(p, "home_featured"))
      .join("");

    homeCollectionGrid.innerHTML = PRODUCTS.map((p) =>
      createProductCardHtml(p, "home_collection")
    ).join("");
  }

  function renderCatalogProducts() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((product) => {
      const matchStyle = activeStyle === "all" || product.style === activeStyle;
      const haystack =
        `${product.code} ${product.name} ${product.shortDesc} ${product.styleLabel}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchStyle && matchQuery;
    });

    catalogCountEl.textContent = `Đang hiển thị ${filtered.length} / ${PRODUCTS.length} sản phẩm`;

    if (filtered.length === 0) {
      catalogGrid.innerHTML = "";
      catalogEmptyEl.hidden = false;
      return;
    }

    catalogEmptyEl.hidden = true;
    catalogGrid.innerHTML = filtered
      .map((p) => createProductCardHtml(p, "products_page"))
      .join("");
  }

  function renderProductDetail(code) {
    const product =
      PRODUCTS.find((p) => p.code.toLowerCase() === String(code || "").toLowerCase()) ||
      PRODUCTS[0];

    detailBreadcrumbCode.textContent = product.code;

    detailContainer.innerHTML = `
      <div class="detail-photo">
        <img
          src="${escapeHtml(product.image)}"
          alt="${escapeHtml(product.name)}"
          width="675"
          height="900"
          decoding="async"
        />
      </div>
      <div class="detail-info">
        <div class="detail-meta-row">
          <span class="detail-code">Mã sản phẩm: ${escapeHtml(product.code)}</span>
          <span class="product-style">${escapeHtml(product.styleLabel)}</span>
        </div>
        <h1 class="detail-title">${escapeHtml(product.name)}</h1>
        <p class="detail-price">${formatVnd(product.price)}</p>
        <p class="detail-desc">${escapeHtml(product.description)}</p>

        <div class="detail-note-box">
          <strong>Thông tin mua hàng:</strong>
          <ul>
            <li>Phân loại: Charm điện thoại handmade Tiny Beads.</li>
            <li>Kênh bán chính thức: Chỉ bán trực tiếp trên Shopee.</li>
            <li>Nhấn nút bên dưới để mở đúng trang sản phẩm trên Shopee.</li>
          </ul>
        </div>

        <div class="detail-cta-group">
          <a
            href="${escapeHtml(product.shopeeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-shopee js-shopee-buy"
            data-code="${escapeHtml(product.code)}"
            data-source="product_detail"
          >
            🛍️ MUA NGAY TRÊN SHOPEE
          </a>
          <button
            type="button"
            class="btn btn-soft js-share-product"
            data-code="${escapeHtml(product.code)}"
          >
            🔗 Chia sẻ sản phẩm
          </button>
        </div>

        <a href="#products" class="text-link">← Quay lại danh sách 6 sản phẩm</a>
      </div>
    `;

    const related = PRODUCTS.filter((p) => p.code !== product.code).slice(0, 3);
    relatedProductsGrid.innerHTML = related
      .map((p) => createProductCardHtml(p, "product_related"))
      .join("");

    trackEvent("view_item", {
      currency: "VND",
      value: product.price,
      items: [
        {
          item_id: product.code,
          item_name: product.name,
          item_category: "Charm điện thoại",
          price: product.price
        }
      ]
    });

    return product;
  }

  // ==========================================================
  // RENDER BLOG (5 BÀI VIẾT + CHI TIẾT)
  // ==========================================================
  function renderBlogList() {
    blogListGrid.innerHTML = BLOG_POSTS.map(
      (post) => `
      <article class="blog-card">
        <a href="#blog/${escapeHtml(post.slug)}" class="blog-card-media">
          <img
            src="${escapeHtml(post.image)}"
            alt="${escapeHtml(post.title)}"
            loading="lazy"
            decoding="async"
          />
        </a>
        <div class="blog-card-body">
          <div class="blog-meta">
            <span>${escapeHtml(post.category)}</span>
            <span>•</span>
            <span>${escapeHtml(post.readTime)}</span>
          </div>
          <h2>${escapeHtml(post.title)}</h2>
          <p>${escapeHtml(post.excerpt)}</p>
          <a href="#blog/${escapeHtml(post.slug)}" class="btn btn-outline">Đọc bài viết</a>
        </div>
      </article>
    `
    ).join("");
  }

  function renderBlogDetail(slug) {
    const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
    blogBreadcrumbTitle.textContent = post.title;

    blogDetailContainer.innerHTML = `
      <div class="blog-meta">
        <span>${escapeHtml(post.category)}</span>
        <span>•</span>
        <span>${escapeHtml(post.readTime)}</span>
      </div>
      <h1>${escapeHtml(post.title)}</h1>
      <img
        src="${escapeHtml(post.image)}"
        alt="${escapeHtml(post.title)}"
        class="blog-article-cover"
        decoding="async"
      />
      ${post.content.map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
      <div class="blog-article-footer">
        <a href="#blog" class="btn btn-outline">← Quay lại danh sách bài viết</a>
        <a href="#products" class="btn btn-primary">Xem 6 mẫu charm điện thoại</a>
      </div>
    `;

    const related = PRODUCTS.filter((p) => post.relatedCodes.includes(p.code));
    if (related.length > 0) {
      blogRelatedProducts.innerHTML = `
        <h2>Mẫu charm gợi ý trong bài viết</h2>
        <div class="products-grid">
          ${related.map((p) => createProductCardHtml(p, "blog_related")).join("")}
        </div>
      `;
    } else {
      blogRelatedProducts.innerHTML = "";
    }

    return post;
  }

  // ==========================================================
  // ĐIỀU HƯỚNG 5 TRANG (KHÔNG LỖI 404)
  // ==========================================================
  function showView(viewId, activeNavKey, pageTitle, pagePath) {
    pageViews.forEach((section) => {
      section.hidden = section.dataset.view !== viewId;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.page === activeNavKey);
    });

    document.title = pageTitle;
    window.scrollTo({ top: 0, behavior: "instant" });
    mainNav.classList.remove("open");
    menuToggleBtn.setAttribute("aria-expanded", "false");

    trackPageView(pagePath, pageTitle);
  }

  function handleRoute() {
    const rawHash = (window.location.hash || "#home").replace(/^#\/?/, "").trim();
    const parts = rawHash.split("/").filter(Boolean);
    const route = (parts[0] || "home").toLowerCase();

    if (route === "about") {
      showView("about", "about", "Giới thiệu | Tiny Beads – Tiệm Xỏ Hạt", "/about");
      return;
    }

    if (route === "products") {
      renderCatalogProducts();
      showView("products", "products", "Sản phẩm Charm Điện Thoại | Tiny Beads", "/products");
      return;
    }

    if (route === "product" && parts[1]) {
      const product = renderProductDetail(parts[1]);
      showView(
        "product-detail",
        "products",
        `${product.code} – ${product.name} | Tiny Beads`,
        `/product/${product.code}`
      );
      return;
    }

    if (route === "blog" && parts[1]) {
      const post = renderBlogDetail(parts[1]);
      showView("blog-detail", "blog", `${post.title} | Blog Tiny Beads`, `/blog/${post.slug}`);
      return;
    }

    if (route === "blog") {
      showView("blog", "blog", "Blog – Tin tức | Tiny Beads – Tiệm Xỏ Hạt", "/blog");
      return;
    }

    if (route === "contact") {
      showView("contact", "contact", "Liên hệ | Tiny Beads – Tiệm Xỏ Hạt", "/contact");
      return;
    }

    // Mặc định hiển thị Trang chủ (không bao giờ 404)
    showView(
      "home",
      "home",
      "Tiny Beads – Tiệm Xỏ Hạt | Charm Điện Thoại Handmade Pastel",
      "/"
    );
  }

  // ==========================================================
  // SỰ KIỆN TƯƠNG TÁC & ĐO LƯỜNG GA4
  // ==========================================================
  document.addEventListener("click", async (event) => {
    const selectLink = event.target.closest(".js-select-product");
    if (selectLink) {
      const code = selectLink.dataset.code;
      const product = PRODUCTS.find((p) => p.code === code);
      if (product) {
        trackEvent("select_item", {
          item_list_name: selectLink.dataset.source || "catalog",
          items: [
            {
              item_id: product.code,
              item_name: product.name,
              price: product.price
            }
          ]
        });
      }
      return;
    }

    const shopeeBtn = event.target.closest(".js-shopee-buy");
    if (shopeeBtn) {
      const code = shopeeBtn.dataset.code;
      const product = PRODUCTS.find((p) => p.code === code);
      if (product) {
        trackEvent("click_shopee", {
          item_id: product.code,
          item_name: product.name,
          price: product.price,
          currency: "VND",
          source_location: shopeeBtn.dataset.source || "website",
          outbound_url: product.shopeeUrl
        });
      }
      return;
    }

    const shareBtn = event.target.closest(".js-share-product");
    if (shareBtn) {
      const code = shareBtn.dataset.code;
      const product = PRODUCTS.find((p) => p.code === code);
      if (!product) return;

      const shareUrl = buildShareUrl(product.code);
      if (navigator.share) {
        try {
          await navigator.share({
            title: `${product.name} – Tiny Beads`,
            text: `Xem mẫu charm điện thoại ${product.code} đồng giá 15.000đ tại Tiny Beads:`,
            url: shareUrl
          });
          return;
        } catch {
          // Người dùng đóng hộp thoại chia sẻ
        }
      }

      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast(`Đã sao chép link chia sẻ kèm UTM cho ${product.code}!`);
      } catch {
        showToast(`Link chia sẻ: ${shareUrl}`);
      }
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value || "";
      renderCatalogProducts();
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStyle = btn.dataset.style || "all";
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderCatalogProducts();
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener("click", () => {
      activeStyle = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach((b) => {
        const isAll = b.dataset.style === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-selected", String(isAll));
      });
      renderCatalogProducts();
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = newsletterEmailInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newsletterFeedback.textContent = "Vui lòng nhập địa chỉ email hợp lệ.";
        newsletterFeedback.className = "field-feedback is-error";
        return;
      }
      newsletterFeedback.textContent =
        "Cảm ơn bạn đã đăng ký nhận thông tin mẫu charm mới từ Tiny Beads!";
      newsletterFeedback.className = "field-feedback is-ok";
      newsletterForm.reset();
      showToast("Đăng ký nhận tin thành công!");
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      errorContactName.textContent = "";
      errorContactEmail.textContent = "";
      errorContactMessage.textContent = "";
      contactSuccess.hidden = true;

      const name = contactNameInput.value.trim();
      const email = contactEmailInput.value.trim();
      const msg = contactMessageInput.value.trim();
      let valid = true;

      if (name.length < 2) {
        errorContactName.textContent = "Vui lòng nhập họ tên đầy đủ.";
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorContactEmail.textContent = "Vui lòng nhập địa chỉ email hợp lệ.";
        valid = false;
      }
      if (msg.length < 6) {
        errorContactMessage.textContent = "Vui lòng nhập nội dung cần hỗ trợ.";
        valid = false;
      }

      if (!valid) return;

      contactSuccess.textContent =
        "Cảm ơn bạn đã liên hệ Tiny Beads! Tiệm đã ghi nhận nội dung và sẽ phản hồi sớm nhất.";
      contactSuccess.hidden = false;
      contactForm.reset();
      showToast("Đã gửi thông tin liên hệ thành công!");
    });
  }

  menuToggleBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  window.addEventListener("hashchange", handleRoute);

  // ==========================================================
  // KHỞI TẠO WEBSITE
  // ==========================================================
  captureUtmParams();
  initGA4();
  renderHomeProducts();
  renderCatalogProducts();
  renderBlogList();
  handleRoute();
})();
