// لوحة التحكم الإدارية المتكاملة
class AdminControlPanel {
    constructor() {
        this.isAdmin = false;
        this.adminPassword = "البنيان2024"; // كلمة السر الافتراضية
        this.currentModule = 'dashboard';
        this.initialize();
    }
    
    initialize() {
        this.checkAdminStatus();
        this.setupEventListeners();
        this.loadDashboard();
    }
    
    checkAdminStatus() {
        const adminToken = localStorage.getItem('scout_admin_token');
        this.isAdmin = adminToken === this.adminPassword;
        
        if (this.isAdmin) {
            this.showAdminPanel();
        }
    }
    
    setupEventListeners() {
        // زر التفعيل في لوحة التحكم
        document.querySelector('.admin-login button')?.addEventListener('click', () => this.verifyAdminLogin());
        
        // استمع لأزرار لوحة التحكم
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-admin-action]')) {
                const action = e.target.closest('[data-admin-action]').dataset.adminAction;
                this.handleAdminAction(action);
            }
        });
    }
    
    verifyAdminLogin() {
        const input = document.getElementById('adminCode');
        const password = input.value.trim();
        
        if (password === this.adminPassword) {
            localStorage.setItem('scout_admin_token', password);
            this.isAdmin = true;
            this.showAdminPanel();
            showAlert('تم الدخول كمسؤول بنجاح', 'success');
            input.value = '';
        } else {
            showAlert('كلمة المرور غير صحيحة', 'error');
        }
    }
    
    showAdminPanel() {
        // إظهار أزرار التحكم
        document.querySelectorAll('.admin-actions').forEach(el => el.style.display = 'block');
        
        // إضافة زر الخروج
        this.addLogoutButton();
        
        // تحميل لوحة التحكم الرئيسية
        this.loadAdminDashboard();
    }
    
    addLogoutButton() {
        if (!document.getElementById('adminLogout')) {
            const logoutBtn = document.createElement('button');
            logoutBtn.id = 'adminLogout';
            logoutBtn.className = 'btn-logout';
            logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> خروج المسؤول';
            logoutBtn.onclick = () => this.logout();
            
            document.querySelector('.admin-login').appendChild(logoutBtn);
        }
    }
    
    logout() {
        localStorage.removeItem('scout_admin_token');
        this.isAdmin = false;
        location.reload();
    }
    
    handleAdminAction(action) {
        if (!this.isAdmin) {
            showAlert('يجب تسجيل الدخول كمسؤول أولاً', 'warning');
            return;
        }
        
        switch(action) {
            case 'manage_users':
                this.manageUsers();
                break;
            case 'manage_activities':
                this.manageActivities();
                break;
            case 'manage_districts':
                this.manageDistricts();
                break;
            case 'manage_departments':
                this.manageDepartments();
                break;
            case 'view_reports':
                this.viewReports();
                break;
            case 'system_settings':
                this.systemSettings();
                break;
            case 'backup_data':
                this.backupData();
                break;
            case 'restore_data':
                this.restoreData();
                break;
            case 'clear_cache':
                this.clearCache();
                break;
        }
    }
    
    loadAdminDashboard() {
        const dashboardHTML = `
            <div class="admin-dashboard">
                <div class="admin-stats">
                    <div class="stat-card">
                        <h4>إجمالي الأعضاء</h4>
                        <div class="stat-value" id="totalMembers">1500</div>
                    </div>
                    <div class="stat-card">
                        <h4>الأنشطة النشطة</h4>
                        <div class="stat-value" id="activeActivities">45</div>
                    </div>
                    <div class="stat-card">
                        <h4>الإشعارات اليوم</h4>
                        <div class="stat-value" id="todayNotifications">12</div>
                    </div>
                    <div class="stat-card">
                        <h4>الأقسام النشطة</h4>
                        <div class="stat-value" id="activeDepartments">8</div>
                    </div>
                </div>
                
                <div class="admin-widgets">
                    <div class="widget">
                        <h4><i class="fas fa-chart-line"></i> النشاط الشهري</h4>
                        <canvas id="monthlyActivityChart"></canvas>
                    </div>
                    <div class="widget">
                        <h4><i class="fas fa-users"></i> توزيع الأعضاء</h4>
                        <canvas id="membersDistributionChart"></canvas>
                    </div>
                </div>
                
                <div class="quick-actions">
                    <h4><i class="fas fa-bolt"></i> إجراءات سريعة</h4>
                    <div class="actions-grid">
                        <button onclick="adminPanel.sendMassNotification()">
                            <i class="fas fa-bullhorn"></i> إشعار جماعي
                        </button>
                        <button onclick="adminPanel.addNewMember()">
                            <i class="fas fa-user-plus"></i> عضو جديد
                        </button>
                        <button onclick="adminPanel.createNewActivity()">
                            <i class="fas fa-calendar-plus"></i> نشاط جديد
                        </button>
                        <button onclick="adminPanel.generateMonthlyReport()">
                            <i class="fas fa-file-pdf"></i> تقرير شهري
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        const panelContent = document.querySelector('.panel-content');
        if (panelContent) {
            const existingDashboard = panelContent.querySelector('.admin-dashboard');
            if (!existingDashboard) {
                panelContent.insertAdjacentHTML('beforeend', dashboardHTML);
                this.initializeCharts();
                this.loadStats();
            }
        }
    }
    
    initializeCharts() {
        // استخدام Chart.js إذا كان موجوداً
        if (typeof Chart !== 'undefined') {
            this.createMonthlyActivityChart();
            this.createMembersDistributionChart();
        }
    }
    
    createMonthlyActivityChart() {
        const ctx = document.getElementById('monthlyActivityChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
                    datasets: [{
                        label: 'عدد الأنشطة',
                        data: [12, 19, 15, 25, 22, 30],
                        borderColor: '#00ffea',
                        backgroundColor: 'rgba(0, 255, 234, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            rtl: true,
                            labels: {
                                font: {
                                    family: 'Tajawal'
                                }
                            }
                        }
                    }
                }
            });
        }
    }
    
    createMembersDistributionChart() {
        const ctx = document.getElementById('membersDistributionChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['الناصرية', 'سوق الشيوخ', 'الشطرة', 'الرفاعي', 'البطحة'],
                    datasets: [{
                        data: [350, 280, 220, 180, 150],
                        backgroundColor: [
                            '#00ffea',
                            '#1a5fb4',
                            '#26a269',
                            '#d4af37',
                            '#c01c28'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            rtl: true,
                            labels: {
                                font: {
                                    family: 'Tajawal'
                                }
                            }
                        }
                    }
                }
            });
        }
    }
    
    loadStats() {
        // تحميل الإحصائيات الحية
        const members = localStorage.getItem('scout_members') || '1500';
        const activities = JSON.parse(localStorage.getItem('scout_activities_list') || '[]').length;
        const notifications = JSON.parse(localStorage.getItem('scout_notifications') || '[]')
            .filter(n => new Date(n.timestamp).toDateString() === new Date().toDateString()).length;
        const departments = JSON.parse(localStorage.getItem('scout_departments') || '[]').length;
        
        document.getElementById('totalMembers').textContent = members;
        document.getElementById('activeActivities').textContent = activities;
        document.getElementById('todayNotifications').textContent = notifications;
        document.getElementById('activeDepartments').textContent = departments;
    }
    
    manageUsers() {
        const users = JSON.parse(localStorage.getItem('scout_all_members') || '[]');
        
        const modalContent = `
            <div class="users-management">
                <div class="management-header">
                    <h3><i class="fas fa-users-cog"></i> إدارة الأعضاء</h3>
                    <button onclick="adminPanel.addNewMember()" class="btn-add">
                        <i class="fas fa-plus"></i> إضافة عضو
                    </button>
                </div>
                
                <div class="search-bar">
                    <input type="text" id="userSearch" placeholder="ابحث عن عضو..." onkeyup="adminPanel.searchUsers(this.value)">
                    <select id="userFilter" onchange="adminPanel.filterUsers(this.value)">
                        <option value="">جميع الأقضية</option>
                        <option value="nasiriyah">الناصرية</option>
                        <option value="suq">سوق الشيوخ</option>
                        <option value="shatra">الشطرة</option>
                    </select>
                </div>
                
                <div class="users-table-container">
                    <table class="users-table">
                        <thead>
                            <tr>
                                <th>الاسم</th>
                                <th>العمر</th>
                                <th>القضاء</th>
                                <th>رقم الهاتف</th>
                                <th>تاريخ التسجيل</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody id="usersTableBody">
                            ${users.map(user => `
                                <tr>
                                    <td>${user.name}</td>
                                    <td>${user.age}</td>
                                    <td>${this.getDistrictName(user.district)}</td>
                                    <td>${user.phone}</td>
                                    <td>${user.registerDate}</td>
                                    <td>
                                        <button class="btn-action edit" onclick="adminPanel.editUser('${user.name}')">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn-action delete" onclick="adminPanel.deleteUser('${user.name}')">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                <div class="management-footer">
                    <p>إجمالي الأعضاء: <strong>${users.length}</strong></p>
                    <button onclick="adminPanel.exportUsers()">
                        <i class="fas fa-download"></i> تصدير البيانات
                    </button>
                </div>
            </div>
        `;
        
        showModal(modalContent, 'إدارة الأعضاء');
    }
    
    addNewMember() {
        const modalContent = `
            <div class="add-member-form">
                <h4><i class="fas fa-user-plus"></i> إضافة عضو جديد</h4>
                <form onsubmit="adminPanel.saveNewMember(event)">
                    <div class="form-group">
                        <label>الاسم الثلاثي</label>
                        <input type="text" id="newMemberName" required>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>العمر</label>
                            <input type="number" id="newMemberAge" required min="12" max="60">
                        </div>
                        <div class="form-group">
                            <label>الجنس</label>
                            <select id="newMemberGender" required>
                                <option value="">اختر</option>
                                <option value="male">ذكر</option>
                                <option value="female">أنثى</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label>القضاء</label>
                        <select id="newMemberDistrict" required>
                            <option value="">اختر القضاء</option>
                            <option value="nasiriyah">الناصرية</option>
                            <option value="suq">سوق الشيوخ</option>
                            <option value="shatra">الشطرة</option>
                            <option value="rifai">الرفاعي</option>
                            <option value="al-batha">البطحة</option>
                            <option value="al-fuhud">الفهود</option>
                            <option value="al-chibayish">الجبايش</option>
                            <option value="al-garraf">الغرة</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>رقم الهاتف</label>
                        <input type="tel" id="newMemberPhone" required pattern="[0-9]{10}">
                    </div>
                    
                    <div class="form-group">
                        <label>البريد الإلكتروني</label>
                        <input type="email" id="newMemberEmail">
                    </div>
                    
                    <div class="form-group">
                        <label>القسم</label>
                        <select id="newMemberDepartment">
                            <option value="">غير محدد</option>
                            <option value="activities">قسم الأنشطة</option>
                            <option value="training">قسم التدريب</option>
                            <option value="cultural">القسم الثقافي</option>
                        </select>
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-submit">
                            <i class="fas fa-save"></i> حفظ العضو
                        </button>
                        <button type="button" class="btn-cancel" onclick="closeCustomModal()">
                            <i class="fas fa-times"></i> إلغاء
                        </button>
                    </div>
                </form>
            </div>
        `;
        
        showModal(modalContent, 'إضافة عضو جديد');
    }
    
    saveNewMember(event) {
        event.preventDefault();
        
        const newMember = {
            name: document.getElementById('newMemberName').value,
            age: document.getElementById('newMemberAge').value,
            gender: document.getElementById('newMemberGender').value,
            district: document.getElementById('newMemberDistrict').value,
            phone: document.getElementById('newMemberPhone').value,
            email: document.getElementById('newMemberEmail').value,
            department: document.getElementById('newMemberDepartment').value,
            registerDate: new Date().toLocaleDateString('ar-IQ'),
            status: 'active'
        };
        
        let members = JSON.parse(localStorage.getItem('scout_all_members') || '[]');
        members.push(newMember);
        localStorage.setItem('scout_all_members', JSON.stringify(members));
        
        // تحديث العدد الإجمالي
        const totalMembers = parseInt(localStorage.getItem('scout_members') || '1500') + 1;
        localStorage.setItem('scout_members', totalMembers.toString());
        
        showAlert(`تم إضافة العضو ${newMember.name} بنجاح`, 'success');
        closeCustomModal();
        
        // إرسال إشعار ترحيبي
        if (window.sendScoutNotification) {
            sendScoutNotification({
                type: 'success',
                title: 'عضو جديد',
                message: `انضم ${newMember.name} إلى الكشافة`,
                district: newMember.district
            });
        }
    }
    
    searchUsers(query) {
        const rows = document.querySelectorAll('#usersTableBody tr');
        rows.forEach(row => {
            const name = row.cells[0].textContent.toLowerCase();
            row.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
        });
    }
    
    filterUsers(district) {
        const rows = document.querySelectorAll('#usersTableBody tr');
        rows.forEach(row => {
            const rowDistrict = row.cells[2].textContent;
            row.style.display = !district || rowDistrict.includes(this.getDistrictName(district)) ? '' : 'none';
        });
    }
    
    getDistrictName(districtId) {
        const districts = {
            'nasiriyah': 'الناصرية',
            'suq': 'سوق الشيوخ',
            'shatra': 'الشطرة',
            'rifai': 'الرفاعي',
            'al-batha': 'البطحة',
            'al-fuhud': 'الفهود',
            'al-chibayish': 'الجبايش',
            'al-garraf': 'الغرة'
        };
        
        return districts[districtId] || districtId;
    }
    
    editUser(userName) {
        // كود تعديل العضو
        showAlert(`تعديل بيانات ${userName}`, 'info');
    }
    
    deleteUser(userName) {
        if (confirm(`هل أنت متأكد من حذف العضو ${userName}؟`)) {
            let members = JSON.parse(localStorage.getItem('scout_all_members') || '[]');
            members = members.filter(m => m.name !== userName);
            localStorage.setItem('scout_all_members', JSON.stringify(members));
            
            showAlert(`تم حذف العضو ${userName}`, 'success');
            this.manageUsers(); // إعادة تحميل القائمة
        }
    }
    
    exportUsers() {
        const members = JSON.parse(localStorage.getItem('scout_all_members') || '[]');
        const csv = this.convertToCSV(members);
        this.downloadCSV(csv, 'scout-members.csv');
    }
    
    convertToCSV(data) {
        const headers = ['الاسم', 'العمر', 'القضاء', 'الهاتف', 'البريد', 'القسم', 'تاريخ التسجيل'];
        const rows = data.map(item => [
            item.name,
            item.age,
            this.getDistrictName(item.district),
            item.phone,
            item.email || '',
            item.department || '',
            item.registerDate
        ]);
        
        let csv = headers.join(',') + '\n';
        rows.forEach(row => {
            csv += row.map(field => `"${field}"`).join(',') + '\n';
        });
        
        return csv;
    }
    
    downloadCSV(csv, filename) {
        const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
    }
    
    manageActivities() {
        const modalContent = `
            <div class="activities-management">
                <h3><i class="fas fa-calendar-alt"></i> إدارة الأنشطة</h3>
                <div class="activities-list">
                    <!-- سيتم تعبئتها بالجافاسكريبت -->
                </div>
                <button class="btn-add-activity" onclick="adminPanel.createNewActivity()">
                    <i class="fas fa-plus"></i> إضافة نشاط جديد
                </button>
            </div>
        `;
        
        showModal(modalContent, 'إدارة الأنشطة');
    }
    
    createNewActivity() {
        const modalContent = `
            <div class="create-activity-form">
                <h4><i class="fas fa-calendar-plus"></i> إنشاء نشاط جديد</h4>
                <form onsubmit="adminPanel.saveNewActivity(event)">
                    <div class="form-group">
                        <label>اسم النشاط</label>
                        <input type="text" id="activityTitle" required>
                    </div>
                    
                    <div class="form-group">
                        <label>وصف النشاط</label>
                        <textarea id="activityDescription" rows="3" required></textarea>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>تاريخ البدء</label>
                            <input type="datetime-local" id="activityStart" required>
                        </div>
                        <div class="form-group">
                            <label>تاريخ الانتهاء</label>
                            <input type="datetime-local" id="activityEnd" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label>المكان</label>
                        <input type="text" id="activityLocation" required>
                    </div>
                    
                    <div class="form-group">
                        <label>القسم المنظم</label>
                        <select id="activityDepartment" required>
                            <option value="">اختر القسم</option>
                            <option value="activities">قسم الأنشطة</option>
                            <option value="training">قسم التدريب</option>
                            <option value="cultural">القسم الثقافي</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>الأقضية المستهدفة</label>
                        <div class="districts-checkboxes">
                            ${this.renderDistrictsCheckboxes()}
                        </div>
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-submit">
                            <i class="fas fa-save"></i> حفظ النشاط
                        </button>
                    </div>
                </form>
            </div>
        `;
        
        showModal(modalContent, 'إنشاء نشاط جديد');
    }
    
    renderDistrictsCheckboxes() {
        const districts = JSON.parse(localStorage.getItem('scout_districts') || '[]');
        return districts.map(district => `
            <label class="checkbox-label">
                <input type="checkbox" name="activityDistricts" value="${district.id}">
                ${district.name}
            </label>
        `).join('');
    }
    
    saveNewActivity(event) {
        event.preventDefault();
        
        const selectedDistricts = Array.from(document.querySelectorAll('input[name="activityDistricts"]:checked'))
            .map(cb => cb.value);
        
        const newActivity = {
            id: Date.now(),
            title: document.getElementById('activityTitle').value,
            description: document.getElementById('activityDescription').value,
            start: document.getElementById('activityStart').value,
            end: document.getElementById('activityEnd').value,
            location: document.getElementById('activityLocation').value,
            department: document.getElementById('activityDepartment').value,
            districts: selectedDistricts,
            createdAt: new Date().toISOString(),
            status: 'upcoming'
        };
        
        let activities = JSON.parse(localStorage.getItem('scout_activities_list') || '[]');
        activities.push(newActivity);
        localStorage.setItem('scout_activities_list', JSON.stringify(activities));
        
        showAlert('تم إنشاء النشاط بنجاح', 'success');
        
        // إرسال إشعار عن النشاط الجديد
        this.notifyAboutNewActivity(newActivity);
        
        closeCustomModal();
    }
    
    notifyAboutNewActivity(activity) {
        if (window.broadcastToAllDistricts) {
            broadcastToAllDistricts(
                `نشاط جديد: ${activity.title} - ${activity.location}`,
                'activity'
            );
        }
    }
    
    manageDistricts() {
        const districts = JSON.parse(localStorage.getItem('scout_districts') || '[]');
        
        const modalContent = `
            <div class="districts-management">
                <h3><i class="fas fa-map-marked-alt"></i> إدارة الأقضية</h3>
                
                <div class="districts-grid-admin">
                    ${districts.map(district => `
                        <div class="district-card-admin">
                            <h4>${district.name}</h4>
                            <div class="district-info">
                                <p><i class="fas fa-users"></i> ${district.members} عضو</p>
                                <p><i class="fas fa-user-tie"></i> ${district.admin}</p>
                                <p><i class="fas fa-phone"></i> ${district.phone}</p>
                            </div>
                            <div class="district-actions">
                                <button onclick="adminPanel.editDistrict('${district.id}')">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="adminPanel.viewDistrictReport('${district.id}')">
                                    <i class="fas fa-chart-bar"></i>
                                </button>
                                <button onclick="adminPanel.messageDistrictAdmin('${district.id}')">
                                    <i class="fas fa-envelope"></i>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <button class="btn-add-district" onclick="adminPanel.addNewDistrict()">
                    <i class="fas fa-plus"></i> إضافة قضاء جديد
                </button>
            </div>
        `;
        
        showModal(modalContent, 'إدارة الأقضية');
    }
    
    addNewDistrict() {
        const modalContent = `
            <div class="add-district-form">
                <h4><i class="fas fa-plus-circle"></i> إضافة قضاء جديد</h4>
                <form onsubmit="adminPanel.saveNewDistrict(event)">
                    <div class="form-group">
                        <label>اسم القضاء</label>
                        <input type="text" id="districtName" required>
                    </div>
                    
                    <div class="form-group">
                        <label>اسم المسؤول</label>
                        <input type="text" id="districtAdmin" required>
                    </div>
                    
                    <div class="form-group">
                        <label>رقم هاتف المسؤول</label>
                        <input type="tel" id="districtPhone" required>
                    </div>
                    
                    <div class="form-group">
                        <label>البريد الإلكتروني</label>
                        <input type="email" id="districtEmail">
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-submit">
                            <i class="fas fa-save"></i> حفظ القضاء
                        </button>
                    </div>
                </form>
            </div>
        `;
        
        showModal(modalContent, 'إضافة قضاء جديد');
    }
    
    saveNewDistrict(event) {
        event.preventDefault();
        
        const newDistrict = {
            id: Date.now().toString(),
            name: document.getElementById('districtName').value,
            admin: document.getElementById('districtAdmin').value,
            phone: document.getElementById('districtPhone').value,
            email: document.getElementById('districtEmail').value,
            members: 0,
            activities: 0,
            createdAt: new Date().toISOString()
        };
        
        let districts = JSON.parse(localStorage.getItem('scout_districts') || '[]');
        districts.push(newDistrict);
        localStorage.setItem('scout_districts', JSON.stringify(districts));
        
        showAlert('تم إضافة القضاء الجديد', 'success');
        closeCustomModal();
        this.manageDistricts(); // تحديث القائمة
    }
    
    viewReports() {
        const modalContent = `
            <div class="reports-dashboard">
                <h3><i class="fas fa-chart-bar"></i> التقارير والإحصائيات</h3>
                
                <div class="reports-grid">
                    <div class="report-card" onclick="adminPanel.generateReport('members')">
                        <i class="fas fa-users"></i>
                        <h4>تقرير الأعضاء</h4>
                        <p>تفاصيل وتوزيع الأعضاء</p>
                    </div>
                    
                    <div class="report-card" onclick="adminPanel.generateReport('activities')">
                        <i class="fas fa-calendar-check"></i>
                        <h4>تقرير الأنشطة</h4>
                        <p>إحصائيات الأنشطة والفعاليات</p>
                    </div>
                    
                    <div class="report-card" onclick="adminPanel.generateReport('notifications')">
                        <i class="fas fa-bell"></i>
                        <h4>تقرير الإشعارات</h4>
                        <p>تحليل الإشعارات والتبليغات</p>
                    </div>
                    
                    <div class="report-card" onclick="adminPanel.generateReport('financial')">
                        <i class="fas fa-money-bill-wave"></i>
                        <h4>تقرير مالي</h4>
                        <p>الإيرادات والمصروفات</p>
                    </div>
                </div>
                
                <div class="report-actions">
                    <button onclick="adminPanel.generateMonthlyReport()">
                        <i class="fas fa-file-pdf"></i> التقرير الشهري
                    </button>
                    <button onclick="adminPanel.exportAllReports()">
                        <i class="fas fa-download"></i> تصدير كل التقارير
                    </button>
                </div>
            </div>
        `;
        
        showModal(modalContent, 'التقارير والإحصائيات');
    }
    
    generateReport(type) {
        let reportData, reportTitle;
        
        switch(type) {
            case 'members':
                reportData = this.generateMembersReport();
                reportTitle = 'تقرير الأعضاء';
                break;
            case 'activities':
                reportData = this.generateActivitiesReport();
                reportTitle = 'تقرير الأنشطة';
                break;
            case 'notifications':
                reportData = this.generateNotificationsReport();
                reportTitle = 'تقرير الإشعارات';
                break;
            default:
                reportData = this.generateGeneralReport();
                reportTitle = 'تقرير عام';
        }
        
        const modalContent = `
            <div class="report-viewer">
                <h4>${reportTitle}</h4>
                <div class="report-content">
                    ${reportData}
                </div>
                <div class="report-actions">
                    <button onclick="adminPanel.printReport()">
                        <i class="fas fa-print"></i> طباعة
                    </button>
                    <button onclick="adminPanel.downloadReport('${type}')">
                        <i class="fas fa-download"></i> تحميل PDF
                    </button>
                </div>
            </div>
        `;
        
        showModal(modalContent, reportTitle);
    }
    
    generateMembersReport() {
        const members = JSON.parse(localStorage.getItem('scout_all_members') || '[]');
        const total = members.length;
        
        // توزيع حسب القضاء
        const byDistrict = {};
        members.forEach(member => {
            byDistrict[member.district] = (byDistrict[member.district] || 0) + 1;
        });
        
        // توزيع حسب العمر
        const byAge = { '12-18': 0, '19-25': 0, '26-35': 0, '36+': 0 };
        members.forEach(member => {
            const age = parseInt(member.age);
            if (age <= 18) byAge['12-18']++;
            else if (age <= 25) byAge['19-25']++;
            else if (age <= 35) byAge['26-35']++;
            else byAge['36+']++;
        });
        
        return `
            <div class="report-stats">
                <h5>الإحصائيات العامة</h5>
                <p>إجمالي الأعضاء: <strong>${total}</strong></p>
                <p>تاريخ التقرير: ${new Date().toLocaleDateString('ar-IQ')}</p>
            </div>
            
            <div class="report-section">
                <h5>التوزيع حسب القضاء</h5>
                <table class="report-table">
                    <thead>
                        <tr><th>القضاء</th><th>عدد الأعضاء</th><th>النسبة</th></tr>
                    </thead>
                    <tbody>
                        ${Object.entries(byDistrict).map(([district, count]) => `
                            <tr>
                                <td>${this.getDistrictName(district)}</td>
                                <td>${count}</td>
                                <td>${((count/total)*100).toFixed(1)}%</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <div class="report-section">
                <h5>التوزيع حسب الفئة العمرية</h5>
                <table class="report-table">
                    <thead>
                        <tr><th>الفئة العمرية</th><th>عدد الأعضاء</th><th>النسبة</th></tr>
                    </thead>
                    <tbody>
                        ${Object.entries(byAge).map(([ageGroup, count]) => `
                            <tr>
                                <td>${ageGroup}</td>
                                <td>${count}</td>
                                <td>${((count/total)*100).toFixed(1)}%</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }
    
    systemSettings() {
        const modalContent = `
            <div class="system-settings">
                <h3><i class="fas fa-cogs"></i> إعدادات النظام</h3>
                
                <div class="settings-tabs">
                    <div class="tab active" onclick="adminPanel.showSettingsTab('general')">
                        <i class="fas fa-sliders-h"></i> عام
                    </div>
                    <div class="tab" onclick="adminPanel.showSettingsTab('notifications')">
                        <i class="fas fa-bell"></i> الإشعارات
                    </div>
                    <div class="tab" onclick="adminPanel.showSettingsTab('security')">
                        <i class="fas fa-shield-alt"></i> الأمان
                    </div>
                </div>
                
                <div class="settings-content" id="generalSettings">
                    <div class="setting-item">
                        <label>اسم الكشافة</label>
                        <input type="text" value="كشافة البنيان المرصوص">
                    </div>
                    
                    <div class="setting-item">
                        <label>المحافظة</label>
                        <input type="text" value="ذي قار">
                    </div>
                    
                    <div class="setting-item">
                        <label>تفعيل التسجيل</label>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    
                    <div class="setting-item">
                        <label>لغة الواجهة</label>
                        <select>
                            <option selected>العربية</option>
                            <option>English</option>
                        </select>
                    </div>
                </div>
                
                <div class="settings-actions">
                    <button class="btn-save" onclick="adminPanel.saveSettings()">
                        <i class="fas fa-save"></i> حفظ الإعدادات
                    </button>
                    <button class="btn-reset" onclick="adminPanel.resetSettings()">
                        <i class="fas fa-undo"></i> إعادة التعيين
                    </button>
                </div>
            </div>
        `;
        
        showModal(modalContent, 'إعدادات النظام');
    }
    
    showSettingsTab(tabName) {
        // كود تبديل التبويبات
        document.querySelectorAll('.settings-content').forEach(tab => {
            tab.style.display = 'none';
        });
        
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        document.getElementById(tabName + 'Settings').style.display = 'block';
        event.target.closest('.tab').classList.add('active');
    }
    
    backupData() {
        const allData = {
            members: JSON.parse(localStorage.getItem('scout_all_members') || '[]'),
            districts: JSON.parse(localStorage.getItem('scout_districts') || '[]'),
            departments: JSON.parse(localStorage.getItem('scout_departments') || '[]'),
            activities: JSON.parse(localStorage.getItem('scout_activities_list') || '[]'),
            notifications: JSON.parse(localStorage.getItem('scout_notifications') || '[]'),
            backupDate: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(allData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        const fileName = `scout-backup-${new Date().toISOString().split('T')[0]}.json`;
        
        const link = document.createElement('a');
        link.href = dataUri;
        link.download = fileName;
        link.click();
        
        showAlert('تم إنشاء نسخة احتياطية بنجاح', 'success');
    }
    
    restoreData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = e => {
            const file = e.target.files[0];
            const reader = new FileReader();
            
            reader.onload = e => {
                try {
                    const data = JSON.parse(e.target.result);
                    
                    if (data.members) localStorage.setItem('scout_all_members', JSON.stringify(data.members));
                    if (data.districts) localStorage.setItem('scout_districts', JSON.stringify(data.districts));
                    if (data.departments) localStorage.setItem('scout_departments', JSON.stringify(data.departments));
                    if (data.activities) localStorage.setItem('scout_activities_list', JSON.stringify(data.activities));
                    if (data.notifications) localStorage.setItem('scout_notifications', JSON.stringify(data.notifications));
                    
                    showAlert('تم استعادة البيانات بنجاح', 'success');
                    setTimeout(() => location.reload(), 1500);
                } catch (error) {
                    showAlert('خطأ في ملف النسخة الاحتياطية', 'error');
                }
            };
            
            reader.readAsText(file);
        };
        
        input.click();
    }
    
    clearCache() {
        if (confirm('هل أنت متأكد من مسح الذاكرة المؤقتة؟')) {
            localStorage.removeItem('scout_notifications');
            localStorage.removeItem('notification_queue');
            showAlert('تم مسح الذاكرة المؤقتة', 'success');
        }
    }
    
    sendMassNotification() {
        const modalContent = `
            <div class="mass-notification-form">
                <h4><i class="fas fa-broadcast-tower"></i> إرسال إشعار جماعي</h4>
                <form onsubmit="adminPanel.sendMassNotificationSubmit(event)">
                    <div class="form-group">
                        <label>نوع الإشعار</label>
                        <select id="massNotificationType" required>
                            <option value="announcement">إعلان عام</option>
                            <option value="emergency">تنبيه عاجل</option>
                            <option value="activity">نشاط جديد</option>
                            <option value="info">معلومات عامة</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label>العنوان</label>
                        <input type="text" id="massNotificationTitle" required>
                    </div>
                    
                    <div class="form-group">
                        <label>الرسالة</label>
                        <textarea id="massNotificationMessage" rows="4" required></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label>المستهدفون</label>
                        <select id="massNotificationTarget" required>
                            <option value="all">جميع الأعضاء</option>
                            <option value="districts">أقضية محددة</option>
                            <option value="departments">أقسام محددة</option>
                        </select>
                    </div>
                    
                    <div id="targetSpecific" style="display: none;">
                        <div class="form-group">
                            <label>اختر الأقضية</label>
                            <div class="districts-checkboxes">
                                ${this.renderDistrictsCheckboxes()}
                            </div>
                        </div>
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn-send">
                            <i class="fas fa-paper-plane"></i> إرسال
                        </button>
                    </div>
                </form>
            </div>
        `;
        
        showModal(modalContent, 'إشعار جماعي');
        
        // إظهار/إخفاء خيارات التحديد
        document.getElementById('massNotificationTarget').onchange = function() {
            const specificDiv = document.getElementById('targetSpecific');
            specificDiv.style.display = this.value === 'all' ? 'none' : 'block';
        };
    }
    
    sendMassNotificationSubmit(event) {
        event.preventDefault();
        
        const type = document.getElementById('massNotificationType').value;
        const title = document.getElementById('massNotificationTitle').value;
        const message = document.getElementById('massNotificationMessage').value;
        const target = document.getElementById('massNotificationTarget').value;
        
        let districts = [];
        if (target === 'districts') {
            districts = Array.from(document.querySelectorAll('input[name="activityDistricts"]:checked'))
                .map(cb => cb.value);
        }
        
        // إرسال الإشعار
        if (target === 'all') {
            if (window.broadcastToAllDistricts) {
                broadcastToAllDistricts(message, type);
            }
        } else if (districts.length > 0) {
            districts.forEach(districtId => {
                if (window.sendDistrictAlert) {
                    sendDistrictAlert(districtId, message, type);
                }
            });
        }
        
        showAlert('تم إرسال الإشعار الجماعي', 'success');
        closeCustomModal();
    }
    
    generateMonthlyReport() {
        const report = this.generateGeneralReport();
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html dir="rtl">
            <head>
                <meta charset="UTF-8">
                <title>التقرير الشهري - كشافة البنيان المرصوص</title>
                <style>
                    body { font-family: 'Tajawal', sans-serif; padding: 20px; }
                    .report-header { text-align: center; margin-bottom: 30px; }
                    .report-title { color: #1a5fb4; font-size: 24px; }
                    .report-date { color: #666; margin-top: 10px; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 10px; text-align: center; }
                    th { background: #f5f5f5; }
                </style>
            </head>
            <body>
                <div class="report-header">
                    <h1 class="report-title">التقرير الشهري - كشافة البنيان المرصوص</h1>
                    <div class="report-date">${new Date().toLocaleDateString('ar-IQ')}</div>
                </div>
                ${report}
                <script>
                    window.onload = function() {
                        window.print();
                        setTimeout(() => window.close(), 1000);
                    }
                </script>
            </body>
            </html>
        `);
        
        printWindow.document.close();
    }
    
    generateGeneralReport() {
        const members = JSON.parse(localStorage.getItem('scout_all_members') || '[]').length;
        const activities = JSON.parse(localStorage.getItem('scout_activities_list') || '[]').length;
        const districts = JSON.parse(localStorage.getItem('scout_districts') || '[]').length;
        const departments = JSON.parse(localStorage.getItem('scout_departments') || '[]').length;
        const notifications = JSON.parse(localStorage.getItem('scout_notifications') || '[]').length;
        
        return `
            <div class="report-summary">
                <h3>ملخص الإحصائيات</h3>
                <table>
                    <tr>
                        <th>البند</th>
                        <th>العدد</th>
                    </tr>
                    <tr>
                        <td>إجمالي الأعضاء</td>
                        <td>${members}</td>
                    </tr>
                    <tr>
                        <td>إجمالي الأنشطة</td>
                        <td>${activities}</td>
                    </tr>
                    <tr>
                        <td>عدد الأقضية</td>
                        <td>${districts}</td>
                    </tr>
                    <tr>
                        <td>عدد الأقسام</td>
                        <td>${departments}</td>
                    </tr>
                    <tr>
                        <td>إجمالي الإشعارات</td>
                        <td>${notifications}</td>
                    </tr>
                </table>
            </div>
        `;
    }
    
    printReport() {
        window.print();
    }
    
    downloadReport(type) {
        const reportContent = document.querySelector('.report-content').innerHTML;
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html dir="rtl">
            <head>
                <meta charset="UTF-8">
                <title>تقرير ${type}</title>
                <style>
                    body { font-family: 'Tajawal', sans-serif; padding: 20px; }
                    ${document.querySelector('style').innerHTML}
                </style>
            </head>
            <body>
                ${reportContent}
                <script>
                    window.onload = function() {
                        window.print();
                    }
                </script>
            </body>
            </html>
        `);
        
        printWindow.document.close();
    }
    
    exportAllReports() {
        const reports = {
            members: this.generateMembersReport(),
            activities: this.generateActivitiesReport(),
            notifications: this.generateNotificationsReport(),
            general: this.generateGeneralReport()
        };
        
        const dataStr = JSON.stringify(reports, null, 2);
        this.downloadCSV(dataStr, 'all-reports.json');
    }
    
    generateActivitiesReport() {
        const activities = JSON.parse(localStorage.getItem('scout_activities_list') || '[]');
        
        return `
            <h5>تقرير الأنشطة</h5>
            <p>إجمالي الأنشطة: <strong>${activities.length}</strong></p>
            <!-- تفاصيل الأنشطة -->
        `;
    }
    
    generateNotificationsReport() {
        const notifications = JSON.parse(localStorage.getItem('scout_notifications') || '[]');
        
        return `
            <h5>تقرير الإشعارات</h5>
            <p>إجمالي الإشعارات: <strong>${notifications.length}</strong></p>
            <!-- تفاصيل الإشعارات -->
        `;
    }
}

// إنشاء نسخة من لوحة التحكم
const adminPanel = new AdminControlPanel();

// تصدير للاستخدام العام
window.adminPanel = adminPanel;

// تهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // إضافة أزرار التحكم للقائمة إذا كان مسؤولاً
    if (adminPanel.isAdmin) {
        const navList = document.querySelector('.nav-list');
        if (navList) {
            const adminLink = document.createElement('li');
            adminLink.innerHTML = `
                <a href="#admin" class="nav-link" data-admin="true">
                    <i class="fas fa-user-shield"></i> لوحة التحكم
                </a>
            `;
            navList.appendChild(adminLink);
        }
    }
});