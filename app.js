let userAmount = document.getElementById("user-amount");
const addExpensesButton = document.getElementById("add-expenses");
const productTitle = document.getElementById("product-title");
const errorMessage = document.getElementById("budget-error");
const productTitleError = document.getElementById("product-title-error");
const productCostError = document.getElementById("product-cost-error");
const expenditureValue = document.getElementById("expenditure-value");
const list = document.getElementById("list");




//Function To Disable Edit and Delete Button
const disableButtons = (bool) => {
  let editButtons = document.getElementsByClassName("edit");
  Array.from(editButtons).forEach((element) => {
    element.disabled = bool;
  });
};

//Function To Modify List Elements
const modifyElement = (element, edit = false) => {
  let parentDiv = element.parentElement;
  let currentExpense = expenditureValue.innerText;
  let parentAmount = parentDiv.querySelector(".amount").innerText;
  if (edit) {
    let parentText = parentDiv.querySelector(".product").innerText;
    productTitle.value = parentText;
    userAmount.value = parentAmount;
    disableButtons(true);
  }
  
  expenditureValue.innerText =
    parseInt(currentExpense) - parseInt(parentAmount);
  parentDiv.remove();
};

//Function To Create List
const listCreator = (expenseName, expenseValue) => {
  let sublistContent = document.createElement("div");
  sublistContent.classList.add("sublist-content", "flex-space");
  list.appendChild(sublistContent);
  sublistContent.innerHTML = `<p class="product">${expenseName}</p><p class="amount">\$${expenseValue}</p>`;
  let editButton = document.createElement("button");
  editButton.textContent="Edit";
  editButton.classList.add("fa-solid","btn","btn-primary", "edit");
  editButton.style.fontSize = "1.2em";
  editButton.addEventListener("click", () => {
    modifyElement(editButton, true);
  });
  let deleteButton = document.createElement("button");
  deleteButton.textContent="Delete";
  deleteButton.classList.add("fa-solid", "btn","btn-danger", "delete");
  deleteButton.style.fontSize = "1.2em";
  deleteButton.addEventListener("click", () => {
    modifyElement(deleteButton);
  });
  sublistContent.appendChild(editButton);
  sublistContent.appendChild(deleteButton);
  document.getElementById("list").appendChild(sublistContent);
};
//this new
const loadExpenses = async () => {
  try {
    const response = await fetch("http://localhost:3000/expenses");
    const data = await response.json();
    data.forEach(expense => {
      listCreator(expense.title, expense.amount);
      expenditureValue.innerText = parseFloat(expenditureValue.innerText) + parseFloat(expense.amount);
    });
  } catch (error) {
    console.error("Error fetching expenses:", error);
  }
};

window.addEventListener("DOMContentLoaded", loadExpenses);

//Function To Add Expenses
// addExpensesButton.addEventListener("click", () => {
  
//   if (!userAmount.value || !productTitle.value) {
//     productTitleError.classList.remove("hide");
//     return false;
//   }
 
//   disableButtons(false);
 
//   let expenditure = parseInt(userAmount.value);
  
//   let sum = parseInt(expenditureValue.innerText) + expenditure;
//   expenditureValue.innerText = sum;
  
//   //Create list
//   listCreator(productTitle.value, userAmount.value);
//   //Empty inputs
//   productTitle.value = "";
//   userAmount.value = "";
// });
addExpensesButton.addEventListener("click", async () => {
  if (!userAmount.value || !productTitle.value) {
    productTitleError.classList.remove("hide");
    return false;
  }

  disableButtons(false);

  let expenditure = parseFloat(userAmount.value); // use parseFloat for decimals
  let sum = parseFloat(expenditureValue.innerText) + expenditure;
  expenditureValue.innerText = sum;

  //Create list in frontend
  listCreator(productTitle.value, userAmount.value);

  //Send data to JSON Server
  try {
    const expenseData = {
      title: productTitle.value,
      amount: parseFloat(userAmount.value)
    };

    await fetch("http://localhost:3000/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expenseData),
    });

    console.log("Expense added to db.json successfully!");
  } catch (error) {
    console.error("Error adding expense to DB:", error);
  }

  //Empty inputs
  productTitle.value = "";
  userAmount.value = "";
});
