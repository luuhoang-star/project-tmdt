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
    showAdminToast.timer = window.setTimeout(
        () => toast.classList.remove('is-visible'),
        2200,
    );
}

function openConfirm(message, onConfirm, confirmLabel = 'Xóa') {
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
    confirm.querySelector('.admin-confirm-delete').textContent = confirmLabel;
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

function bindAdminLogin() {
    document.querySelectorAll('.password-row button').forEach((button) => {
        button.addEventListener('click', () => {
            const input = button.parentElement?.querySelector('input');
            if (!input) return;
            input.type = input.type === 'password' ? 'text' : 'password';
            button.setAttribute(
                'aria-label',
                input.type === 'password' ? 'Hiện mật khẩu' : 'Ẩn mật khẩu',
            );
        });
    });

    document.querySelectorAll('.reset-card').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            showAdminToast('Đã gửi liên kết khôi phục mật khẩu');
        });
    });

    document.querySelectorAll('.login-card').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            window.location.href = 'dashboard.html';
        });
    });
}

function bindAdminNavigation() {
    document.querySelectorAll('.sidebar .menu').forEach((menu) => {
        if (menu.querySelector('a[href="activity.html"]')) return;
        const settingsLink = menu.querySelector('a[href="settings.html"]');
        if (!settingsLink) return;
        const activity = document.createElement('a');
        activity.href = 'activity.html';
        activity.innerHTML = '<span>Nhật ký</span>';
        settingsLink.before(activity);
    });

    document.querySelectorAll('.profile-chip').forEach((chip) => {
        chip.style.cursor = 'pointer';
        chip.setAttribute('title', 'Đăng xuất');
        chip.addEventListener('click', () => {
            if (document.title.includes('Đăng nhập')) return;
            window.location.href = 'login.html';
        });
    });
}

function bindAdminPagination() {
    document.querySelectorAll('.pagination a').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            if (
                link.textContent.includes('«') ||
                link.textContent.includes('»')
            )
                return;
            link.parentElement
                .querySelectorAll('a')
                .forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
            showAdminToast(`Đang mở trang ${link.textContent.trim()}`);
        });
    });
}

function bindAdminReportTabs() {
    document.querySelectorAll('.report-tabs a').forEach((tab) => {
        tab.addEventListener('click', (event) => {
            event.preventDefault();
            document
                .querySelectorAll('.report-tabs a')
                .forEach((item) => item.classList.remove('active'));
            tab.classList.add('active');
            showAdminToast(`Đang xem báo cáo ${tab.textContent.trim()}`);
        });
    });
}

function bindDetailParameters() {
    if (document.title.includes('Chi tiết khách hàng')) {
        const params = new URLSearchParams(window.location.search);
        const name = params.get('name');
        const code = params.get('code');
        if (name)
            document.querySelector('#customerName')?.replaceChildren(name);
        if (code) {
            const codeElement = document.querySelector('#customerCode');
            if (codeElement) codeElement.textContent = `${code} · Hoạt động`;
        }
    }

    if (document.title.includes('Chi tiết khuyến mãi')) {
        const code = new URLSearchParams(window.location.search).get('code');
        if (code) {
            const title = document.querySelector('.page-head h1');
            if (title) title.textContent = `Chi tiết mã ${code}`;
            const codeInput = document.querySelector('.coupon-form-grid input');
            if (codeInput) codeInput.value = code;
        }
    }
}

function bindAdminStaffActions() {
    const button = [
        ...document.querySelectorAll('.page-head .primary-button'),
    ].find((item) => item.textContent.includes('Thêm nhân viên'));
    if (!button) return;

    button.addEventListener('click', () => {
        let modal = document.querySelector('.admin-staff-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'admin-order-modal admin-staff-modal';
            modal.innerHTML = `
                <div class="admin-order-card" role="dialog" aria-modal="true">
                    <h2>Thêm nhân viên</h2>
                    <div class="admin-order-grid">
                        <label>Họ và tên<input value="Nhân viên mới"></label>
                        <label>Email đăng nhập<input type="email" value="nhanvien@menstyle.vn"></label>
                        <label>Số điện thoại<input type="tel" value="0900 000 000"></label>
                        <label>Vai trò<select><option>Quản lý đơn hàng</option><option>Nhân viên kho</option><option>Chăm sóc khách hàng</option><option>Quản trị viên</option></select></label>
                        <label>Trạng thái<select><option>Đang hoạt động</option><option>Tạm khóa</option></select></label>
                        <label>Mật khẩu tạm thời<input type="password" value="Temp123456"></label>
                        <label class="admin-order-full">Quyền truy cập<select multiple size="4"><option selected>Đơn hàng</option><option selected>Sản phẩm</option><option selected>Tồn kho</option><option>Khách hàng</option><option>Báo cáo</option><option>Cài đặt</option></select></label>
                    </div>
                    <div class="admin-order-actions"><button type="button" class="admin-order-cancel">Hủy</button><button type="button" class="admin-order-save">Tạo nhân viên</button></div>
                </div>
            `;
            document.body.append(modal);
        }
        modal.classList.add('is-visible');
        modal.querySelector('.admin-order-cancel').onclick = () =>
            modal.classList.remove('is-visible');
        modal.querySelector('.admin-order-save').onclick = () => {
            modal.classList.remove('is-visible');
            showAdminToast('Đã tạo nhân viên và gửi email kích hoạt');
        };
    });

    document.querySelectorAll('.icon-action').forEach((action) => {
        action.addEventListener('click', () =>
            showAdminToast('Đang mở phân quyền nhân viên'),
        );
    });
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
    button.innerHTML =
        '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>';
    topbar.prepend(button);

    button.addEventListener('click', () => {
        const open = sidebar.classList.toggle('is-open');
        button.setAttribute(
            'aria-label',
            open ? 'Đóng menu quản trị' : 'Mở menu quản trị',
        );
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
        bulk.innerHTML =
            '<span class="bulk-count">Đã chọn 0 mục</span><div class="bulk-actions"><button type="button" data-bulk="status">Cập nhật trạng thái</button><button type="button" data-bulk="delete">Xóa</button></div>';
        table.closest('.table-card').before(bulk);
    }

    const update = () => {
        const selected = items.filter((item) => item.checked).length;
        bulk.classList.toggle('is-visible', selected > 0);
        bulk.querySelector('.bulk-count').textContent =
            `Đã chọn ${selected} mục`;
        master.checked = selected === items.length;
        master.indeterminate = selected > 0 && selected < items.length;
    };

    master.addEventListener('change', () => {
        items.forEach((item) => (item.checked = master.checked));
        update();
    });

    items.forEach((item) => item.addEventListener('change', update));

    bulk.querySelector('[data-bulk="delete"]').addEventListener('click', () => {
        openConfirm('Bạn có chắc muốn xóa các mục đã chọn?', () => {
            items
                .filter((item) => item.checked)
                .forEach((item) => item.closest('tr')?.remove());
            bulk.classList.remove('is-visible');
            showAdminToast('Đã xóa mục đã chọn');
        });
    });

    bulk.querySelector('[data-bulk="status"]').addEventListener('click', () => {
        let modal = document.querySelector('.admin-status-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'admin-order-modal admin-status-modal';
            modal.innerHTML = `
                <div class="admin-order-card" role="dialog" aria-modal="true">
                    <h2>Cập nhật trạng thái hàng loạt</h2>
                    <div class="admin-order-grid">
                        <label class="admin-order-full">Trạng thái mới
                            <select id="bulkStatus">
                                <option>Chờ xác nhận</option><option>Đang xử lý</option><option>Đang giao</option><option>Hoàn thành</option><option>Đã hủy</option><option>Đang bán</option><option>Ngừng kinh doanh</option>
                            </select>
                        </label>
                    </div>
                    <div class="admin-order-actions"><button type="button" class="admin-order-cancel">Hủy</button><button type="button" class="admin-order-save">Cập nhật</button></div>
                </div>
            `;
            document.body.append(modal);
        }
        modal.classList.add('is-visible');
        modal.querySelector('.admin-order-cancel').onclick = () =>
            modal.classList.remove('is-visible');
        modal.querySelector('.admin-order-save').onclick = () => {
            const statusValue = modal.querySelector('#bulkStatus').value;
            items
                .filter((item) => item.checked)
                .forEach((item) => {
                    const status = item.closest('tr')?.querySelector('.status');
                    if (status) status.textContent = statusValue;
                });
            modal.classList.remove('is-visible');
            showAdminToast(
                `Đã cập nhật trạng thái ${items.filter((item) => item.checked).length} mục`,
            );
        };
    });
}

function openAdminEditModal(button) {
    const row = button.closest('tr');
    if (!row) return;

    const nameCell = row.querySelector('td:nth-child(2)');
    const currentName =
        nameCell?.querySelector('strong')?.textContent?.trim() ||
        nameCell?.textContent?.trim() ||
        '';
    const status =
        row.querySelector('.status')?.textContent?.trim() || 'Đang sử dụng';

    let modal = document.querySelector('.admin-edit-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'admin-order-modal admin-edit-modal';
        modal.innerHTML = `
            <div class="admin-order-card" role="dialog" aria-modal="true">
                <h2>Chỉnh sửa mục</h2>
                <div class="admin-order-grid">
                    <label class="admin-order-full">Tên / Giá trị
                        <input id="editName" value="">
                    </label>
                    <label class="admin-order-full">Trạng thái
                        <select id="editStatus">
                            <option>Đang sử dụng</option><option>Đang hiển thị</option><option>Đang hoạt động</option><option>Đang bán</option><option>Ẩn</option><option>Tạm khóa</option>
                        </select>
                    </label>
                </div>
                <div class="admin-order-actions"><button type="button" class="admin-order-cancel">Hủy</button><button type="button" class="admin-order-save">Lưu thay đổi</button></div>
            </div>
        `;
        document.body.append(modal);
    }

    modal.querySelector('#editName').value = currentName;
    const statusSelect = modal.querySelector('#editStatus');
    if ([...statusSelect.options].some((option) => option.value === status)) {
        statusSelect.value = status;
    }

    modal.classList.add('is-visible');
    modal.querySelector('.admin-order-cancel').onclick = () =>
        modal.classList.remove('is-visible');
    modal.querySelector('.admin-order-save').onclick = () => {
        const name = modal.querySelector('#editName').value.trim();
        if (!name) {
            showAdminToast('Vui lòng nhập tên hoặc giá trị');
            return;
        }
        const strong = nameCell?.querySelector('strong');
        if (strong) strong.textContent = name;
        else if (nameCell) nameCell.textContent = name;
        const statusElement = row.querySelector('.status');
        if (statusElement) statusElement.textContent = statusSelect.value;
        modal.classList.remove('is-visible');
        showAdminToast('Đã lưu thay đổi');
    };
}

function bindRowActions() {
    document.querySelectorAll('.icon-action').forEach((button) => {
        if (button.tagName !== 'BUTTON') return;
        const text = button.textContent.trim();
        if (['Duyệt', 'Ẩn', 'Sửa quyền', 'Điều chỉnh'].includes(text)) return;
        const html = button.innerHTML;
        if (html.includes('M4 20l4-1')) {
            button.addEventListener('click', (event) => {
                event.preventEvent?.();
                event.preventDefault();
                openAdminEditModal(button);
            });
            return;
        }
        button.addEventListener('click', (event) => {
            event.preventDefault();
            openConfirm('Bạn có chắc muốn xóa mục này?', () => {
                button.closest('tr')?.remove();
                showAdminToast('Đã xóa mục');
            });
        });
    });
}

function bindAdminOrderCreate() {
    const button = [...document.querySelectorAll('button')].find((item) =>
        item.textContent.includes('Tạo đơn'),
    );
    if (!button) return;

    button.addEventListener('click', () => {
        let modal = document.querySelector('.admin-order-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'admin-order-modal';
            modal.innerHTML = `
                <div class="admin-order-card" role="dialog" aria-modal="true">
                    <h2>Tạo đơn hàng</h2>
                    <div class="admin-order-grid">
                        <label>Khách hàng<input value="Nguyễn Văn A"></label>
                        <label>Số điện thoại<input value="0987 654 321"></label>
                        <label>Email<input type="email" value="nguyenvana@gmail.com"></label>
                        <label>Phương thức thanh toán<select><option>COD</option><option>VNPay</option><option>MoMo</option></select></label>
                        <label>Phương thức giao<select><option>Giao tiêu chuẩn</option><option>Giao hỏa tốc</option></select></label>
                        <label>Trạng thái<select><option>Chờ xác nhận</option><option>Đang xử lý</option><option>Đang giao</option></select></label>
                        <label class="admin-order-full">Địa chỉ giao hàng<textarea>123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</textarea></label>
                        <label>Sản phẩm<select><option>Áo thun basic cotton - M</option><option>Áo sơ mi oxford - L</option><option>Áo khoác bomber - L</option></select></label>
                        <label>Số lượng<input type="number" min="1" value="1"></label>
                        <label>Ghi chú đơn hàng<textarea></textarea></label>
                    </div>
                    <div class="admin-order-actions"><button type="button" class="admin-order-cancel">Hủy</button><button type="button" class="admin-order-save">Tạo đơn</button></div>
                </div>
            `;
            document.body.append(modal);
        }
        modal.classList.add('is-visible');
        modal.querySelector('.admin-order-cancel').onclick = () =>
            modal.classList.remove('is-visible');
        modal.querySelector('.admin-order-save').onclick = () => {
            modal.classList.remove('is-visible');
            showAdminToast('Đã tạo đơn hàng mới');
        };
    });
}

function bindAdminStockActions() {
    document.querySelectorAll('[data-stock-action]').forEach((button) => {
        button.addEventListener('click', () => {
            const row = button.closest('tr');
            const cells = row?.querySelectorAll('td');
            if (!cells || cells.length < 7) return;
            let modal = document.querySelector('.admin-stock-modal');
            if (!modal) {
                modal = document.createElement('div');
                modal.className = 'admin-order-modal admin-stock-modal';
                modal.innerHTML = `
                    <div class="admin-order-card" role="dialog" aria-modal="true">
                        <h2>Điều chỉnh tồn kho</h2>
                        <div class="admin-order-grid">
                            <label>Tồn kho<input id="stockQuantity" type="number" min="0"></label>
                            <label>Đã giữ<input id="stockReserved" type="number" min="0"></label>
                            <label class="admin-order-full">Mức cảnh báo<input id="stockAlert" type="number" min="0"></label>
                        </div>
                        <div class="admin-order-actions"><button type="button" class="admin-order-cancel">Hủy</button><button type="button" class="admin-order-save">Cập nhật</button></div>
                    </div>
                `;
                document.body.append(modal);
            }
            modal.querySelector('#stockQuantity').value =
                cells[2].textContent.trim();
            modal.querySelector('#stockReserved').value =
                cells[3].textContent.trim();
            modal.querySelector('#stockAlert').value =
                cells[5].textContent.trim();
            modal.classList.add('is-visible');
            modal.querySelector('.admin-order-cancel').onclick = () =>
                modal.classList.remove('is-visible');
            modal.querySelector('.admin-order-save').onclick = () => {
                const quantity = Math.max(
                    0,
                    Number(modal.querySelector('#stockQuantity').value || 0),
                );
                const reserved = Math.max(
                    0,
                    Number(modal.querySelector('#stockReserved').value || 0),
                );
                const alert = Math.max(
                    0,
                    Number(modal.querySelector('#stockAlert').value || 0),
                );
                cells[2].textContent = String(quantity);
                cells[3].textContent = String(reserved);
                cells[4].querySelector('strong').textContent = String(
                    Math.max(0, quantity - reserved),
                );
                cells[5].textContent = String(alert);
                modal.classList.remove('is-visible');
                showAdminToast('Đã điều chỉnh tồn kho');
            };
        });
    });
}

function bindAdminReviewActions() {
    document.querySelectorAll('button.icon-action').forEach((button) => {
        if (!['Duyệt', 'Ẩn'].includes(button.textContent.trim())) return;
        button.addEventListener('click', () => {
            const status = button.closest('tr')?.querySelector('.status');
            if (button.textContent.trim() === 'Duyệt') {
                if (status) {
                    status.className = 'status green';
                    status.textContent = 'Đã duyệt';
                }
                showAdminToast('Đã duyệt đánh giá');
            } else {
                showAdminToast('Đã ẩn đánh giá');
            }
        });
    });
}

function bindAdminOrderLinks() {
    document.querySelectorAll('.table-card tbody tr').forEach((row) => {
        const code = row.querySelector('td:nth-child(2) a')?.textContent.trim();
        if (!code) return;
        row.querySelectorAll(
            'a[href="order-detail.html"], a[href="#"]',
        ).forEach((link) => {
            if (link.getAttribute('href') === 'order-detail.html') {
                link.href = `order-detail.html?code=${encodeURIComponent(code)}`;
            }
        });
    });

    if (!document.querySelector('.detail-head')) return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (!code) return;

    const title = document.querySelector('.detail-head h1');
    if (title) title.textContent = `Chi tiết đơn hàng ${code}`;
    const infoCode = [...document.querySelectorAll('.detail-panel p')].find(
        (item) => item.textContent.trim().startsWith('Mã đơn:'),
    );
    if (infoCode) infoCode.innerHTML = `Mã đơn: <strong>${code}</strong>`;
}

function bindAdminSettings() {
    const panel = document.querySelector('.settings-panel');
    document.querySelectorAll('.settings-nav a').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            document
                .querySelectorAll('.settings-nav a')
                .forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
            const section = link.textContent.trim();
            if (!panel) return;

            const templates = {
                'Thanh toán': `
                    <h2>Phương thức thanh toán</h2>
                    <div class="fields">
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> Thanh toán khi nhận hàng (COD)</label>
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> VNPay</label>
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> MoMo</label>
                        <div class="field"><label>Mã merchant VNPay</label><input value="MENSTYLE-VNPAY"></div>
                        <div class="field"><label>Mã merchant MoMo</label><input value="MENSTYLE-MOMO"></div>
                    </div><div class="save-row"><button class="primary-button" type="button">Lưu thay đổi</button></div>
                `,
                'Vận chuyển': `
                    <h2>Phương thức vận chuyển</h2>
                    <div class="fields">
                        <div class="field"><label>Giao tiêu chuẩn</label><input type="number" value="30000"></div>
                        <div class="field"><label>Giao hỏa tốc nội thành</label><input type="number" value="60000"></div>
                        <div class="field"><label>Miễn phí vận chuyển từ đơn</label><input type="number" value="499000"></div>
                        <div class="field"><label>Đơn vị vận chuyển</label><input value="Giao Hàng Tiết Kiệm"></div>
                        <div class="field"><label>Mã API vận chuyển</label><input type="password" value="GHTK-ADMIN-KEY"></div>
                    </div><div class="save-row"><button class="primary-button" type="button">Lưu thay đổi</button></div>
                `,
                'Thông báo': `
                    <h2>Thông báo</h2>
                    <div class="fields">
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> Email khi có đơn hàng mới</label>
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> Email khi khách hủy đơn</label>
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> Cảnh báo tồn kho thấp</label>
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> Thông báo đánh giá mới</label>
                    </div><div class="save-row"><button class="primary-button" type="button">Lưu thay đổi</button></div>
                `,
                'Hệ thống': `
                    <h2>Hệ thống</h2>
                    <div class="fields">
                        <div class="field"><label>Múi giờ</label><input value="Asia/Ho_Chi_Minh"></div>
                        <div class="field"><label>Ngôn ngữ mặc định</label><input value="Tiếng Việt"></div>
                        <div class="field"><label>Mức tồn kho cảnh báo</label><input type="number" value="10"></div>
                        <label style="display:flex;gap:8px"><input type="checkbox" checked> Bảo trì cửa hàng tạm thời</label>
                    </div><div class="save-row"><button class="primary-button" type="button">Lưu thay đổi</button></div>
                `,
            };

            if (templates[section]) {
                panel.innerHTML = templates[section];
                panel
                    .querySelectorAll('button.primary-button')
                    .forEach((button) => {
                        button.addEventListener('click', () =>
                            showAdminToast(`Đã lưu mục ${section}`),
                        );
                    });
            }
        });
    });
}

function bindCreateForms() {
    document.querySelectorAll('.category-form').forEach((form) => {
        const button = [
            ...document.querySelectorAll('.page-head .primary-button'),
        ].find((item) => item.textContent.includes('Thêm danh mục'));
        button?.addEventListener('click', () => {
            form.style.display =
                form.style.display === 'none' ? 'block' : 'none';
        });
        form.addEventListener('submit', () => {
            showAdminToast('Đã lưu danh mục');
            form.style.display = 'none';
        });
    });

    document.querySelectorAll('.coupon-create-form').forEach((form) => {
        const button = [...document.querySelectorAll('button')].find((item) =>
            item.textContent.includes('Tạo mã'),
        );
        button?.addEventListener('click', () => {
            form.style.display =
                form.style.display === 'none' ? 'block' : 'none';
        });
        form.addEventListener('submit', () => {
            showAdminToast('Đã tạo mã giảm giá');
            form.style.display = 'none';
        });
    });
}

function bindAttributeTabs() {
    const page = document.querySelector('body');
    if (!page || !document.title.includes('Thuộc tính')) return;

    const links = document.querySelectorAll('.tabs a');
    const heading = document.querySelector('.page-head button');
    const table = document.querySelector('.table-card');
    if (!links.length || !heading || !table) return;

    links.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            links.forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
            const isColor = link.textContent.trim().includes('Màu');
            heading.textContent = isColor ? '+ Thêm màu sắc' : '+ Thêm size';

            const headers = table.querySelectorAll('thead th');
            const tbody = table.querySelector('tbody');
            if (isColor) {
                headers[1].textContent = 'Màu sắc';
                tbody.innerHTML = `
                    <tr><td>1</td><td><strong>Đen</strong> <span style="display:inline-block;width:12px;height:12px;margin-left:6px;border-radius:50%;background:#20242a"></span></td><td>#20242A</td><td><span class="status green">Đang sử dụng</span></td><td><div class="actions"><button class="icon-action">Sửa</button><button class="icon-action">Xóa</button></div></td></tr>
                    <tr><td>2</td><td><strong>Trắng</strong> <span style="display:inline-block;width:12px;height:12px;margin-left:6px;border:1px solid #ccd1d7;border-radius:50%;background:#fff"></span></td><td>#FFFFFF</td><td><span class="status green">Đang sử dụng</span></td><td><div class="actions"><button class="icon-action">Sửa</button><button class="icon-action">Xóa</button></div></td></tr>
                    <tr><td>3</td><td><strong>Xám</strong> <span style="display:inline-block;width:12px;height:12px;margin-left:6px;border-radius:50%;background:#9299a2"></span></td><td>#9299A2</td><td><span class="status green">Đang sử dụng</span></td><td><div class="actions"><button class="icon-action">Sửa</button><button class="icon-action">Xóa</button></div></td></tr>
                    <tr><td>4</td><td><strong>Xanh navy</strong> <span style="display:inline-block;width:12px;height:12px;margin-left:6px;border-radius:50%;background:#172235"></span></td><td>#172235</td><td><span class="status green">Đang sử dụng</span></td><td><div class="actions"><button class="icon-action">Sửa</button><button class="icon-action">Xóa</button></div></td></tr>
                `;
            } else {
                window.location.reload();
            }
        });
    });
}

function bindAdminDetailActions() {
    document.querySelectorAll('#lockCustomer').forEach((button) => {
        button.addEventListener('click', () =>
            openConfirm(
                'Khóa tài khoản khách hàng này?',
                () => {
                    button.textContent = 'Tài khoản đã khóa';
                    const code = document.querySelector('#customerCode');
                    if (code)
                        code.textContent = code.textContent.replace(
                            'Hoạt động',
                            'Đã khóa',
                        );
                    showAdminToast('Đã khóa tài khoản khách hàng');
                },
                'Khóa tài khoản',
            ),
        );
    });

    document.querySelectorAll('.coupon-detail').forEach(() => {});
}

function bindActivityExport() {
    const button = [
        ...document.querySelectorAll('.page-head .primary-button'),
    ].find((item) => item.textContent.includes('Xuất nhật ký'));
    button?.addEventListener('click', () =>
        showAdminToast('Đã chuẩn bị file nhật ký hoạt động'),
    );
}

function bindFilters() {
    const applyTableSearch = () => {
        const toolbar = document.querySelector('.toolbar');
        const table = document.querySelector('.table-card table');
        if (!toolbar || !table) return;

        const searchInput = toolbar.querySelector('.toolbar-search input');
        const query = searchInput?.value.trim().toLowerCase() || '';
        const filters = [...toolbar.querySelectorAll('.admin-filter-select')];
        table.querySelectorAll('tbody tr').forEach((row) => {
            const text = row.textContent.toLowerCase();
            const matchesSearch = !query || text.includes(query);
            const matchesFilters = filters.every((filter) => {
                const value = filter.value;
                return value === 'Tất cả' || text.includes(value.toLowerCase());
            });
            row.style.display = matchesSearch && matchesFilters ? '' : 'none';
        });

        const visible = [...table.querySelectorAll('tbody tr')].filter(
            (row) => row.style.display !== 'none',
        ).length;
        if (searchInput)
            searchInput.setAttribute('aria-label', `${visible} kết quả`);
    };

    document.querySelectorAll('.toolbar-search input').forEach((input) => {
        input.addEventListener('input', applyTableSearch);
    });

    document.querySelectorAll('.topbar .search input').forEach((input) => {
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                const query = input.value.trim();
                if (query) showAdminToast(`Tìm kiếm toàn hệ thống: ${query}`);
            }
        });
    });

    document
        .querySelectorAll('.toolbar-right .filter-button')
        .forEach((button) => {
            const label = button.textContent.replace('⌄', '').trim();
            if (!label.includes(':')) return;

            const field = label.split(':')[0].trim();
            const options =
                field === 'Thanh toán'
                    ? ['Tất cả', 'COD', 'VNPay', 'MoMo']
                    : field === 'Trạng thái'
                      ? [
                            'Tất cả',
                            'Chờ xác nhận',
                            'Đang xử lý',
                            'Đang giao',
                            'Hoàn thành',
                            'Đã hủy',
                            'Đang bán',
                            'Đang hiển thị',
                        ]
                      : field === 'Danh mục'
                        ? [
                              'Tất cả',
                              'Áo thun',
                              'Áo sơ mi',
                              'Áo khoác',
                              'Quần dài',
                              'Quần short',
                          ]
                        : null;

            if (!options) return;

            const select = document.createElement('select');
            select.className = 'admin-filter-select filter-button';
            select.setAttribute('aria-label', field);
            options.forEach((option) => {
                const item = document.createElement('option');
                item.textContent =
                    option === 'Tất cả' ? `${field}: Tất cả` : option;
                item.value = option;
                select.append(item);
            });
            select.addEventListener('change', applyTableSearch);
            button.replaceWith(select);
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
bindCreateForms();
bindAttributeTabs();
bindAdminOrderCreate();
bindAdminStockActions();
bindAdminReviewActions();
bindAdminSettings();
bindAdminOrderLinks();
bindAdminLogin();
bindAdminNavigation();
bindAdminPagination();
bindAdminReportTabs();
bindDetailParameters();
bindAdminStaffActions();
bindAdminDetailActions();
bindActivityExport();
