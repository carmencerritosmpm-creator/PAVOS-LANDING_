// Scroll suave al problema
const scrollBtn = document.getElementById("scrollToProblema");
if (scrollBtn) {
  scrollBtn.addEventListener("click", () => {
    const section = document.getElementById("problema");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Botones rápidos del mock
const demoOutput = document.getElementById("demoOutput");
const quickButtons = document.querySelectorAll(".qa-btn");

quickButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.demo;
    if (!demoOutput) return;

    if (type === "gasto") {
      demoOutput.textContent =
        "Ejemplo: Gasto de $4.25 en cafecito registrado como 'Gasto hormiga' ☕️";
    } else if (type === "tip") {
      demoOutput.textContent =
        "Tip del día: Separá primero tu ahorro, aunque sea chiquito, y gastá después. Pa' vos primero 😉";
    }
  });
});

// Demo de registro de gastos
const form = document.getElementById("expenseForm");
const list = document.getElementById("expensesList");
const totalOutput = document.getElementById("totalOutput");

let total = 0;

if (form && list && totalOutput) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const amountInput = document.getElementById("amount");
    const categorySelect = document.getElementById("category");
    const dateInput = document.getElementById("date");

    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;
    const date = dateInput.value;

    if (!amount || amount <= 0) {
      alert("Colocá un monto válido mayor a 0.00 😉");
      return;
    }

    if (!category) {
      alert("Seleccioná una categoría pa' tu gasto.");
      return;
    }

    const dateLabel = date || "Sin fecha";

    const li = document.createElement("li");
    li.textContent = `${dateLabel} • ${category} • $${amount.toFixed(2)}`;
    list.appendChild(li);

    total += amount;
    totalOutput.textContent = `Total: $${total.toFixed(2)}`;

    form.reset();
  });
}
