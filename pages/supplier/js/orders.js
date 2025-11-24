// orders.js - إدارة الطلبات للمورد

// بيانات الطلبات (محاكاة لقاعدة البيانات)
let orders = [
    {
        id: 'ORD-2023-0012',
        customer: 'شركة التقنية المتطورة',
        date: '2023-11-15',
        amount: 1250,
        status: 'pending',
        paymentMethod: 'تحويل بنكي',
        shippingAddress: 'الرياض، حي العليا، شارع الملك فهد',
        customerPhone: '+966500123456',
        items: [
            { name: 'أسمنت مقاوم للكبريتات', quantity: 20, price: 45, total: 900 },
            { name: 'طوب أحمر عازل', quantity: 100, price: 1.2, total: 120 },
            { name: 'رمل ناعم', quantity: 5, price: 46, total: 230 }
        ],
        shipping: 50,
        discount: 0
    },
    {
        id: 'ORD-2023-0011',
        customer: 'مؤسسة البناء الحديث',
        date: '2023-11-14',
        amount: 3450,
        status: 'confirmed',
        paymentMethod: 'بطاقة ائتمان',
        shippingAddress: 'جدة، حي الصفا، شارع الأمير سلطان',
        customerPhone: '+966511234567',
        items: [
            { name: 'بلاط سيراميك مقاس 60×60', quantity: 30, price: 85, total: 2550 },
            { name: 'أسمنت بورتلاندي عادي', quantity: 20, price: 40, total: 800 }
        ],
        shipping: 100,
        discount: 0
    },
    {
        id: 'ORD-2023-0010',
        customer: 'أحمد محمد',
        date: '2023-11-13',
        amount: 850,
        status: 'processing',
        paymentMethod: 'نقدي عند الاستلام',
        shippingAddress: 'الدمام، حي الشاطئ، شارع الملك خالد',
        customerPhone: '+966522345678',
        items: [
            { name: 'طوب أحمر عازل', quantity: 500, price: 1.2, total: 600 },
            { name: 'أسمنت مقاوم للكبريتات', quantity: 5, price: 45, total: 225 }
        ],
        shipping: 25,
        discount: 0
    },
    {
        id: 'ORD-2023-0009',
        customer: 'مكتب المهندس خالد',
        date: '2023-11-12',
        amount: 2100,
        status: 'shipped',
        paymentMethod: 'تحويل بنكي',
        shippingAddress: 'الرياض، حي النخيل، شارع العروبة',
        customerPhone: '+966533456789',
        items: [
            { name: 'بلاط سيراميك مقاس 60×60', quantity: 20, price: 85, total: 1700 },
            { name: 'غراء سيراميك', quantity: 10, price: 40, total: 400 }
        ],
        shipping: 0,
        discount: 0
    },
    {
        id: 'ORD-2023-0008',
        customer: 'شركة المستقبل للإنشاءات',
        date: '2023-11-10',
        amount: 5200,
        status: 'delivered',
        paymentMethod: 'بطاقة ائتمان',
        shippingAddress: 'الرياض، حي الملقا، شارع الثمامة',
        customerPhone: '+966544567890',
        items: [
            { name: 'أسمنت بورتلاندي عادي', quantity: 100, price: 40, total: 4000 },
            { name: 'رمل ناعم', quantity: 20, price: 46, total: 920 },
            { name: 'حصى بناء', quantity: 5, price: 56, total: 280 }
        ],
        shipping: 0,
        discount: 0
    },
    {
        id: 'ORD-2023-0007',
        customer: 'عبدالله السليم',
        date: '2023-11-08',
        amount: 750,
        status: 'cancelled',
        paymentMethod: 'نقدي عند الاستلام',
        shippingAddress: 'الخبر، حي الروضة، شارع الملك عبدالله',
        customerPhone: '+966555678901',
        items: [
            { name: 'طوب أحمر عازل', quantity: 500, price: 1.2, total: 600 },
            { name: 'غراء سيراميك', quantity: 3, price: 50, total: 150 }
        ],
        shipping: 0,
        discount: 0
    }
];

// متغيرات التطبيق
let currentPage = 1;
const ordersPerPage = 5;
let filteredOrders = [...orders];

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    initOrdersPage();
    setupOrdersEventListeners();
    renderOrdersTable();
    updateOrdersCount();
});

// تهيئة صفحة الطلبات
function initOrdersPage() {
    console.log('تهيئة صفحة إدارة الطلبات...');
    
    // تحديث العلامة النشطة في القائمة
    updateActiveNavLink();
    
    // تعيين تاريخ اليوم كقيمة افتراضية لحقول التاريخ
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date-to').value = today;
    
    // تعيين تاريخ قبل أسبوع كقيمة افتراضية
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    document.getElementById('date-from').value = oneWeekAgo.toISOString().split('T')[0];
}

// إعداد مستمعي الأحداث
function setupOrdersEventListeners() {
    // فلترة الطلبات
    document.getElementById('apply-filters').addEventListener('click', applyFilters);
    document.getElementById('reset-filters').addEventListener('click', resetFilters);
    
    // تصدير البيانات
    document.getElementById('export-orders').addEventListener('click', exportOrders);
    
    // تحديث القائمة
    document.getElementById('refresh-orders').addEventListener('click', refreshOrders);
    
    // التحديد الكلي
    document.getElementById('select-all').addEventListener('change', toggleSelectAll);
    
    // ترقيم الصفحات
    document.getElementById('prev-page').addEventListener('click', goToPrevPage);
    document.getElementById('next-page').addEventListener('click', goToNextPage);
    
    // إغلاق نافذة التفاصيل
    document.getElementById('close-modal').addEventListener('click', closeOrderDetails);
    
    // إغلاق النافذة عند النقر خارجها
    document.getElementById('order-details-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeOrderDetails();
        }
    });
}

// تحديث الرابط النشط في القائمة
function updateActiveNavLink() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === 'orders.html') {
            link.classList.add('active');
        }
    });
}

// تطبيق الفلترة
function applyFilters() {
    const statusFilter = document.getElementById('status-filter').value;
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;
    const searchTerm = document.getElementById('search-order').value.toLowerCase();
    
    filteredOrders = orders.filter(order => {
        // فلترة حسب الحالة
        if (statusFilter && order.status !== statusFilter) {
            return false;
        }
        
        // فلترة حسب التاريخ
        if (dateFrom && order.date < dateFrom) {
            return false;
        }
        
        if (dateTo && order.date > dateTo) {
            return false;
        }
        
        // فلترة حسب البحث
        if (searchTerm) {
            const matchesId = order.id.toLowerCase().includes(searchTerm);
            const matchesCustomer = order.customer.toLowerCase().includes(searchTerm);
            if (!matchesId && !matchesCustomer) {
                return false;
            }
        }
        
        return true;
    });
    
    currentPage = 1;
    renderOrdersTable();
    updateOrdersCount();
}

// إعادة تعيين الفلترة
function resetFilters() {
    document.getElementById('status-filter').value = '';
    document.getElementById('date-from').value = '';
    document.getElementById('date-to').value = '';
    document.getElementById('search-order').value = '';
    
    filteredOrders = [...orders];
    currentPage = 1;
    renderOrdersTable();
    updateOrdersCount();
}

// تحديث عدد الطلبات
function updateOrdersCount() {
    const totalElement = document.getElementById('orders-total');
    totalElement.textContent = `إجمالي الطلبات: ${filteredOrders.length}`;
    
    // إظهار/إخفاء حالة عدم وجود طلبات
    const emptyState = document.getElementById('empty-state');
    if (filteredOrders.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
}

// عرض جدول الطلبات
function renderOrdersTable() {
    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = '';
    
    // حساب الطلبات للصفحة الحالية
    const startIndex = (currentPage - 1) * ordersPerPage;
    const endIndex = startIndex + ordersPerPage;
    const currentOrders = filteredOrders.slice(startIndex, endIndex);
    
    if (currentOrders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 20px;">
                    لا توجد طلبات تطابق معايير البحث
                </td>
            </tr>
        `;
        updatePagination();
        return;
    }
    
    // إضافة الطلبات إلى الجدول
    currentOrders.forEach(order => {
        const row = document.createElement('tr');
        
        // تحديد نص الحالة
        let statusText = '';
        let statusClass = '';
        
        switch(order.status) {
            case 'pending':
                statusText = 'قيد الانتظار';
                statusClass = 'status-pending';
                break;
            case 'confirmed':
                statusText = 'تم التأكيد';
                statusClass = 'status-confirmed';
                break;
            case 'processing':
                statusText = 'قيد التجهيز';
                statusClass = 'status-processing';
                break;
            case 'shipped':
                statusText = 'تم الشحن';
                statusClass = 'status-shipped';
                break;
            case 'delivered':
                statusText = 'تم التسليم';
                statusClass = 'status-delivered';
                break;
            case 'cancelled':
                statusText = 'ملغى';
                statusClass = 'status-cancelled';
                break;
        }
        
        row.innerHTML = `
            <td>
                <input type="checkbox" class="order-checkbox" data-order-id="${order.id}">
            </td>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${formatDate(order.date)}</td>
            <td>${order.amount.toLocaleString()} دينار</td>
            <td>
                <span class="status-badge ${statusClass}">${statusText}</span>
            </td>
            <td>
                <button class="btn btn-primary view-order" data-order-id="${order.id}">
                    <i class="fas fa-eye"></i> عرض
                </button>
                <button class="btn btn-outline order-actions" data-order-id="${order.id}">
                    <i class="fas fa-cog"></i> إجراءات
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    // إضافة مستمعي الأحداث للأزرار الجديدة
    document.querySelectorAll('.view-order').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            showOrderDetails(orderId);
        });
    });
    
    document.querySelectorAll('.order-actions').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            showOrderActions(orderId);
        });
    });
    
    document.querySelectorAll('.order-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', updateSelectAllState);
    });
    
    updatePagination();
}

// تحديث ترقيم الصفحات
function updatePagination() {
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    document.getElementById('current-page').textContent = currentPage;
    document.getElementById('total-pages').textContent = totalPages;
    
    // تعطيل أزرار التصفح عند الحاجة
    document.getElementById('prev-page').disabled = currentPage === 1;
    document.getElementById('next-page').disabled = currentPage === totalPages || totalPages === 0;
}

// الانتقال للصفحة السابقة
function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderOrdersTable();
    }
}

// الانتقال للصفحة التالية
function goToNextPage() {
    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderOrdersTable();
    }
}

// تنسيق التاريخ
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', options);
}

// عرض تفاصيل الطلب
function showOrderDetails(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    // تعبئة البيانات في النافذة
    document.getElementById('modal-order-id').textContent = order.id;
    document.getElementById('modal-customer-name').textContent = order.customer;
    document.getElementById('modal-order-date').textContent = formatDate(order.date);
    document.getElementById('modal-payment-method').textContent = order.paymentMethod;
    document.getElementById('modal-shipping-address').textContent = order.shippingAddress;
    document.getElementById('modal-customer-phone').textContent = order.customerPhone;
    
    // تحديث حالة الطلب
    let statusText = '';
    let statusClass = '';
    
    switch(order.status) {
        case 'pending':
            statusText = 'قيد الانتظار';
            statusClass = 'status-pending';
            break;
        case 'confirmed':
            statusText = 'تم التأكيد';
            statusClass = 'status-confirmed';
            break;
        case 'processing':
            statusText = 'قيد التجهيز';
            statusClass = 'status-processing';
            break;
        case 'shipped':
            statusText = 'تم الشحن';
            statusClass = 'status-shipped';
            break;
        case 'delivered':
            statusText = 'تم التسليم';
            statusClass = 'status-delivered';
            break;
        case 'cancelled':
            statusText = 'ملغى';
            statusClass = 'status-cancelled';
            break;
    }
    
    document.getElementById('modal-order-status').innerHTML = `<span class="status-badge ${statusClass}">${statusText}</span>`;
    
    // تعبئة المنتجات
    const itemsContainer = document.getElementById('modal-order-items');
    itemsContainer.innerHTML = '';
    
    order.items.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <div>الكمية: ${item.quantity}</div>
            </div>
            <div>
                <div>${item.price.toLocaleString()} دينار × ${item.quantity}</div>
                <strong>${item.total.toLocaleString()} دينار</strong>
            </div>
        `;
        itemsContainer.appendChild(itemElement);
    });
    
    // تحديث المبالغ
    document.getElementById('modal-subtotal').textContent = (order.amount - order.shipping + order.discount).toLocaleString() + ' دينار';
    document.getElementById('modal-shipping').textContent = order.shipping.toLocaleString() + ' دينار';
    document.getElementById('modal-discount').textContent = order.discount.toLocaleString() + ' دينار';
    document.getElementById('modal-total').textContent = order.amount.toLocaleString() + ' دينار';
    
    // تحديث أزرار الإجراءات
    const actionsContainer = document.getElementById('modal-action-buttons');
    actionsContainer.innerHTML = '';
    
    switch(order.status) {
        case 'pending':
            actionsContainer.innerHTML = `
                <button class="btn btn-success confirm-order" data-order-id="${order.id}">
                    <i class="fas fa-check"></i> تأكيد الطلب
                </button>
                <button class="btn btn-danger cancel-order" data-order-id="${order.id}">
                    <i class="fas fa-times"></i> رفض الطلب
                </button>
            `;
            break;
        case 'confirmed':
            actionsContainer.innerHTML = `
                <button class="btn btn-primary process-order" data-order-id="${order.id}">
                    <i class="fas fa-cogs"></i> بدء التجهيز
                </button>
            `;
            break;
        case 'processing':
            actionsContainer.innerHTML = `
                <button class="btn btn-primary ship-order" data-order-id="${order.id}">
                    <i class="fas fa-shipping-fast"></i> تأكيد الشحن
                </button>
            `;
            break;
        case 'shipped':
            actionsContainer.innerHTML = `
                <button class="btn btn-success deliver-order" data-order-id="${order.id}">
                    <i class="fas fa-box"></i> تأكيد التسليم
                </button>
            `;
            break;
        case 'delivered':
        case 'cancelled':
            // لا توجد إجراءات متاحة
            break;
    }
    
    // إضافة مستمعي الأحداث للأزرار الجديدة
    document.querySelectorAll('.confirm-order').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            updateOrderStatus(orderId, 'confirmed');
        });
    });
    
    document.querySelectorAll('.cancel-order').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            updateOrderStatus(orderId, 'cancelled');
        });
    });
    
    document.querySelectorAll('.process-order').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            updateOrderStatus(orderId, 'processing');
        });
    });
    
    document.querySelectorAll('.ship-order').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            updateOrderStatus(orderId, 'shipped');
        });
    });
    
    document.querySelectorAll('.deliver-order').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            updateOrderStatus(orderId, 'delivered');
        });
    });
    
    // عرض النافذة
    document.getElementById('order-details-modal').style.display = 'flex';
}

// إغلاق نافذة التفاصيل
function closeOrderDetails() {
    document.getElementById('order-details-modal').style.display = 'none';
}

// تحديث حالة الطلب
function updateOrderStatus(orderId, newStatus) {
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) return;
    
    orders[orderIndex].status = newStatus;
    
    // تحديث البيانات المصفاة أيضًا
    const filteredOrderIndex = filteredOrders.findIndex(o => o.id === orderId);
    if (filteredOrderIndex !== -1) {
        filteredOrders[filteredOrderIndex].status = newStatus;
    }
    
    // إعادة عرض الجدول وإغلاق النافذة
    renderOrdersTable();
    closeOrderDetails();
    
    // عرض رسالة نجاح
    showNotification('تم تحديث حالة الطلب بنجاح', 'success');
    
    // تسجيل الحدث
    logEvent('update_order_status', { orderId: orderId, newStatus: newStatus });
}

// عرض إجراءات الطلب
function showOrderActions(orderId) {
    // في التطبيق الحقيقي، يمكن فتح قائمة منبثقة بمزيد من الإجراءات
    alert(`إجراءات إضافية للطلب: ${orderId}\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم عرض قائمة بالإجراءات الإضافية.`);
    
    // تسجيل الحدث
    logEvent('view_order_actions', { orderId: orderId });
}

// التحديد الكلي
function toggleSelectAll() {
    const isChecked = document.getElementById('select-all').checked;
    document.querySelectorAll('.order-checkbox').forEach(checkbox => {
        checkbox.checked = isChecked;
    });
}

// تحديث حالة التحديد الكلي
function updateSelectAllState() {
    const checkboxes = document.querySelectorAll('.order-checkbox');
    const allChecked = Array.from(checkboxes).every(checkbox => checkbox.checked);
    const someChecked = Array.from(checkboxes).some(checkbox => checkbox.checked);
    
    const selectAll = document.getElementById('select-all');
    selectAll.checked = allChecked;
    selectAll.indeterminate = someChecked && !allChecked;
}

// تصدير البيانات
function exportOrders() {
    // في التطبيق الحقيقي، سيتم إنشاء ملف Excel أو PDF
    alert('جاري تصدير بيانات الطلبات...\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم إنشاء ملف يحتوي على بيانات الطلبات.');
    
    // تسجيل الحدث
    logEvent('export_orders');
}

// تحديث القائمة
function refreshOrders() {
    // محاكاة جلب بيانات جديدة من الخادم
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        renderOrdersTable();
        showNotification('تم تحديث بيانات الطلبات بنجاح', 'success');
        
        // تسجيل الحدث
        logEvent('refresh_orders');
    }, 1000);
}

// إظهار الإشعارات (مأخوذ من supplier.js)
function showNotification(message, type = 'info') {
    // استخدام الدالة من supplier.js إذا كانت متاحة
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
        return;
    }
    
    // تنفيذ بدائي إذا لم تكن الدالة متاحة
    alert(`${type === 'success' ? '✅' : 'ℹ️'} ${message}`);
}

// تسجيل الأحداث (مأخوذ من supplier.js)
function logEvent(eventName, eventData = {}) {
    if (typeof window.logEvent === 'function') {
        window.logEvent(eventName, eventData);
    } else {
        console.log(`تم تسجيل الحدث: ${eventName}`, eventData);
    }
}

// إظهار مؤشر التحميل (مأخوذ من supplier.js)
function showLoading() {
    if (typeof window.showLoading === 'function') {
        window.showLoading();
    }
}

// إخفاء مؤشر التحميل (مأخوذ من supplier.js)
function hideLoading() {
    if (typeof window.hideLoading === 'function') {
        window.hideLoading();
    }
}