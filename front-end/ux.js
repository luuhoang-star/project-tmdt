const store = {
    cartCount: Number(localStorage.getItem('menstyle-cart-count') || 2),
};

function showToast(message) {
    let toast = document.querySelector('.ux-toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'ux-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.append(toast);
    }

    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function updateCartCount(amount = 0) {
    store.cartCount = Math.max(0, store.cartCount + amount);
    localStorage.setItem('menstyle-cart-count', String(store.cartCount));

    document.querySelectorAll('.cart-count').forEach((badge) => {
        badge.textContent = String(store.cartCount);
    });
}

function bindHeaderLinks() {
    const routes = {
        'Trang chủ': 'index.html',
        'Sản phẩm': 'products.html',
        'Bộ sưu tập': 'collection.html',
        'Khuyến mãi': 'promotions.html',
        'Về chúng tôi': 'about.html',
    };

    document.querySelectorAll('.nav a').forEach((link) => {
        const route = routes[link.textContent.trim()];
        if (route) link.href = route;
    });

    document.querySelectorAll('.icon-button').forEach((button) => {
        const label = (button.getAttribute('aria-label') || '').toLowerCase();
        if (button.tagName === 'BUTTON') {
            if (label.includes('tìm')) button.dataset.route = 'search.html';
            if (label.includes('tài khoản')) button.dataset.route = 'account-profile.html';
            if (label.includes('giỏ')) button.dataset.route = 'cart.html';
            button.addEventListener('click', () => {
                if (button.dataset.route) window.location.href = button.dataset.route;
            });
        }
    });

    document.querySelectorAll('.topbar .logo').forEach((logo) => {
        logo.href = 'index.html';
    });

    if (window.matchMedia('(max-width: 640px)').matches && document.querySelector('.topbar-inner')) {
        const topActions = document.querySelector('.topbar-inner .actions');
        if (topActions && !document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'mobile-menu-toggle';
            toggle.setAttribute('aria-label', 'Mở menu');
            toggle.innerHTML = '<span></span>';

            const menu = document.createElement('nav');
            menu.className = 'mobile-menu';
            menu.setAttribute('aria-label', 'Điều hướng di động');

            document.querySelectorAll('.nav a').forEach((link) => {
                const item = document.createElement('a');
                item.href = link.href;
                item.textContent = link.textContent;
                menu.append(item);
            });

            document.body.append(menu);
            topActions.prepend(toggle);

            toggle.addEventListener('click', () => {
                const open = menu.classList.toggle('is-open');
                toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
            });

            document.addEventListener('click', (event) => {
                if (!menu.contains(event.target) && !toggle.contains(event.target)) {
                    menu.classList.remove('is-open');
                    toggle.setAttribute('aria-label', 'Mở menu');
                }
            });
        }
    }
}

function bindAddToCart() {
    document.querySelectorAll('.add-cart').forEach((button) => {
        if (button.dataset.bound) return;
        button.dataset.bound = 'true';

        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            const detailQuantity = document.querySelector('.product-detail .quantity span');
            const quantity = detailQuantity ? Number(detailQuantity.textContent) : 1;
            updateCartCount(quantity);
            button.classList.add('is-added');
            showToast('Đã thêm sản phẩm vào giỏ hàng');

            window.setTimeout(() => button.classList.remove('is-added'), 500);
        });
    });
}

function bindQuantity() {
    document.querySelectorAll('.quantity').forEach((quantity) => {
        const value = quantity.querySelector('span');
        const buttons = quantity.querySelectorAll('button');

        buttons.forEach((button, index) => {
            button.addEventListener('click', () => {
                const current = Number(value.textContent);
                value.textContent = String(index === 0 ? Math.max(1, current - 1) : current + 1);
            });
        });
    });
}

function bindOptions() {
    document.querySelectorAll('.size-button').forEach((button) => {
        button.addEventListener('click', () => {
            button.parentElement.querySelectorAll('.size-button').forEach((item) => item.classList.remove('active'));
            button.classList.add('active');
        });
    });

    document.querySelectorAll('.color').forEach((button) => {
        button.addEventListener('click', () => {
            button.parentElement.querySelectorAll('.color').forEach((item) => item.classList.remove('active'));
            button.classList.add('active');

            const label = button.closest('.option')?.querySelector('.option-label strong');
            if (label) label.textContent = button.getAttribute('aria-label') || label.textContent;
        });
    });

    document.querySelectorAll('.wish-button').forEach((button) => {
        button.addEventListener('click', () => {
            button.classList.toggle('is-active');
            showToast(button.classList.contains('is-active') ? 'Đã lưu vào danh sách yêu thích' : 'Đã bỏ khỏi danh sách yêu thích');
        });
    });

    document.querySelectorAll('.tab-nav button').forEach((button) => {
        button.addEventListener('click', () => {
            button.parentElement.querySelectorAll('button').forEach((item) => item.classList.remove('active'));
            button.classList.add('active');
        });
    });
}

function bindCart() {
    document.querySelectorAll('.cart-item .delete').forEach((button) => {
        button.addEventListener('click', () => {
            const item = button.closest('.cart-item');
            item?.remove();
            updateCartCount(-1);
            showToast('Đã xóa sản phẩm khỏi giỏ hàng');
        });
    });

    document.querySelectorAll('.option-row input[type="radio"]').forEach((radio) => {
        radio.addEventListener('change', () => {
            radio.closest('.panel')?.querySelectorAll('.option-row').forEach((row) => row.classList.remove('active'));
            radio.closest('.option-row')?.classList.add('active');
        });
    });
}

function bindProductLinks() {
    document.querySelectorAll('.product-card').forEach((card) => {
        card.addEventListener('click', (event) => {
            if (event.target.closest('button, a')) return;

            const title = card.querySelector('strong')?.textContent || '';
            if (title && document.querySelector('.product-detail')) return;
            window.location.href = 'product-detail.html';
        });
    });

    document.querySelectorAll('.hero-button').forEach((button) => {
        button.addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    });
}

updateCartCount();
bindHeaderLinks();
bindAddToCart();
bindQuantity();
bindOptions();
bindCart();
bindProductLinks();
