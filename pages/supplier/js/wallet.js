// wallet.js - إدارة المحفظة للمورد

// بيانات المعاملات (محاكاة لقاعدة البيانات)
let transactions = [
    {
        id: 'TXN-2023-0012',
        type: 'income',
        amount: 1250,
        description: 'دفعة طلب #ORD-2023-0012',
        date: '2023-11-15',
        status: 'completed'
    },
    {
        id: 'TXN-2023-0011',
        type: 'income',
        amount: 3450,
        description: 'دفعة طلب #ORD-2023-0011',
        date: '2023-11-14',
        status: 'completed'
    },
    {
        id: 'TXN-2023-0010',
        type: 'expense',
        amount: 250,
        description: 'رسوم شحن طلب #ORD-2023-0010',
        date: '2023-11-13',
        status: 'completed'
    },
    {
        id: 'TXN-2023-0009',
        type: 'income',
        amount: 2100,
        description: 'دفعة طلب #ORD-2023-0009',
        date: '2023-11-12',
        status: 'completed'
    },
    {
        id: 'TXN-2023-0008',
        type: 'expense',
        amount: 1000,
        description: 'سحب إلى البنك الأهلي',
        date: '2023-11-10',
        status: 'completed'
    },
    {
        id: 'TXN-2023-0007',
        type: 'income',
        amount: 5200,
        description: 'دفعة طلب #ORD-2023-0008',
        date: '2023-11-08',
        status: 'completed'
    },
    {
        id: 'TXN-2023-0006',
        type: 'income',
        amount: 750,
        description: 'دفعة طلب #ORD-2023-0006',
        date: '2023-11-05',
        status: 'completed'
    },
    {
        id: 'TXN-2023-0005',
        type: 'expense',
        amount: 500,
        description: 'شراء مواد خام',
        date: '2023-11-03',
        status: 'completed'
    }
];

// بيانات الحسابات البنكية
let bankAccounts = [
    {
        id: 1,
        bankName: 'البنك الأهلي التجاري',
        accountNumber: '1234567890',
        accountHolder: 'أحمد محمد',
        isDefault: true
    },
    {
        id: 2,
        bankName: 'مصرف الراجحي',
        accountNumber: '0987654321',
        accountHolder: 'أحمد محمد',
        isDefault: false
    },
    {
        id: 3,
        bankName: 'بنك الرياض',
        accountNumber: '5678901234',
        accountHolder: 'أحمد محمد',
        isDefault: false
    }
];

// متغيرات التطبيق
let selectedAccountId = 1;
let currentBalance = 17420;

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    initWalletPage();
    setupWalletEventListeners();
    renderTransactions();
    updateBalanceDisplay();
});

// تهيئة صفحة المحفظة
function initWalletPage() {
    console.log('تهيئة صفحة المحفظة...');
    
    // تحديث العلامة النشطة في القائمة
    updateActiveNavLink();
    
    // تحميل بيانات المحفظة
    loadWalletData();
}

// إعداد مستمعي الأحداث
function setupWalletEventListeners() {
    // أزرار الإجراءات الرئيسية
    document.getElementById('withdraw-btn').addEventListener('click', openWithdrawModal);
    document.getElementById('deposit-btn').addEventListener('click', openDepositModal);
    
    // أزرار الإجراءات السريعة
    document.getElementById('quick-transfer').addEventListener('click', openQuickTransfer);
    document.getElementById('view-statistics').addEventListener('click', openStatistics);
    document.getElementById('manage-accounts').addEventListener('click', openManageAccounts);
    document.getElementById('transaction-history').addEventListener('click', openTransactionHistory);
    
    // نافذة سحب الأموال
    document.getElementById('close-withdraw-modal').addEventListener('click', closeWithdrawModal);
    document.getElementById('cancel-withdraw').addEventListener('click', closeWithdrawModal);
    document.getElementById('confirm-withdraw').addEventListener('click', confirmWithdraw);
    
    // نافذة إيداع الأموال
    document.getElementById('close-deposit-modal').addEventListener('click', closeDepositModal);
    document.getElementById('cancel-deposit').addEventListener('click', closeDepositModal);
    document.getElementById('confirm-deposit').addEventListener('click', confirmDeposit);
    
    // اختيار الحسابات البنكية
    document.querySelectorAll('.bank-account').forEach(account => {
        account.addEventListener('click', function() {
            selectBankAccount(this);
        });
    });
    
    // إغلاق النوافذ عند النقر خارجها
    document.getElementById('withdraw-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeWithdrawModal();
        }
    });
    
    document.getElementById('deposit-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeDepositModal();
        }
    });
}

// تحديث الرابط النشط في القائمة
function updateActiveNavLink() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === 'wallet.html') {
            link.classList.add('active');
        }
    });
}

// تحميل بيانات المحفظة
function loadWalletData() {
    // في التطبيق الحقيقي، سيتم جلب البيانات من API
    console.log('جلب بيانات المحفظة...');
    
    // محاكاة جلب البيانات
    setTimeout(() => {
        updateWalletStats();
    }, 500);
}

// تحديث إحصائيات المحفظة
function updateWalletStats() {
    // حساب الإيرادات والمصروفات لهذا الشهر
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyIncome = transactions
        .filter(t => {
            const transactionDate = new Date(t.date);
            return t.type === 'income' && 
                   transactionDate.getMonth() === currentMonth && 
                   transactionDate.getFullYear() === currentYear;
        })
        .reduce((sum, t) => sum + t.amount, 0);
    
    const monthlyExpenses = transactions
        .filter(t => {
            const transactionDate = new Date(t.date);
            return t.type === 'expense' && 
                   transactionDate.getMonth() === currentMonth && 
                   transactionDate.getFullYear() === currentYear;
        })
        .reduce((sum, t) => sum + t.amount, 0);
    
    const netProfit = monthlyIncome - monthlyExpenses;
    
    // تحديث العرض
    document.querySelectorAll('.stat-value')[0].textContent = `${monthlyIncome.toLocaleString()} دينار`;
    document.querySelectorAll('.stat-value')[1].textContent = `${monthlyExpenses.toLocaleString()} دينار`;
    document.querySelectorAll('.stat-value')[2].textContent = `${netProfit.toLocaleString()} دينار`;
}

// تحديث عرض الرصيد
function updateBalanceDisplay() {
    document.querySelector('.balance-amount').textContent = `${currentBalance.toLocaleString()} دينار`;
}

// عرض المعاملات
function renderTransactions() {
    const container = document.getElementById('transactions-list');
    const emptyState = document.getElementById('empty-transactions');
    
    if (transactions.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    container.innerHTML = '';
    
    // عرض آخر 5 معاملات فقط
    const recentTransactions = transactions.slice(0, 5);
    
    recentTransactions.forEach(transaction => {
        const transactionElement = document.createElement('div');
        transactionElement.className = 'transaction-item';
        
        const iconClass = transaction.type === 'income' ? 'income' : 'expense';
        const icon = transaction.type === 'income' ? 'fa-arrow-down' : 'fa-arrow-up';
        const amountClass = transaction.type === 'income' ? 'income' : 'expense';
        const amountSign = transaction.type === 'income' ? '+' : '-';
        
        transactionElement.innerHTML = `
            <div class="transaction-info">
                <div class="transaction-icon ${iconClass}">
                    <i class="fas ${icon}"></i>
                </div>
                <div class="transaction-details">
                    <h4>${transaction.description}</h4>
                    <p>${formatDate(transaction.date)} - ${transaction.id}</p>
                </div>
            </div>
            <div class="transaction-amount ${amountClass}">
                ${amountSign} ${transaction.amount.toLocaleString()} دينار
            </div>
        `;
        
        container.appendChild(transactionElement);
    });
}

// تنسيق التاريخ
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', options);
}

// فتح نافذة سحب الأموال
function openWithdrawModal() {
    document.getElementById('withdraw-modal').style.display = 'flex';
    
    // إعادة تعيين الحقول
    document.getElementById('withdraw-amount').value = '';
    
    // تسجيل الحدث
    logEvent('open_withdraw_modal');
}

// إغلاق نافذة سحب الأموال
function closeWithdrawModal() {
    document.getElementById('withdraw-modal').style.display = 'none';
}

// تأكيد سحب الأموال
function confirmWithdraw() {
    const amount = parseFloat(document.getElementById('withdraw-amount').value);
    
    // التحقق من صحة البيانات
    if (!amount || amount < 100) {
        showNotification('الحد الأدنى للسحب هو 100 ريال سعودي', 'error');
        return;
    }
    
    if (amount > currentBalance) {
        showNotification('رصيدك غير كافي لهذا السحب', 'error');
        return;
    }
    
    // محاكاة عملية السحب
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // تحديث الرصيد
        currentBalance -= amount;
        updateBalanceDisplay();
        
        // إضافة المعاملة الجديدة
        const newTransaction = {
            id: `TXN-${Date.now()}`,
            type: 'expense',
            amount: amount,
            description: `سحب إلى ${getSelectedAccountName()}`,
            date: new Date().toISOString().split('T')[0],
            status: 'pending'
        };
        
        transactions.unshift(newTransaction);
        renderTransactions();
        updateWalletStats();
        
        // إغلاق النافذة وعرض رسالة نجاح
        closeWithdrawModal();
        showNotification('تم تقديم طلب السحب بنجاح، سيتم التحويل خلال 24-48 ساعة', 'success');
        
        // تسجيل الحدث
        logEvent('confirm_withdraw', { amount: amount, accountId: selectedAccountId });
    }, 1500);
}

// فتح نافذة إيداع الأموال
function openDepositModal() {
    document.getElementById('deposit-modal').style.display = 'flex';
    
    // إعادة تعيين الحقول
    document.getElementById('deposit-amount').value = '';
    document.getElementById('payment-method').value = '';
    
    // تسجيل الحدث
    logEvent('open_deposit_modal');
}

// إغلاق نافذة إيداع الأموال
function closeDepositModal() {
    document.getElementById('deposit-modal').style.display = 'none';
}

// تأكيد إيداع الأموال
function confirmDeposit() {
    const amount = parseFloat(document.getElementById('deposit-amount').value);
    const paymentMethod = document.getElementById('payment-method').value;
    
    // التحقق من صحة البيانات
    if (!amount || amount < 50) {
        showNotification('الحد الأدنى للإيداع هو 50 ريال سعودي', 'error');
        return;
    }
    
    if (!paymentMethod) {
        showNotification('يرجى اختيار طريقة الدفع', 'error');
        return;
    }
    
    // محاكاة عملية الإيداع
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // تحديث الرصيد
        currentBalance += amount;
        updateBalanceDisplay();
        
        // إضافة المعاملة الجديدة
        const newTransaction = {
            id: `TXN-${Date.now()}`,
            type: 'income',
            amount: amount,
            description: `إيداع عبر ${getPaymentMethodName(paymentMethod)}`,
            date: new Date().toISOString().split('T')[0],
            status: 'completed'
        };
        
        transactions.unshift(newTransaction);
        renderTransactions();
        updateWalletStats();
        
        // إغلاق النافذة وعرض رسالة نجاح
        closeDepositModal();
        showNotification('تم الإيداع بنجاح', 'success');
        
        // تسجيل الحدث
        logEvent('confirm_deposit', { amount: amount, paymentMethod: paymentMethod });
    }, 1500);
}

// اختيار الحساب البنكي
function selectBankAccount(accountElement) {
    // إلغاء تحديد جميع الحسابات
    document.querySelectorAll('.bank-account').forEach(acc => {
        acc.classList.remove('selected');
    });
    
    // تحديد الحساب المختار
    accountElement.classList.add('selected');
    selectedAccountId = parseInt(accountElement.getAttribute('data-account-id'));
    
    // تسجيل الحدث
    logEvent('select_bank_account', { accountId: selectedAccountId });
}

// الحصول على اسم الحساب المحدد
function getSelectedAccountName() {
    const account = bankAccounts.find(acc => acc.id === selectedAccountId);
    return account ? account.bankName : 'حساب غير معروف';
}

// الحصول على اسم طريقة الدفع
function getPaymentMethodName(method) {
    const methods = {
        'bank-transfer': 'تحويل بنكي',
        'credit-card': 'بطاقة ائتمان',
        'mada': 'مدى'
    };
    
    return methods[method] || 'طريقة غير معروفة';
}

// الإجراءات السريعة
function openQuickTransfer() {
    // في التطبيق الحقيقي، سيتم فتح نافذة تحويل سريع
    alert('فتح نافذة التحويل السريع\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم فتح نموذج لتحويل الأموال إلى حسابك البنكي.');
    
    // تسجيل الحدث
    logEvent('open_quick_transfer');
}

function openStatistics() {
    // في التطبيق الحقيقي، سيتم الانتقال إلى صفحة الإحصائيات
    alert('عرض إحصائيات مفصلة\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم عرض رسوم بيانية وإحصائيات مفصلة عن المعاملات المالية.');
    
    // تسجيل الحدث
    logEvent('open_statistics');
}

function openManageAccounts() {
    // في التطبيق الحقيقي، سيتم فتح صفحة إدارة الحسابات البنكية
    alert('إدارة الحسابات البنكية\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم فتح صفحة لإضافة أو تعديل أو حذف الحسابات البنكية.');
    
    // تسجيل الحدث
    logEvent('open_manage_accounts');
}

function openTransactionHistory() {
    // في التطبيق الحقيقي، سيتم الانتقال إلى صفحة سجل المعاملات الكامل
    alert('عرض سجل المعاملات الكامل\n\nهذه وظيفة تجريبية. في التطبيق الحقيقي، سيتم عرض جدول بكامل المعاملات المالية مع خيارات تصفية متقدمة.');
    
    // تسجيل الحدث
    logEvent('open_transaction_history');
}

// إظهار الإشعارات (مأخوذ من supplier.js)
function showNotification(message, type = 'info') {
    // استخدام الدالة من supplier.js إذا كانت متاحة
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
        return;
    }
    
    // تنفيذ بدائي إذا لم تكن الدالة متاحة
    alert(`${type === 'success' ? '✅' : '❌'} ${message}`);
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

// تحديث البيانات تلقائياً كل 30 ثانية
setInterval(() => {
    console.log('تحديث بيانات المحفظة تلقائياً...');
    loadWalletData();
}, 30000);