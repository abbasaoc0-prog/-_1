// Service Worker للإشعارات والتخزين المؤقت
const CACHE_NAME = 'scout-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/css/style.css',
    '/css/neon.css',
    '/css/responsive.css',
    '/js/main.js',
    '/js/notifications.js',
    '/js/admin.js',
    '/images/logo.png'
];

// التثبيت
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

// التفاعل مع الطلبات
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});

// إشعارات Push
self.addEventListener('push', event => {
    const data = event.data.json();
    
    const options = {
        body: data.message,
        icon: '/images/logo.png',
        badge: '/images/badge.png',
        vibrate: [200, 100, 200],
        data: {
            url: data.url || '/'
        }
    };
    
    event.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});

// النقر على الإشعار
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data.url)
    );
});