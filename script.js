let cart = []; //savat saqlinsh uchun massiv
let subtotal = 0; //obshi summa

const searchInput = document.getElementById("searchInput");
const allCards = document.querySelectorAll(".card");
const cartCount = document.querySelector(".badge"); 
const cartInfo = document.querySelector(".card-body .text-lg");
const cartSubtotal = document.querySelector(".card-body .text-info");
const categoryButtons = document.querySelectorAll(".grid div");
const cards = document.querySelectorAll(".card");

// Hamma Buy Now tugmalarni olish
const buyButtons = document.querySelectorAll(".card .btn-primary");

buyButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".card");
        const title = card.querySelector(".card-title").textContent;
        const priceText = btn.textContent.replace(/[^0-9]/g, ""); // faqat raqamni oladi
        const price = parseInt(priceText);

        // Savatga qo‘shamiz
        cart.push({ title, price });
        subtotal += price;
        // UI yangilash

    cartCount.textContent = cart.length; 
    cartInfo.textContent = `${cart.length} Items`;
    cartSubtotal.textContent = `Subtotal: ${subtotal}$`;

    alert(`${title} savatga qo‘shildi ✅`);
  });
})

function search() {
  const value = searchInput.value.toLowerCase();
  let found = false;
  
  allCards.forEach(card => {
    if (card.textContent.toLowerCase().includes(value)) {
      card.style.display = "block";
      found = true;
    } else {
      card.style.display = "none";
    }
  });
  
  if (!found && value !== "") {
    alert("❌ Bunday mahsulot topilmadi!");
  }
}
searchInput.addEventListener("keyup", search);

categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const category = btn.querySelector("p").textContent; 
    alert (`${category} bosildi`)
    cards.forEach(card => {
      if (category === "All" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});