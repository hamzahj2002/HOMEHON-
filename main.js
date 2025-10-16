window.addEventListener('scroll', function() {
    const hedar = document.getElementById('hedar');
    if (window.scrollY > 50) {
        hedar.classList.add('scrolled');
    } else {
        hedar.classList.remove('scrolled');
    }
});
  
  // Application data
  let appData = {
    settings: {
        adminCode: "1234"
    },
    users: [
        { id: 1, email: "admin@benaa.com", password: "admin123", name: "System Admin", type: "admin" },
        { id: 2, email: "ahmad@provider.com", password: "ahmad123", name: "Ahmad Painter", type: "provider", services: [1, 2] },
        { id: 3, email: "user@example.com", password: "user123", name: "Mohammed Ahmed", type: "user" },
        { id: 4, email: "ali@provider.com", password: "ali123", name: "Ali Contractor", type: "provider", services: [3] }
    ],
    services: [
        {
            id: 1,
            title: "Professional Painting Services",
            description: "Professional painting services with high quality and affordable prices, with a one-year warranty",
            category: "Painting",
            price: 500,
            rating: 4.5,
            reviews: 120,
            providerId: 2,
            image: "paint-roller"
        },
        {
            id: 2,
            title: "Split AC Installation",
            description: "Installation and maintenance of all types of ACs with specialized technicians",
            category: "AC",
            price: 300,
            rating: 5.0,
            reviews: 85,
            providerId: 2,
            image: "toolbox"
        },
        {
            id: 3,
            title: "Supply and Installation of Flooring",
            description: "Supply and installation of all types of flooring (ceramic, parquet, marble)",
            category: "Flooring",
            price: 40,
            rating: 4.0,
            reviews: 64,
            providerId: 4,
            image: "hammer"
        }
    ],
    categories: [
        { id: 1, name: "Painting and Decoration", icon: "paint-roller" },
        { id: 2, name: "Repairs", icon: "tools" },
        { id: 3, name: "Construction Contracting", icon: "hammer" },
        { id: 4, name: "Building Materials", icon: "warehouse" }
    ],
    pendingRequests: [
        { id: 1, userId: 3, requestDate: "2023-10-15", status: "pending", userName: "Mohammed Ahmed" }
    ],
    orders: []
};

let currentUser = null;
let isLoginForm = true;

// Initialize the application
function initApp() {
  
  
    const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
      currentUser = JSON.parse(savedUser);
      updateUIAfterLogin();
         }

        renderServices();
        setupEventListeners(); // يجب أن تستدعي setupAuthForms أيضاً
        renderProviderServices();
        filterServices('all');
        
        // تهيئة نماذج المصادقة
        setupAuthForms();
    
    
}




// Set up event listeners
function setupEventListeners() {
    // Service form submission
    document.getElementById('serviceForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveService();
    });
    
    // Email input for admin code detection
    document.getElementById('email').addEventListener('input', function(e) {
        if (e.target.value.includes('@admin')) {
            document.getElementById('adminCodeSection').style.display = 'block';
        } else {
            document.getElementById('adminCodeSection').style.display = 'none';
        }
    });
}

// Render services to the page
function renderServices() {
    const servicesContainer = document.getElementById('servicesContainer');
    let servicesHTML = '';
    
    appData.services.forEach(service => {
        servicesHTML += `
            <div class="service-card" data-category="${service.category}">
                <div class="service-img">
                    <i class="fas fa-${service.image || 'tools'}"></i>
                </div>
                <div class="service-content">
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                    <div class="service-meta">
                        <div class="rating">
                            ${renderRatingStars(service.rating)}
                            <span>${service.rating} (${service.reviews} reviews)</span>
                        </div>
                    </div>
                    <div class="price">Price: ${service.price} SAR</div>
                    
                    ${currentUser && currentUser.type === 'user' ? `
                        <button class="btn btn-primary request-btn" onclick="requestService(${service.id})">
                            <i class="fas fa-shopping-cart"></i> Request Service
                        </button>
                    ` : ''}
                    
                    <button class="btn btn-outline details-btn" onclick="showServiceDetails(${service.id})">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                    
                    ${currentUser && currentUser.type === 'admin' ? `
                        <button class="btn btn-danger" onclick="deleteService(${service.id})" style="margin-top: 10px; width: 100%;">
                            <i class="fas fa-trash"></i> Delete Service
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    });
    
    servicesContainer.innerHTML = servicesHTML;
}

// Render rating stars
function renderRatingStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}



// دالة لتحديث واجهة النموذج بناءً على الحالة
function updateAuthFormUI() {
const authTitle = document.getElementById('authTitle');
const authSwitch = document.getElementById('authSwitch');
const nameField = document.getElementById('nameField');
const authButton = document.getElementById('authActionButton');

if (isLoginForm) {
// وضع تسجيل الدخول
authTitle.textContent = 'Login';
authSwitch.textContent = 'Create New Account';
nameField.style.display = 'none';
if (authButton) {
    authButton.textContent = 'Login';
    authButton.onclick = login;
}
} else {
// وضع إنشاء حساب
authTitle.textContent = 'Create Account';
authSwitch.textContent = 'Login';
nameField.style.display = 'block';
if (authButton) {
    authButton.textContent = 'Create Account';
    authButton.onclick = register;
}
}

// إخفاء قسم كود المسؤول إلا إذا كان بريد مسؤول
const email = document.getElementById('email').value;
if (email && email.includes('@admin')) {
document.getElementById('adminCodeSection').style.display = 'block';
} else {
document.getElementById('adminCodeSection').style.display = 'none';
}
}

// تهيئة أحداث النماذج
function setupAuthForms() {
// تحديث واجهة النموذج أولاً
updateAuthFormUI();

// إضافة مستمع event للبريد الإلكتروني
const emailInput = document.getElementById('email');
if (emailInput) {
emailInput.addEventListener('input', function(e) {
    if (e.target.value.includes('@admin')) {
        document.getElementById('adminCodeSection').style.display = 'block';
    } else {
        document.getElementById('adminCodeSection').style.display = 'none';
    }
});
}
}
// Open login modal
function openLoginModal() {
isLoginForm = true;
updateAuthFormUI(); // إضافة هذا السطر
document.getElementById('authModals').style.display = 'flex';
}

// Open register modal
function openRegisterModal() {
isLoginForm = false;
updateAuthFormUI(); // إضافة هذا السطر
document.getElementById('authModals').style.display = 'flex';
}
// Close auth modals
function closeAuthModals() {
    document.getElementById('authModals').style.display = 'none';
}

// Toggle between login and register forms
function toggleAuthForm() {
isLoginForm = !isLoginForm;
updateAuthFormUI(); // إضافة هذا السطر
}

// Login function
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const adminCode = document.getElementById('adminCode').value;
    
    if (!email || !password) {
        alert('Please enter email and password');
        return;
    }
    
    // Check if it's an admin login
    if (email.includes('@admin')) {
        if (!adminCode || adminCode !== appData.settings.adminCode) {
            alert('Invalid admin code');
            return;
        }
    }
    
    // Find user
    const user = appData.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateUIAfterLogin();
        closeAuthModals();
        alert('Login successful!');
    } else {
        alert('Invalid email or password');
    }
}

// Register function
// تعديل دالة تسجيل المستخدم
function register() {
const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;

if (!name || !email || !password) {
alert('Please fill all fields');
return;
}

// Check if email already exists
if (appData.users.some(u => u.email === email)) {
alert('Email already registered');
return;
}

// Create new user
const newUser = {
id: Math.max(...appData.users.map(u => u.id), 0) + 1,
name,
email,
password,
type: 'user'
};

appData.users.push(newUser);

// حفظ البيانات بعد إضافة مستخدم جديد
saveDataToStorage();

currentUser = newUser;
localStorage.setItem('currentUser', JSON.stringify(newUser));
updateUIAfterLogin();
closeAuthModals();
alert('Registration successful!');
}

// Update UI after login
function updateUIAfterLogin() {
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userDashboard').style.display = 'block';
    
    // Update auth buttons
    const authButtons = document.querySelector('.auth-buttons');
    if (currentUser) {
        let badge = '';
        if (currentUser.type === 'admin') {
            badge = '<span class="admin-badge">Admin</span>';
            document.getElementById('adminSection').style.display = 'block';
            document.getElementById('providerSection').style.display = 'none';
            loadAdminData();
        } else if (currentUser.type === 'provider') {
            badge = '<span class="provider-badge">Provider</span>';
            document.getElementById('providerSection').style.display = 'block';
            document.getElementById('adminSection').style.display = 'none';
            renderProviderServices();
            document.getElementById('becomeProviderTab').style.display = 'none';
        } else {
            document.getElementById('providerSection').style.display = 'none';
            document.getElementById('adminSection').style.display = 'none';
            document.getElementById('becomeProviderTab').style.display = 'block';
        }
        
        authButtons.innerHTML = `${badge}<button class="btn btn-outline" onclick="logout()">Logout</button>`;
    }
    
    renderServices();
}

// Logout function
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    document.getElementById('userDashboard').style.display = 'none';
    
    // Reset auth buttons
    document.querySelector('.auth-buttons').innerHTML = `
        <button class="btn btn-primary" onclick="openLoginModal()">Login</button>
        <button class="btn btn-outline" onclick="openRegisterModal()">Register</button>
    `;
    
    renderServices();
    alert('Logged out successfully');
}

// Show service form
function showServiceForm(serviceId = null) {
    if (serviceId) {
        // Editing existing service
        const service = appData.services.find(s => s.id === serviceId);
        if (service) {
            document.getElementById('serviceModalTitle').textContent = 'Edit Service';
            document.getElementById('serviceId').value = service.id;
            document.getElementById('serviceTitle').value = service.title;
            document.getElementById('serviceDescription').value = service.description;
            document.getElementById('serviceCategory').value = service.category;
            document.getElementById('servicePrice').value = service.price;
            document.getElementById('serviceImage').value = service.image;
        }
    } else {
        // Adding new service
        document.getElementById('serviceModalTitle').textContent = 'Add New Service';
        document.getElementById('serviceForm').reset();
        document.getElementById('serviceId').value = '';
    }
    
    document.getElementById('serviceModal').style.display = 'flex';
}

// Close service modal
function closeServiceModal() {
    document.getElementById('serviceModal').style.display = 'none';
}

function saveService() {
const serviceId = document.getElementById('serviceId').value;
const title = document.getElementById('serviceTitle').value;
const description = document.getElementById('serviceDescription').value;
const category = document.getElementById('serviceCategory').value;
const price = document.getElementById('servicePrice').value;
const image = document.getElementById('serviceImage').value;

if (!title || !description || !category || !price) {
alert('Please fill all required fields');
return;
}

let success = false;

if (serviceId) {
// تعديل خدمة موجودة
const serviceIndex = appData.services.findIndex(s => s.id === parseInt(serviceId));
if (serviceIndex !== -1) {
    appData.services[serviceIndex] = {
        ...appData.services[serviceIndex],
        title,
        description,
        category,
        price: parseInt(price),
        image
    };
    success = true;
    alert('Service updated successfully');
}
} else {
// إضافة خدمة جديدة
const newService = {
    id: Math.max(...appData.services.map(s => s.id), 0) + 1,
    title,
    description,
    category,
    price: parseInt(price),
    rating: 5,
    reviews: 0,
    providerId: currentUser.id,
    image
};

appData.services.push(newService);

// Add service to user's services
if (!currentUser.services) currentUser.services = [];
currentUser.services.push(newService.id);

success = true;
alert('Service added successfully');
}

if (success) {
// حفظ البيانات بعد التعديل
saveDataToStorage();
closeServiceModal();
renderServices();
renderProviderServices();
}
}

// Render provider services
function renderProviderServices() {
    if (!currentUser || currentUser.type !== 'provider') return;
    
    const providerServices = appData.services.filter(s => s.providerId === currentUser.id);
    const providerServicesContainer = document.getElementById('providerServices');
    let servicesHTML = '';
    
    if (providerServices.length === 0) {
        servicesHTML = '<p>You have not added any services yet.</p>';
    } else {
        providerServices.forEach(service => {
            servicesHTML += `
               <div class="service-card" data-category="${service.category}">
                    <div class="service-img">
                        <i class="fas fa-${service.image}"></i>
                    </div>
                    <div class="service-content">
                        <h3>${service.title}</h3>
                        <p>${service.description}</p>
                        <div class="service-meta">
                            <div class="rating">
                                ${renderRatingStars(service.rating)}
                                <span>${service.rating} (${service.reviews} reviews)</span>
                            </div>
                        </div>
                        <div class="price">Price: ${service.price} SAR</div>
                        <div style="display: flex; gap: 10px; margin-top: 15px;">
                            <button class="btn btn-warning" onclick="showServiceForm(${service.id})">
                                <i class="fas fa-edit"></i> Edit
                            </button>
                            <button class="btn btn-danger" onclick="deleteService(${service.id})">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
    }
    
    providerServicesContainer.innerHTML = servicesHTML;
}
    // تعديل دالة حذف الخدمة
    function deleteService(serviceId) {
 if (!confirm('Are you sure you want to delete this service?')) return;

 const serviceIndex = appData.services.findIndex(s => s.id === serviceId);
 if (serviceIndex !== -1) {
   appData.services.splice(serviceIndex, 1);

// حفظ البيانات بعد الحذف
   saveDataToStorage();

alert('Service deleted successfully');
renderServices();

if (currentUser.type === 'provider') {
    renderProviderServices();
} else if (currentUser.type === 'admin') {
    loadAdminData();
}
}
}

// Request service
function requestService(serviceId) {
    if (!currentUser || currentUser.type !== 'user') {
        alert('Please login as a user to request services');
        return;
    }
    
    const service = appData.services.find(s => s.id === serviceId);
    if (service) {
        // Create order
        const newOrder = {
            id: appData.orders.length + 1,
            userId: currentUser.id,
            serviceId: service.id,
            serviceName: service.title,
            providerId: service.providerId,
            date: new Date().toLocaleDateString(),
            status: 'pending'
        };
        
        if (!appData.orders) appData.orders = [];
        appData.orders.push(newOrder);
        
        alert('Service requested successfully! The provider will contact you soon.');
    }
}

// Show service details
function showServiceDetails(serviceId) {
    const service = appData.services.find(s => s.id === serviceId);
    if (service) {
        alert(`Service Details:\n\nTitle: ${service.title}\nDescription: ${service.description}\nCategory: ${service.category}\nPrice: ${service.price} SAR\nRating: ${service.rating} (${service.reviews} reviews)`);
    }
}

// Request provider account
function requestProviderAccount() {
    if (!currentUser || currentUser.type !== 'user') {
        alert('You must be a regular user to request a provider account');
        return;
    }
    
    // Check if already has a pending request
    if (appData.pendingRequests.some(r => r.userId === currentUser.id)) {
        alert('You already have a pending request to become a provider');
        return;
    }
    
    // Create new request
    const newRequest = {
        id: appData.pendingRequests.length + 1,
        userId: currentUser.id,
        userName: currentUser.name,
        requestDate: new Date().toLocaleDateString(),
        status: 'pending'
    };
    
    appData.pendingRequests.push(newRequest);
    alert('Your request to become a provider has been submitted. An admin will review it soon.');
}

// Load admin data
function loadAdminData() {
    if (!currentUser || currentUser.type !== 'admin') return;
    
    // Load pending requests
    const pendingRequestsContainer = document.getElementById('pendingRequests');
    let requestsHTML = '';
    
    if (appData.pendingRequests.length === 0) {
        requestsHTML = '<p>No pending requests.</p>';
    } else {
        appData.pendingRequests.forEach(request => {
            if (request.status === 'pending') {
                requestsHTML += `
                    <div class="request-card">
                        <h4>Provider Request from ${request.userName}</h4>
                        <p>Request Date: ${request.requestDate}</p>
                        <div class="request-actions">
                            <button class="btn btn-primary" onclick="approveRequest(${request.id})">Approve</button>
                            <button class="btn btn-danger" onclick="rejectRequest(${request.id})">Reject</button>
                        </div>
                    </div>
                `;
            }
        });
    }
    
    pendingRequestsContainer.innerHTML = requestsHTML;
    
    // Load all services for admin
    const adminServicesContainer = document.getElementById('adminServices');
    let servicesHTML = '';
    
    appData.services.forEach(service => {
        const provider = appData.users.find(u => u.id === service.providerId);
        const providerName = provider ? provider.name : 'Unknown';
        
        servicesHTML += `
             <div class="service-card" data-category="${service.category}">
                <div class="service-img">
                    <i class="fas fa-${service.image}"></i>
                </div>
                <div class="service-content">
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                    <p><strong>Provider:</strong> ${providerName}</p>
                    <div class="service-meta">
                        <div class="rating">
                            ${renderRatingStars(service.rating)}
                            <span>${service.rating} (${service.reviews} reviews)</span>
                        </div>
                    </div>
                    <div class="price">Price: ${service.price} SAR</div>
                    <button class="btn btn-danger" onclick="deleteService(${service.id})" style="margin-top: 10px; width: 100%;">
                        <i class="fas fa-trash"></i> Delete Service
                    </button>
                </div>
            </div>
        `;
    });
    
    adminServicesContainer.innerHTML = servicesHTML;
}

// Approve provider request
function approveRequest(requestId) {
    const requestIndex = appData.pendingRequests.findIndex(r => r.id === requestId);
    if (requestIndex !== -1) {
        const request = appData.pendingRequests[requestIndex];
        const userIndex = appData.users.findIndex(u => u.id === request.userId);
        
        if (userIndex !== -1) {
            appData.users[userIndex].type = 'provider';
            appData.pendingRequests[requestIndex].status = 'approved';
            alert('Request approved. User is now a service provider.');
            loadAdminData();
        }
    }
}

// Reject provider request
function rejectRequest(requestId) {
    const requestIndex = appData.pendingRequests.findIndex(r => r.id === requestId);
    if (requestIndex !== -1) {
        appData.pendingRequests[requestIndex].status = 'rejected';
        alert('Request rejected.');
        loadAdminData();
    }
}

// Show dashboard tab
function showDashboardTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.dashboard-content > div').forEach(tab => {
        tab.style.display = 'none';
    });
    
    // Show selected tab
    document.getElementById(tabName + 'Tab').style.display = 'block';
    
    // Update active menu item
    document.querySelectorAll('.dashboard-menu a').forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
}




// Initialize the app when the page loads
window.onload = initApp;


          // إضافة الأحداث لأزرار الفلترة
document.querySelectorAll('.icon-option').forEach(option => {
option.addEventListener('click', function() {
    let filterValue = this.getAttribute('data-filter');
    
    document.querySelectorAll('.icon-option').forEach(opt => {
        opt.classList.remove('active');
    });
    this.classList.add('active');
    
    filterServices(filterValue);
});
});

// خارج initApp() - في النطاق العام
function filterServices(category) {
console.log('Filtering by:', category);

const cards = document.querySelectorAll('.service-card');
console.log('Found cards:', cards.length);

cards.forEach(card => {
const cardCategory = card.getAttribute('data-category');
console.log('Card category:', cardCategory);

if (category === 'all' || cardCategory === category) {
    card.style.display = 'block';
} else {
    card.style.display = 'none';
}
});
}

filterServices('all');



// حفظ البيانات في localStorage
function saveDataToStorage() {
try {
localStorage.setItem('benaa_app_data', JSON.stringify(appData));
console.log('Data saved successfully');
return true;
} catch (error) {
console.error('Error saving data:', error);
return false;
}
}

// تحميل البيانات من localStorage
function loadDataFromStorage() {
try {
const savedData = localStorage.getItem('benaa_app_data');
if (savedData) {
    return JSON.parse(savedData);
}
} catch (error) {
console.error('Error loading data:', error);
}
return null;
}

// تهيئة التطبيق مع تحميل البيانات المحفوظة
function initApp() {
// تحميل البيانات المحفوظة إذا وجدت
const savedData = loadDataFromStorage();
if (savedData) {
appData = savedData;
console.log('Data loaded from storage');
}

// الباقي من الكود الأصلي
const savedUser = sessionStorage.getItem('currentUser');
if (savedUser) {
currentUser = JSON.parse(savedUser);
updateUIAfterLogin();
}

renderServices();
setupEventListeners();
renderProviderServices();
filterServices('all');
}

document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('project-slider');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const slideWidth = slider.querySelector('.project-item').offsetWidth + 20; // 20px for gap

    nextArrow.addEventListener('click', () => {
        slider.scrollLeft += sliderWrapper.offsetWidth / 3;
    });

    prevArrow.addEventListener('click', () => {
        slider.scrollLeft -= sliderWrapper.offsetWidth / 3;
    });

    // This is a more robust way to handle scrolling for different screen sizes
    window.addEventListener('resize', () => {
        // Recalculate the slide width on resize
        const newSlideWidth = slider.querySelector('.project-item').offsetWidth + 20;
        const newScrollAmount = newSlideWidth * (slider.offsetWidth / newSlideWidth / 3);

        // Re-bind the click handlers with the new calculated scroll amount
        nextArrow.addEventListener('click', () => {
            slider.scrollLeft += newScrollAmount;
        }, { once: true }); // Use { once: true } to prevent multiple listeners

        prevArrow.addEventListener('click', () => {
            slider.scrollLeft -= newScrollAmount;
        }, { once: true });
    });
});




