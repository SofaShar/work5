document.addEventListener("DOMContentLoaded", function () {
  const productSelect = document.getElementById("product");
  const quantityInput = document.getElementById("quantity");
  const calculateBtn = document.getElementById("calculateBtn");
  const resultDiv = document.getElementById("result");
  const totalPriceSpan = document.getElementById("totalPrice");
  const quantityError = document.getElementById("quantityError");

  function calculateTotal() {
    const price = parseFloat(productSelect.value);

    const quantity = parseInt(quantityInput.value);

    if (isNaN(quantity) || quantity < 1) {
      quantityError.style.display = "block";
      resultDiv.classList.remove("show");
      return;
    } else {
      quantityError.style.display = "none";
    }

    const total = price * quantity;

    const formattedTotal = total.toLocaleString("ru-RU");

    totalPriceSpan.textContent = formattedTotal;
    resultDiv.classList.add("show");
  }

  calculateBtn.addEventListener("click", calculateTotal);

  quantityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      calculateTotal();
    }
  });

  quantityInput.addEventListener("input", function () {
    const quantity = parseInt(this.value);
    if (isNaN(quantity) || quantity < 1) {
      quantityError.style.display = "block";
    } else {
      quantityError.style.display = "none";
    }
  });
});

