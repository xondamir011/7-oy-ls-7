document.addEventListener('DOMContentLoaded', () => {
  // Selectors (mos ravishda class/id qo'yishingiz ham mumkin)
  const form = document.querySelector('form');
  const usernameInput = document.querySelector('input[type="text"][placeholder="New username"]');
  const emailInput = document.querySelector('input[type="email"][placeholder="New email"]');
  const passwordInput = document.querySelector('input[type="password"][placeholder="New password"]');
  const themeSelect = document.querySelector('select.select');
  const saveBtn = form.querySelector('.btn.btn-primary');

  const STORAGE_KEY = 'shopSettings';

  // Load saved settings (agar bor bo'lsa)
  function loadSettings() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const data = JSON.parse(saved);
      if (data.username) usernameInput.value = data.username;
      if (data.email) emailInput.value = data.email;
      // password odatda saqlanmaydi; bu demo uchun saqlamaymiz
      if (data.theme) themeSelect.value = data.theme;
      applyTheme(data.theme);
    } catch (e) {
      console.error('Load settings error', e);
    }
  }

  // Theme qo'llash — DaisyUI ishlatgan holda data-theme ni o'zgartiramiz
  function applyTheme(name) {
    if (!name) return;
    // DaisyUI uses data-theme attribute on <html>
    document.documentElement.setAttribute('data-theme', name.toLowerCase());
  }

  // Simple email validation
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Flash message
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'fixed right-6 top-6 z-50 p-3 rounded shadow-lg text-white';
    toast.style.background = type === 'error' ? '#ef4444' : '#16a34a';
    toast.textContent = message;
    document.body.append(toast);
    setTimeout(() => { toast.style.opacity = '0'; }, 1800);
    setTimeout(() => { toast.remove(); }, 2200);
  }

  // Form submit handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const theme = themeSelect.value;

    // Basic validations
    if (username.length > 0 && username.length < 3) {
      showToast('Username kamida 3 ta belgi boʻlishi kerak', 'error');
      return;
    }

    if (email && !isValidEmail(email)) {
      showToast('Email notoʻgʻri formatda', 'error');
      return;
    }

    if (password && password.length > 0 && password.length < 6) {
      showToast('Parol kamida 6 ta belgi boʻlishi kerak', 'error');
      return;
    }

    // Prepare object to save (NOTE: parolni plain textda saqlash tavsiya etilmaydi)
    const saveObj = {
      username: username || undefined,
      email: email || undefined,
      // password: password || undefined, // agar saqlamoqchi bo'lsangiz — xavfsiz usul bilan saqlang
      theme: theme || undefined,
      updatedAt: new Date().toISOString()
    };

    // Save to localStorage
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveObj));
      applyTheme(saveObj.theme);
      showToast('Sozlamalar saqlandi ✅');
    } catch (err) {
      console.error('Save error', err);
      showToast('Saqlashda xato yuz berdi', 'error');
    }
  });

  // Optionally: theme selectni o'zgartirgan zahoti darhol qo'llash
  themeSelect.addEventListener('change', (e) => {
    applyTheme(e.target.value);
  });

  // Init
  loadSettings();
});