function showAdminToast(message) {
    let toast = document.querySelector('.admin-toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'admin-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.append(toast);
    }

    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(showAdminToast.timer);
    showAdminToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function openConfirm(message, onConfirm) {
    let confirm = document.querySelector('.admin-confirm');

    if (!confirm) {
        confirm = document.createElement('div');
        confirm.className = 'admin-confirm';
        confirm.innerHTML = `
            <div class="admin-confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
                <h2 id="confirm-title">Xác nhận thao tác</h2>
                <p></p>
                <div class="admin-confirm-actions">
                    <button type="button" class="admin-confirm-cancel">Hủy</button>
                    <button type="button" class="admin-confirm-delete">Xóa</button>
                </div>
            </div>
        `;
        document.body.append(confirm);
    }

    confirm.querySelector('p').textContent = message;
    confirm.classList.add('is-visible');

    const cancel = confirm.querySelector('.admin-confirm-cancel');
    const remove = confirm.querySelector('.admin-confirm-delete');

    const close = () => confirm.classList.remove('is-visible');
    cancel.onclick = close;
    remove.onclick = () => {
        close();
        onConfirm();
    };
    confirm.onclick = (event) => {
        if (event.target === confirm) close();
    };
}

function bindMobileSidebar() {
    if (!window.matchMedia('(max-width: 760px)').matches) return;
    if (document.querySelector('.mobile-admin-toggle')) return;

    const topbar = document.querySelector('.topbar');
    const sidebar = document.querySelector('.sidebar');
    if (!topbar || !sidebar) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mobile-admin-toggle';
    button.setAttribute('aria-label', 'Mở menu quản trị');
    button.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>';
    topbar.prepend(button);

    button.addEventListener('click', () => {
        const open = sidebar.classList.toggle('is-open');
        button.setAttribute('aria-label', open ? 'Đóng menu quản trị' : 'Mở menu quản trị');
    });

    document.addEventListener('click', (event) => {
        if (!sidebar.contains(event.target) && !button.contains(event.target)) {
            sidebar.classList.remove('is-open');
        }
    });
}

function bindBulkSelection() {
    const table = document.querySelector('.table-card table');
    if (!table) return;

    const master = table.querySelector('thead input[type="checkbox"]');
    const items = [...table.querySelectorAll('tbody input[type="checkbox"]')];
    if (!master || !items.length) return;

    let bulk = document.querySelector('.bulk-bar');
    if (!bulk) {
        bulk = document.createElement('div');
        bulk.className = 'bulk-bar';
        bulk.innerHTML = '<span class="bulk-count">Đã chọn 0 mục</span><div class="bulk-actions"><button type="button" data-bulk="status">Cập nhật trạng thái</button><button type="button" data-bulk="delete">Xóa</button></div>';
        table.closest('.table-card').before(bulk);
    }

    const update = () => {
        const selected = items.filter((item) => item.checked).length;
        bulk.classList.toggle('is-visible', selected > 0);
        bulk.querySelector('.bulk-count').textContent = `Đã chọn ${selected} mục`;
        master.checked = selected === items.length;
        master.indeterminate = selected > 0 && selected < items.length;
    };

    master.addEventListener('change', () => {
        items.forEach((item) => item.checked = master.checked);
        update();
    });

    items.forEach((item) => item.addEventListener('change', update));

    bulk.querySelector('[data-bulk="delete"]').addEventListener('click', () => {
        openConfirm('Bạn có chắc muốn xóa các mục đã chọn?', () => {
            items.filter((item) => item.checked).forEach((item) => item.closest('tr')?.remove());
            bulk.classList.remove('is-visible');
            showAdminToast('Đã xóa mục đã chọn');
        });
    });

    bulk.querySelector('[data-bulk="status"]').addEventListener('click', () => {
        showAdminToast('Đã sẵn sàng cập nhật trạng thái');
    });
}

function bindRowActions() {
    document.querySelectorAll('.icon-action').forEach((button) => {
        if (button.tagName !== 'BUTTON') return;
        button.addEventListener('click', (event) => {
            event.preventDefault();
            openConfirm('Bạn có chắc muốn xóa mục này?', () => {
                button.closest('tr')?.remove();
                showAdminToast('Đã xóa mục');
            });
        });
    });
}

function bindFilters() {
    document.querySelectorAll('.toolbar-search input, .topbar .search input').forEach((input) => {
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                showAdminToast(`Đang tìm: ${input.value || 'tất cả dữ liệu'}`);
            }
        });
    });

    document.querySelectorAll('.filter-button').forEach((button) => {
        button.addEventListener('click', () => {
            showAdminToast('Bộ lọc đã sẵn sàng');
        });
    });

    document.querySelectorAll('form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            showAdminToast('Đã lưu thay đổi');
        });
    });
}

bindMobileSidebar();
bindBulkSelection();
bindRowActions();
bindFilters();
