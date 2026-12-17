
let income = 0;
let expense = 0;

function addTransaction() {

    const type = document.getElementById("type").value;
    const amountInput = document.getElementById("amount");
    const descriptionInput = document.getElementById("description");

    const amount = Number(amountInput.value);
    const description = descriptionInput.value.trim();

    if (amountInput.value === "" || amount <= 0 || description === "") {
        alert("لطفاً مبلغ و توضیحات را درست وارد کنید.");
        return;
    }

    if (type === "income") {
        income += amount;
    } else {
        expense += amount;
    }

    const balance = income - expense;

    document.getElementById("income").innerText =
        income.toLocaleString("fa-IR") + " تومان";

    document.getElementById("expense").innerText =
        expense.toLocaleString("fa-IR") + " تومان";

    document.getElementById("balance").innerText =
        balance.toLocaleString("fa-IR") + " تومان";

    const now = new Date();

    const date = now.toLocaleDateString("fa-IR");
    const time = now.toLocaleTimeString("fa-IR");

    const list = document.getElementById("transactionList");

    if (list.innerText.includes("هنوز تراکنشی ثبت نشده است")) {
        list.innerHTML = "";
    }

    const row = document.createElement("tr");

    const typeCell = document.createElement("td");
    typeCell.innerText = type === "income" ? "درآمد" : "هزینه";

    const amountCell = document.createElement("td");
    amountCell.innerText =
        amount.toLocaleString("fa-IR") + " تومان";

    const descriptionCell = document.createElement("td");
    descriptionCell.innerText = description;

    const dateCell = document.createElement("td");
    dateCell.innerText = date + " - " + time;

    row.appendChild(typeCell);
    row.appendChild(amountCell);
    row.appendChild(descriptionCell);
    row.appendChild(dateCell);

    list.appendChild(row);

    amountInput.value = "";
    descriptionInput.value = "";

    alert("تراکنش با موفقیت ثبت شد!");
}
