const form = document.querySelector(".form-section form");
const inputs = document.querySelectorAll("form input");
const tContainer = document.querySelector(".transaction-section .transactions");

const dropDown = document.querySelector("form select");

const summaryCards = document.querySelector(".cards");
console.log(summaryCards);

let income = 0;
let expense = 0;
let balance = 0;

let transactionList = [];

form.addEventListener("click", (e) => {
  e.preventDefault();

  if (e.target.tagName === "BUTTON") {
    let transaction = document.createElement("div");
    transaction.classList.add("transaction");

    let title = inputs[0].value;
    let amount = Number(inputs[1].value);

    if (inputs[0].value.trim() === "" || inputs[1].value.trim() === "") return;

    if (inputs[0].value.trim() !== "" && inputs[1].value.trim() !== "") {
      transaction.innerHTML = `
                  <div>
                    <h4>${inputs[0].value}</h4>
                    <span>Income</span>
                  </div>
      
                  <p class="${dropDown.value === "Income" ? "green" : "red"}">${dropDown.value === "Income" ? "+" : "-"} ₹${amount.toLocaleString("en-IN")}</p>
                `;

      lsI = localStorage.setItem("income", `${amount}`);

      // Income Calculator

      let amountValue = Number(inputs[1].value);

      if (dropDown.value === "Income") {
        lsI = localStorage.setItem("income", `${income}`);
        income += amountValue;
        console.log(lsI);

        summaryCards.querySelector(".income p").textContent =
          `₹${income.toLocaleString("en-IN")}`;
      } else {
        expense += amountValue;
        summaryCards.querySelector(".expense p").textContent =
          `₹${expense.toLocaleString("en-IN")}`;
      }

      balance = income - expense;
      summaryCards.querySelector(".balance p").textContent =
        `₹${balance.toLocaleString("en-IN")}`;

      console.log("income => ", income);
      console.log("expense => ", expense);

      console.log(income - expense);
    }

    inputs[0].value = "";
    inputs[1].value = "";
    dropDown.value = "Select Type";

    tContainer.prepend(transaction);
  }
});

transactionList.forEach((e) => {});
