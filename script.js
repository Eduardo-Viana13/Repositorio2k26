// =========================================
// 1. ALTERNÂNCIA DARK MODE / LIGHT MODE
// =========================================
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement;

// Carrega preferência salva ou inicia no Dark Mode
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
});

function setTheme(theme) {
  htmlElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);

  // Atualiza ícone do botão
  if (theme === 'dark') {
    themeIcon.className = 'ph ph-sun';
  } else {
    themeIcon.className = 'ph ph-moon';
  }
}

// =========================================
// 2. REFLEXO ESPECULAR LIQUID GLASS (MOUSE)
// =========================================
const glassElements = document.querySelectorAll('.liquid-glass, .glass-btn');

glassElements.forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
  });
});

// =========================================
// 3. COPIAR E-MAIL COM AVISO NA TELA
// =========================================
const copyEmailBtn = document.getElementById('copy-email-btn');
const emailBtnText = document.getElementById('email-btn-text');
let toastTimeout;

function showEmailToast(message) {
  let toast = document.getElementById('email-toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'email-toast';
    toast.className = 'email-toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email');

    try {
      await navigator.clipboard.writeText(email);
      emailBtnText.textContent = 'Copiado!';
      showEmailToast('E-mail copiado para a área de transferência!');

      setTimeout(() => {
        emailBtnText.textContent = 'Copiar E-mail';
      }, 2000);
    } catch (err) {
      showEmailToast('Não foi possível copiar automaticamente.');
    }
  });
}