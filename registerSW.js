// Registrar o Service Worker
export function registerSW() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registrado com sucesso: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW falhou ao registrar: ', registrationError);
        });
    });
  }
}

// Função para mostrar prompt de instalação
export function showInstallPrompt() {
  let deferredPrompt;

  window.addEventListener('beforeinstallprompt', (e) => {
    // Previne o prompt automático
    e.preventDefault();
    // Salva o evento para usar depois
    deferredPrompt = e;
    
    // Mostra um botão de instalação personalizado
    const installButton = document.createElement('button');
    installButton.textContent = 'Instalar MyJourney';
    installButton.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #15FF50;
      color: black;
      border: none;
      padding: 10px 15px;
      border-radius: 8px;
      font-weight: bold;
      cursor: pointer;
      z-index: 1000;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    `;
    
    installButton.addEventListener('click', () => {
      // Mostra o prompt de instalação
      deferredPrompt.prompt();
      // Aguarda a escolha do usuário
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('Usuário aceitou instalar o app');
        } else {
          console.log('Usuário recusou instalar o app');
        }
        deferredPrompt = null;
        installButton.remove();
      });
    });
    
    document.body.appendChild(installButton);
  });
}
