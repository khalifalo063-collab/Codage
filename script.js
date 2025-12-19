const body = document.body;
const toggleBtn = document.getElementById("themeToggle");
const cartBtn = document.getElementById("cartBtn");
const cart = document.getElementById("cart");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

let panier = JSON.parse(localStorage.getItem("panier")) || [];

/* THEME */
toggleBtn.onclick = () => {
    body.classList.toggle("dark");
    body.classList.toggle("light");
};

/* PANIER OUVERTURE */
cartBtn.onclick = () => cart.classList.toggle("hidden");
closeCart.onclick = () => cart.classList.add("hidden");

/* AJOUT PRODUIT */
document.querySelectorAll(".add").forEach(btn => {
    btn.addEventListener("click", e => {
        const card = e.target.parentElement;
        const name = card.querySelector("h2").textContent;
        const price = Number(card.querySelector(".price").textContent);

        const existing = panier.find(p => p.name === name);

        if (existing) {
            existing.qty++;
        } else {
            panier.push({ name, price, qty: 1 });
        }

        saveCart();
    });
});

/* SAUVEGARDE */
function saveCart() {
    localStorage.setItem("panier", JSON.stringify(panier));
    renderCart();
}

/* AFFICHAGE PANIER */
function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    panier.forEach((item, index) => {
        total += item.price * item.qty;
        count += item.qty;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - ${item.price} € 
            <button onclick="decrease(${index})">−</button>
            <span>${item.qty}</span>
            <button onclick="increase(${index})">+</button>
            <button onclick="removeItem(${index})">❌</button>
        `;
        cartItems.appendChild(li);
    });

    totalEl.textContent = total;
    cartCount.textContent = count;
}

/* ACTIONS */
function increase(index) {
    panier[index].qty++;
    saveCart();
}

function decrease(index) {
    if (panier[index].qty > 1) {
        panier[index].qty--;
    } else {
        panier.splice(index, 1);
    }
    saveCart();
}

function removeItem(index) {
    panier.splice(index, 1);
    saveCart();
}

renderCart();
