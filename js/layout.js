/* ==========================================================================
   Nguyệt Việt — Render Navibar PC (Header), Mobile Drawer & Footer PC
   100% đúng asset và nối dây prototype từ Figma CD2
   ========================================================================== */
(function (window, document) {
  'use strict';

  // Bật true để ẩn toàn bộ trang con & tính năng khác, chỉ hiển thị duy nhất Trang Chủ.
  // Đổi thành false bất cứ lúc nào để mở lại toàn bộ 20 trang đầy đủ.
  const DEMO_HOME_ONLY = true;

  const currentPage = (window.location.pathname || '').split('/').pop() || 'index.html';
  if (DEMO_HOME_ONLY && currentPage !== '' && currentPage !== 'index.html') {
    window.location.replace('index.html');
    return;
  }

  function getActiveNav() {
    const path = (window.location.pathname || '').split('/').pop() || 'index.html';
    if (path === '' || path === 'index.html') return 'home';
    if (path === 'about.html') return 'about';
    if (path === 'menu.html' || path === 'product.html' || path === 'boxes.html' || path === 'box-detail.html') return 'menu';
    if (path === 'policy.html') return 'policy';
    return '';
  }

  function renderHeader() {
    const mount = document.getElementById('nv-header-mount');
    if (!mount) return;
    const active = getActiveNav();
    const count = window.NVStore ? window.NVStore.getCartCount() : 0;
    const cartHref = count > 0 ? 'cart.html' : 'cart-empty.html';

    mount.innerHTML = `
      <header class="nv-header" data-node-id="749:36870">
        <nav class="nv-navibar" data-node-id="749:36949" aria-label="Điều hướng chính">
          <div class="nv-navibar-bg" aria-hidden="true">
            <img src="assets/images/2a8f81ec-f001-43b2-8b5b-47b5d4bafb55.png" alt="">
          </div>
          <a href="index.html" class="nv-logo" title="Nguyệt Việt - Trang Chủ">
            <img src="assets/images/52d5d841-437f-4e8f-8407-3af1070ee15b.png" alt="Logo Nguyệt Việt">
          </a>
          <div class="nv-nav-right">
            <div class="nv-nav-links">
              <a href="about.html" class="nv-nav-link ${active === 'about' ? 'is-active' : ''}">GIỚI THIỆU</a>
              <a href="index.html" class="nv-nav-link ${active === 'home' ? 'is-active' : ''}">TRANG CHỦ</a>
              <a href="menu.html" class="nv-nav-link ${active === 'menu' ? 'is-active' : ''}">SẢN PHẨM</a>
              <a href="policy.html" class="nv-nav-link ${active === 'policy' ? 'is-active' : ''}">CHÍNH SÁCH</a>
            </div>
            <div class="nv-nav-icons">
              <a href="${cartHref}" class="nv-icon-btn" id="nv-cart-link" title="Giỏ hàng" aria-label="Giỏ hàng">
                <img src="assets/icons/498444a0-8854-4ccc-ab0e-212501da3fff.svg" alt="Giỏ hàng">
                <span class="nv-cart-badge ${count === 0 ? 'is-empty' : ''}" id="nv-cart-badge">${count}</span>
              </a>
              <a href="account.html" class="nv-icon-btn" title="Tài khoản cá nhân" aria-label="Tài khoản">
                <img src="assets/icons/05bfa7fe-037c-4dd3-b286-0e7b505e4855.svg" alt="Tài khoản">
              </a>
            </div>
            <button type="button" class="nv-mobile-toggle" id="nv-mobile-toggle" aria-label="Mở menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </header>
      <div class="nv-mobile-drawer" id="nv-mobile-drawer">
        <a href="index.html" class="nv-nav-link ${active === 'home' ? 'is-active' : ''}">TRANG CHỦ</a>
        <a href="about.html" class="nv-nav-link ${active === 'about' ? 'is-active' : ''}">GIỚI THIỆU</a>
        <a href="menu.html" class="nv-nav-link ${active === 'menu' ? 'is-active' : ''}">SẢN PHẨM</a>
        <a href="boxes.html" class="nv-nav-link">CHỌN HỘP QUÀ</a>
        <a href="policy.html" class="nv-nav-link ${active === 'policy' ? 'is-active' : ''}">CHÍNH SÁCH</a>
        <a href="reviews.html" class="nv-nav-link">ĐÁNH GIÁ</a>
      </div>
    `;

    const toggle = document.getElementById('nv-mobile-toggle');
    const drawer = document.getElementById('nv-mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        drawer.classList.toggle('is-open');
      });
    }
  }

  function updateCartBadge() {
    const badge = document.getElementById('nv-cart-badge');
    const link = document.getElementById('nv-cart-link');
    if (!window.NVStore) return;
    const count = window.NVStore.getCartCount();
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle('is-empty', count === 0);
    }
    if (link) {
      link.setAttribute('href', count > 0 ? 'cart.html' : 'cart-empty.html');
    }
  }

  function renderFooter() {
    const mount = document.getElementById('nv-footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="nv-footer" data-node-id="1287:58821">
        <div class="nv-footer-bg" aria-hidden="true">
          <img src="assets/images/a9124aa2-5feb-4654-85d7-00190f5da65d.png" alt="">
        </div>
        <div class="nv-footer-col">
          <a href="index.html">
            <img class="nv-footer-logo" src="assets/images/52d5d841-437f-4e8f-8407-3af1070ee15b.png" alt="Logo Nguyệt Việt">
          </a>
          <p class="nv-footer-title">© 2026 Nguyệt Việt. Những hộp bánh trung mang hương vị Việt Nam.</p>
        </div>
        <div class="nv-footer-col">
          <p class="nv-footer-title">NGUYỆT VIỆT HỖ TRỢ</p>
          <a href="about.html#lien-he" class="nv-footer-item">
            <img src="assets/icons/f837eac9-5cf5-4e23-ba55-040d1f9ac3c0.svg" alt="" width="22" height="19">
            <span>Gửi yêu cầu tư vấn</span>
          </a>
          <a href="menu.html" class="nv-footer-item">
            <img src="assets/icons/18f9c064-d6fc-4506-82c9-494c48a2a174.svg" alt="" width="21" height="19">
            <span>Hỗ trợ chọn bánh</span>
          </a>
          <a href="about.html#doanh-nghiep" class="nv-footer-item">
            <img src="assets/icons/f9ff85ff-2c33-45b6-85d1-eb53412ff905.svg" alt="" width="18" height="21">
            <span>Quà tặng doanh nghiệp</span>
          </a>
        </div>
        <div class="nv-footer-col">
          <p class="nv-footer-title">KHÁM PHÁ NGUYỆT VIỆT</p>
          <a href="about.html" class="nv-footer-item">Câu chuyện &amp; Bản đồ Trăng Việt</a>
          <a href="boxes.html" class="nv-footer-item">Bánh Trung thu &amp; hộp quà</a>
          <a href="login.html" class="nv-footer-item">Đăng nhập / Đăng ký</a>
          <a href="policy.html" class="nv-footer-item">Điều khoản &amp; Bảo mật</a>
        </div>
        <div class="nv-footer-col">
          <p class="nv-footer-title">KẾT NỐI CÙNG NGUYỆT VIỆT</p>
          <div class="nv-footer-socials">
            <a href="#facebook" class="nv-social-btn" aria-label="Facebook">
              <img src="assets/icons/4615cf9e-e6bb-4cd0-a440-7afb56513f3e.svg" alt="Facebook" width="24" height="24">
            </a>
            <a href="#instagram" class="nv-social-btn" aria-label="Instagram">
              <img src="assets/icons/ba0943e9-7a11-4e2f-9983-3af31adf1eb7.svg" alt="Instagram" width="24" height="24">
            </a>
            <a href="#youtube" class="nv-social-btn nv-social-yt" aria-label="YouTube">
              <img src="assets/icons/82365d6a-b608-4108-9ab0-5ce42e70a527.svg" alt="YouTube" width="14" height="10">
            </a>
            <a href="#tiktok" class="nv-social-btn nv-social-tt" aria-label="TikTok">
              <img src="assets/icons/6e9a42cf-ecb5-4105-b815-ce855d104e78.svg" alt="TikTok" width="13" height="15">
            </a>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    window.addEventListener('nv:cart-updated', updateCartBadge);

    if (DEMO_HOME_ONLY) {
      // Ẩn badge giỏ hàng trên chế độ chỉ xem Trang Chủ
      const badge = document.getElementById('nv-cart-badge');
      if (badge) badge.style.display = 'none';

      // Chặn toàn bộ liên kết dẫn sang trang con, giữ nguyên tại Trang Chủ
      document.body.addEventListener('click', function (e) {
        const link = e.target.closest('a[href]');
        if (!link) return;
        const href = (link.getAttribute('href') || '').trim();
        if (!href || href.startsWith('#') || href === 'index.html' || href === './' || href === '/') return;
        e.preventDefault();
        e.stopPropagation();
        if (window.NVStore && window.NVStore.showToast) {
          window.NVStore.showToast('Tính năng đang tạm ẩn — Hiện chỉ mở xem trước Trang Chủ');
        }
      }, true);
    }
  });

  window.NV_DEMO_HOME_ONLY = DEMO_HOME_ONLY;
})(window, document);
