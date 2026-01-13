// الجافاسكريبت الرئيسي
document.addEventListener('DOMContentLoaded', function() {
    
    // إخفاء شاشة التحميل بعد 3 ثواني
    setTimeout(function() {
        document.getElementById('neon-loader').style.opacity = '0';
        setTimeout(function() {
            document.getElementById('neon-loader').style.display = 'none';
        }, 500);
    }, 3000);
    
    // تهيئة النظام
    initSystem();
    
    // تحديث الإحصائيات الحية
    updateLiveStats();
    
    // إعداد التنقل السلس
    setupSmoothScroll();
    
    // إعداد تفعيل القوائم
    setupMenuActivation();
    
    // إعداد الأقسام
    setupDepartments();
    
    // إعداد نظام الأقضية
    setupDistricts();
    
    // إعداد نظام الإشعارات
    setupNotifications();
});

// تهيئة النظام
function initSystem() {
    console.log('نظام كشافة البنيان المرصوص - جاهز للعمل');
    
    // تحميل البيانات الأولية
    loadInitialData();
    
    // التحقق من حالة المستخدم
    checkUserStatus();
    
    // إعداد تحديث تلقائي للإحصائيات
    setInterval(updateLiveStats, 30000); // كل 30 ثانية
}

// تحميل البيانات الأولية
function loadInitialData() {
    // بيانات الأقسام
    const departmentsData = [
        {
            id: 'leadership',
            name: 'القيادة العامة',
            members: 12,
            activities: 45,
            description: 'الإشراف العام والتخطيط الاستراتيجي للكشافة في المحافظة',
            head: 'القائد العام',
            contact: '0770XXXXXX'
        },
        // ... بيانات بقية الأقسام
    ];
    
    // بيانات الأقضية
    const districtsData = [
        {
            id: 'nasiriyah',
            name: 'مركز القضاء - الناصرية',
            members: 350,
            activities: 120,
            admin: 'القائد فلان الفلاني',
            phone: '0770XXXXXX'
        },
        // ... بيانات بقية الأقضية
    ];
    
    // حفظ البيانات في Local Storage
    localStorage.setItem('scout_departments', JSON.stringify(departmentsData));
    localStorage.setItem('scout_districts', JSON.stringify(districtsData));
    localStorage.setItem('scout_members', '1500');
    localStorage.setItem('scout_activities', '320');
    localStorage.setItem('scout_projects', '45');
}

// تحديث الإحصائيات الحية
function updateLiveStats() {
    // في الواقع، هنا نطلب البيانات من السيرفر
    // لكن حالياً نستخدم بيانات وهمية
    const stats = {
        members: Math.floor(Math.random() * 100) + 1500,
        activities: Math.floor(Math.random() * 50) + 320,
        districts: 8,
        projects: Math.floor(Math.random() * 20) + 45
    };
    
    // تحديث الأرقام مع تأثير
    animateCounter('members-count', stats.members);
    animateCounter('activities-count', stats.activities);
    document.getElementById('districts-count').textContent = stats.districts;
    animateCounter('projects-count', stats.projects);
    
    // حفظ الإحصائيات المحدثة
    localStorage.setItem('scout_members', stats.members);
    localStorage.setItem('scout_activities', stats.activities);
    localStorage.setItem('scout_projects', stats.projects);
}

// تأثير العد للأرقام
function animateCounter(elementId, targetNumber) {
    const element = document.getElementById(elementId);
    const currentNumber = parseInt(element.textContent.replace('+', '')) || 0;
    const increment = targetNumber > currentNumber ? 1 : -1;
    let current = currentNumber;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = current + '+';
        
        if ((increment > 0 && current >= targetNumber) || 
            (increment < 0 && current <= targetNumber)) {
            clearInterval(timer);
            element.textContent = targetNumber + '+';
        }
    }, 20);
}

// إعداد التنقل السلس
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // تحديث القائمة النشطة
                updateActiveMenu(this);
            }
        });
    });
}

// تحديث القائمة النشطة
function updateActiveMenu(clickedLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    clickedLink.classList.add('active');
}

// إعداد تفعيل القوائم
function setupMenuActivation() {
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        document.querySelectorAll('section[id]').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// إعداد الأقسام
function setupDepartments() {
    const departments = JSON.parse(localStorage.getItem('scout_departments') || '[]');
    
    departments.forEach(dept => {
        const card = document.querySelector(`[data-dept="${dept.id}"]`);
        if (card) {
            card.addEventListener('click', function() {
                showDepartmentDetails(dept);
            });
        }
    });
}

// عرض تفاصيل القسم
function showDepartmentDetails(department) {
    const modalContent = `
        <div class="department-modal">
            <h2><i class="fas fa-${getDepartmentIcon(department.id)}"></i> ${department.name}</h2>
            <div class="department-info">
                <p><strong>المسؤول:</strong> ${department.head}</p>
                <p><strong>الاتصال:</strong> ${department.contact}</p>
                <p><strong>عدد الأعضاء:</strong> ${department.members}</p>
                <p><strong>عدد الأنشطة:</strong> ${department.activities}</p>
            </div>
            <p class="department-description">${department.description}</p>
            <div class="department-actions">
                <button onclick="contactDepartment('${department.id}')">
                    <i class="fas fa-phone"></i> اتصال
                </button>
                <button onclick="viewDepartmentMembers('${department.id}')">
                    <i class="fas fa-users"></i> الأعضاء
                </button>
                <button onclick="viewDepartmentActivities('${department.id}')">
                    <i class="fas fa-calendar"></i> الأنشطة
                </button>
            </div>
        </div>
    `;
    
    showModal(modalContent, 'تفاصيل القسم');
}

// الحصول على أيقونة القسم
function getDepartmentIcon(deptId) {
    const icons = {
        'leadership': 'crown',
        'administration': 'clipboard-list',
        'training': 'graduation-cap',
        'activities': 'hiking',
        'cultural': 'book-open',
        'relations': 'handshake',
        'tech': 'laptop-code',
        'projects': 'project-diagram'
    };
    
    return icons[deptId] || 'building';
}

// إعداد نظام الأقضية
function setupDistricts() {
    const districts = JSON.parse(localStorage.getItem('scout_districts') || '[]');
    const districtsGrid = document.querySelector('.districts-grid');
    
    if (districtsGrid) {
        districtsGrid.innerHTML = '';
        
        districts.forEach(district => {
            const districtCard = `
                <div class="district-card" data-district="${district.id}">
                    <h4>${district.name}</h4>
                    <p><i class="fas fa-users"></i> ${district.members} عضو</p>
                    <p><i class="fas fa-calendar"></i> ${district.activities} نشاط</p>
                    <p><i class="fas fa-user-tie"></i> ${district.admin}</p>
                    <div class="district-actions">
                        <button onclick="callDistrict('${district.id}')">
                            <i class="fas fa-phone"></i>
                        </button>
                        <button onclick="messageDistrict('${district.id}')">
                            <i class="fas fa-envelope"></i>
                        </button>
                        <button onclick="viewDistrictDetails('${district.id}')">
                            <i class="fas fa-info-circle"></i>
                        </button>
                    </div>
                </div>
            `;
            
            districtsGrid.innerHTML += districtCard;
        });
    }
}

// إرسال إشعار للقضاء
function sendDistrictNotification() {
    const districtSelect = document.getElementById('districtSelect');
    const notificationText = document.getElementById('notificationText');
    
    if (!districtSelect.value) {
        showAlert('الرجاء اختيار قضاء أولاً', 'warning');
        return;
    }
    
    if (!notificationText.value.trim()) {
        showAlert('الرجاء كتابة نص الإشعار', 'warning');
        return;
    }
    
    const districtName = districtSelect.options[districtSelect.selectedIndex].text;
    const notification = {
        district: districtSelect.value,
        districtName: districtName,
        text: notificationText.value,
        timestamp: new Date().toLocaleString('ar-IQ'),
        sender: getCurrentUser() || 'المسؤول'
    };
    
    // حفظ الإشعار
    saveNotification(notification);
    
    // إظهار تأكيد
    showAlert(`تم إرسال الإشعار إلى ${districtName}`, 'success');
    
    // تفريغ الحقل
    notificationText.value = '';
    
    // إشعار صوتي (اختياري)
    playNotificationSound();
}

// إرسال إشعار لجميع الأقضية
function sendToAllDistricts() {
    const notificationText = document.getElementById('notificationText');
    
    if (!notificationText.value.trim()) {
        showAlert('الرجاء كتابة نص الإشعار', 'warning');
        return;
    }
    
    const districts = JSON.parse(localStorage.getItem('scout_districts') || '[]');
    
    districts.forEach(district => {
        const notification = {
            district: district.id,
            districtName: district.name,
            text: notificationText.value,
            timestamp: new Date().toLocaleString('ar-IQ'),
            sender: getCurrentUser() || 'المسؤول',
            sentToAll: true
        };
        
        saveNotification(notification);
    });
    
    showAlert(`تم إرسال الإشعار لجميع الأقضية (${districts.length} قضاء)`, 'success');
    notificationText.value = '';
    playNotificationSound();
}

// حفظ الإشعار
function saveNotification(notification) {
    let notifications = JSON.parse(localStorage.getItem('scout_notifications') || '[]');
    notifications.push(notification);
    localStorage.setItem('scout_notifications', JSON.stringify(notification));
    
    // إرسال إلى Firebase (إذا كان مفعلاً)
    if (typeof firebase !== 'undefined') {
        sendNotificationToFirebase(notification);
    }
}

// إرسال إشعار إلى Firebase
function sendNotificationToFirebase(notification) {
    const db = firebase.database();
    db.ref('notifications').push(notification)
        .then(() => console.log('Notification saved to Firebase'))
        .catch(error => console.error('Firebase error:', error));
}

// التحقق من حالة المستخدم
function checkUserStatus() {
    const user = localStorage.getItem('scout_current_user');
    if (user) {
        const userData = JSON.parse(user);
        document.getElementById('username').textContent = `مرحباً ${userData.name}`;
    }
}

// الحصول على المستخدم الحالي
function getCurrentUser() {
    const user = localStorage.getItem('scout_current_user');
    return user ? JSON.parse(user).name : null;
}

// إظهار تنبيه
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 
                         type === 'warning' ? 'exclamation-triangle' : 
                         type === 'error' ? 'times-circle' : 'info-circle'}"></i>
        ${message}
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        if (alertDiv.parentElement) {
            alertDiv.remove();
        }
    }, 5000);
}

// تشغيل صوت الإشعار
function playNotificationSound() {
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-tone-2870.mp3');
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// فتح نافذة تسجيل الدخول
function openLogin() {
    document.getElementById('loginModal').style.display = 'flex';
}

// إغلاق نافذة تسجيل الدخول
function closeLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

// فتح نافذة التسجيل
function openRegister() {
    document.getElementById('registerModal').style.display = 'flex';
}

// إغلاق نافذة التسجيل
function closeRegister() {
    document.getElementById('registerModal').style.display = 'none';
}

// التمرير إلى قسم
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// إظهار نافذة
function showModal(content, title = '') {
    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.innerHTML = `
        <div class="modal-backdrop" onclick="closeCustomModal()"></div>
        <div class="modal-container">
            ${title ? `<h2>${title}</h2>` : ''}
            <div class="modal-body">${content}</div>
            <button class="modal-close" onclick="closeCustomModal()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

// إغلاق النافذة المخصصة
function closeCustomModal() {
    const modal = document.querySelector('.custom-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

// التحقق من رمز المسؤول
function verifyAdmin() {
    const adminCode = document.getElementById('adminCode').value;
    const validCodes = ['123456', 'admin2024', 'scoutmaster', 'البنيان2024'];
    
    if (validCodes.includes(adminCode)) {
        localStorage.setItem('scout_admin', 'true');
        showAlert('تم الدخول كمسؤول بنجاح', 'success');
        document.getElementById('adminCode').value = '';
        
        // تحديث واجهة المسؤول
        updateAdminInterface();
    } else {
        showAlert('رمز التحكم غير صحيح', 'error');
    }
}

// تحديث واجهة المسؤول
function updateAdminInterface() {
    const adminPanel = document.querySelector('.panel-content');
    if (adminPanel) {
        adminPanel.style.display = 'block';
    }
}

// تبديل لوحة التحكم
function toggleAdminPanel() {
    const panelContent = document.querySelector('.panel-content');
    if (panelContent.style.display === 'block') {
        panelContent.style.display = 'none';
    } else {
        panelContent.style.display = 'block';
    }
}

// إدارة الأعضاء
function manageUsers() {
    showModal(`
        <div class="admin-section">
            <h3><i class="fas fa-users"></i> إدارة الأعضاء</h3>
            <div class="admin-form">
                <input type="text" id="memberName" placeholder="اسم العضو">
                <input type="tel" id="memberPhone" placeholder="رقم الهاتف">
                <select id="memberDistrict">
                    <option value="">اختر القضاء</option>
                    <option value="nasiriyah">الناصرية</option>
                    <option value="suq">سوق الشيوخ</option>
                    <option value="shatra">الشطرة</option>
                </select>
                <button onclick="addMember()">إضافة عضو</button>
            </div>
        </div>
    `, 'إدارة الأعضاء');
}

// إضافة عضو جديد
function addMember() {
    // كود إضافة عضو
    showAlert('تمت إضافة العضو بنجاح', 'success');
}

// توليد تقرير
function generateReport() {
    const reportData = {
        date: new Date().toLocaleDateString('ar-IQ'),
        members: localStorage.getItem('scout_members'),
        activities: localStorage.getItem('scout_activities'),
        districts: 8,
        projects: localStorage.getItem('scout_projects')
    };
    
    // إنشاء محتوى التقرير
    const reportContent = `
        <h3>تقرير كشافة البنيان المرصوص</h3>
        <p>تاريخ التقرير: ${reportData.date}</p>
        <table>
            <tr><td>عدد الأعضاء:</td><td>${reportData.members}</td></tr>
            <tr><td>عدد الأنشطة:</td><td>${reportData.activities}</td></tr>
            <tr><td>عدد الأقضية:</td><td>${reportData.districts}</td></tr>
            <tr><td>عدد المشاريع:</td><td>${reportData.projects}</td></tr>
        </table>
    `;
    
    showModal(reportContent, 'التقرير الشهري');
}

// إعداد نظام الإشعارات
function setupNotifications() {
    // التحقق من الإشعارات الجديدة كل دقيقة
    setInterval(checkNewNotifications, 60000);
    
    // الاستماع لإشعارات Firebase
    if (typeof firebase !== 'undefined') {
        listenToFirebaseNotifications();
    }
}

// الاستماع لإشعارات Firebase
function listenToFirebaseNotifications() {
    const db = firebase.database();
    db.ref('notifications').on('child_added', (snapshot) => {
        const notification = snapshot.val();
        
        // إظهار إشعار للمستخدم
        if (notification.district === getCurrentUserDistrict()) {
            showBrowserNotification(notification);
        }
    });
}

// إظهار إشعار المتصفح
function showBrowserNotification(notification) {
    if ("Notification" in window && Notification.permission === "granted") {
        new Notification(`إشعار جديد - ${notification.districtName}`, {
            body: notification.text,
            icon: '/images/logo.png'
        });
    }
}

// الحصول على قضاء المستخدم الحالي
function getCurrentUserDistrict() {
    const user = localStorage.getItem('scout_current_user');
    return user ? JSON.parse(user).district : null;
}

// التحقق من الإشعارات الجديدة
function checkNewNotifications() {
    const lastCheck = localStorage.getItem('scout_last_notification_check') || 0;
    const now = Date.now();
    
    // التحقق كل 5 دقائق
    if (now - lastCheck > 300000) {
        // هنا نطلب الإشعارات الجديدة من السيرفر
        localStorage.setItem('scout_last_notification_check', now);
    }
}

// معالجة تسجيل الدخول
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = this.querySelector('input[type="text"]').value;
    const password = this.querySelector('input[type="password"]').value;
    const userType = document.getElementById('userType').value;
    
    // في الواقع، هنا نتحقق من قاعدة البيانات
    // لكن حالياً نخزن في localStorage
    const userData = {
        name: username,
        type: userType,
        loginTime: new Date().toLocaleString('ar-IQ')
    };
    
    localStorage.setItem('scout_current_user', JSON.stringify(userData));
    
    showAlert(`مرحباً ${username}، تم تسجيل الدخول كـ ${getUserTypeArabic(userType)}`, 'success');
    closeLogin();
    
    // تحديث واجهة المستخدم
    document.getElementById('username').textContent = `مرحباً ${username}`;
});

// معالجة التسجيل
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: this.querySelector('input[placeholder="الاسم الثلاثي"]').value,
        age: this.querySelector('input[placeholder="العمر"]').value,
        district: document.getElementById('registerDistrict').value,
        phone: this.querySelector('input[placeholder="رقم الهاتف"]').value,
        email: this.querySelector('input[placeholder="البريد الإلكتروني"]').value,
        registerDate: new Date().toLocaleString('ar-IQ')
    };
    
    // حفظ بيانات العضو
    let members = JSON.parse(localStorage.getItem('scout_all_members') || '[]');
    members.push(formData);
    localStorage.setItem('scout_all_members', JSON.stringify(members));
    
    // تحديث عدد الأعضاء
    const currentMembers = parseInt(localStorage.getItem('scout_members')) || 1500;
    localStorage.setItem('scout_members', currentMembers + 1);
    
    showAlert('تم تسجيلك بنجاح، سنتواصل معك قريباً', 'success');
    closeRegister();
    
    // إرسال إشعار للمسؤول
    sendAdminNotification(`عضو جديد: ${formData.name} من ${formData.district}`);
});

// الحصول على نوع المستخدم بالعربي
function getUserTypeArabic(type) {
    const types = {
        'member': 'عضو',
        'district_admin': 'مسؤول قضاء',
        'department_admin': 'مسؤول قسم',
        'super_admin': 'المدير العام'
    };
    
    return types[type] || type;
}

// إرسال إشعار للمسؤول
function sendAdminNotification(message) {
    const notification = {
        type: 'admin',
        message: message,
        timestamp: new Date().toLocaleString('ar-IQ')
    };
    
    let adminNotifications = JSON.parse(localStorage.getItem('scout_admin_notifications') || '[]');
    adminNotifications.push(notification);
    localStorage.setItem('scout_admin_notifications', JSON.stringify(adminNotifications));
}

// عند تحميل الصفحة
window.addEventListener('load', function() {
    // طلب إذن الإشعارات
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
    }
    
    // إضافة تأثيرات إضافية
    addScrollEffects();
    
    // تهيئة الرسوم البيانية
    initCharts();
});

// إضافة تأثيرات التمرير
function addScrollEffects() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.department-card, .district-card, .library-item').forEach(el => {
        observer.observe(el);
    });
}

// تهيئة الرسوم البيانية
function initCharts() {
    // هنا يمكن إضافة مكتبة مثل Chart.js
    // لكن حالياً نتركها للمستقبل
}

// إدارة الأنشطة
function addActivity() {
    showModal(`
        <div class="activity-form">
            <h3><i class="fas fa-plus-circle"></i> إضافة نشاط جديد</h3>
            <input type="text" placeholder="اسم النشاط" id="activityName">
            <textarea placeholder="وصف النشاط" id="activityDescription" rows="3"></textarea>
            <input type="date" id="activityDate">
            <select id="activityDepartment">
                <option value="">اختر القسم المنظم</option>
                <option value="activities">قسم الأنشطة</option>
                <option value="training">قسم التدريب</option>
                <option value="cultural">القسم الثقافي</option>
            </select>
            <button onclick="saveActivity()">حفظ النشاط</button>
        </div>
    `, 'إضافة نشاط');
}

// حفظ النشاط
function saveActivity() {
    // كود حفظ النشاط
    showAlert('تم حفظ النشاط بنجاح', 'success');
}

// عرض الإحصائيات
function viewStats() {
    const stats = {
        members: localStorage.getItem('scout_members'),
        activities: localStorage.getItem('scout_activities'),
        districts: 8,
        projects: localStorage.getItem('scout_projects'),
        notifications: JSON.parse(localStorage.getItem('scout_notifications') || '[]').length
    };
    
    showModal(`
        <div class="stats-container">
            <div class="stats-grid">
                <div class="stat-box">
                    <h4>الأعضاء</h4>
                    <div class="stat-number">${stats.members}</div>
                </div>
                <div class="stat-box">
                    <h4>الأنشطة</h4>
                    <div class="stat-number">${stats.activities}</div>
                </div>
                <div class="stat-box">
                    <h4>الأقضية</h4>
                    <div class="stat-number">${stats.districts}</div>
                </div>
                <div class="stat-box">
                    <h4>المشاريع</h4>
                    <div class="stat-number">${stats.projects}</div>
                </div>
                <div class="stat-box">
                    <h4>الإشعارات</h4>
                    <div class="stat-number">${stats.notifications}</div>
                </div>
            </div>
        </div>
    `, 'الإحصائيات');
}

// نسخ المعلومات
function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => showAlert('تم النسخ', 'success'))
        .catch(() => showAlert('فشل النسخ', 'error'));
}

// مشاركة الموقع
function shareSite() {
    if (navigator.share) {
        navigator.share({
            title: 'كشافة البنيان المرصوص - ذي قار',
            text: 'موقع كشافة البنيان المرصـوص في محافظة ذي قار',
            url: window.location.href
        });
    } else {
        copyToClipboard(window.location.href);
    }
}

// وضع عدم الاتصال
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

function updateOnlineStatus() {
    if (navigator.onLine) {
        showAlert('تم استعادة الاتصال بالإنترنت', 'success');
        // مزامنة البيانات
        syncData();
    } else {
        showAlert('أنت غير متصل بالإنترنت', 'warning');
    }
}

// مزامنة البيانات
function syncData() {
    // هنا نرسل البيانات المحلية للسيرفر
    console.log('مزامنة البيانات...');
}

// التحميل التدريجي للصور
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// إدارة الذاكرة المؤقتة
function clearCache() {
    localStorage.removeItem('scout_notifications');
    localStorage.removeItem('scout_admin_notifications');
    showAlert('تم مسح الذاكرة المؤقتة', 'success');
}

// النسخ الاحتياطي للبيانات
function backupData() {
    const allData = {
        departments: JSON.parse(localStorage.getItem('scout_departments') || '[]'),
        districts: JSON.parse(localStorage.getItem('scout_districts') || '[]'),
        members: JSON.parse(localStorage.getItem('scout_all_members') || '[]'),
        notifications: JSON.parse(localStorage.getItem('scout_notifications') || '[]')
    };
    
    const dataStr = JSON.stringify(allData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `scout-backup-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showAlert('تم تصدير النسخة الاحتياطية', 'success');
}

// استعادة البيانات
function restoreData(event) {
    const file = event.target.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.departments) localStorage.setItem('scout_departments', JSON.stringify(data.departments));
            if (data.districts) localStorage.setItem('scout_districts', JSON.stringify(data.districts));
            if (data.members) localStorage.setItem('scout_all_members', JSON.stringify(data.members));
            if (data.notifications) localStorage.setItem('scout_notifications', JSON.stringify(data.notifications));
            
            showAlert('تم استعادة البيانات بنجاح', 'success');
            location.reload();
        } catch (error) {
            showAlert('خطأ في ملف النسخة الاحتياطية', 'error');
        }
    };
    
    reader.readAsText(file);
}

// النهاية
console.log('تم تحميل نظام الكشافة بنجاح!');