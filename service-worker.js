const CACHE='sombrela360-cache-v2';
const ASSETS=[
  './','./index.html','./manifest.webmanifest','./service-worker.js','./favicon.ico?v=2',
  './logo-sombrela360.jpg',
  './icons/icon-32.png?v=2','./icons/icon-48.png?v=2','./icons/icon-72.png?v=2','./icons/icon-96.png?v=2','./icons/icon-128.png?v=2','./icons/icon-144.png?v=2','./icons/icon-152.png?v=2','./icons/icon-167.png?v=2','./icons/icon-180.png?v=2','./icons/icon-192.png?v=2','./icons/icon-256.png?v=2','./icons/icon-384.png?v=2','./icons/icon-512.png?v=2'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE&&caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});