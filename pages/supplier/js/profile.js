// profile.js - إدارة الملف الشخصي للمورد

// بيانات الملف الشخصي (محاكاة لقاعدة البيانات)
let profileData = {
    personal: {
        firstName: 'أحمد',
        lastName: 'محمد',
        email: 'ahmed@example.com',
        phone: '+966500123456',
        birthdate: '1985-05-15',
        gender: 'male',
        nationality: 'سعودي',
        idNumber: '1234567890',
        avatar: '../../img/user-avatar.jpg'
    },
    business: {
        name: 'أحمد للمواد الإنشائية',
        type: 'construction',
        commercialReg: '1234567890',
        taxNumber: '300123456700003',
        phone: '+96611234567',
        email: 'info@ahmed-store.com',
        website: 'https://ahmed-store.com',
        country: 'المملكة العربية السعودية',
        city: 'الرياض',
        district: 'النخيل',
        street: 'شارع الملك فهد',
        address: 'مبنى رقم 123، الطابق الأرضي، محل رقم 5',
        workingHours: {
            sunday: { open: '08:00', close: '17:00', closed: false },
            monday: { open: '08:00', close: '17:00', closed: false },
            tuesday: { open: '08:00', close: '17:00', closed: false },
            wednesday: { open: '08:00', close: '17:00', closed: false },
            thursday: { open: '08:00', close: '17:00', closed: false },
            friday: { open: '09:00', close: '14:00', closed: false },
            saturday: { open: '08:00', close: '17:00', closed: false }
        }
    },
    security: {
        twoFactorAuth: false,
        emailVerified: true,
        phoneVerified: true
    },
    notifications: {
        newOrders: true,
        orderUpdates: true,
        orderCancellations: true,
        payments: true,
        withdrawals: true,
        platformUpdates: false,
        promotions: false
    },
    preferences: {
        language: 'ar',
        timezone: '+3',
        currency: 'SAR',
        autoDarkMode: false,
        soundAlerts: true,
        dataSharing: false,
        personalizedAds: false
    }
};

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    initProfilePage();
    setupProfileEventListeners();
    loadProfileData();
});

// تهيئة صفحة الملف الشخصي
function initProfilePage() {
    console.log('تهيئة صفحة الملف الشخصي...');
    
    // تحديث العلامة النشطة في القائمة
    updateActiveNavLink();
    
    // تهيئة التبويبات
    initTabs();
    
    // تحميل بيانات الملف الشخصي
    loadProfileData();
}

// إعداد مستمعي الأحداث
function setupProfileEventListeners() {
    // التبديل بين التبويبات
    document.querySelectorAll('.profile-menu a').forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            switchTab(this.getAttribute('data-tab'));
        });
    });
    
    // رفع الصورة الشخصية
    document.getElementById('avatar-upload').addEventListener('change', handleAvatarUpload);
    
    // أزرار الحفظ
    document.getElementById('save-personal').addEventListener('click', savePersonalInfo);
    document.getElementById('save-business').addEventListener('click', saveBusinessInfo);
    document.getElementById('save-notifications').addEventListener('click', saveNotifications);
    document.getElementById('save-preferences').addEventListener('click', savePreferences);
    
    // أزرار الإلغاء
    document.getElementById('reset-personal').addEventListener('click', resetPersonalInfo);
    document.getElementById('reset-business').addEventListener('click', resetBusinessInfo);
    document.getElementById('reset-notifications').addEventListener('click', resetNotifications);
    document.getElementById('reset-preferences').addEventListener('click', resetPreferences);
    
    // أزرار الأمان
    document.getElementById('change-password').addEventListener('click', changePassword);
    document.getElementById('view-sessions').addEventListener('click', viewSessions);
    document.getElementById('two-factor').addEventListener('change', toggleTwoFactorAuth);
    
    // التفضيلات
    document.getElementById('auto-dark-mode').addEventListener('change', toggleAutoDarkMode);
}

// تحديث الرابط النشط في القائمة
function updateActiveNavLink() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === 'profile.html') {
            link.classList.add('active');
        }
    });
}

// تهيئة التبويبات
function initTabs() {
    // إخفاء جميع المحتويات وإظهار المحتوى النشط فقط
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // تفعيل التبويب الأول
    document.getElementById('personal-tab').classList.add('active');
    
    // تفعيل العنصر النشط في القائمة
    document.querySelector('.profile-menu a').classList.add('active');
}

// التبديل بين التبويبات
function switchTab(tabId) {
    // إخفاء جميع المحتويات
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // إلغاء تفعيل جميع العناصر في القائمة
    document.querySelectorAll('.profile-menu a').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // إظهار المحتوى المطلوب
    document.getElementById(`${tabId}-tab`).classList.add('active');
    
    // تفعيل العنصر في القائمة
    document.querySelector(`.profile-menu a[data-tab="${tabId}"]`).classList.add('active');
    
    // تسجيل الحدث
    logEvent('switch_profile_tab', { tab: tabId });
}

// تحميل بيانات الملف الشخصي
function loadProfileData() {
    console.log('جلب بيانات الملف الشخصي...');
    
    // تعبئة بيانات المعلومات الشخصية
    document.getElementById('first-name').value = profileData.personal.firstName;
    document.getElementById('last-name').value = profileData.personal.lastName;
    document.getElementById('email').value = profileData.personal.email;
    document.getElementById('phone').value = profileData.personal.phone;
    document.getElementById('birthdate').value = profileData.personal.birthdate;
    document.getElementById('gender').value = profileData.personal.gender;
    document.getElementById('nationality').value = profileData.personal.nationality;
    document.getElementById('id-number').value = profileData.personal.idNumber;
    
    // تعبئة بيانات العمل
    document.getElementById('business-name').value = profileData.business.name;
    document.getElementById('business-type').value = profileData.business.type;
    document.getElementById('commercial-reg').value = profileData.business.commercialReg;
    document.getElementById('tax-number').value = profileData.business.taxNumber;
    document.getElementById('business-phone').value = profileData.business.phone;
    document.getElementById('business-email').value = profileData.business.email;
    document.getElementById('website').value = profileData.business.website;
    document.getElementById('country').value = profileData.business.country;
    document.getElementById('city').value = profileData.business.city;
    document.getElementById('district').value = profileData.business.district;
    document.getElementById('street').value = profileData.business.street;
    document.getElementById('address').value = profileData.business.address;
    
    // تعبئة إعدادات الأمان
    document.getElementById('two-factor').checked = profileData.security.twoFactorAuth;
    
    // تعبئة إعدادات الإشعارات
    document.querySelectorAll('#notifications-tab input[type="checkbox"]').forEach((checkbox, index) => {
        const keys = Object.keys(profileData.notifications);
        checkbox.checked = profileData.notifications[keys[index]];
    });
    
    // تعبئة التفضيلات
    document.getElementById('language').value = profileData.preferences.language;
    document.getElementById('timezone').value = profileData.preferences.timezone;
    document.getElementById('currency').value = profileData.preferences.currency;
    document.getElementById('auto-dark-mode').checked = profileData.preferences.autoDarkMode;
    
    document.querySelectorAll('#preferences-tab input[type="checkbox"]').forEach((checkbox, index) => {
        if (index === 0) return; // تخطي وضع الليل التلقائي
        const keys = Object.keys(profileData.preferences).slice(3); // بدءاً من العنصر الرابع
        checkbox.checked = profileData.preferences[keys[index - 1]];
    });
}

// معالجة رفع الصورة الشخصية
function handleAvatarUpload(event) {
    const file = event.target.files[0];
    
    if (!file) return;
    
    // التحقق من نوع الملف
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
        showNotification('نوع الملف غير مدعوم. يرجى اختيار صورة بصيغة JPG أو PNG', 'error');
        return;
    }
    
    // التحقق من حجم الملف (5MB كحد أقصى)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('حجم الملف كبير جداً. الحد الأقصى هو 5MB', 'error');
        return;
    }
    
    // عرض معاينة الصورة
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('avatar-preview').src = e.target.result;
        document.getElementById('profile-avatar').src = e.target.result;
        
        // حفظ الصورة في البيانات
        profileData.personal.avatar = e.target.result;
        
        showNotification('تم تغيير الصورة الشخصية بنجاح', 'success');
        
        // تسجيل الحدث
        logEvent('change_profile_avatar');
    };
    
    reader.readAsDataURL(file);
}

// حفظ المعلومات الشخصية
function savePersonalInfo() {
    // جمع البيانات من النموذج
    const personalData = {
        firstName: document.getElementById('first-name').value,
        lastName: document.getElementById('last-name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        birthdate: document.getElementById('birthdate').value,
        gender: document.getElementById('gender').value,
        nationality: document.getElementById('nationality').value,
        idNumber: document.getElementById('id-number').value
    };
    
    // التحقق من صحة البيانات
    if (!personalData.firstName || !personalData.lastName || !personalData.email) {
        showNotification('يرجى ملء جميع الحقول الإلزامية', 'error');
        return;
    }
    
    // محاكاة حفظ البيانات
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // تحديث البيانات المحلية
        profileData.personal = { ...profileData.personal, ...personalData };
        
        showNotification('تم حفظ المعلومات الشخصية بنجاح', 'success');
        
        // تسجيل الحدث
        logEvent('save_personal_info', personalData);
    }, 1000);
}

// حفظ معلومات العمل
function saveBusinessInfo() {
    // جمع البيانات من النموذج
    const businessData = {
        name: document.getElementById('business-name').value,
        type: document.getElementById('business-type').value,
        commercialReg: document.getElementById('commercial-reg').value,
        taxNumber: document.getElementById('tax-number').value,
        phone: document.getElementById('business-phone').value,
        email: document.getElementById('business-email').value,
        website: document.getElementById('website').value,
        country: document.getElementById('country').value,
        city: document.getElementById('city').value,
        district: document.getElementById('district').value,
        street: document.getElementById('street').value,
        address: document.getElementById('address').value
    };
    
    // التحقق من صحة البيانات
    if (!businessData.name || !businessData.commercialReg) {
        showNotification('يرجى ملء جميع الحقول الإلزامية', 'error');
        return;
    }
    
    // محاكاة حفظ البيانات
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // تحديث البيانات المحلية
        profileData.business = { ...profileData.business, ...businessData };
        
        showNotification('تم حفظ معلومات العمل بنجاح', 'success');
        
        // تسجيل الحدث
        logEvent('save_business_info', businessData);
    }, 1000);
}

// حفظ إعدادات الإشعارات
function saveNotifications() {
    const checkboxes = document.querySelectorAll('#notifications-tab input[type="checkbox"]');
    const keys = Object.keys(profileData.notifications);
    
    // تحديث البيانات المحلية
    checkboxes.forEach((checkbox, index) => {
        profileData.notifications[keys[index]] = checkbox.checked;
    });
    
    showNotification('تم حفظ إعدادات الإشعارات بنجاح', 'success');
    
    // تسجيل الحدث
    logEvent('save_notifications', profileData.notifications);
}

// حفظ التفضيلات
function savePreferences() {
    const preferencesData = {
        language: document.getElementById('language').value,
        timezone: document.getElementById('timezone').value,
        currency: document.getElementById('currency').value,
        autoDarkMode: document.getElementById('auto-dark-mode').checked,
        soundAlerts: document.querySelectorAll('#preferences-tab input[type="checkbox"]')[1].checked,
        dataSharing: document.querySelectorAll('#preferences-tab input[type="checkbox"]')[2].checked,
        personalizedAds: document.querySelectorAll('#preferences-tab input[type="checkbox"]')[3].checked
    };
    
    // تحديث البيانات المحلية
    profileData.preferences = preferencesData;
    
    // تطبيق التغييرات الفورية
    if (preferencesData.autoDarkMode) {
        // تفعيل وضع الليل التلقائي
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (isDark && !document.body.classList.contains('dark-mode')) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'true');
        }
    }
    
    showNotification('تم حفظ التفضيلات بنجاح', 'success');
    
    // تسجيل الحدث
    logEvent('save_preferences', preferencesData);
}

// إعادة تعيين المعلومات الشخصية
function resetPersonalInfo() {
    if (confirm('هل تريد إلغاء التغييرات والعودة إلى البيانات الأصلية؟')) {
        loadProfileData();
        showNotification('تم إلغاء التغييرات', 'info');
        
        // تسجيل الحدث
        logEvent('reset_personal_info');
    }
}

// إعادة تعيين معلومات العمل
function resetBusinessInfo() {
    if (confirm('هل تريد إلغاء التغييرات والعودة إلى البيانات الأصلية؟')) {
        loadProfileData();
        showNotification('تم إلغاء التغييرات', 'info');
        
        // تسجيل الحدث
        logEvent('reset_business_info');
    }
}

// إعادة تعيين الإشعارات
function resetNotifications() {
    if (confirm('هل تريد إعادة تعيين إعدادات الإشعارات إلى القيم الافتراضية؟')) {
        // القيم الافتراضية للإشعارات
        const defaultNotifications = {
            newOrders: true,
            orderUpdates: true,
            orderCancellations: true,
            payments: true,
            withdrawals: true,
            platformUpdates: false,
            promotions: false
        };
        
        profileData.notifications = defaultNotifications;
        loadProfileData();
        showNotification('تم إعادة تعيين الإشعارات', 'info');
        
        // تسجيل الحدث
        logEvent('reset_notifications');
    }
}

// إعادة تعيين التفضيلات
function resetPreferences() {
    if (confirm('هل تريد إعادة تعيين التفضيلات إلى القيم الافتراضية؟')) {
        // القيم الافتراضية للتفضيلات
        const defaultPreferences = {
            language: 'ar',
            timezone: '+3',
            currency: 'SAR',
            autoDarkMode: false,
            soundAlerts: true,
            dataSharing: false,
            personalizedAds: false
        };
        
        profileData.preferences = defaultPreferences;
        loadProfileData();
        showNotification('تم إعادة تعيين التفضيلات', 'info');
        
        // تسجيل الحدث
        logEvent('reset_preferences');
    }
}

// تغيير كلمة المرور
function changePassword() {
    // في التطبيق الحقيقي، سيتم فتح نافذة لتغيير كلمة المرور
    alert('فتح نافذة تغيير كلمة المرور\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم فتح نموذج لتغيير كلمة المرور مع التحقق من الهوية.');
    
    // تسجيل الحدث
    logEvent('change_password');
}

// عرض الجلسات النشطة
function viewSessions() {
    // في التطبيق الحقيقي، سيتم فتح نافذة بعرض الجلسات النشطة
    alert('عرض الجلسات النشطة\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم عرض قائمة بالجلسات النشطة مع إمكانية إنهاء الجلسات.');
    
    // تسجيل الحدث
    logEvent('view_sessions');
}

// تبديل المصادقة الثنائية
function toggleTwoFactorAuth() {
    const isEnabled = document.getElementById('two-factor').checked;
    
    if (isEnabled) {
        // في التطبيق الحقيقي، سيتم تفعيل المصادقة الثنائية
        showNotification('تم تفعيل المصادقة الثنائية', 'success');
        profileData.security.twoFactorAuth = true;
    } else {
        // في التطبيق الحقيقي، سيتم إلغاء تفعيل المصادقة الثنائية
        showNotification('تم إلغاء تفعيل المصادقة الثنائية', 'info');
        profileData.security.twoFactorAuth = false;
    }
    
    // تسجيل الحدث
    logEvent('toggle_two_factor', { enabled: isEnabled });
}

// تبديل وضع الليل التلقائي
function toggleAutoDarkMode() {
    const isEnabled = document.getElementById('auto-dark-mode').checked;
    
    if (isEnabled) {
        showNotification('تم تفعيل وضع الليل التلقائي', 'success');
        
        // التحقق من تفضيل النظام وتطبيقه
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'true');
        }
    } else {
        showNotification('تم إلغاء تفعيل وضع الليل التلقائي', 'info');
    }
    
    // تسجيل الحدث
    logEvent('toggle_auto_dark_mode', { enabled: isEnabled });
}

// إظهار الإشعارات (مأخوذ من supplier.js)
function showNotification(message, type = 'info') {
    // استخدام الدالة من supplier.js إذا كانت متاحة
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
        return;
    }
    
    // تنفيذ بدائي إذا لم تكن الدالة متاحة
    alert(`${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'} ${message}`);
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

// تحديث البيانات تلقائياً كل دقيقتين
setInterval(() => {
    console.log('تحديث بيانات الملف الشخصي تلقائياً...');
    loadProfileData();
}, 120000);