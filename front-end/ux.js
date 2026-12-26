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
    showToast.timer = window.setTimeout(
        () => toast.classList.remove('is-visible'),
        2200,
    );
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
            if (label.includes('tài khoản'))
                button.dataset.route = 'account-profile.html';
            if (label.includes('giỏ')) button.dataset.route = 'cart.html';
            if (!label) {
                const html = button.innerHTML;
                if (html.includes('cx="11"') || html.includes('m16 16'))
                    button.dataset.route = 'search.html';
                else if (html.includes('cx="12"') && html.includes('M5.5 20'))
                    button.dataset.route = 'account-profile.html';
                else if (html.includes('M3 5h2'))
                    button.dataset.route = 'cart.html';
            }
            button.addEventListener('click', () => {
                if (button.dataset.route)
                    window.location.href = button.dataset.route;
            });
        }
    });

    document.querySelectorAll('.topbar .logo').forEach((logo) => {
        logo.href = 'index.html';
    });

    if (
        window.matchMedia('(max-width: 640px)').matches &&
        document.querySelector('.topbar-inner')
    ) {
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
                toggle.setAttribute(
                    'aria-label',
                    open ? 'Đóng menu' : 'Mở menu',
                );
            });

            document.addEventListener('click', (event) => {
                if (
                    !menu.contains(event.target) &&
                    !toggle.contains(event.target)
                ) {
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
            const detailQuantity = document.querySelector(
                '.product-detail .quantity span',
            );
            const quantity = detailQuantity
                ? Number(detailQuantity.textContent)
                : 1;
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
                value.textContent = String(
                    index === 0 ? Math.max(1, current - 1) : current + 1,
                );
            });
        });
    });
}

function bindOptions() {
    document.querySelectorAll('.size-button').forEach((button) => {
        button.addEventListener('click', () => {
            button.parentElement
                .querySelectorAll('.size-button')
                .forEach((item) => item.classList.remove('active'));
            button.classList.add('active');
        });
    });

    document.querySelectorAll('.color').forEach((button) => {
        button.addEventListener('click', () => {
            button.parentElement
                .querySelectorAll('.color')
                .forEach((item) => item.classList.remove('active'));
            button.classList.add('active');

            const label = button
                .closest('.option')
                ?.querySelector('.option-label strong');
            if (label)
                label.textContent =
                    button.getAttribute('aria-label') || label.textContent;
        });
    });

    document.querySelectorAll('.wish-button').forEach((button) => {
        button.addEventListener('click', () => {
            button.classList.toggle('is-active');
            showToast(
                button.classList.contains('is-active')
                    ? 'Đã lưu vào danh sách yêu thích'
                    : 'Đã bỏ khỏi danh sách yêu thích',
            );
        });
    });

    document.querySelectorAll('.tab-nav button').forEach((button) => {
        button.addEventListener('click', () => {
            button.parentElement
                .querySelectorAll('button')
                .forEach((item) => item.classList.remove('active'));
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
            if (typeof recalculateCart === 'function') recalculateCart();
        });
    });

    document
        .querySelectorAll('.option-row input[type="radio"]')
        .forEach((radio) => {
            radio.addEventListener('change', () => {
                radio
                    .closest('.panel')
                    ?.querySelectorAll('.option-row')
                    .forEach((row) => row.classList.remove('active'));
                radio.closest('.option-row')?.classList.add('active');
            });
        });
}

function bindActionLinks() {
    const routes = {
        'Xem tất cả': 'products.html',
        'Xem tất cả →': 'products.html',
        'Tiếp tục mua sắm': 'products.html',
        '← Tiếp tục mua sắm': 'products.html',
        'Theo dõi đơn hàng': 'order-detail.html?code=MS2405019&status=pending',
        'Giỏ hàng': 'cart.html',
        'Áo thun': 'products.html',
        'Áo sơ mi': 'products.html',
        'Áo khoác': 'products.html',
        'Quần dài': 'products.html',
        'Quần short': 'products.html',
        'Đăng xuất': 'login.html',
    };

    document.querySelectorAll('a[href="#"], .category-card').forEach((link) => {
        const key = link.textContent.trim().replace(/\s+/g, ' ');
        const route = routes[key];
        if (route) link.href = route;
    });

    document.querySelectorAll('.category-card').forEach((card) => {
        card.href = 'products.html';
    });
}

function bindForms() {
    document.querySelectorAll('.subscribe').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const input = form.querySelector('input');
            if (input && input.value.trim()) {
                showToast('Đăng ký nhận tin thành công');
                input.value = '';
            } else {
                showToast('Vui lòng nhập email');
            }
        });
    });

    document.querySelectorAll('.add-address').forEach((button) => {
        button.addEventListener('click', () => {
            showToast('Chức năng thêm địa chỉ đang mở');
        });
    });
}

function bindOrderDetails() {
    if (!document.querySelector('.detail-card')) return;

    const params = new URLSearchParams(window.location.search);
    const code = params.get('code') || 'MS2405019';
    const status = params.get('status') || 'pending';

    const orders = {
        MS2405019: {
            date: '22/12/2026',
            status: 'Chờ xác nhận',
            statusText: 'Chờ xác nhận',
            subtitle: '22/12',
            productTitle: 'Áo thun basic cotton',
            variant: 'Màu: Đen · Size: M · SL: 1',
            productPrice: '199.000đ',
            total: '578.000đ',
            subtotal: '598.000đ',
            shipping: '30.000đ',
            discount: '-50.000đ',
            secondProduct: true,
        },
        MS2406009: {
            date: '01/05/2026',
            status: 'Đang giao',
            statusText: 'Đang giao',
            subtitle: '02/05',
            productTitle: 'Áo thun thể thao',
            variant: 'Màu: Đen · Size: L · SL: 1',
            productPrice: '299.000đ',
            total: '329.000đ',
            subtotal: '299.000đ',
            shipping: '30.000đ',
            discount: null,
            secondProduct: false,
        },
        MS2404987: {
            date: '28/04/2026',
            status: 'Hoàn thành',
            statusText: 'Hoàn thành',
            subtitle: '30/04',
            productTitle: 'Áo khoác bomber',
            variant: 'Màu: Đen · Size: L · SL: 1',
            productPrice: '699.000đ',
            total: '699.000đ',
            subtotal: '699.000đ',
            shipping: '0đ',
            discount: null,
            secondProduct: false,
        },
    };

    const order = orders[code];
    if (!order) return;

    document.querySelector('.breadcrumb strong')?.replaceChildren(`#${code}`);
    const title = document.querySelector('.detail-head h1');
    const date = document.querySelector('.detail-head p');
    const statusLabel = document.querySelector('.status-top span');
    if (title) title.textContent = `Đơn hàng #${code}`;
    if (date) date.textContent = `Ngày đặt: ${order.date}`;
    if (statusLabel) statusLabel.textContent = order.statusText;

    const steps = document.querySelectorAll('.track-step');
    if (status === 'pending') {
        steps.forEach((step, index) =>
            step.classList.toggle('done', index === 0),
        );
    } else if (status === 'shipping') {
        steps.forEach((step, index) =>
            step.classList.toggle('done', index <= 2),
        );
    } else if (status === 'completed') {
        steps.forEach((step) => step.classList.add('done'));
    }

    const productName = document.querySelector('.detail-name strong');
    const productVariant = document.querySelector('.detail-name span');
    const productPrice = document.querySelector('.detail-price');
    if (productName) productName.textContent = order.productTitle;
    if (productVariant) productVariant.textContent = order.variant;
    if (productPrice) productPrice.textContent = order.productPrice;

    const summaryRows = document.querySelector('.summary-lines');
    if (summaryRows) {
        summaryRows.innerHTML = `
            <div class="summary-row"><span>Tạm tính</span><strong>${order.subtotal}</strong></div>
            ${order.discount ? `<div class="summary-row"><span>Giảm giá</span><strong>${order.discount}</strong></div>` : ''}
            <div class="summary-row"><span>Phí vận chuyển</span><strong>${order.shipping}</strong></div>
        `;
    }

    const total = document.querySelector('.total-row span');
    if (total) total.textContent = order.total;
    const productHeading = document.querySelector('.product-section h2');
    if (productHeading)
        productHeading.textContent = order.secondProduct
            ? 'Sản phẩm (2)'
            : 'Sản phẩm (1)';

    if (order.secondProduct) {
        const existingSecond = document.querySelector(
            '.detail-product[data-extra="true"]',
        );
        if (!existingSecond) {
            const firstProduct = document.querySelector('.detail-product');
            const secondProduct = document.createElement('article');
            secondProduct.className = 'detail-product';
            secondProduct.dataset.extra = 'true';
            secondProduct.innerHTML = `
                <div class="detail-thumb"><img src="../public/images/menstyle/product-oxford.jpg" alt="Áo sơ mi oxford"></div>
                <div class="detail-name"><strong>Áo sơ mi oxford</strong><span>Màu: Trắng · Size: L · SL: 1</span></div>
                <div class="detail-price">399.000đ</div>
            `;
            firstProduct?.insertAdjacentElement('afterend', secondProduct);
        }
    }
}

function bindAuthForms() {
    document.querySelectorAll('.auth-card').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const submit = form.querySelector('button[type="submit"]');
            if (submit?.textContent.includes('Đăng nhập')) {
                window.location.href = 'account-profile.html';
            } else if (submit?.textContent.includes('Đăng ký')) {
                window.location.href = 'account-profile.html';
            }
        });
    });

    document.querySelectorAll('.reset-card').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            showToast('Đã gửi liên kết đặt lại mật khẩu');
        });
    });
}

function bindAccountTabs() {
    const tabs = document.querySelectorAll('.orders-panel .tabs button');
    if (!tabs.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach((item) => item.classList.remove('active'));
            tab.classList.add('active');

            const label = tab.textContent;
            document.querySelectorAll('.order-row').forEach((row) => {
                const status = row
                    .querySelector('.order-status')
                    ?.textContent.trim();
                const show =
                    label.startsWith('Tất cả') ||
                    (label.startsWith('Chờ') && status === 'Chờ xác nhận') ||
                    (label.startsWith('Đang') && status === 'Đang giao') ||
                    (label.startsWith('Hoàn') && status === 'Hoàn thành');
                row.style.display = show ? 'grid' : 'none';
            });
        });
    });
}

function bindFooterLinks() {
    const routes = {
        'Giới thiệu': 'about.html',
        'Liên hệ': 'about.html',
        'Cửa hàng': 'about.html#stores',
        'Câu hỏi thường gặp': 'faq.html',
        'Chính sách mua hàng': 'policy.html#purchase',
        'Mua hàng': 'policy.html#purchase',
        'Chính sách đổi trả': 'policy.html#returns',
        'Đổi trả': 'policy.html#returns',
        'Chính sách bảo mật': 'policy.html#privacy',
        'Bảo mật': 'policy.html#privacy',
        'Vận chuyển': 'policy.html#shipping',
        'Điều khoản': 'policy.html#terms',
    };

    document.querySelectorAll('footer a').forEach((link) => {
        const route = routes[link.textContent.trim()];
        if (route) link.href = route;
    });
}

function bindProductFilters() {
    const filters = document.querySelector('.filters');
    const grid = document.querySelector('.product-grid');
    if (!filters || !grid) return;

    const categoryInputs = [
        ...filters.querySelectorAll('.checkbox-list input[type="checkbox"]'),
    ];
    const sizeButtons = [...filters.querySelectorAll('.size-grid [data-size]')];
    const colorInputs = [
        ...filters.querySelectorAll('.color-grid input[type="checkbox"]'),
    ];
    const priceInput = filters.querySelector('#priceFilter');
    const resetButton = filters.querySelector('.filter-reset');
    const countLabel = document.querySelector('.catalog-result-count');

    const formatVnd = (value) =>
        `${new Intl.NumberFormat('vi-VN').format(Number(value))}đ`;

    const applyFilters = () => {
        const categories = categoryInputs
            .filter((input) => input.checked)
            .map((input) => input.value);
        const sizes = sizeButtons
            .filter((button) => button.classList.contains('active'))
            .map((button) => button.dataset.size);
        const colors = colorInputs
            .filter((input) => input.checked)
            .map((input) => input.value);
        const maxPrice = priceInput ? Number(priceInput.value) : 1000000;

        const priceLabel = filters.querySelector(
            '.price-values span:last-child',
        );
        if (priceLabel) priceLabel.textContent = formatVnd(maxPrice);

        let visibleCount = 0;
        grid.querySelectorAll('.product-card').forEach((card) => {
            const category = card.dataset.category || '';
            const cardPrice = Number(card.dataset.price || 0);
            const cardSizes = (card.dataset.sizes || '').split(/\s+/);
            const cardColors = (card.dataset.colors || '').split(',');

            const matchCategory =
                categories.length === 0 || categories.includes(category);
            const matchSize =
                sizes.length === 0 ||
                sizes.some((size) => cardSizes.includes(size));
            const matchColor =
                colors.length === 0 ||
                colors.some((color) => cardColors.includes(color));
            const matchPrice = cardPrice <= maxPrice;
            const visible =
                matchCategory && matchSize && matchColor && matchPrice;

            card.style.display = visible ? '' : 'none';
            if (visible) visibleCount++;
        });

        if (countLabel) countLabel.textContent = `(${visibleCount} sản phẩm)`;
    };

    categoryInputs.forEach((input) =>
        input.addEventListener('change', applyFilters),
    );
    colorInputs.forEach((input) =>
        input.addEventListener('change', applyFilters),
    );
    priceInput?.addEventListener('input', applyFilters);

    sizeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            button.classList.toggle('active');
            applyFilters();
        });
    });

    resetButton?.addEventListener('click', () => {
        categoryInputs.forEach((input) => (input.checked = false));
        colorInputs.forEach((input) => (input.checked = false));
        sizeButtons.forEach((button) => button.classList.remove('active'));
        if (priceInput) priceInput.value = '1000000';
        applyFilters();
    });

    applyFilters();
}

function bindMobileFilters() {
    const toggle = document.querySelector('.filter-toggle');
    const filters = document.querySelector('.filters');
    const backdrop = document.querySelector('.filter-backdrop');

    if (!toggle || !filters || !backdrop) return;

    const setOpen = (open) => {
        filters.classList.toggle('is-open', open);
        backdrop.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Đóng bộ lọc' : 'Mở bộ lọc');
        document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => {
        setOpen(!filters.classList.contains('is-open'));
    });

    backdrop.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setOpen(false);
    });

    window
        .matchMedia('(min-width: 641px)')
        .addEventListener('change', (event) => {
            if (event.matches) setOpen(false);
        });
}

function openShopModal(title, fieldsHtml, submitLabel, onSubmit) {
    let modal = document.querySelector('.shop-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'shop-modal';
        modal.innerHTML = `
            <div class="shop-modal-card" role="dialog" aria-modal="true">
                <h2></h2>
                <form class="shop-modal-form"></form>
                <div class="shop-modal-actions">
                    <button type="button" class="shop-modal-cancel">Hủy</button>
                    <button type="button" class="shop-modal-submit"></button>
                </div>
            </div>
        `;
        document.body.append(modal);
    }
    modal.querySelector('h2').textContent = title;
    modal.querySelector('.shop-modal-form').innerHTML = fieldsHtml;
    modal.querySelector('.shop-modal-submit').textContent = submitLabel;
    modal.classList.add('is-visible');
    modal.querySelector('.shop-modal-cancel').onclick = () =>
        modal.classList.remove('is-visible');
    modal.querySelector('.shop-modal-submit').onclick = () => {
        if (onSubmit(modal.querySelector('.shop-modal-form')) !== false) {
            modal.classList.remove('is-visible');
        }
    };
}

function bindSearchActions() {
    const form = document.querySelector('.search-box');
    if (!form) return;

    const grid = document.querySelector('.product-grid');
    const input = form.querySelector('input');
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const query = input?.value.trim().toLowerCase() || '';
        let count = 0;
        grid?.querySelectorAll('.product-card').forEach((card) => {
            const matches =
                !query || card.textContent.toLowerCase().includes(query);
            card.style.display = matches ? '' : 'none';
            if (matches) count++;
        });
        showToast(
            query
                ? `Tìm thấy ${count} sản phẩm cho "${query}"`
                : 'Hiển thị tất cả sản phẩm',
        );
    });
}

function bindCouponActions() {
    document.querySelectorAll('.coupon-card button').forEach((button) => {
        button.addEventListener('click', async () => {
            const code = button
                .closest('.coupon-card')
                ?.querySelector('strong')
                ?.textContent.trim();
            if (!code) return;
            try {
                await navigator.clipboard.writeText(code);
            } catch {}
            button.textContent = 'Đã sao chép';
            showToast(`Đã sao chép mã ${code}`);
            window.setTimeout(() => (button.textContent = 'Sao chép'), 1800);
        });
    });

    const couponForm = document.querySelector('.coupon');
    if (couponForm) {
        couponForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const input = couponForm.querySelector('input');
            const code = input?.value.trim().toUpperCase();
            const valid = ['MEN50K', 'FREESHIP', 'NEW15'];
            if (!valid.includes(code)) {
                showToast('Mã giảm giá không hợp lệ');
                return;
            }

            localStorage.setItem('menstyle-coupon', code);
            const discount = couponForm
                .closest('.summary')
                ?.querySelector('.discount-red strong');
            if (discount)
                discount.textContent =
                    code === 'MEN50K'
                        ? '-50.000đ'
                        : code === 'NEW15'
                          ? '-15%'
                          : '-30.000đ';
            showToast(`Đã áp dụng mã ${code}`);
        });
    }
}

function bindCartActions() {
    document.querySelectorAll('.cart-item').forEach((item) => {
        const quantity = item.querySelector('.quantity');
        if (!quantity) return;
        const value = quantity.querySelector('span');
        const buttons = quantity.querySelectorAll('button');
        buttons.forEach((button, index) => {
            button.addEventListener('click', () => {
                const current = Number(value.textContent);
                value.textContent = String(
                    index === 0 ? Math.max(1, current - 1) : current + 1,
                );
                recalculateCart();
            });
        });
    });

    document.querySelectorAll('.cart-item .check').forEach((checkbox) => {
        checkbox.addEventListener('change', recalculateCart);
    });
}

function parseMoney(value) {
    return Number(String(value).replace(/[^\d]/g, '')) || 0;
}

function formatMoney(value) {
    return `${new Intl.NumberFormat('vi-VN').format(value)}đ`;
}

function recalculateCart() {
    let subtotal = 0;
    document.querySelectorAll('.cart-item').forEach((item) => {
        if (item.style.display === 'none') return;
        const checkbox = item.querySelector('.check');
        if (checkbox && !checkbox.checked) return;
        const price = parseMoney(
            item.querySelector('.item-price strong')?.textContent,
        );
        const qty = Number(
            item.querySelector('.quantity span')?.textContent || 1,
        );
        subtotal += price * qty;
    });

    const discountText = document
        .querySelector('.summary .discount-red strong')
        ?.textContent.trim();
    let discount = parseMoney(discountText);
    if (discountText?.includes('%')) discount = Math.round(subtotal * 0.15);
    const shipping = subtotal > 0 ? 30000 : 0;
    const summary = document.querySelector('.summary');
    if (!summary) return;
    const rows = summary.querySelectorAll('.summary-row strong');
    if (rows[0]) rows[0].textContent = formatMoney(subtotal);
    if (rows[1])
        rows[1].textContent = discountText?.startsWith('-')
            ? `-${formatMoney(discount)}`
            : '-0đ';
    if (rows[2]) rows[2].textContent = formatMoney(shipping);
    const total = summary.querySelector('.total span');
    if (total)
        total.textContent = formatMoney(
            Math.max(0, subtotal - discount + shipping),
        );
}

function bindCheckoutActions() {
    document
        .querySelectorAll('.option-row input[name="shipping"]')
        .forEach((radio) => {
            radio.addEventListener('change', () => {
                const shipping = radio
                    .closest('.option-row')
                    ?.textContent.includes('hỏa tốc')
                    ? 60000
                    : 30000;
                const shippingRow = [
                    ...document.querySelectorAll('.summary-row'),
                ]
                    .find((row) => row.textContent.includes('Phí vận chuyển'))
                    ?.querySelector('strong');
                if (shippingRow)
                    shippingRow.textContent = formatMoney(shipping);
                const totalRow = document.querySelector('.total span');
                if (totalRow) {
                    const temp = parseMoney(
                        [...document.querySelectorAll('.summary-row')]
                            .find((row) => row.textContent.includes('Tạm tính'))
                            ?.querySelector('strong')?.textContent,
                    );
                    const discount = parseMoney(
                        [...document.querySelectorAll('.summary-row')]
                            .find((row) => row.textContent.includes('Giảm'))
                            ?.querySelector('strong')?.textContent,
                    );
                    totalRow.textContent = formatMoney(
                        Math.max(0, temp - discount + shipping),
                    );
                }
            });
        });

    document
        .querySelector('.place-order')
        ?.addEventListener('click', (event) => {
            const fullName = document.querySelector(
                '.checkout-page input[type="text"]',
            );
            const phone = document.querySelector(
                '.checkout-page input[type="tel"]',
            );
            const detailAddress = document.querySelector(
                '.checkout-page input[placeholder="Số nhà, tên đường..."]',
            );
            if (
                (fullName && !fullName.value.trim()) ||
                (phone && !phone.value.trim()) ||
                (detailAddress && !detailAddress.value.trim())
            ) {
                event.preventDefault();
                showToast('Vui lòng nhập đầy đủ thông tin nhận hàng');
            }
        });
}

function bindAddressActions() {
    document.querySelectorAll('.add-address').forEach((button) => {
        button.addEventListener('click', () => {
            openShopModal(
                'Thêm địa chỉ mới',
                `
                    <div class="shop-field"><label>Loại địa chỉ</label><input name="type" value="Nhà riêng"></div>
                    <div class="shop-field"><label>Người nhận</label><input name="name" value="Nguyễn Văn A"></div>
                    <div class="shop-field"><label>Số điện thoại</label><input name="phone" value="0987 654 321"></div>
                    <div class="shop-field"><label>Địa chỉ</label><textarea name="address">123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</textarea></div>
                `,
                'Lưu địa chỉ',
                (_form) => {
                    const type = form
                        .querySelector('[name="type"]')
                        ?.value.trim();
                    const name = form
                        .querySelector('[name="name"]')
                        ?.value.trim();
                    const phone = form
                        .querySelector('[name="phone"]')
                        ?.value.trim();
                    const address = form
                        .querySelector('[name="address"]')
                        ?.value.trim();
                    if (!name || !phone || !address) {
                        showToast('Vui lòng nhập đầy đủ thông tin địa chỉ');
                        return false;
                    }
                    const panel = document.querySelector('.panel');
                    const addButton = document.querySelector('.add-address');
                    if (panel && addButton) {
                        const card = document.createElement('article');
                        card.className = 'address-card';
                        card.innerHTML = `<strong>${type || 'Địa chỉ'} · ${name}</strong><p>${phone}</p><p>${address}</p>`;
                        addButton.before(card);
                    }
                    showToast('Đã lưu địa chỉ mới');
                    return true;
                },
            );
        });
    });
}

function bindAccountActions() {
    document.querySelectorAll('.account-layout form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            showToast('Đã lưu thông tin tài khoản');
        });
    });

    document.querySelectorAll('.review-item button').forEach((button) => {
        button.addEventListener('click', () => {
            const title =
                button.closest('.review-item')?.querySelector('strong')
                    ?.textContent || 'sản phẩm';
            openShopModal(
                `Đánh giá ${title}`,
                `
                    <div class="shop-field"><label>Số sao</label><select name="rating"><option>5 sao</option><option>4 sao</option><option>3 sao</option><option>2 sao</option><option>1 sao</option></select></div>
                    <div class="shop-field"><label>Nội dung</label><textarea name="content" placeholder="Chia sẻ trải nghiệm của bạn"></textarea></div>
                `,
                'Gửi đánh giá',
                (_form) => {
                    showToast('Đánh giá đã được gửi');
                    button.textContent = 'Đã gửi';
                    return true;
                },
            );
        });
    });
}

function bindContactActions() {
    document.querySelectorAll('.contact').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            showToast('Đã gửi liên hệ. MENSTYLE sẽ phản hồi sớm');
            form.reset();
        });
    });
}

function bindWishlistActions() {
    document.querySelectorAll('.wishlist .product-card').forEach((card) => {
        if (card.querySelector('.wish-remove')) return;
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'wish-remove';
        remove.setAttribute('aria-label', 'Bỏ khỏi yêu thích');
        remove.textContent = '×';
        remove.addEventListener('click', (event) => {
            event.preventEvent?.();
            event.stopPropagation();
            card.remove();
            const heading = document.querySelector('.wishlist-heading h1');
            if (heading)
                heading.textContent = `Sản phẩm yêu thích (${document.querySelectorAll('.wishlist .product-card').length})`;
            showToast('Đã bỏ khỏi danh sách yêu thích');
        });
        card.append(remove);
    });
}

function bindProductDetailActions() {
    document.querySelectorAll('.thumb').forEach((thumb) => {
        thumb.addEventListener('click', () => {
            document
                .querySelectorAll('.thumb')
                .forEach((item) => item.classList.remove('active'));
            thumb.classList.add('active');
            const image = thumb.querySelector('img');
            const main = document.querySelector('.main-image img');
            if (image && main) main.src = image.src;
        });
    });

    document.querySelectorAll('.tab-nav button').forEach((button) => {
        button.addEventListener('click', () => {
            const content = document.querySelector('.tab-content');
            if (!content) return;
            const label = button.textContent.trim();
            if (label.includes('Thông số'))
                content.textContent =
                    'Chất liệu: 100% Cotton · Form: Regular Fit · Màu: Đen, Trắng, Xám · Size: S–XXL.';
            else if (label.includes('Đánh giá'))
                content.textContent =
                    '120 đánh giá · Đánh giá trung bình 4.8/5 · 96% khách hàng hài lòng.';
            else
                content.textContent =
                    'Chất liệu: 100% Cotton · Form: Regular Fit · Đặc điểm: Thoáng mát, thấm hút mồ hôi tốt, phù hợp mặc hàng ngày.';
        });
    });
}

function bindSortAndPagination() {
    const sort = document.querySelector('.sort-button');
    if (sort) {
        const options = [
            'Bán chạy nhất',
            'Giá tăng dần',
            'Giá giảm dần',
            'Mới nhất',
        ];
        let index = 0;
        sort.addEventListener('click', () => {
            index = (index + 1) % options.length;
            sort.textContent = `Sắp xếp: ${options[index]}`;
            const grid = document.querySelector('.product-grid');
            if (grid) {
                const cards = [...grid.querySelectorAll('.product-card')];
                if (options[index].includes('tăng')) {
                    cards.sort(
                        (a, b) =>
                            Number(a.dataset.price || 0) -
                            Number(b.dataset.price || 0),
                    );
                } else if (options[index].includes('giảm')) {
                    cards.sort(
                        (a, b) =>
                            Number(b.dataset.price || 0) -
                            Number(a.dataset.price || 0),
                    );
                }
                cards.forEach((card) => grid.append(card));
            }
            showToast(`Đã sắp xếp theo ${options[index].toLowerCase()}`);
        });
    }

    document.querySelectorAll('.pagination button').forEach((button) => {
        button.addEventListener('click', () => {
            document
                .querySelectorAll('.pagination button')
                .forEach((item) => item.classList.remove('active'));
            button.classList.add('active');
            showToast(`Đang mở trang ${button.textContent}`);
        });
    });
}

function bindAuthAndSocialActions() {
    document.querySelectorAll('.social-button').forEach((button) => {
        button.addEventListener('click', () =>
            showToast(
                `Đang kết nối ${button.textContent.trim().replace('Tiếp tục với ', '')}`,
            ),
        );
    });

    document
        .querySelectorAll('.forgot-password .reset-card, .reset-card')
        .forEach((form) => {
            form.addEventListener('submit', (event) => {
                event.preventDefault();
                showToast('Đã gửi liên kết đặt lại mật khẩu');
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
bindOrderDetails();
bindAuthForms();
bindAccountTabs();
bindMobileFilters();
bindProductFilters();
bindFooterLinks();
bindActionLinks();
bindForms();
bindProductLinks();
bindSearchActions();
bindCouponActions();
bindCartActions();
bindCheckoutActions();
bindAddressActions();
bindAccountActions();
bindContactActions();
bindWishlistActions();
bindProductDetailActions();
bindSortAndPagination();
bindAuthAndSocialActions();
