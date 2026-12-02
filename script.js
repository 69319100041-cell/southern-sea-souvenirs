document.addEventListener('DOMContentLoaded', () => {
  // 1. จัดการเมนูบนหน้าจอมือถือ (Mobile Navigation Toggle)
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-item');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // ปิดเมนูอัตโนมัติเมื่อกดเลือกลิงก์
  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // 2. เพิ่มเงาให้ Sticky Navbar เมื่อเลื่อนหน้าจอ
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 3. ระบบตะกร้าสินค้าจำลอง (Interactive Shopping Cart)
  let cart = [];

  const cartBtn = document.getElementById('cartBtn');
  const cartModal = document.getElementById('cartModal');
  const closeModal = document.getElementById('closeModal');
  const cartCountEl = document.getElementById('cartCount');
  const cartItemsListEl = document.getElementById('cartItemsList');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const toastEl = document.getElementById('toast');
  const addToCartBtns = document.querySelectorAll('.add-to-cart');

  // ฟังก์ชันแสดงแจ้งเตือน Toast
  let toastTimeout;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2500);
  }

  // ฟังก์ชันอัปเดตหน้าตาตะกร้าสินค้า
  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = `฿${totalPrice.toLocaleString()}`;

    if (cart.length === 0) {
      cartItemsListEl.innerHTML = '<p class="empty-cart-msg">ยังไม่มีสินค้าในตะกร้า</p>';
      return;
    }

    cartItemsListEl.innerHTML = cart
      .map(
        (item, index) => `
        <div class="cart-item-row">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-sub">จำนวน ${item.qty} ชิ้น × ฿${item.price}</div>
          </div>
          <button class="remove-item-btn" data-index="${index}">ลบออก</button>
        </div>
      `
      )
      .join('');

    // ผูกปุ่มลบสินค้าแต่ละรายการ
    document.querySelectorAll('.remove-item-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const idx = Number(e.target.dataset.index);
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  // กดปุ่มเพิ่มสินค้าลงตะกร้า
  addToCartBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);

      const existingItem = cart.find((item) => item.name === name);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();
      showToast(`เพิ่ม "${name}" ลงตะกร้าแล้ว`);
    });
  });

  // เปิด-ปิดหน้าต่างตะกร้าสินค้า
  cartBtn.addEventListener('click', () => {
    navLinks.classList.remove('open');
    cartModal.classList.add('active');
  });

  closeModal.addEventListener('click', () => {
    cartModal.classList.remove('active');
  });

  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove('active');
    }
  });

  // ยืนยันการสั่งซื้อ
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('กรุณาเลือกสินค้าก่อนยืนยันการสั่งซื้อ');
      return;
    }
    alert('ขอบคุณที่สั่งซื้อสินค้าจาก "ร้านของฝากทะเลใต้"\nระบบได้รับรายการสั่งซื้อของคุณเรียบร้อยแล้ว');
    cart = [];
    renderCart();
    cartModal.classList.remove('active');
  });
});