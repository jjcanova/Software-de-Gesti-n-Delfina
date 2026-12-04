self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  // Permite que la app cargue siempre la versión en vivo desde Vercel y Firebase
});