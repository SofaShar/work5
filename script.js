document.addEventListener("DOMContentLoaded", function () {
  const productSelect = document.getElementById("product");
  const quantityInput = document.getElementById("quantity");
  const calculateBtn = document.getElementById("calculateBtn");
  const resultDiv = document.getElementById("result");
  const totalPriceSpan = document.getElementById("totalPrice");
  const quantityError = document.getElementById("quantityError");

  // Функция для расчета стоимости
  function calculateTotal() {
    // Получаем цену товара
    const price = parseFloat(productSelect.value);

    // Получаем количество и проверяем валидность
    const quantity = parseInt(quantityInput.value);

    // Валидация ввода
    if (isNaN(quantity) || quantity < 1) {
      quantityError.style.display = "block";
      resultDiv.classList.remove("show");
      return;
    } else {
      quantityError.style.display = "none";
    }

    // Расчет общей стоимости
    const total = price * quantity;

    // Форматирование числа с пробелами для тысяч
    const formattedTotal = total.toLocaleString("ru-RU");

    // Вывод результата
    totalPriceSpan.textContent = formattedTotal;
    resultDiv.classList.add("show");
  }

  // Обработчик клика по кнопке
  calculateBtn.addEventListener("click", calculateTotal);

  // Обработчик нажатия Enter в поле количества
  quantityInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      calculateTotal();
    }
  });

  // Валидация в реальном времени
  quantityInput.addEventListener("input", function () {
    const quantity = parseInt(this.value);
    if (isNaN(quantity) || quantity < 1) {
      quantityError.style.display = "block";
    } else {
      quantityError.style.display = "none";
    }
  });
});
