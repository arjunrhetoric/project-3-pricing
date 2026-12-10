const buttons = { monthly: document.querySelector("#monthly"), yearly: document.querySelector("#yearly") };
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const numberFormat = new Intl.NumberFormat("en-IN");
function setPeriod(period) {
  prices.forEach(price => { price.textContent = numberFormat.format(Number(price.dataset[period])); });
  units.forEach(unit => { unit.textContent = period === "monthly" ? "per month" : "per year"; });
  Object.entries(buttons).forEach(([key, button]) => {
    const active = key === period; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active));
  });
}
buttons.monthly.addEventListener("click", () => setPeriod("monthly"));
buttons.yearly.addEventListener("click", () => setPeriod("yearly"));
setPeriod("monthly");