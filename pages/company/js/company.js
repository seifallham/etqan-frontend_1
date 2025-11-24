// company.js - إدارة لوحة تحكم الشركة

document.addEventListener('DOMContentLoaded', function() {
    // إدارة الوضع الليلي
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // تحقق من التفضيل المحفوظ أو استخدام تفضيل النظام
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        body.setAttribute('data-theme', 'dark');
    }
    
    // تبديل الوضع الليلي
    darkModeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // إشعار بصري عند التبديل
        showNotification(`تم تفعيل الوضع ${newTheme === 'dark' ? 'الليلي' : 'النهاري'}`, 'success');
    });
    
    // إدارة القائمة المتنقلة
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const companyNav = document.querySelector('.company-nav');
    
    if (mobileMenuToggle && companyNav) {
        mobileMenuToggle.addEventListener('click', () => {
            companyNav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            // إغلاق القوائم المنسدلة الأخرى عند فتح القائمة المتنقلة
            if (companyNav.classList.contains('active')) {
                closeAllDropdowns();
            }
        });
    }
    
    // إغلاق القائمة المتنقلة عند النقر على رابط
    const navLinks = document.querySelectorAll('.company-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            companyNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
    
    // إدارة زر الإشعارات
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    
    if (notificationBtn && notificationDropdown) {
        notificationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notificationDropdown.classList.toggle('active');
            
            // إغلاق القوائم المنسدلة الأخرى
            if (notificationDropdown.classList.contains('active')) {
                closeOtherDropdowns(notificationDropdown);
            }
        });
        
        // تعيين جميع الإشعارات كمقروءة
        const markAllReadBtn = notificationDropdown.querySelector('.mark-all-read');
        const notificationBadge = notificationBtn.querySelector('.notification-badge');
        const unreadNotifications = notificationDropdown.querySelectorAll('.notification-item.unread');
        
        if (markAllReadBtn) {
            markAllReadBtn.addEventListener('click', () => {
                unreadNotifications.forEach(notification => {
                    notification.classList.remove('unread');
                });
                
                notificationBadge.textContent = '0';
                notificationBadge.style.display = 'none';
                
                showNotification('تم تعيين جميع الإشعارات كمقروءة', 'success');
            });
        }
    }
    
    // إدارة قائمة المستخدم
    const userMenuToggle = document.getElementById('userMenuToggle');
    const userMenuDropdown = document.getElementById('userMenuDropdown');
    
    if (userMenuToggle && userMenuDropdown) {
        userMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            userMenuDropdown.classList.toggle('active');
            
            // إغلاق القوائم المنسدلة الأخرى
            if (userMenuDropdown.classList.contains('active')) {
                closeOtherDropdowns(userMenuDropdown);
            }
        });
        
        // زر تسجيل الخروج
        const logoutBtn = userMenuDropdown.querySelector('.logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
                    showNotification('جاري تسجيل الخروج...', 'info');
                    setTimeout(() => {
                        window.location.href = '../../index.html';
                    }, 1500);
                }
            });
        }
    }
    
    // إغلاق القوائم المنسدلة عند النقر خارجها
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.notification-wrapper') && !e.target.closest('.notification-dropdown')) {
            notificationDropdown.classList.remove('active');
        }
        
        if (!e.target.closest('.user-menu-wrapper') && !e.target.closest('.user-menu-dropdown')) {
            userMenuDropdown.classList.remove('active');
        }
    });
    
    // وظيفة إغلاق جميع القوائم المنسدلة
    function closeAllDropdowns() {
        notificationDropdown.classList.remove('active');
        userMenuDropdown.classList.remove('active');
    }
    
    // وظيفة إغلاق القوائم المنسدلة الأخرى
    function closeOtherDropdowns(currentDropdown) {
        const allDropdowns = [notificationDropdown, userMenuDropdown];
        allDropdowns.forEach(dropdown => {
            if (dropdown !== currentDropdown) {
                dropdown.classList.remove('active');
            }
        });
    }
    
    // محاكاة بيانات المخططات
    function initializeCharts() {
        // محاكاة بيانات مخطط الأعمدة
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => {
            // إضافة تأثير تحميل متدرج
            setTimeout(() => {
                bar.style.height = bar.style.height;
            }, 500);
        });
        
        // تحديث بيانات الإحصائيات في الوقت الفعلي
        updateStatsInRealTime();
    }
    
    // تحديث الإحصائيات في الوقت الفعلي (محاكاة)
    function updateStatsInRealTime() {
        setInterval(() => {
            // هذه مجرد محاكاة - في التطبيق الحقيقي، ستأتي البيانات من API
            const stats = [
                { selector: '.stat-card:nth-child(1) .stat-value', value: '25,430 ر.س' },
                { selector: '.stat-card:nth-child(2) .stat-value', value: '156' },
                { selector: '.stat-card:nth-child(3) .stat-value', value: '84' },
                { selector: '.stat-card:nth-child(4) .stat-value', value: '4.8/5' }
            ];
            
            stats.forEach(stat => {
                const element = document.querySelector(stat.selector);
                if (element) {
                    // إضافة تأثير التحديث
                    element.style.opacity = '0.5';
                    setTimeout(() => {
                        element.textContent = stat.value;
                        element.style.opacity = '1';
                    }, 300);
                }
            });
        }, 30000); // تحديث كل 30 ثانية
    }
    
    // إدارة مرشح الوقت في قسم التحليلات
    const timeFilter = document.querySelector('.time-filter');
    if (timeFilter) {
        timeFilter.addEventListener('change', function() {
            showNotification(`تم تطبيق مرشح: ${this.options[this.selectedIndex].text}`, 'info');
            // هنا سيتم تحديث البيانات بناءً على المرشح المحدد
        });
    }
    
    // إضافة تأثيرات للبطاقات عند التمرير
    function initializeScrollAnimations() {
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
        
        // تطبيق التأثير على البطاقات
        const cards = document.querySelectorAll('.stat-card, .chart-card, .action-card, .team-member');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(card);
        });
    }
    
    // نظام الإشعارات
    function showNotification(message, type = 'info') {
        // إنصراف عن إنشاء إشعارات فعلية في هذا المثال
        console.log(`[${type.toUpperCase()}] ${message}`);
        
        // في التطبيق الحقيقي، يمكن إنشاء عنصر إشعار حقيقي هنا
        // createNotificationElement(message, type);
    }
    
    // إدارة حالة الطلبات
    function initializeOrderManagement() {
        const actionButtons = document.querySelectorAll('.action-btn.view');
        
        actionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const orderRow = this.closest('.table-row');
                const orderId = orderRow.querySelector('.table-cell:first-child').textContent;
                showNotification(`فتح تفاصيل الطلب: ${orderId}`, 'info');
                // في التطبيق الحقيقي، سيتم توجيه المستخدم إلى صفحة تفاصيل الطلب
            });
        });
    }
    
    // تهيئة جميع المكونات عند تحميل الصفحة
    function initializeAll() {
        initializeCharts();
        initializeScrollAnimations();
        initializeOrderManagement();
        
        // إضافة تأثير تحميل الصفحة
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
    
    // بدء التهيئة
    initializeAll();
    
    // تحديث الوقت في النشاط الأخير
    function updateActivityTimes() {
        const activityTimes = document.querySelectorAll('.activity-time');
        activityTimes.forEach(timeElement => {
            // هذه مجرد محاكاة - في التطبيق الحقيقي، سيتم حساب الوقت الفعلي
            const times = ['منذ 2 ساعة', 'منذ 5 ساعات', 'منذ يوم', 'منذ يومين'];
            const randomTime = times[Math.floor(Math.random() * times.length)];
            timeElement.textContent = randomTime;
        });
    }
    
    // تحديث الأوقات كل دقيقة (محاكاة)
    setInterval(updateActivityTimes, 60000);
    
    // إدارة حالة التحميل
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
    
    // إدارة حالة الخطأ (للاستخدام المستقبلي)
    window.addEventListener('error', (e) => {
        console.error('حدث خطأ:', e.error);
        showNotification('حدث خطأ غير متوقع', 'error');
    });
    
    // إضافة تأثيرات تفاعلية إضافية
    document.querySelectorAll('.stat-card, .action-card, .team-member').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});