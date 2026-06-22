const service = document.querySelector("#service");
const teeth = document.querySelector("#teeth");
const teethValue = document.querySelector("#teethValue");
const extras = [...document.querySelectorAll("[data-extra]")];
const total = document.querySelector("#total");

const currency = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

function updatePrice() {
  const base = Number(service.value);
  const count = Number(teeth.value);
  const extraSum = extras
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + Number(item.value), 0);
  const estimate = Math.round((base * count + extraSum) / 100) * 100;

  teethValue.textContent = count;
  total.textContent = currency.format(estimate);
}

[service, teeth, ...extras].forEach((control) => {
  control.addEventListener("input", updatePrice);
  control.addEventListener("change", updatePrice);
});

updatePrice();
