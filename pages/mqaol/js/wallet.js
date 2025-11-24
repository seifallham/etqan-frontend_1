// إدارة المحفظة في نظام اتقان
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل الوضع الليلي
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fas fa-sun';
    }
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        if (currentTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // عناصر DOM
    const withdrawBtn = document.getElementById('withdrawBtn');
    const transferBtn = document.getElementById('transferBtn');
    const withdrawModal = document.getElementById('withdrawModal');
    const cancelWithdraw = document.getElementById('cancelWithdraw');
    const withdrawForm = document.getElementById('withdrawForm');
    const withdrawAmount = document.getElementById('withdrawAmount');
    const requestedAmount = document.getElementById('requestedAmount');
    const transactionFee = document.getElementById('transactionFee');
    const totalAmount = document.getElementById('totalAmount');
    const addMethodBtn = document.getElementById('addWithdrawalMethod');
    const addMethodModal = document.getElementById('addMethodModal');
    const cancelAddMethod = document.getElementById('cancelAddMethod');
    const addMethodForm = document.getElementById('addMethodForm');
    const methodType = document.getElementById('methodType');
    const bankFields = document.getElementById('bankFields');
    const walletFields = document.getElementById('walletFields');
    const cardFields = document.getElementById('cardFields');
    const closeModals = document.querySelectorAll('.close-modal');
    const notification = document.getElementById('notification');
    const closeNotification = document.getElementById('closeNotification');
    const notificationText = document.getElementById('notificationText');
    
    // فتح نموذج السحب
    withdrawBtn.addEventListener('click', function() {
        withdrawModal.classList.add('active');
        updateWithdrawSummary();
    });
    
    // إغلاق النماذج
    function closeAllModals() {
        withdrawModal.classList.remove('active');
        addMethodModal.classList.remove('active');
    }
    
    closeModals.forEach(closeBtn => {
        closeBtn.addEventListener('click', closeAllModals);
    });
    
    cancelWithdraw.addEventListener('click', closeAllModals);
    cancelAddMethod.addEventListener('click', closeAllModals);
    
    // إغلاق النماذج بالنقر خارج المحتوى
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeAllModals();
            }
        });
    });
    
    // تحديث ملخص السحب
    function updateWithdrawSummary() {
        const amount = parseFloat(withdrawAmount.value) || 0;
        const fee = amount * 0.015; // 1.5% رسوم معاملة
        
        requestedAmount.textContent = `${amount.toLocaleString()} ر.س`;
        transactionFee.textContent = `${fee.toLocaleString()} ر.س`;
        totalAmount.textContent = `${(amount - fee).toLocaleString()} ر.س`;
    }
    
    withdrawAmount.addEventListener('input', updateWithdrawSummary);
    
    // إرسال نموذج السحب
    withdrawForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const amount = parseFloat(withdrawAmount.value);
        const method = document.getElementById('withdrawMethod').value;
        
        if (amount < 100) {
            showNotification('الحد الأدنى للسحب هو 100 ر.س', 'error');
            return;
        }
        
        if (amount > 247500) {
            showNotification('المبلغ المطلوب يتجاوز الرصيد المتاح', 'error');
            return;
        }
        
        if (!method) {
            showNotification('يرجى اختيار طريقة السحب', 'error');
            return;
        }
        
        // في التطبيق الحقيقي، سيتم إرسال طلب السحب إلى الخادم
        showNotification('تم تقديم طلب السحب بنجاح. سيتم معالجته خلال 24-48 ساعة.', 'success');
        closeAllModals();
        withdrawForm.reset();
        updateWithdrawSummary();
        
        console.log('طلب سحب:', { amount, method });
    });
    
    // فتح نموذج إضافة طريقة سحب
    addMethodBtn.addEventListener('click', function() {
        addMethodModal.classList.add('active');
    });
    
    // تغيير حقول النموذج بناءً على نوع الطريقة
    methodType.addEventListener('change', function() {
        const type = this.value;
        
        // إخفاء جميع الحقول أولاً
        bankFields.style.display = 'none';
        walletFields.style.display = 'none';
        cardFields.style.display = 'none';
        
        // إظهار الحقول المناسبة
        if (type === 'bank') {
            bankFields.style.display = 'block';
        } else if (type === 'wallet') {
            walletFields.style.display = 'block';
        } else if (type === 'card') {
            cardFields.style.display = 'block';
        }
    });
    
    // إرسال نموذج إضافة طريقة
    addMethodForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const type = methodType.value;
        
        if (!type) {
            showNotification('يرجى اختيار نوع الطريقة', 'error');
            return;
        }
        
        // التحقق من الحقول المطلوبة بناءً على النوع
        let isValid = true;
        let message = '';
        
        if (type === 'bank') {
            const bankName = document.getElementById('bankName').value;
            const accountNumber = document.getElementById('accountNumber').value;
            
            if (!bankName || !accountNumber) {
                isValid = false;
                message = 'يرجى ملء جميع الحقول المطلوبة للحساب البنكي';
            }
        } else if (type === 'wallet') {
            const walletNumber = document.getElementById('walletNumber').value;
            
            if (!walletNumber) {
                isValid = false;
                message = 'يرجى إدخال رقم المحفظة';
            }
        } else if (type === 'card') {
            const cardNumber = document.getElementById('cardNumber').value;
            const expiryDate = document.getElementById('expiryDate').value;
            const cvv = document.getElementById('cvv').value;
            
            if (!cardNumber || !expiryDate || !cvv) {
                isValid = false;
                message = 'يرجى ملء جميع بيانات البطاقة';
            }
        }
        
        if (!isValid) {
            showNotification(message, 'error');
            return;
        }
        
        // في التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم
        showNotification('تمت إضافة طريقة السحب بنجاح', 'success');
        closeAllModals();
        addMethodForm.reset();
        
        // إخفاء الحقول مرة أخرى
        bankFields.style.display = 'none';
        walletFields.style.display = 'none';
        cardFields.style.display = 'none';
        
        console.log('طريقة سحب جديدة:', { type });
    });
    
    // زر التحويل (وظيفة مستقبلية)
    transferBtn.addEventListener('click', function() {
        showNotification('خدمة التحويل قريباً...', 'success');
    });
    
    // عرض جميع المعاملات
    document.getElementById('viewAllTransactions').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('جارٍ تحميل جميع المعاملات...', 'success');
    });
    
    // عرض جميع الفواتير
    document.getElementById('viewAllInvoices').addEventListener('click', function(e) {
        e.preventDefault();
        showNotification('جارٍ تحميل جميع الفواتير...', 'success');
    });
    
    // تفعيل أزرار الفواتير
    const invoiceDetailBtns = document.querySelectorAll('.invoice-actions .btn-outline');
    invoiceDetailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const invoiceItem = this.closest('.invoice-item');
            const invoiceTitle = invoiceItem.querySelector('h4').textContent;
            showNotification(`عرض تفاصيل الفاتورة: ${invoiceTitle}`, 'success');
        });
    });
    
    const invoiceReminderBtns = document.querySelectorAll('.invoice-actions .btn-primary');
    invoiceReminderBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const invoiceItem = this.closest('.invoice-item');
            const invoiceTitle = invoiceItem.querySelector('h4').textContent;
            showNotification(`تم إرسال تذكير للعميل بخصوص: ${invoiceTitle}`, 'success');
        });
    });
    
    // تفعيل أزرار تعديل طرق السحب
    const editMethodBtns = document.querySelectorAll('.method-actions .btn-icon');
    editMethodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const methodCard = this.closest('.method-card');
            const methodName = methodCard.querySelector('h4').textContent;
            showNotification(`تعديل طريقة السحب: ${methodName}`, 'success');
        });
    });
    
    // عرض الإشعارات
    function showNotification(message, type = 'success') {
        notificationText.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.display = 'flex';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }
    
    // إغلاق الإشعار
    closeNotification.addEventListener('click', function() {
        notification.style.display = 'none';
    });
    
    // تحسين أداء الصور
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
        });
    });
    
    // رسالة ترحيب في وحدة التحكم
    console.log(`
    ███████ ████████ ██████   █████  ███    ██ 
    ██         ██    ██   ██ ██   ██ ████   ██ 
    █████      ██    ██████  ███████ ██ ██  ██ 
    ██         ██    ██   ██ ██   ██ ██  ██ ██ 
    ███████    ██    ██   ██ ██   ██ ██   ████ 
    
    نظام إدارة المحفظة - تم التحميل بنجاح!
    `);
});