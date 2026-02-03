let entries = JSON.parse(localStorage.getItem("entries")) || [];
let editIndex = -1;

const form = document.getElementById("entryForm");
const list = document.getElementById("entryList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const description = document.getElementById("description").value;
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (editIndex === -1) {
    entries.push({ description, amount, type });
  } else {
    entries[editIndex] = { description, amount, type };
    editIndex = -1;
  }

  localStorage.setItem("entries", JSON.stringify(entries));
  form.reset();
  displayEntries(entries);
});

function displayEntries(data) {
  list.innerHTML = "";
  let income = 0, expense = 0;

  data.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-100 rounded-xl p-3";

    li.innerHTML = `
      <div>
        <p class="font-semibold">${item.description}</p>
        <p class="text-sm ${
          item.type === "income" ? "text-green-600" : "text-red-600"
        }">
          ₹${item.amount} (${item.type})
        </p>
      </div>

      <div class="space-x-2">
        <button onclick="editEntry(${index})" class="text-blue-600 font-semibold">Edit</button>
        <button onclick="deleteEntry(${index})" class="text-red-600 font-semibold">Delete</button>
      </div>
    `;

    list.appendChild(li);

    item.type === "income" ? income += item.amount : expense += item.amount;
  });

  document.getElementById("totalIncome").textContent = income;
  document.getElementById("totalExpense").textContent = expense;
  document.getElementById("netBalance").textContent = income - expense;
}

function deleteEntry(index) {
  entries.splice(index, 1);
  localStorage.setItem("entries", JSON.stringify(entries));
  displayEntries(entries);
}

function editEntry(index) {
  const item = entries[index];
  document.getElementById("description").value = item.description;
  document.getElementById("amount").value = item.amount;
  document.getElementById("type").value = item.type;
  editIndex = index;
}

function filterEntries(type) {
  if (type === "all") displayEntries(entries);
  else displayEntries(entries.filter(e => e.type === type));
}

displayEntries(entries);
