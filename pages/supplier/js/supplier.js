// supplier.js

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initSupplierDashboard();
    loadDashboardData();
    setupEventListeners();
    setupMobileMenu();
});

// تهيئة لوحة تحكم المورد
function initSupplierDashboard() {
    console.log('تهيئة لوحة تحكم المورد...');
    
    // تحديث وقت الترحيب
    updateWelcomeTime();
    
    // تحميل الإحصائيات
    loadStatistics();
    
    // تحميل الطلبات الحديثة
    loadRecentOrders();
    
    // تحميل المنتجات
    loadProducts();
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // مستمعي الأزرار العامة
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', handlePrimaryButtonClick);
    });
    
    // مستمعي أزرار الإجراءات في الجداول
    document.querySelectorAll('.btn-outline').forEach(button => {
        button.addEventListener('click', handleOutlineButtonClick);
    });
    
    // مستمعي أزرار التنقل
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // مستمعي أزرار الإشعارات
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', showNotifications);
    }
    
    // مستمعي أزرار إضافة منتج جديد
    const addProductBtn = document.querySelector('.btn-success');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', showAddProductModal);
    }
}

// إعداد القائمة المتنقلة للجوال
function setupMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
            
            // تغيير الأيقونة
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // إغلاق القائمة المتنقلة عند النقر على رابط
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 991) {
                navLinks.classList.remove('active');
                mobileMenuToggle.querySelector('i').classList.remove('fa-times');
                mobileMenuToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });
}

// تحديث وقت الترحيب
function updateWelcomeTime() {
    const welcomeElement = document.querySelector('.welcome-card h1');
    if (!welcomeElement) return;
    
    const now = new Date();
    const hours = now.getHours();
    let greeting = '';
    
    if (hours < 12) {
        greeting = 'صباح الخير';
    } else if (hours < 18) {
        greeting = 'مساء الخير';
    } else {
        greeting = 'مساء الخير';
    }
    
    const currentText = welcomeElement.textContent;
    if (!currentText.includes(greeting)) {
        welcomeElement.textContent = `${greeting}، ${currentText.split('، ')[1]}`;
    }
}

// تحميل بيانات لوحة التحكم
function loadDashboardData() {
    // محاكاة جلب البيانات من API
    setTimeout(() => {
        updateStatistics({
            newOrders: 15,
            processing: 8,
            completed: 32,
            totalRevenue: 5740
        });
        
        updateRecentOrders([
            {
                id: 'ORD-2023-0012',
                customer: 'شركة التقنية المتطورة',
                date: '15 نوفمبر 2023',
                amount: 1250,
                status: 'pending'
            },
            {
                id: 'ORD-2023-0011',
                customer: 'مؤسسة البناء الحديث',
                date: '14 نوفمبر 2023',
                amount: 3450,
                status: 'processing'
            },
            {
                id: 'ORD-2023-0010',
                customer: 'أحمد محمد',
                date: '13 نوفمبر 2023',
                amount: 850,
                status: 'completed'
            },
            {
                id: 'ORD-2023-0009',
                customer: 'مكتب المهندس خالد',
                date: '12 نوفمبر 2023',
                amount: 2100,
                status: 'shipped'
            }
        ]);
        
        updateProducts([
            {
                name: 'أسمنت مقاوم للكبريتات',
                category: 'مواد بناء',
                price: 45,
                stock: 120,
                image: '../../img/product1.jpg'
            },
            {
                name: 'طوب أحمر عازل',
                category: 'مواد بناء',
                price: 1.2,
                stock: 5000,
                image: '../../img/product2.jpg'
            },
            {
                name: 'بلاط سيراميك مقاس 60×60',
                category: 'مواد تشطيب',
                price: 85,
                stock: 320,
                image: '../../img/product3.jpg'
            }
        ]);
    }, 1000);
}

// تحميل الإحصائيات
function loadStatistics() {
    // في التطبيق الحقيقي، سيتم جلب البيانات من API
    console.log('جلب إحصائيات المورد...');
}

// تحديث الإحصائيات في الواجهة
function updateStatistics(data) {
    const statCards = document.querySelectorAll('.stat-card');
    
    if (statCards.length >= 4) {
        // تحديث الطلبات الجديدة
        statCards[0].querySelector('h3').textContent = data.newOrders;
        
        // تحديث قيد التجهيز
        statCards[1].querySelector('h3').textContent = data.processing;
        
        // تحديث المكتملة
        statCards[2].querySelector('h3').textContent = data.completed;
        
        // تحديث الأرباح
        statCards[3].querySelector('h3').textContent = `${data.totalRevenue.toLocaleString()} دينار`;
    }
}

// تحميل الطلبات الحديثة
function loadRecentOrders() {
    // في التطبيق الحقيقي، سيتم جلب البيانات من API
    console.log('جلب الطلبات الحديثة...');
}

// تحديث الطلبات الحديثة في الواجهة
function updateRecentOrders(orders) {
    const ordersTable = document.querySelector('.orders-table tbody');
    if (!ordersTable) return;
    
    // مسح المحتوى الحالي
    ordersTable.innerHTML = '';
    
    // إضافة الطلبات الجديدة
    orders.forEach(order => {
        const row = document.createElement('tr');
        
        // تحديد نص الحالة بناءً على القيمة
        let statusText = '';
        let statusClass = '';
        
        switch(order.status) {
            case 'pending':
                statusText = 'قيد الانتظار';
                statusClass = 'pending';
                break;
            case 'processing':
                statusText = 'قيد التجهيز';
                statusClass = 'processing';
                break;
            case 'completed':
                statusText = 'مكتمل';
                statusClass = 'completed';
                break;
            case 'shipped':
                statusText = 'تم الشحن';
                statusClass = 'shipped';
                break;
            default:
                statusText = 'قيد الانتظار';
                statusClass = 'pending';
        }
        
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.date}</td>
            <td>${order.amount.toLocaleString()} دينار</td>
            <td><span class="status ${statusClass}">${statusText}</span></td>
            <td>
                <button class="btn btn-primary" data-order-id="${order.id}">عرض التفاصيل</button>
            </td>
        `;
        
        ordersTable.appendChild(row);
    });
    
    // إضافة مستمعي الأحداث للأزرار الجديدة
    document.querySelectorAll('.orders-table .btn-primary').forEach(button => {
        button.addEventListener('click', function() {
            const orderId = this.getAttribute('data-order-id');
            showOrderDetails(orderId);
        });
    });
}

// تحميل المنتجات
function loadProducts() {
    // في التطبيق الحقيقي، سيتم جلب البيانات من API
    console.log('جلب منتجات المورد...');
}

// تحديث المنتجات في الواجهة
function updateProducts(products) {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;
    
    // مسح المحتوى الحالي
    productsGrid.innerHTML = '';
    
    // إضافة المنتجات الجديدة
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='../../img/default-product.jpg'">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <div class="product-price">${product.price} دينار / ${product.category.includes('بناء') ? 'كيس' : 'قطعة'}</div>
                <div class="product-stock">المخزون: ${product.stock.toLocaleString()} ${product.category.includes('بناء') ? 'كيس' : 'قطعة'}</div>
            </div>
            <div class="product-actions">
                <button class="btn btn-outline edit-product"><i class="fas fa-edit"></i> تعديل</button>
                <button class="btn btn-outline view-stats"><i class="fas fa-chart-line"></i> الإحصائيات</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // إضافة مستمعي الأحداث للأزرار الجديدة
    document.querySelectorAll('.edit-product').forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            editProduct(productName);
        });
    });
    
    document.querySelectorAll('.view-stats').forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            showProductStats(productName);
        });
    });
}

// معالجة النقر على أزرار التنقل
function handleNavigation(event) {
    event.preventDefault();
    const targetUrl = this.getAttribute('href');
    
    // إضافة تأثير تحميل
    showLoading();
    
    // محاكاة الانتقال إلى الصفحة الأخرى
    setTimeout(() => {
        hideLoading();
        window.location.href = targetUrl;
    }, 500);
}

// معالجة النقر على الأزرار الأساسية
function handlePrimaryButtonClick() {
    const buttonText = this.textContent.trim();
    
    if (buttonText.includes('عرض التفاصيل')) {
        const orderId = this.getAttribute('data-order-id');
        if (orderId) {
            showOrderDetails(orderId);
        }
    }
}

// معالجة النقر على الأزرار ذات الحدود
function handleOutlineButtonClick() {
    const buttonText = this.textContent.trim();
    
    if (buttonText.includes('تعديل')) {
        // معالجة تعديل المنتج
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        editProduct(productName);
    } else if (buttonText.includes('الإحصائيات')) {
        // معالجة عرض إحصائيات المنتج
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        showProductStats(productName);
    }
}

// عرض تفاصيل الطلب
function showOrderDetails(orderId) {
    console.log(`عرض تفاصيل الطلب: ${orderId}`);
    
    // في التطبيق الحقيقي، سيتم فتح نافذة منبثقة أو الانتقال إلى صفحة التفاصيل
    alert(`عرض تفاصيل الطلب: ${orderId}\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم عرض تفاصيل كاملة عن الطلب.`);
    
    // تسجيل الحدث في التحليلات
    logEvent('view_order_details', { orderId: orderId });
}

// تعديل المنتج
function editProduct(productName) {
    console.log(`تعديل المنتج: ${productName}`);
    
    // في التطبيق الحقيقي، سيتم فتح نموذج تعديل المنتج
    alert(`تعديل المنتج: ${productName}\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم فتح نموذج لتعديل تفاصيل المنتج.`);
    
    // تسجيل الحدث في التحليلات
    logEvent('edit_product', { productName: productName });
}

// عرض إحصائيات المنتج
function showProductStats(productName) {
    console.log(`عرض إحصائيات المنتج: ${productName}`);
    
    // في التطبيق الحقيقي، سيتم فتح نافذة مع إحصائيات المنتج
    alert(`عرض إحصائيات المنتج: ${productName}\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم عرض رسوم بيانية وإحصائيات عن أداء المنتج.`);
    
    // تسجيل الحدث في التحليلات
    logEvent('view_product_stats', { productName: productName });
}

// عرض الإشعارات
function showNotifications() {
    console.log('عرض الإشعارات');
    
    // في التطبيق الحقيقي، سيتم فتح قائمة الإشعارات
    alert('عرض قائمة الإشعارات\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم عرض قائمة بالإشعارات غير المقروءة.');
    
    // إعادة تعيين عداد الإشعارات
    const notificationCount = document.querySelector('.notification-count');
    if (notificationCount) {
        notificationCount.style.display = 'none';
    }
    
    // تسجيل الحدث في التحليلات
    logEvent('view_notifications');
}

// عرض نموذج إضافة منتج جديد
function showAddProductModal() {
    console.log('فتح نموذج إضافة منتج جديد');
    
    // في التطبيق الحقيقي، سيتم فتح نافذة منبثقة لإضافة منتج
    alert('فتح نموذج إضافة منتج جديد\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم فتح نموذج لإدخال تفاصيل المنتج الجديد.');
    
    // تسجيل الحدث في التحليلات
    logEvent('add_new_product');
}

// عرض مؤشر التحميل
function showLoading() {
    // إنشاء عنصر التحميل إذا لم يكن موجوداً
    let loadingElement = document.querySelector('.loading-overlay');
    
    if (!loadingElement) {
        loadingElement = document.createElement('div');
        loadingElement.className = 'loading-overlay';
        loadingElement.innerHTML = `
            <div class="loading-spinner">
                <i class="fas fa-spinner fa-spin"></i>
                <p>جاري التحميل...</p>
            </div>
        `;
        
        // إضافة تنسيقات التحميل
        const style = document.createElement('style');
        style.textContent = `
            .loading-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(255, 255, 255, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            }
            .loading-spinner {
                text-align: center;
                color: #2c5aa0;
            }
            .loading-spinner i {
                font-size: 3rem;
                margin-bottom: 1rem;
            }
            .loading-spinner p {
                font-size: 1.2rem;
                margin: 0;
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(loadingElement);
    }
    
    loadingElement.style.display = 'flex';
}

// إخفاء مؤشر التحميل
function hideLoading() {
    const loadingElement = document.querySelector('.loading-overlay');
    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
}

// تسجيل الأحداث (لمحاكاة نظام التحليلات)
function logEvent(eventName, eventData = {}) {
    console.log(`تم تسجيل الحدث: ${eventName}`, eventData);
    
    // في التطبيق الحقيقي، سيتم إرسال البيانات إلى نظام التحليلات
    // مثل Google Analytics أو نظام مخصص
}

// تحديث البيانات تلقائياً كل دقيقة
setInterval(() => {
    console.log('تحديث بيانات لوحة التحكم تلقائياً...');
    loadDashboardData();
}, 60000);

// إضافة تأثيرات للبطاقات عند التمرير
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // مراقبة البطاقات لإضافة تأثيرات الظهور
    document.querySelectorAll('.stat-card, .product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// تهيئة تأثيرات التمرير عند تحميل الصفحة
window.addEventListener('load', setupScrollAnimations);

// إدارة حالة التطبيق
const SupplierApp = {
    currentView: 'dashboard',
    userData: null,
    orders: [],
    products: [],
    
    // تغيير العرض الحالي
    setCurrentView(view) {
        this.currentView = view;
        this.updateUI();
    },
    
    // تحديث واجهة المستخدم بناءً على العرض الحالي
    updateUI() {
        // في التطبيق الحقيقي، سيتم تحديث الواجهة بناءً على العرض الحالي
        console.log(`تم تغيير العرض إلى: ${this.currentView}`);
    },
    
    // تسجيل خروج المستخدم
    logout() {
        console.log('تسجيل خروج المورد...');
        
        // في التطبيق الحقيقي، سيتم إرسال طلب تسجيل الخروج إلى الخادم
        // ثم إعادة التوجيه إلى صفحة تسجيل الدخول
        
        showLoading();
        setTimeout(() => {
            hideLoading();
            window.location.href = '../login/login.html';
        }, 1000);
    }
};

// جعل كائن التطبيق متاحاً globally للاستخدام في وحدة التحكم
window.SupplierApp = SupplierApp;

// إضافة وظيفة تسجيل الخروج لقائمة المستخدم
document.addEventListener('DOMContentLoaded', function() {
    const logoutLink = document.querySelector('.user-dropdown a[href*="login"]');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            SupplierApp.logout();
        });
    }
});

// التعامل مع أخطاء الشبكة
window.addEventListener('online', function() {
    console.log('تم استعادة الاتصال بالإنترنت');
    showNotification('تم استعادة الاتصال بالإنترنت', 'success');
});

window.addEventListener('offline', function() {
    console.log('فقد الاتصال بالإنترنت');
    showNotification('فقد الاتصال بالإنترنت. يرجى التحقق من اتصالك.', 'error');
});

// عرض الإشعارات
function showNotification(message, type = 'info') {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // إضافة تنسيقات الإشعارات
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            left: 20px;
            right: 20px;
            background: white;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            padding: 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 10000;
            transform: translateY(-100px);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .notification.show {
            transform: translateY(0);
            opacity: 1;
        }
        .notification-success {
            border-right: 4px solid #28a745;
        }
        .notification-error {
            border-right: 4px solid #dc3545;
        }
        .notification-info {
            border-right: 4px solid #17a2b8;
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .notification-success .notification-content i {
            color: #28a745;
        }
        .notification-error .notification-content i {
            color: #dc3545;
        }
        .notification-info .notification-content i {
            color: #17a2b8;
        }
        .notification-close {
            background: none;
            border: none;
            color: #6c757d;
            cursor: pointer;
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // عرض الإشعار
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // إغلاق الإشعار تلقائياً بعد 5 ثوان
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
    
    // إغلاق الإشعار عند النقر على زر الإغلاق
    notification.querySelector('.notification-close').addEventListener('click', function() {
        closeNotification(notification);
    });
}

// إغلاق الإشعار
function closeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}


// ========== دوال وضع الليل ==========

// تهيئة وضع الليل
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    // تطبيق الوضع الحالي
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
    
    // إضافة مستمع الحدث لزر وضع الليل
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    console.log('تم تهيئة وضع الليل:', isDarkMode ? 'مفعل' : 'غير مفعل');
}

// تبديل وضع الليل
function toggleDarkMode() {
    const body = document.body;
    const isDarkMode = body.classList.toggle('dark-mode');
    
    // حفظ التفضيل في localStorage
    localStorage.setItem('darkMode', isDarkMode);
    
    // تسجيل الحدث
    logEvent('toggle_dark_mode', { darkMode: isDarkMode });
    
    console.log('تم تبديل وضع الليل:', isDarkMode ? 'مفعل' : 'غير مفعل');
}

// التحقق من تفضيلات النظام
function checkSystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // إذا لم يكن هناك تفضيل محفوظ، نستخدم تفضيل النظام
        if (localStorage.getItem('darkMode') === null) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'true');
        }
    }
}

// تحديث دالة initSupplierDashboard لإضافة تهيئة وضع الليل
function initSupplierDashboard() {
    console.log('تهيئة لوحة تحكم المورد...');
    
    // تهيئة وضع الليل
    initDarkMode();
    checkSystemPreference();
    
    // تحديث وقت الترحيب
    updateWelcomeTime();
    
    // تحميل الإحصائيات
    loadStatistics();
    
    // تحميل الطلبات الحديثة
    loadRecentOrders();
    
    // تحميل المنتجات
    loadProducts();
}

// تحديث دالة setupEventListeners لإضافة مستمعي وضع الليل
function setupEventListeners() {
    // ... الكود الحالي ...
    
    // مستمعي وضع الليل
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    // مستمع لتغير تفضيلات النظام
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            // إذا لم يكن هناك تفضيل محفوظ، نتبع تفضيل النظام
            if (localStorage.getItem('darkMode') === null) {
                if (e.matches) {
                    document.body.classList.add('dark-mode');
                } else {
                    document.body.classList.remove('dark-mode');
                }
                localStorage.setItem('darkMode', e.matches);
            }
        });
    }
}