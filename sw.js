// Serviço mínimo exigido para instalar o sistema como aplicativo no computador.
// Não guarda nada em cache: o sistema sempre abre a versão mais recente.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
