/* ==========================================================================
   Nguyệt Việt — Tương tác Trang Chủ (Banner PC 4 slide + Carousel 5 bánh)
   Bám sát chính xác thời gian & easing của Figma Prototype
   ========================================================================== */
(function (document) {
  'use strict';

  /* --- 1. Banner PC: Auto-slide (500ms ease-in-out) + Drag (400ms ease-in-out) --- */
  function initHeroBanner() {
    const banner = document.getElementById('hero-banner');
    const track = document.getElementById('hero-track');
    const dots = Array.from(document.querySelectorAll('.hero-dot'));
    if (!banner || !track) return;

    const total = track.children.length;
    let index = 0;
    let autoTimer = null;
    let isDragging = false;
    let startX = 0;
    let deltaX = 0;

    function goTo(nextIndex, durationMs) {
      index = (nextIndex + total) % total;
      track.classList.remove('is-dragging');
      track.style.transitionDuration = (durationMs || 500) + 'ms';
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
    }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(() => goTo(index + 1, 500), 4500);
    }

    function stopAuto() {
      if (autoTimer) clearInterval(autoTimer);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(i, 500);
        startAuto();
      });
    });

    // Hỗ trợ ON_DRAG đúng như nối dây Figma Banner PC
    banner.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button')) return;
      isDragging = true;
      startX = e.clientX;
      deltaX = 0;
      stopAuto();
      track.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      deltaX = e.clientX - startX;
      const pct = (deltaX / banner.offsetWidth) * 100;
      track.style.transform = `translateX(calc(-${index * 100}% + ${pct}%))`;
    });

    window.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      if (deltaX < -60) {
        goTo(index + 1, 400);
      } else if (deltaX > 60) {
        goTo(index - 1, 400);
      } else {
        goTo(index, 400);
      }
      startAuto();
    });

    startAuto();
  }

  /* --- 2. Carousel 5 Bánh (Figma 1479:42817 — cubic-bezier(0.98,0,0.06,1) 1.4s) --- */
  function initCakeCarousel() {
    const items = Array.from(document.querySelectorAll('.cake-item'));
    const titleTrack = document.getElementById('cake-title-track');
    const prevBtn = document.getElementById('cake-prev');
    const nextBtn = document.getElementById('cake-next');
    if (!items.length || !titleTrack) return;

    const total = items.length;
    // Mặc định hiển thị "Hương Sắc Tràng An" (index = 1) giống y trạng thái mặc định trên Figma
    let active = 1;

    function updateSlots() {
      items.forEach((el, i) => {
        let diff = i - active;
        if (diff > Math.floor(total / 2)) diff -= total;
        if (diff < -Math.floor(total / 2)) diff += total;
        el.setAttribute('data-slot', String(diff));
      });
      titleTrack.style.transform = `translateY(-${active * 72}px)`;
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        active = (active - 1 + total) % total;
        updateSlots();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        active = (active + 1) % total;
        updateSlots();
      });
    }

    items.forEach((el, i) => {
      el.addEventListener('click', () => {
        const slot = el.getAttribute('data-slot');
        const productId = el.getAttribute('data-product-id');
        if (slot === '0' && productId) {
          if (window.NV_DEMO_HOME_ONLY) {
            if (window.NVStore && window.NVStore.showToast) {
              window.NVStore.showToast('Tính năng đang tạm ẩn — Hiện chỉ mở xem trước Trang Chủ');
            }
          } else {
            window.location.href = `product.html?id=${encodeURIComponent(productId)}`;
          }
        } else {
          active = i;
          updateSlots();
        }
      });
    });

    updateSlots();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeroBanner();
    initCakeCarousel();
  });
})(document);
