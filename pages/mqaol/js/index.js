// تفعيل الوضع الليلي والتفاصيل التفاعلية
document.addEventListener('DOMContentLoaded', function() {
  // التحقق من تفضيلات المستخدم للوضع الليلي
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');
  
  // تعيين الوضع الابتدائي
  if (localStorage.getItem('theme') === 'dark' || 
      (localStorage.getItem('theme') === null && prefersDarkScheme.matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.className = 'fas fa-sun';
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    themeIcon.className = 'fas fa-moon';
  }
  
  // تبديل الوضع الليلي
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
  
  // إضافة تأثيرات للبطاقات
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
  
  // إضافة أشرطة التقدم للمشاريع
  const projectStatusElements = document.querySelectorAll('.project-status');
  projectStatusElements.forEach(element => {
    const percentageText = element.querySelector('span:last-child').textContent;
    const percentage = parseInt(percentageText);
    
    if (!isNaN(percentage)) {
      const progressBar = document.createElement('div');
      progressBar.className = 'progress-bar';
      
      const progress = document.createElement('div');
      progress.className = 'progress';
      progress.style.width = `${percentage}%`;
      
      progressBar.appendChild(progress);
      element.appendChild(progressBar);
    }
  });
  
  // إضافة تأثيرات للصور المفقودة
  const projectImages = document.querySelectorAll('.project-image img');
  projectImages.forEach(img => {
    img.addEventListener('error', function() {
      this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuKXviDYp9mE2LnYsdipINin2YTYudin2Kog2KfZhNi52K8g2KfZhNij2K3YryDYp9mE2YXYs9in2K_YqTwvdGV4dD48L3N2Zz4=';
      this.alt = 'صورة المشروع غير متوفرة';
    });
  });
  
  // إضافة تأثيرات تحميل للصفحة
  const contentElements = document.querySelectorAll('.stats-cards, .section');
  contentElements.forEach((element, index) => {
    element.classList.add('fade-in');
    element.style.animationDelay = `${index * 0.1}s`;
  });
  
  // محاكاة تحديث البيانات في الوقت الحقيقي
  function updateStats() {
    const activeProjects = document.querySelector('.stat-card:nth-child(1) .value');
    const completedProjects = document.querySelector('.stat-card:nth-child(2) .value');
    const monthlyRevenue = document.querySelector('.stat-card:nth-child(3) .value');
    const activeClients = document.querySelector('.stat-card:nth-child(4) .value');
    
    // محاكاة تغيير البيانات (في التطبيق الحقيقي، سيتم جلب هذه البيانات من API)
    setTimeout(() => {
      activeProjects.textContent = '13';
      activeProjects.style.color = 'var(--secondary-color)';
      
      setTimeout(() => {
        activeProjects.style.color = '';
      }, 1000);
    }, 5000);
  }
  
  // تفعيل تحديث البيانات كل 30 ثانية
  setInterval(updateStats, 30000);
  
  // إضافة تفاعل للأزرار في الجدول
  const tableButtons = document.querySelectorAll('.btn-outline');
  tableButtons.forEach(button => {
    button.addEventListener('click', function() {
      const row = this.closest('tr');
      const invoiceId = row.cells[0].textContent;
      alert(`عرض تفاصيل الفاتورة: ${invoiceId}`);
      
      // إضافة تأثير مؤقت للزر
      this.style.backgroundColor = 'var(--primary-color)';
      this.style.color = 'white';
      
      setTimeout(() => {
        this.style.backgroundColor = '';
        this.style.color = 'var(--primary-color)';
      }, 500);
    });
  });
  
  // تحسين أداء الصور
  if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
      img.loading = 'lazy';
    });
  }
  
  // إضافة خدمة Worker لتحسين الأداء (اختياري)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('Service Worker registered: ', registration);
        })
        .catch(registrationError => {
          console.log('Service Worker registration failed: ', registrationError);
        });
    });
  }
  
  // إضافة رسالة ترحيب
  console.log(`
    ███████ ████████ ██████   █████  ███    ██ 
    ██         ██    ██   ██ ██   ██ ████   ██ 
    █████      ██    ██████  ███████ ██ ██  ██ 
    ██         ██    ██   ██ ██   ██ ██  ██ ██ 
    ███████    ██    ██   ██ ██   ██ ██   ████ 
    
    مرحباً بك في نظام إدارة مشاريع اتقان
    تم تحميل الصفحة بنجاح!
  `);
});