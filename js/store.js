/* ==========================================================================
   Nguyệt Việt — Quản lý trạng thái Giỏ hàng, Tài khoản & Danh mục sản phẩm thật từ Figma
   ========================================================================== */
(function (window) {
  'use strict';

  const STORAGE_CART = 'nguyetviet_cart_v2';
  const STORAGE_USER = 'nguyetviet_user_v2';
  const STORAGE_ORDER = 'nguyetviet_last_order_v2';

  // Danh mục bánh 100% đúng tên, nhãn, mô tả, giá và ảnh trích từ Figma CD2
  const PRODUCTS = [
    {
      id: 'banh-44',
      tag: 'TINH HOA TRUYỀN THỐNG',
      name: 'Hương Sắc Tràng An',
      category: 'truyen-thong',
      categoryLabel: 'Bánh Trung Thu Truyền Thống',
      price: 310000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/5bdb7236-23bf-4a4e-9392-8373a2073bc1.png',
      gallery: [
        'assets/images/b9267ade-453e-48c1-bed1-97df44422247.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Bánh nướng truyền thống vàng óng với hoa văn hoa sen tinh xảo'
    },
    {
      id: 'banh-45',
      tag: 'TƯƠI HOA TRÁI CÂY',
      name: 'Thanh Long Đỏ Hạt',
      category: 'hien-dai',
      categoryLabel: 'Bánh Trung Thu Hiện Đại',
      price: 310000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/bfadaac8-58c3-4304-a181-4217e7ae4b96.png',
      gallery: [
        'assets/images/bfadaac8-58c3-4304-a181-4217e7ae4b96.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Vỏ bánh thanh long đỏ tự nhiên, nhân hạt sen mềm mịn thơm nhẹ'
    },
    {
      id: 'banh-1',
      tag: 'HƯƠNG TRÀ THANH TAO',
      name: 'Trà Xanh Hạt Sen',
      category: 'truyen-thong',
      categoryLabel: 'Bánh Trung Thu Truyền Thống',
      price: 330000,
      weight: '150 g / bánh',
      rating: '4.9/5',
      image: 'assets/images/c239ecb8-a7c9-4a49-ac26-78a21880ac5d.png',
      gallery: [
        'assets/images/c239ecb8-a7c9-4a49-ac26-78a21880ac5d.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Hương trà xanh thanh mát cân bằng vị bùi ngọt của hạt sen'
    },
    {
      id: 'banh-2',
      tag: 'THƯỢNG HẠNG HẠT SEN',
      name: 'Thập cẩm hạt sen',
      category: 'truyen-thong',
      categoryLabel: 'Bánh Trung Thu Truyền Thống',
      price: 330000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/ae42ed4e-0a21-417e-8659-0f1f3658d5ee.png',
      gallery: [
        'assets/images/ae42ed4e-0a21-417e-8659-0f1f3658d5ee.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Sự kết hợp tinh tế giữa hạt sen bùi béo hương vị truyền thống'
    },
    {
      id: 'banh-3',
      tag: 'SEN VÀNG HỒ TÂY',
      name: 'Hương Sen Tây Hồ',
      category: 'truyen-thong',
      categoryLabel: 'Bánh Trung Thu Truyền Thống',
      price: 450000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/4c254aa4-e991-48b6-89d4-2a974ec54011.png',
      gallery: [
        'assets/images/4c254aa4-e991-48b6-89d4-2a974ec54011.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Vỏ bánh nướng trầm ấm áp, nhân sen thanh đậm hương vị'
    },
    {
      id: 'banh-4',
      tag: 'HƯƠNG THU CỔ ĐÔ',
      name: 'Vị Thu Tràng An',
      category: 'truyen-thong',
      categoryLabel: 'Bánh Trung Thu Truyền Thống',
      price: 530000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/1259a429-317b-436f-93d8-544aa746dbc1.png',
      gallery: [
        'assets/images/1259a429-317b-436f-93d8-544aa746dbc1.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Sự kết hợp trứng muối đậm đà hương vị mùa thu đất Bắc'
    },
    {
      id: 'banh-46',
      tag: 'MATCHA PHỐ CỔ',
      name: 'Nâu Trầm Phố Cổ',
      category: 'hien-dai',
      categoryLabel: 'Bánh Trung Thu Hiện Đại',
      price: 530000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/511382f2-646c-4356-881c-78dfeeccb5e5.png',
      gallery: [
        'assets/images/511382f2-646c-4356-881c-78dfeeccb5e5.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Lớp vỏ xanh matcha đậm đà bọc nhân ngọt dịu'
    },
    {
      id: 'banh-5',
      tag: 'ĐẬU XANH SEN THANH',
      name: 'Hoàng Kim Phố Bắc',
      category: 'truyen-thong',
      categoryLabel: 'Bánh Trung Thu Truyền Thống',
      price: 450000,
      weight: '150 g / bánh',
      rating: '4.9/5',
      image: 'assets/images/9f596749-da47-4ae7-aee7-d17c4b225570.png',
      gallery: [
        'assets/images/9f596749-da47-4ae7-aee7-d17c4b225570.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Bánh nướng xanh ngọc tự nhiên với nhân đậu xanh sen'
    },
    {
      id: 'banh-48',
      tag: 'SẮC HOA THIÊN NHIÊN',
      name: 'Đậu Biếc Hạt Sen',
      category: 'hien-dai',
      categoryLabel: 'Bánh Trung Thu Hiện Đại',
      price: 340000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/1a50f7bd-28a8-4497-ac9b-d0d856e35198.png',
      gallery: [
        'assets/images/1a50f7bd-28a8-4497-ac9b-d0d856e35198.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Sắc xanh tự nhiên từ hoa đậu biếc, nhân hạt sen thanh nhẹ'
    },
    {
      id: 'banh-6',
      tag: 'HƯƠNG VỊ ĐẶC SẢN',
      name: 'Sầu Riêng Hạt Sen',
      category: 'hien-dai',
      categoryLabel: 'Bánh Trung Thu Hiện Đại',
      price: 380000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/2298ed1c-658d-4be4-9633-13336ed272fe.png',
      gallery: [
        'assets/images/2298ed1c-658d-4be4-9633-13336ed272fe.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Sầu riêng béo ngậy đậm vị, nhân hạt sen mịn màng thơm lừng'
    },
    {
      id: 'banh-47',
      tag: 'VỊ NGỌT ĐẬM ĐÀ',
      name: 'Sô Cô La Hạt Sen',
      category: 'hien-dai',
      categoryLabel: 'Bánh Trung Thu Hiện Đại',
      price: 350000,
      weight: '150 g / bánh',
      rating: '5/5',
      image: 'assets/images/369122aa-0970-4bae-ab73-b5c9c8174cc9.png',
      gallery: [
        'assets/images/369122aa-0970-4bae-ab73-b5c9c8174cc9.png',
        'assets/images/fc12956a-ae9c-40fa-b2f1-8bfdf9e0a21b.png',
        'assets/images/961ce55c-871a-48fa-8183-5f11c60b8ea1.png',
        'assets/images/ac4d20b1-690e-4083-bea4-0d5f0978c62c.png'
      ],
      description: 'Sô cô la đậm vị hòa quyện hạt sen bùi béo tinh tế'
    }
  ];

  // 5 Hộp Quà thật từ Figma (Chi Tiet Hop 1..5)
  const BOXES = [
    {
      id: 'hop-1',
      tag: 'TRANH DÂN GIAN BẮC BỘ',
      name: 'Hộp Bánh Hoàn Kim',
      price: 700000,
      weight: '1500g / hộp',
      rating: '4/5',
      image: 'assets/images/4574f8c9-4c1c-4c8b-aa73-7451a52e179a.png',
      gallery: [
        'assets/images/4574f8c9-4c1c-4c8b-aa73-7451a52e179a.png',
        'assets/images/60a65268-7a1f-40a4-b79f-48e4733e1222.png',
        'assets/images/e0369e7e-a600-4360-aee8-c73df8005334.png',
        'assets/images/205edf80-dcf2-409c-8532-03f5af85fd3a.png'
      ],
      description: 'Nét đẹp văn hóa Bắc Bộ và các bức tranh dân gian truyền thống.'
    },
    {
      id: 'hop-2',
      tag: 'MỘC MẠC TINH TẾ',
      name: 'Hộp Bánh Mộc Trầm',
      price: 1800000,
      weight: '1500g / hộp',
      rating: '5/5',
      image: 'assets/images/4b51c0a9-b2c2-4d2e-b933-0e39a49364d3.png',
      gallery: [
        'assets/images/4b51c0a9-b2c2-4d2e-b933-0e39a49364d3.png',
        'assets/images/60a65268-7a1f-40a4-b79f-48e4733e1222.png',
        'assets/images/e0369e7e-a600-4360-aee8-c73df8005334.png',
        'assets/images/205edf80-dcf2-409c-8532-03f5af85fd3a.png'
      ],
      description: 'Thiết kế phong cách mộc mạc, tối giản với chất liệu thân thiện.'
    },
    {
      id: 'hop-3',
      tag: 'SẮC HỒNG THANH LỊCH',
      name: 'Hộp Bánh Khuê Các',
      price: 1900000,
      weight: '1500g / hộp',
      rating: '5/5',
      image: 'assets/images/b75d1507-18b2-4141-9d38-4457e11a3e0f.png',
      gallery: [
        'assets/images/b75d1507-18b2-4141-9d38-4457e11a3e0f.png',
        'assets/images/60a65268-7a1f-40a4-b79f-48e4733e1222.png',
        'assets/images/e0369e7e-a600-4360-aee8-c73df8005334.png',
        'assets/images/205edf80-dcf2-409c-8532-03f5af85fd3a.png'
      ],
      description: 'Sự kết hợp tinh tế giữa sắc hồng truyền thống và hoa văn cung đình.'
    },
    {
      id: 'hop-4',
      tag: 'THẬP CẨM HẠT SEN',
      name: 'Hộp Bánh Tử Vân',
      price: 1900000,
      weight: '1500g / hộp',
      rating: '5/5',
      image: 'assets/images/1f83b01c-e20d-4cfe-8761-49d5ab7e7f60.png',
      gallery: [
        'assets/images/1f83b01c-e20d-4cfe-8761-49d5ab7e7f60.png',
        'assets/images/60a65268-7a1f-40a4-b79f-48e4733e1222.png',
        'assets/images/e0369e7e-a600-4360-aee8-c73df8005334.png',
        'assets/images/205edf80-dcf2-409c-8532-03f5af85fd3a.png'
      ],
      description: 'Mang đậm hương vị thập cẩm hạt sen thượng hạng, bùi thơm.'
    },
    {
      id: 'hop-5',
      tag: 'TRỌN VẸN ĐOÀN VIÊN',
      name: 'Hộp Bánh Lam Nguyệt',
      price: 1800000,
      weight: '1500g / hộp',
      rating: '5/5',
      image: 'assets/images/558c89e4-c09b-44c9-9b99-0f7024d78e35.png',
      gallery: [
        'assets/images/558c89e4-c09b-44c9-9b99-0f7024d78e35.png',
        'assets/images/60a65268-7a1f-40a4-b79f-48e4733e1222.png',
        'assets/images/e0369e7e-a600-4360-aee8-c73df8005334.png',
        'assets/images/205edf80-dcf2-409c-8532-03f5af85fd3a.png'
      ],
      description: 'Trải nghiệm 6 hương vị bùi béo trong hộp lam sắc hoàng gia.'
    }
  ];

  const DEFAULT_CART = [
    {
      id: 'hop-1',
      name: 'Hộp Bánh Hoàn Kim',
      variant: 'Túi Gấm Đỏ Thêu Chỉ Kim · Thiệp Phúc Thọ An Khang',
      price: 700000,
      qty: 1,
      image: 'assets/images/4574f8c9-4c1c-4c8b-aa73-7451a52e179a.png'
    },
    {
      id: 'banh-44',
      name: 'Hương Sắc Tràng An',
      variant: '150 g / bánh · Tinh hoa truyền thống',
      price: 310000,
      qty: 2,
      image: 'assets/images/5bdb7236-23bf-4a4e-9392-8373a2073bc1.png'
    }
  ];

  function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN').format(Number(amount) || 0) + ' vnđ';
  }

  function getCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART);
      if (raw === null) {
        localStorage.setItem(STORAGE_CART, JSON.stringify(DEFAULT_CART));
        return DEFAULT_CART.slice();
      }
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(STORAGE_CART, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('nv:cart-updated', { detail: items }));
  }

  function addToCart(item) {
    const cart = getCart();
    const key = item.id + '|' + (item.variant || '');
    const existing = cart.find(i => (i.id + '|' + (i.variant || '')) === key);
    if (existing) {
      existing.qty += (item.qty || 1);
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        variant: item.variant || '150 g / bánh',
        price: Number(item.price) || 0,
        qty: item.qty || 1,
        image: item.image
      });
    }
    saveCart(cart);
    showToast(`Đã thêm "${item.name}" vào giỏ hàng`);
  }

  function updateQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart(cart);
  }

  function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + (item.qty || 0), 0);
  }

  function getCartSubtotal() {
    return getCart().reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  function getUser() {
    try {
      const raw = localStorage.getItem(STORAGE_USER);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      loggedIn: true,
      name: 'Nguyễn Minh Anh',
      email: 'minhanh.nguyetviet@gmail.com',
      phone: '0908 686 202',
      address: '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      rank: 'Hạng Vàng · Hội Viên Trăng Rằm'
    };
  }

  function saveUser(u) {
    localStorage.setItem(STORAGE_USER, JSON.stringify(u));
  }

  function saveLastOrder(order) {
    localStorage.setItem(STORAGE_ORDER, JSON.stringify(order));
  }

  function getLastOrder() {
    try {
      const raw = localStorage.getItem(STORAGE_ORDER);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      code: 'NV-2026-8891',
      date: '15/08/2026',
      customerName: 'Nguyễn Minh Anh',
      phone: '0908 686 202',
      address: '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      paymentMethod: 'Chuyển khoản QR Ngân hàng',
      items: DEFAULT_CART,
      subtotal: 1320000,
      shipping: 0,
      discount: 0,
      total: 1320000
    };
  }

  function showToast(msg) {
    let el = document.getElementById('nv-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nv-toast';
      el.className = 'nv-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  window.NVStore = {
    PRODUCTS,
    BOXES,
    formatVND,
    getCart,
    saveCart,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    getCartCount,
    getCartSubtotal,
    getUser,
    saveUser,
    saveLastOrder,
    getLastOrder,
    showToast
  };
})(window);
