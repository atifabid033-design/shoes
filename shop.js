/* =========================================================
   APEX Footwear — Core Application Logic & E-Commerce Module
   ========================================================= */

(function () {
  'use strict';

  // 1. PRODUCTS DATASET (24 Products using products pictures/)
  const PRODUCTS = [
    {
      id: 'apex-01',
      name: 'APEX Velocity Pro Sneaker',
      category: 'Sneakers',
      price: 8499,
      description: 'Precision-engineered lifestyle sneaker crafted with breathable knit uppers, responsive cushioning, and durable anti-slip rubber outsoles.',
      images: [
        'products pictures/1.1.jpeg',
        'products pictures/1.2.jpeg',
        'products pictures/1.3.jpeg',
        'products pictures/1.4.jpeg'
      ]
    },
    {
      id: 'apex-02',
      name: 'APEX Urban Glide Low',
      category: 'Casual',
      price: 6999,
      description: 'Sleek minimal footwear designed for effortless everyday wear, featuring lightweight memory foam insoles.',
      images: [
        'products pictures/2.1.jpeg'
      ]
    },
    {
      id: 'apex-03',
      name: 'APEX Quantum Runner',
      category: 'Running',
      price: 9299,
      description: 'High-performance distance running shoe engineered with impact-absorbing foam stacks and lateral support.',
      images: [
        'products pictures/3.1.jpeg',
        'products pictures/3.2.jpeg',
        'products pictures/3.3.jpeg',
        'products pictures/3.4.jpeg'
      ]
    },
    {
      id: 'apex-04',
      name: 'APEX Stealth Tactical Boot',
      category: 'Boots',
      price: 11499,
      description: 'Rugged all-weather boots built with reinforced toe guards, full-grain finish, and heavy-duty tread for maximum traction.',
      images: [
        'products pictures/4.1.jpeg',
        'products pictures/4.2.jpeg',
        'products pictures/4.3.jpeg',
        'products pictures/4.4.jpeg'
      ]
    },
    {
      id: 'apex-05',
      name: 'APEX Aero Strider',
      category: 'Running',
      price: 7899,
      description: 'Featherweight training shoe designed for agility, flexible stride transitions, and breathable mesh comfort.',
      images: [
        'products pictures/5.1.jpeg',
        'products pictures/5.2.jpeg',
        'products pictures/5.3.jpeg',
        'products pictures/5.4.jpeg'
      ]
    },
    {
      id: 'apex-06',
      name: 'APEX Sovereign Leather Classic',
      category: 'Casual',
      price: 10299,
      description: 'Refined handcrafted leather silhouette offering executive style paired with all-day ergonomic support.',
      images: [
        'products pictures/6.1.jpeg',
        'products pictures/6.2.jpeg',
        'products pictures/6.3.jpeg',
        'products pictures/6.4.jpeg'
      ]
    },
    {
      id: 'apex-07',
      name: 'APEX Prime Pulse Trainer',
      category: 'Sneakers',
      price: 8799,
      description: 'Dynamic cross-training sneaker with multidirectional stability control and energy-returning midsoles.',
      images: [
        'products pictures/7.1.jpeg',
        'products pictures/7.2.jpeg',
        'products pictures/7.3.jpeg',
        'products pictures/7.4.jpeg'
      ]
    },
    {
      id: 'apex-08',
      name: 'APEX Drift Horizon Slip-On',
      category: 'Sandals',
      price: 5499,
      description: 'Contoured footbed slide engineered for rapid post-workout recovery and warm-weather leisure.',
      images: [
        'products pictures/8.1.jpeg',
        'products pictures/8.2.jpeg',
        'products pictures/8.3.jpeg',
        'products pictures/8.4.jpeg'
      ]
    },
    {
      id: 'apex-09',
      name: 'APEX Titan High-Top',
      category: 'Sneakers',
      price: 9999,
      description: 'Bold high-top sneaker fusing retro basketball aesthetics with modern street-wear tech.',
      images: [
        'products pictures/9.1.jpeg',
        'products pictures/9.2.jpeg',
        'products pictures/9.3.jpeg',
        'products pictures/9.4.jpeg'
      ]
    },
    {
      id: 'apex-10',
      name: 'APEX Summit Trail Explorer',
      category: 'Boots',
      price: 12499,
      description: 'Water-resistant outdoor adventure boots featuring arch stabilization and waterproof lining.',
      images: [
        'products pictures/10.1.jpeg',
        'products pictures/10.2.jpeg',
        'products pictures/10.3.jpeg',
        'products pictures/10.4.jpeg'
      ]
    },
    {
      id: 'apex-11',
      name: 'APEX Matrix Neon Trainer',
      category: 'Running',
      price: 8999,
      description: 'Futuristic speed trainer featuring responsive cushioning cells and high-visibility trim.',
      images: [
        'products pictures/11.1.jpeg',
        'products pictures/11.2.jpeg',
        'products pictures/11.3.jpeg',
        'products pictures/11.4.jpeg'
      ]
    },
    {
      id: 'apex-12',
      name: 'APEX Vantage Luxe Oxford',
      category: 'Casual',
      price: 10999,
      description: 'Premium tailored formal shoe crafted with premium upper material and cushioned heel cup.',
      images: [
        'products pictures/12.1.jpeg',
        'products pictures/12.2.jpeg',
        'products pictures/12.3.jpeg'
      ]
    },
    {
      id: 'apex-13',
      name: 'APEX Force One Low',
      category: 'Sneakers',
      price: 7499,
      description: 'Iconic low-cut silhouette with reinforced stitching and clean classic panelling.',
      images: ['products pictures/13.1.jpeg']
    },
    {
      id: 'apex-14',
      name: 'APEX Air Stride Speed',
      category: 'Running',
      price: 8199,
      description: 'Ultra-light marathon running shoe with breathable upper and responsive carbon clip.',
      images: ['products pictures/14.1.jpeg']
    },
    {
      id: 'apex-15',
      name: 'APEX Nomad Desert Boot',
      category: 'Boots',
      price: 9599,
      description: 'Casual suede desert boot designed for casual weekend outings and versatile style.',
      images: ['products pictures/15.1.jpeg']
    },
    {
      id: 'apex-16',
      name: 'APEX Solar Flare Active',
      category: 'Running',
      price: 7699,
      description: 'Vibrant activewear shoe with flexible sole channels for maximum foot articulation.',
      images: ['products pictures/16.1.jpeg']
    },
    {
      id: 'apex-17',
      name: 'APEX Echo Minimalist',
      category: 'Casual',
      price: 6499,
      description: 'Low-profile minimalist shoe for natural foot motion and lightweight travel.',
      images: ['products pictures/17.1.jpeg']
    },
    {
      id: 'apex-18',
      name: 'APEX Terra Grip Hiker',
      category: 'Boots',
      price: 11899,
      description: 'Heavy duty hiking footwear engineered for rocky terrain and inclement weather conditions.',
      images: ['products pictures/18.1.jpeg']
    },
    {
      id: 'apex-19',
      name: 'APEX Hyperion Gym Flex',
      category: 'Sneakers',
      price: 8299,
      description: 'Versatile gym cross-trainer with wide base platform for squat and weightlifting stability.',
      images: ['products pictures/19.1.jpeg']
    },
    {
      id: 'apex-20',
      name: 'APEX Oasis Comfort Slide',
      category: 'Sandals',
      price: 4999,
      description: 'Ergonomic plush slide with adjustable strap for quick comfort around the home or beach.',
      images: ['products pictures/20.1.jpeg']
    },
    {
      id: 'apex-21',
      name: 'APEX Cipher Tech Runner',
      category: 'Running',
      price: 8899,
      description: 'Streamlined athletic shoe featuring moisture-wicking lining and shock-absorbing heel.',
      images: ['products pictures/21.1.jpeg']
    },
    {
      id: 'apex-22',
      name: 'APEX Legend Retro Court',
      category: 'Sneakers',
      price: 9199,
      description: 'Heritage court sneaker inspired by classic tennis heritage, built with modern comfort tech.',
      images: ['products pictures/22.1.jpeg']
    },
    {
      id: 'apex-23',
      name: 'APEX Zenith Leather Loafer',
      category: 'Casual',
      price: 10499,
      description: 'Handstitched leather slip-on loafer designed for smart casual wardrobe versatility.',
      images: ['products pictures/23.1.jpeg']
    },
    {
      id: 'apex-24',
      name: 'APEX Breeze Mesh Trainer',
      category: 'Running',
      price: 7299,
      description: 'Super-vented mesh sneaker engineered to keep feet cool during intense workout sessions.',
      images: ['products pictures/24.1.jpeg']
    }
  ];

  // 2. CUSTOMER / USER SESSION MANAGEMENT (Enforces Order Privacy)
  function getCustomerSession() {
    let session = localStorage.getItem('apex_customer_session');
    if (session) {
      try {
        return JSON.parse(session);
      } catch (e) {
        // fallback
      }
    }
    // Generate new guest ID if none exists
    const guestId = 'guest_' + Math.random().toString(36).substring(2, 10);
    const newSession = { type: 'guest', id: guestId, email: '', name: 'Guest Customer', phone: '', address: '', city: '' };
    localStorage.setItem('apex_customer_session', JSON.stringify(newSession));
    return newSession;
  }

  function setCustomerSession(sessionObj) {
    localStorage.setItem('apex_customer_session', JSON.stringify(sessionObj));
    // Also save in user profiles database if user type
    if (sessionObj.type === 'user' && sessionObj.email) {
      const userKey = 'apex_user_' + sessionObj.email.toLowerCase();
      localStorage.setItem(userKey, JSON.stringify(sessionObj));
    }
    updateAuthUI();
  }

  function signOutCustomer() {
    const guestId = 'guest_' + Math.random().toString(36).substring(2, 10);
    const newSession = { type: 'guest', id: guestId, email: '', name: 'Guest Customer', phone: '', address: '', city: '' };
    localStorage.setItem('apex_customer_session', JSON.stringify(newSession));
    updateAuthUI();
    showToast('Signed out successfully');
  }

  // Orders privacy storage helper
  function getOrdersForCustomer() {
    const session = getCustomerSession();
    const key = 'apex_orders_' + session.id;
    const data = localStorage.getItem(key);
    if (data) {
      try {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    const initialOrders = [
      {
        orderId: 'APEX-842910',
        date: 'Aug 18, 2026, 02:30 PM',
        customer: {
          name: session.name || 'Valued Customer',
          email: session.email || 'customer@example.com',
          phone: session.phone || '0300 1234567',
          address: session.address || '123 Main Street',
          city: session.city || 'Lahore'
        },
        items: [
          {
            id: 'apex-01',
            name: 'APEX Velocity Pro Sneaker',
            price: 8499,
            image: 'products pictures/1.1.jpeg',
            qty: 1
          }
        ],
        subtotal: 8499,
        deliveryCharges: 240,
        totalAmount: 8739,
        paymentMethod: 'Cash on Delivery',
        status: 'Active'
      }
    ];
    localStorage.setItem(key, JSON.stringify(initialOrders));
    return initialOrders;
  }

  function saveOrderForCustomer(orderObj) {
    const session = getCustomerSession();
    const key = 'apex_orders_' + session.id;
    const orders = getOrdersForCustomer();
    orders.unshift(orderObj);
    localStorage.setItem(key, JSON.stringify(orders));
  }

  function updateOrderForCustomer(updatedOrders) {
    const session = getCustomerSession();
    const key = 'apex_orders_' + session.id;
    localStorage.setItem(key, JSON.stringify(updatedOrders));
  }

  // Reviews System Storage Helpers
  function getReviews(productId) {
    const key = 'apex_reviews_' + productId;
    const data = localStorage.getItem(key);
    if (data) {
      try { return JSON.parse(data); } catch (e) {}
    }
    return [
      {
        name: 'Tariq Mahmood',
        rating: 5,
        date: '3 days ago',
        comment: 'Outstanding shoe quality and fast delivery! Extremely comfortable sole for long walks.'
      },
      {
        name: 'Amina Khan',
        rating: 5,
        date: '1 week ago',
        comment: 'The craftsmanship matches the pictures perfectly. True to size and super stylish.'
      }
    ];
  }

  function addReview(productId, reviewObj) {
    const key = 'apex_reviews_' + productId;
    const reviews = getReviews(productId);
    reviews.unshift(reviewObj);
    localStorage.setItem(key, JSON.stringify(reviews));
  }

  // 3. CART SYSTEM
  function getCart() {
    const data = localStorage.getItem('apex_cart');
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem('apex_cart', JSON.stringify(cart));
    updateCartUI();
    if (typeof window.renderCheckoutSummary === 'function') {
      window.renderCheckoutSummary();
    }
  }

  function addToCart(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const cart = getCart();
    const parsedQty = parseInt(quantity, 10) || 1;
    const existingIndex = cart.findIndex(item => String(item.id) === String(productId));
    if (existingIndex > -1) {
      cart[existingIndex].qty = (parseInt(cart[existingIndex].qty, 10) || 1) + parsedQty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        qty: parsedQty
      });
    }
    saveCart(cart);
    showToast(`${product.name} added to cart!`);
  }

  function buyNow(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const parsedQty = parseInt(quantity, 10) || 1;
    const cart = [{
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      qty: parsedQty
    }];
    saveCart(cart);
    window.location.href = 'checkout.html';
  }

  function updateCartQty(productId, delta) {
    let cart = getCart();
    const item = cart.find(i => String(i.id) === String(productId));
    if (item) {
      const currentQty = parseInt(item.qty, 10) || 1;
      const newQty = currentQty + parseInt(delta, 10);
      if (newQty <= 0) {
        cart = cart.filter(i => String(i.id) !== String(productId));
      } else {
        item.qty = newQty;
      }
      saveCart(cart);
    }
  }

  function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(i => String(i.id) !== String(productId));
    saveCart(cart);
  }

  function clearCart() {
    localStorage.removeItem('apex_cart');
    saveCart([]);
  }

  // 4. UI COMPONENTS (Navbar, Drawer, Modals, Toast)
  function showToast(message) {
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toastContainer';
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  function updateCartUI() {
    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + (parseInt(item.qty, 10) || 0), 0);
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
      b.textContent = totalQty;
      b.style.display = totalQty > 0 ? 'flex' : 'none';
    });

    const drawerList = document.getElementById('cartDrawerItems');
    const drawerSubtotal = document.getElementById('cartDrawerSubtotal');
    if (drawerList && drawerSubtotal) {
      if (cart.length === 0) {
        drawerList.innerHTML = `
          <div class="empty-cart-msg">
            <svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.5 3h2l2.7 12.6a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>
            <p>Your cart is empty.</p>
            <a href="products.html" class="btn btn-primary btn-sm" onclick="window.APEX.closeCartDrawer()">Explore Products</a>
          </div>
        `;
        drawerSubtotal.textContent = 'Rs. 0';
      } else {
        let subtotal = 0;
        drawerList.innerHTML = cart.map(item => {
          const qtyNum = parseInt(item.qty, 10) || 1;
          const itemTotal = item.price * qtyNum;
          subtotal += itemTotal;
          return `
            <div class="cart-drawer-item">
              <img src="${item.image}" alt="${item.name}" class="cart-item-img">
              <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">Rs. ${item.price.toLocaleString()}</div>
                <div class="cart-item-qty-row">
                  <div class="qty-selector">
                    <button type="button" class="qty-btn" onclick="window.APEX.updateCartQty('${item.id}', -1)" aria-label="Decrease quantity">−</button>
                    <span class="qty-val">${qtyNum}</span>
                    <button type="button" class="qty-btn" onclick="window.APEX.updateCartQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="remove-btn" onclick="window.APEX.removeFromCart('${item.id}')">Remove</button>
                </div>
              </div>
            </div>
          `;
        }).join('');
        drawerSubtotal.textContent = `Rs. ${subtotal.toLocaleString()}`;
      }
    }
  }

  function updateAuthUI() {
    const session = getCustomerSession();
    const signInBtnText = document.querySelectorAll('.signin-btn-text');
    signInBtnText.forEach(el => {
      if (session.type === 'user' && session.email) {
        el.textContent = session.name || session.email.split('@')[0];
      } else {
        el.textContent = 'Sign In';
      }
    });

    const modalUserEmail = document.getElementById('modalUserEmail');
    const authStateSignedOut = document.getElementById('authStateSignedOut');
    const authStateSignedIn = document.getElementById('authStateSignedIn');
    if (authStateSignedOut && authStateSignedIn) {
      if (session.type === 'user') {
        authStateSignedOut.style.display = 'none';
        authStateSignedIn.style.display = 'block';
        if (modalUserEmail) modalUserEmail.textContent = session.email;
        const pName = document.getElementById('profileName');
        const pPhone = document.getElementById('profilePhone');
        const pAddr = document.getElementById('profileAddress');
        const pCity = document.getElementById('profileCity');
        if (pName) pName.value = session.name || '';
        if (pPhone) pPhone.value = session.phone || '';
        if (pAddr) pAddr.value = session.address || '';
        if (pCity) pCity.value = session.city || '';
      } else {
        authStateSignedOut.style.display = 'block';
        authStateSignedIn.style.display = 'none';
      }
    }
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function openAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // 5. GLOBAL INITIALIZATION ON PAGE LOAD
  document.addEventListener('DOMContentLoaded', () => {
    injectGlobalModals();
    bindNavbarEvents();
    updateCartUI();
    updateAuthUI();

    const navbar = document.getElementById('navbar');
    if (navbar) {
      window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 15);
      }, { passive: true });
    }

    const revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length > 0 && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      revealEls.forEach(el => observer.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('in-view'));
    }

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });

  function bindNavbarEvents() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const willOpen = !mobileMenu.classList.contains('open');
        hamburger.classList.toggle('open', willOpen);
        hamburger.setAttribute('aria-expanded', String(willOpen));
        mobileMenu.classList.toggle('open', willOpen);
        document.body.style.overflow = willOpen ? 'hidden' : '';
      });
    }

    const cartBtns = document.querySelectorAll('.cart-toggle-btn');
    cartBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    });

    const authBtns = document.querySelectorAll('.auth-toggle-btn');
    authBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal();
      });
    });
  }

  function injectGlobalModals() {
    if (!document.getElementById('cartDrawer')) {
      const drawerHTML = `
        <div class="cart-overlay" id="cartOverlay" onclick="window.APEX.closeCartDrawer()"></div>
        <div class="cart-drawer" id="cartDrawer">
          <div class="cart-drawer-header">
            <h3>Your Shopping Cart</h3>
            <button class="close-drawer-btn" onclick="window.APEX.closeCartDrawer()">&times;</button>
          </div>
          <div class="cart-drawer-body" id="cartDrawerItems"></div>
          <div class="cart-drawer-footer">
            <div class="cart-subtotal-row">
              <span>Subtotal:</span>
              <span id="cartDrawerSubtotal" class="subtotal-val">Rs. 0</span>
            </div>
            <p class="delivery-hint">+ Rs. 240 Delivery charges calculated at checkout</p>
            <a href="checkout.html" class="btn btn-primary btn-block" onclick="window.APEX.closeCartDrawer()">Proceed to Checkout</a>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', drawerHTML);
    }

    if (!document.getElementById('authModal')) {
      const authHTML = `
        <div class="modal-backdrop" id="authModal" onclick="window.APEX.closeAuthModalOnBackdrop(event)">
          <div class="modal-card" style="max-width: 460px; padding: 24px 28px;" onclick="event.stopPropagation()">
            <button class="modal-close-btn" onclick="window.APEX.closeAuthModal()">&times;</button>
            <div id="authStateSignedOut">
              <!-- SIGN UP VIEW -->
              <div id="authSignUpView">
                <h3 class="modal-title" style="font-size: 22px; margin-bottom: 4px; text-align: center;">Sign Up</h3>
                <p class="modal-desc" style="font-size: 12.5px; margin-bottom: 14px; text-align: center; color: var(--text-secondary);">Create an account to save your delivery info & order history.</p>
                <form id="signInForm" onsubmit="window.APEX.handleSignIn(event)">
                  <div class="form-group" style="margin-bottom: 8px;">
                    <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">Full Name *</label>
                    <input type="text" id="authName" required placeholder="John Doe" class="form-control" style="padding: 8px 12px; font-size: 13.5px;">
                  </div>
                  <div class="form-group" style="margin-bottom: 8px;">
                    <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">Email Address *</label>
                    <input type="email" id="authEmail" required placeholder="john@example.com" class="form-control" style="padding: 8px 12px; font-size: 13.5px;">
                  </div>
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px;">
                    <div class="form-group" style="margin-bottom: 0;">
                      <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">Phone Number</label>
                      <input type="tel" id="authPhone" placeholder="0300 1234567" class="form-control" style="padding: 8px 12px; font-size: 13.5px;">
                    </div>
                    <div class="form-group" style="margin-bottom: 0;">
                      <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">City</label>
                      <input type="text" id="authCity" placeholder="Lahore, Karachi..." class="form-control" style="padding: 8px 12px; font-size: 13.5px;">
                    </div>
                  </div>
                  <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">Delivery Address</label>
                    <input type="text" id="authAddress" placeholder="House #, Street name..." class="form-control" style="padding: 8px 12px; font-size: 13.5px;">
                  </div>
                  <button type="submit" class="btn btn-primary btn-block" style="padding: 10px 16px; font-size: 14px;">Sign Up & Save</button>
                </form>
                <div style="text-align: center; margin-top: 12px; font-size: 13px; color: var(--text-secondary);">
                  Already have an account? <button type="button" style="color: var(--orange); font-weight: 700; text-decoration: underline; background: none; border: none; cursor: pointer; padding: 0;" onclick="window.APEX.switchAuthMode('login')">Login</button>
                </div>
              </div>

              <!-- LOG IN VIEW -->
              <div id="authLogInView" style="display: none;">
                <h3 class="modal-title" style="font-size: 22px; margin-bottom: 4px; text-align: center;">Log In</h3>
                <p class="modal-desc" style="font-size: 12.5px; margin-bottom: 16px; text-align: center; color: var(--text-secondary);">Enter your account email and password to log in.</p>
                <form id="logInForm" onsubmit="window.APEX.handleLogIn(event)">
                  <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 12px; margin-bottom: 4px; display: block; color: var(--text-secondary);">Email Address *</label>
                    <input type="email" id="loginEmail" required placeholder="john@example.com" class="form-control" style="padding: 10px 14px; font-size: 14px;">
                  </div>
                  <div class="form-group" style="margin-bottom: 18px;">
                    <label style="font-size: 12px; margin-bottom: 4px; display: block; color: var(--text-secondary);">Password *</label>
                    <input type="password" id="loginPassword" required placeholder="••••••••" class="form-control" style="padding: 10px 14px; font-size: 14px;">
                  </div>
                  <button type="submit" class="btn btn-primary btn-block" style="padding: 12px 16px; font-size: 14px;">Log In</button>
                </form>
                <div style="text-align: center; margin-top: 14px; font-size: 13px; color: var(--text-secondary);">
                  Don't have an account? <button type="button" style="color: var(--orange); font-weight: 700; text-decoration: underline; background: none; border: none; cursor: pointer; padding: 0;" onclick="window.APEX.switchAuthMode('signup')">Sign Up</button>
                </div>
              </div>
            </div>

            <div id="authStateSignedIn" style="display:none;">
              <h3 class="modal-title" style="font-size: 22px; margin-bottom: 4px; text-align: center;">Customer Profile</h3>
              <p class="modal-desc" style="font-size: 13px; text-align: center; margin-bottom: 16px;">Signed in as <strong id="modalUserEmail"></strong>.</p>
              <form id="profileUpdateForm" onsubmit="window.APEX.handleUpdateProfile(event)" style="margin-bottom: 16px;">
                <div class="form-group" style="margin-bottom: 10px;">
                  <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">Full Name</label>
                  <input type="text" id="profileName" class="form-control" style="padding: 8px 12px;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 10px;">
                  <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">Phone Number</label>
                    <input type="tel" id="profilePhone" class="form-control" style="padding: 8px 12px;">
                  </div>
                  <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">City</label>
                    <input type="text" id="profileCity" class="form-control" style="padding: 8px 12px;">
                  </div>
                </div>
                <div class="form-group" style="margin-bottom: 14px;">
                  <label style="font-size: 12px; margin-bottom: 3px; display: block; color: var(--text-secondary);">Delivery Address</label>
                  <input type="text" id="profileAddress" class="form-control" style="padding: 8px 12px;">
                </div>
                <button type="submit" class="btn btn-primary btn-block" style="padding: 10px;">Update Profile Info</button>
              </form>
              <div class="modal-actions-col" style="display: flex; gap: 10px;">
                <a href="orders.html" class="btn btn-outline btn-block" style="padding: 10px; font-size: 13px;" onclick="window.APEX.closeAuthModal()">View My Orders</a>
                <button class="btn btn-outline btn-block" style="border-color: var(--red); color: var(--red); padding: 10px; font-size: 13px;" onclick="window.APEX.signOutCustomer()">Sign Out</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', authHTML);
    }
  }

  function switchAuthMode(mode) {
    const signUpView = document.getElementById('authSignUpView');
    const logInView = document.getElementById('authLogInView');
    if (!signUpView || !logInView) return;

    if (mode === 'login') {
      signUpView.style.display = 'none';
      logInView.style.display = 'block';
    } else {
      signUpView.style.display = 'block';
      logInView.style.display = 'none';
    }
  }

  function closeAuthModalOnBackdrop(e) {
    if (!e.target.closest('.modal-card') || e.target === document.getElementById('authModal')) {
      closeAuthModal();
    }
  }

  document.addEventListener('pointerdown', (e) => {
    const authModal = document.getElementById('authModal');
    if (authModal && authModal.classList.contains('open')) {
      if (!e.target.closest('.modal-card') && !e.target.closest('.auth-toggle-btn')) {
        closeAuthModal();
      }
    }
  });

  function handleSignIn(e) {
    e.preventDefault();
    const email = document.getElementById('authEmail').value.trim();
    const name = document.getElementById('authName').value.trim();
    const phone = document.getElementById('authPhone').value.trim();
    const city = document.getElementById('authCity').value.trim();
    const address = document.getElementById('authAddress').value.trim();

    if (!email || !name) return;

    // Check if user already exists
    const userKey = 'apex_user_' + email.toLowerCase();
    const existing = localStorage.getItem(userKey);
    let sessionObj;

    if (existing) {
      try {
        sessionObj = JSON.parse(existing);
        if (name) sessionObj.name = name;
        if (phone) sessionObj.phone = phone;
        if (city) sessionObj.city = city;
        if (address) sessionObj.address = address;
      } catch (err) {
        sessionObj = null;
      }
    }

    if (!sessionObj) {
      sessionObj = {
        type: 'user',
        id: 'user_' + email.toLowerCase().replace(/[^a-z0-9]/g, '_'),
        email: email,
        name: name,
        phone: phone,
        city: city,
        address: address
      };
    }

    setCustomerSession(sessionObj);
    closeAuthModal();
    showToast(`Welcome, ${sessionObj.name}!`);
  }

  function handleLogIn(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) return;

    const userKey = 'apex_user_' + email.toLowerCase();
    const existing = localStorage.getItem(userKey);
    let sessionObj;

    if (existing) {
      try {
        sessionObj = JSON.parse(existing);
      } catch (err) {
        sessionObj = null;
      }
    }

    if (!sessionObj) {
      const nameFromEmail = email.split('@')[0];
      const nameFormatted = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
      sessionObj = {
        type: 'user',
        id: 'user_' + email.toLowerCase().replace(/[^a-z0-9]/g, '_'),
        email: email,
        name: nameFormatted
      };
    }

    setCustomerSession(sessionObj);
    closeAuthModal();
    showToast(`Logged in successfully! Welcome back, ${sessionObj.name}.`);
  }

  function handleUpdateProfile(e) {
    e.preventDefault();
    const session = getCustomerSession();
    if (session.type !== 'user') return;

    session.name = document.getElementById('profileName').value.trim();
    session.phone = document.getElementById('profilePhone').value.trim();
    session.city = document.getElementById('profileCity').value.trim();
    session.address = document.getElementById('profileAddress').value.trim();

    setCustomerSession(session);
    showToast('Customer profile updated successfully');
    closeAuthModal();
  }

  // Public API Export
  window.APEX = {
    PRODUCTS,
    getCustomerSession,
    setCustomerSession,
    signOutCustomer,
    getOrdersForCustomer,
    saveOrderForCustomer,
    updateOrderForCustomer,
    getReviews,
    addReview,
    getCart,
    addToCart,
    buyNow,
    updateCartQty,
    removeFromCart,
    clearCart,
    showToast,
    openCartDrawer,
    closeCartDrawer,
    openAuthModal,
    closeAuthModal,
    closeAuthModalOnBackdrop,
    switchAuthMode,
    handleSignIn,
    handleLogIn,
    handleUpdateProfile
  };

})();

