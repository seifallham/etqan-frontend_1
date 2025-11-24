// إدارة المشاريع في نظام اتقان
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
    const projectsView = document.getElementById('projectsView');
    const viewOptions = document.querySelectorAll('.view-option');
    const projectSearch = document.getElementById('projectSearch');
    const statusFilter = document.getElementById('statusFilter');
    const sortBy = document.getElementById('sortBy');
    const projectCards = document.querySelectorAll('.project-card');
    const addProjectBtn = document.getElementById('addProjectBtn');
    const projectModal = document.getElementById('projectModal');
    const closeModal = document.querySelector('.close-modal');
    const cancelProject = document.getElementById('cancelProject');
    const projectForm = document.getElementById('projectForm');
    const notification = document.getElementById('notification');
    const closeNotification = document.getElementById('closeNotification');
    const notificationText = document.getElementById('notificationText');
    
    // تبديل طريقة العرض (شبكة/قائمة)
    viewOptions.forEach(option => {
        option.addEventListener('click', function() {
            viewOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            if (this.dataset.view === 'list') {
                projectsView.classList.add('list-view');
            } else {
                projectsView.classList.remove('list-view');
            }
        });
    });
    
    // تصفية المشاريع
    function filterProjects() {
        const searchTerm = projectSearch.value.toLowerCase();
        const statusValue = statusFilter.value;
        const sortValue = sortBy.value;
        
        let filteredProjects = Array.from(projectCards);
        
        // التصفية حسب البحث
        if (searchTerm) {
            filteredProjects = filteredProjects.filter(card => {
                const title = card.querySelector('h4').textContent.toLowerCase();
                const description = card.querySelector('.project-description').textContent.toLowerCase();
                return title.includes(searchTerm) || description.includes(searchTerm);
            });
        }
        
        // التصفية حسب الحالة
        if (statusValue !== 'all') {
            filteredProjects = filteredProjects.filter(card => card.dataset.status === statusValue);
        }
        
        // الترتيب
        filteredProjects.sort((a, b) => {
            switch(sortValue) {
                case 'newest':
                    return new Date(b.dataset.date) - new Date(a.dataset.date);
                case 'oldest':
                    return new Date(a.dataset.date) - new Date(b.dataset.date);
                case 'name':
                    return a.querySelector('h4').textContent.localeCompare(b.querySelector('h4').textContent);
                case 'budget':
                    return parseInt(b.dataset.budget) - parseInt(a.dataset.budget);
                default:
                    return 0;
            }
        });
        
        // إظهار/إخفاء المشاريع
        projectCards.forEach(card => {
            if (filteredProjects.includes(card)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    // إضافة مستمعي الأحداث للتصفية
    projectSearch.addEventListener('input', filterProjects);
    statusFilter.addEventListener('change', filterProjects);
    sortBy.addEventListener('change', filterProjects);
    
    // فتح نموذج إضافة مشروع
    addProjectBtn.addEventListener('click', function() {
        projectModal.classList.add('active');
    });
    
    // إغلاق النموذج
    function closeProjectModal() {
        projectModal.classList.remove('active');
        projectForm.reset();
    }
    
    closeModal.addEventListener('click', closeProjectModal);
    cancelProject.addEventListener('click', closeProjectModal);
    
    // إغلاق النموذج بالنقر خارج المحتوى
    projectModal.addEventListener('click', function(e) {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
    
    // إرسال نموذج المشروع
    projectForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // في التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم
        const projectData = {
            name: document.getElementById('projectName').value,
            client: document.getElementById('projectClient').value,
            description: document.getElementById('projectDescription').value,
            budget: document.getElementById('projectBudget').value,
            startDate: document.getElementById('projectStartDate').value,
            duration: document.getElementById('projectDuration').value,
            status: document.getElementById('projectStatus').value
        };
        
        // محاكاة إضافة المشروع
        showNotification('تم إضافة المشروع بنجاح!', 'success');
        closeProjectModal();
        
        // إعادة تعيين النموذج
        projectForm.reset();
        
        console.log('بيانات المشروع الجديد:', projectData);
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
    
    // تفعيل أزرار عرض التفاصيل
    const viewDetailButtons = document.querySelectorAll('.project-actions .btn-outline');
    viewDetailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectCard = this.closest('.project-card');
            const projectName = projectCard.querySelector('h4').textContent;
            showNotification(`عرض تفاصيل المشروع: ${projectName}`, 'success');
        });
    });
    
    // تفعيل أزرار المهام
    const tasksButtons = document.querySelectorAll('.project-actions .btn-primary');
    tasksButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectCard = this.closest('.project-card');
            const projectName = projectCard.querySelector('h4').textContent;
            showNotification(`فتح إدارة المهام للمشروع: ${projectName}`, 'success');
        });
    });
    
    // تحسين أداء الصور
    const projectImages = document.querySelectorAll('.project-image img');
    projectImages.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzUwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuKXviDYp9mE2LnYsdipINin2YTYudin2Kog2KfZhNi52K8g2KfZhNij2K3YryDYp9mE2YXYs9in2K/YqTwvdGV4dD48L3N2Zz4=';
            this.alt = 'صورة المشروع غير متوفرة';
        });
    });
    
    // رسالة ترحيب في وحدة التحكم
    console.log(`
    ███████ ████████ ██████   █████  ███    ██ 
    ██         ██    ██   ██ ██   ██ ████   ██ 
    █████      ██    ██████  ███████ ██ ██  ██ 
    ██         ██    ██   ██ ██   ██ ██  ██ ██ 
    ███████    ██    ██   ██ ██   ██ ██   ████ 
    
    نظام إدارة المشاريع - تم التحميل بنجاح!
    `);
});