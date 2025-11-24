// إدارة الملف الشخصي في نظام اتقان
document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل صفحة الملف الشخصي');
    
    // تفعيل الوضع الليلي مع معالجة الأخطاء
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        
        // تعيين الوضع الابتدائي
        if (localStorage.getItem('theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (themeIcon) themeIcon.className = 'fas fa-sun';
        }
        
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const icon = this.querySelector('i');
            
            if (currentTheme === 'light') {
                document.documentElement.setAttribute('data-theme', 'dark');
                if (icon) icon.className = 'fas fa-sun';
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                if (icon) icon.className = 'fas fa-moon';
                localStorage.setItem('theme', 'light');
            }
        });
    } else {
        console.warn('زر تبديل الوضع الليلي غير موجود');
    }
    
    // عناصر DOM مع التحقق من الوجود
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    const logoutBtn = document.getElementById('logoutBtn');
    const logoutModal = document.getElementById('logoutModal');
    const cancelLogout = document.getElementById('cancelLogout');
    const confirmLogout = document.getElementById('confirmLogout');
    const closeModal = document.querySelector('.close-modal');
    const notification = document.getElementById('notification');
    const closeNotification = document.getElementById('closeNotification');
    const notificationText = document.getElementById('notificationText');
    const editAvatarBtn = document.getElementById('editAvatarBtn');
    
    // تبديل التبويبات مع معالجة الأخطاء
    if (navItems.length > 0 && tabContents.length > 0) {
        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetTab = this.getAttribute('data-tab');
                if (!targetTab) {
                    console.error('تبويب غير محدد');
                    return;
                }
                
                // إزالة النشاط من جميع العناصر
                navItems.forEach(nav => nav.classList.remove('active'));
                tabContents.forEach(tab => tab.classList.remove('active'));
                
                // إضافة النشاط للعنصر المحدد
                this.classList.add('active');
                const targetElement = document.getElementById(targetTab);
                if (targetElement) {
                    targetElement.classList.add('active');
                } else {
                    console.error(`العنصر ${targetTab} غير موجود`);
                }
            });
        });
    } else {
        console.warn('عناصر التبويبات غير موجودة');
    }
    
    // نظام تسجيل الخروج المحسن
    if (logoutBtn && logoutModal) {
        logoutBtn.addEventListener('click', function() {
            console.log('فتح نافذة تسجيل الخروج');
            logoutModal.classList.add('active');
        });
    } else {
        console.warn('زر تسجيل الخروج أو النافذة غير موجودة');
    }
    
    // إغلاق النموذج
    function closeLogoutModal() {
        if (logoutModal) {
            logoutModal.classList.remove('active');
        }
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', closeLogoutModal);
    }
    
    if (cancelLogout) {
        cancelLogout.addEventListener('click', closeLogoutModal);
    }
    
    // تأكيد تسجيل الخروج - الإصلاح الرئيسي
    if (confirmLogout) {
        confirmLogout.addEventListener('click', function() {
            console.log('تم النقر على تأكيد الخروج');
            
            // إضافة تأثير تحميل
            const originalHTML = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري تسجيل الخروج...';
            this.disabled = true;
            
            // محاكاة عملية تسجيل الخروج
            setTimeout(() => {
                console.log('التوجيه إلى صفحة تسجيل الدخول');
                // تأكد من أن المسار صحيح بناءً على هيكل مجلداتك
                window.location.href = '../../pages/login/login.html';
            }, 1500);
            
        });
    } else {
        console.error('زر تأكيد الخروج غير موجود في الصفحة');
        // حل بديل: إنشاء زر تأكيد ديناميكي إذا لم يكن موجوداً
        createAlternativeLogout();
    }
    
    // إغلاق النموذج بالنقر خارج المحتوى
    if (logoutModal) {
        logoutModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeLogoutModal();
            }
        });
    }
    
    // تحرير الصورة الشخصية
    if (editAvatarBtn) {
        editAvatarBtn.addEventListener('click', function() {
            showNotification('يمكنك تغيير صورتك الشخصية من خلال رفع صورة جديدة', 'success');
        });
    }
    
    // إدارة الوسوم في التخصصات
    const tagsContainer = document.querySelector('.tags-container');
    const specialtiesInput = document.getElementById('specialtiesInput');
    
    if (tagsContainer && specialtiesInput) {
        specialtiesInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const tagText = this.value.trim();
                
                if (tagText && !tagExists(tagText)) {
                    addTag(tagText);
                    this.value = '';
                }
            }
        });
        
        function tagExists(text) {
            const tags = tagsContainer.querySelectorAll('.tag');
            for (let tag of tags) {
                // البحث في النص بدون علامة X
                const tagText = tag.textContent.replace('×', '').trim();
                if (tagText === text) {
                    return true;
                }
            }
            return false;
        }
        
        function addTag(text) {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.innerHTML = `${text} <i class="fas fa-times"></i>`;
            
            tag.querySelector('i').addEventListener('click', function() {
                tag.remove();
            });
            
            tagsContainer.appendChild(tag);
        }
        
        // إزالة الوسوم الحالية
        const existingTags = tagsContainer.querySelectorAll('.tag i');
        existingTags.forEach(icon => {
            icon.addEventListener('click', function() {
                this.parentElement.remove();
            });
        });
    }
    
    // قوة كلمة المرور
    const newPassword = document.getElementById('newPassword');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (newPassword && strengthBar && strengthText) {
        newPassword.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            
            // حساب قوة كلمة المرور
            if (password.length >= 8) strength += 25;
            if (/[A-Z]/.test(password)) strength += 25;
            if (/[0-9]/.test(password)) strength += 25;
            if (/[^A-Za-z0-9]/.test(password)) strength += 25;
            
            // تحديث شريط القوة
            strengthBar.style.width = `${strength}%`;
            
            // تحديث النص والألوان
            if (strength < 50) {
                strengthBar.style.backgroundColor = '#e74c3c';
                strengthText.textContent = 'ضعيفة';
            } else if (strength < 75) {
                strengthBar.style.backgroundColor = '#f39c12';
                strengthText.textContent = 'متوسطة';
            } else {
                strengthBar.style.backgroundColor = '#27ae60';
                strengthText.textContent = 'قوية';
            }
        });
    }
    
    // إرسال النماذج
    const forms = document.querySelectorAll('.profile-form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // محاكاة حفظ البيانات
            const formId = this.id;
            showNotification('تم حفظ التغييرات بنجاح', 'success');
            
            console.log(`تم إرسال النموذج: ${formId}`);
        });
    });
    
    // رفع الملفات
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const fileName = this.files[0]?.name || 'لم يتم اختيار ملف';
            const label = this.nextElementSibling;
            if (label) {
                const span = label.querySelector('span');
                if (span) {
                    span.textContent = fileName;
                }
            }
        });
    });
    
    // عرض الإشعارات
    function showNotification(message, type = 'success') {
        if (notification && notificationText) {
            notificationText.textContent = message;
            notification.className = `notification ${type}`;
            notification.style.display = 'flex';
            
            // إخفاء تلقائي بعد 5 ثوان
            setTimeout(() => {
                notification.style.display = 'none';
            }, 5000);
        } else {
            // استخدام alert كبديل إذا لم تكن الإشعارات موجودة
            alert(message);
        }
    }
    
    // إغلاق الإشعار
    if (closeNotification) {
        closeNotification.addEventListener('click', function() {
            if (notification) {
                notification.style.display = 'none';
            }
        });
    }
    
    // تحسين أداء الصور
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn(`فشل تحميل الصورة: ${this.src}`);
            
            if (this.classList.contains('profile-image') || this.id === 'profileAvatar') {
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPtin2YTZhdiz2KfYr9ipPC90ZXh0Pjwvc3ZnPg==';
            } else {
                this.style.display = 'none';
            }
        });
        
        // إضافة تحميل كسول للصور
        if ('loading' in HTMLImageElement.prototype) {
            img.loading = 'lazy';
        }
    });
    
    // حل بديل إذا لم يكن زر التأكيد موجوداً
    function createAlternativeLogout() {
        console.log('إنشاء بديل لتسجيل الخروج');
        
        // إنشاء زر تسجيل خروج بسيط في الشريط الجانبي
        const logoutSection = document.querySelector('.logout-section');
        if (logoutSection && !document.getElementById('simpleLogoutBtn')) {
            const simpleLogoutBtn = document.createElement('button');
            simpleLogoutBtn.id = 'simpleLogoutBtn';
            simpleLogoutBtn.className = 'btn btn-danger btn-block';
            simpleLogoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> تسجيل الخروج';
            
            simpleLogoutBtn.addEventListener('click', function() {
                if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
                    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري تسجيل الخروج...';
                    setTimeout(() => {
                        window.location.href = '../../pages/login/login.html';
                    }, 1000);
                }
            });
            
            logoutSection.appendChild(simpleLogoutBtn);
        }
    }
    
    // رسالة ترحيب في وحدة التحكم
    console.log(`
    ███████ ████████ ██████   █████  ███    ██ 
    ██         ██    ██   ██ ██   ██ ████   ██ 
    █████      ██    ██████  ███████ ██ ██  ██ 
    ██         ██    ██   ██ ██   ██ ██  ██ ██ 
    ███████    ██    ██   ██ ██   ██ ██   ████ 
    
    نظام إدارة الملف الشخصي - تم التحميل بنجاح!
    `);
});