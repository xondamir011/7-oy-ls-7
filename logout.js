const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const togglePassword = document.getElementById('togglePassword');
const errorText = document.createElement('p'); // xato xabari uchun
errorText.className = 'text-red-600 font-semibold';
document.querySelector('.logout').appendChild(errorText);

// 👁 Parolni ko‘rsatish / yashirish
togglePassword.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePassword.src = 'pngtree-eye-icon-png-image_1757794.jpg'; // ochiq ko‘z rasmi
  } else {
    passwordInput.type = 'password';
    togglePassword.src = 'pngtree-closed-eyes-icon-ad-block-png-image_12503494.avif'; // yopiq ko‘z
  }
});

// 🟦 Login tugmasi bosilganda
loginBtn.addEventListener('click', async (e) => {
  e.preventDefault(); // sahifa o‘zidan o‘tib ketmasin

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    errorText.textContent = "⚠️ Iltimos, barcha maydonlarni to‘ldiring!";
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/hayvonlar'); // db.jsondagi massiv nomi
    const users = await res.json();

    const foundUser = users.find(user => user.email === email && user.password == password);

    if (foundUser) {
      // to‘g‘ri bo‘lsa sahifaga o‘tadi
      window.location.href = 'index.html';
    } else {
      errorText.textContent = "❌ Email yoki parol xato!";
    }
  } catch (err) {
    console.error(err);
    errorText.textContent = "Serverga ulanib bo‘lmadi!";
    alert('Email yoki parol xato ❌')
  }
});