// ---------- Feature 1: menu toggle (phones) ----------
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// ---------- Feature 2: filter bakes (menu page only) ----------
const filterButtons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".item");
const emptyMessage = document.getElementById("emptyMessage");

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    const chosen = filterButtons[i].dataset.filter;
    let shown = 0;

    for (let b = 0; b < filterButtons.length; b++) {
      filterButtons[b].classList.remove("active");
    }
    filterButtons[i].classList.add("active");

    for (let c = 0; c < items.length; c++) {
      const matches = chosen === "all" || items[c].dataset.type === chosen;
      items[c].hidden = !matches;
      if (matches) shown++;
    }

    emptyMessage.hidden = shown > 0;
  });
}

// ---------- Feature 3: order form (order page only) ----------
const orderForm = document.getElementById("orderForm");

function showError(inputId, message) {
  document.getElementById(inputId + "Error").textContent = message;
  document.getElementById(inputId).classList.toggle("invalid", message !== "");
}

if (orderForm) {
  const itemSelect = document.getElementById("item");
  const quantityInput = document.getElementById("quantity");
  const totalText = document.getElementById("total");

  // work out the price from the chosen bake and the quantity
  function updateTotal() {
    const chosenOption = itemSelect.options[itemSelect.selectedIndex];
    const price = Number(chosenOption.dataset.price);
    const quantity = Number(quantityInput.value) || 0;
    totalText.textContent = "GH₵ " + price * quantity;
  }

  itemSelect.addEventListener("change", updateTotal);
  quantityInput.addEventListener("input", updateTotal);

  orderForm.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const item = itemSelect.value;
    const quantity = Number(quantityInput.value);
    let formIsValid = true;

    if (name.length < 2) {
      showError("name", "Please enter your name.");
      formIsValid = false;
    } else {
      showError("name", "");
    }

    // Ghana numbers: 10 digits starting with 0 (spaces allowed)
    const digitsOnly = phone.replace(/\s/g, "");
    if (!/^0\d{9}$/.test(digitsOnly)) {
      showError("phone", "Enter a 10-digit number like 024 000 0000.");
      formIsValid = false;
    } else {
      showError("phone", "");
    }

    if (item === "") {
      showError("item", "Please choose a bake.");
      formIsValid = false;
    } else {
      showError("item", "");
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
      showError("quantity", "Enter a number from 1 to 50.");
      formIsValid = false;
    } else {
      showError("quantity", "");
    }

    const success = document.getElementById("formSuccess");
    if (formIsValid) {
      success.textContent = "Thank you, " + name.split(" ")[0] + "! We will call you to confirm your " + quantity + " x " + item + ".";
      success.hidden = false;
      orderForm.reset();
      updateTotal();
    } else {
      success.hidden = true;
    }
  });
}

// ---------- Small extra: current year in footer ----------
document.getElementById("year").textContent = new Date().getFullYear();
