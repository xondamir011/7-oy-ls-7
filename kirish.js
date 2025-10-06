const phoneInput = document.getElementById('phoneInput');
const phoneLoginBtn = document.getElementById('phoneLoginBtn');
const phoneError = document.getElementById('phoneError');

// Telefon raqam orqali login
phoneLoginBtn.addEventListener('click', async () => {
  const phone = phoneInput.value.trim();

  // Oddiy format tekshiruvi
  const uzbPhoneRegex = /^\+998\d{9}$/;

  if (!uzbPhoneRegex.test(phone)) {
    phoneError.textContent = "❌ Iltimos, telefon raqamini to‘g‘ri kiriting!";
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/telefonlar');
    const users = await res.json();

    const foundUser = users.find(user => user.phone === phone);

    if (foundUser) {
      // To‘g‘ri raqam bo‘lsa → asosiy sahifaga kiradi
      window.location.href = 'index.html';
    } else {
      phoneError.textContent = "❌ Bunday raqam ro‘yxatdan o‘tmagan!";
    }

  } catch (err) {
    console.error(err);
    phoneError.textContent = "Server bilan ulanishda xatolik!";
  }
});