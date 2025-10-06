const expences = [];
const inpEl = document.getElementById("inp-1");
let categoryInpEl = document.getElementById("inp-2");
let optionsEl = document.getElementById("dropdown");
let categoryOptEl = document.getElementById("category");
let expEl = document.getElementById("exp-fig")
let balanceEl = document.getElementById("bal-fig")
let incomeEl = document.getElementById("inc-fig")

const Adddetail = () => {
    let currOption = optionsEl.value
    let income = inpEl.value.trim()

    if (currOption.toLowerCase() === "income") {


        if (income === "") {
            return;
        }

        incomeEl.innerText = income
        inpEl.value = ""
    }

    else if (currOption.toLowerCase() === "expense") {

        if (incomeEl.innerText === "" || isNaN(Number(incomeEl.innerText))) {
            return;
        }
        else if (categoryInpEl.value === "") return;

        expences.push(
            {
                title: categoryInpEl.value.trim(),
                category: categoryOptEl.value,
                price: inpEl.value.trim(),
                id: crypto.randomUUID()
            }
        )

        const incomeValue = Number(incomeEl.innerText);


        const balance = expences.reduce((acc, e) => acc - Number(e.price), incomeValue);
        const currExpences = expences.reduce((acc, el) => acc + Number(el.price), 0)
        expEl.innerText = currExpences
        balanceEl.innerText = balance

        console.log(expences)
        categoryInpEl.value = ""
    }

    renderExpense()

}

const renderExpense = () => {
    let list = document.getElementById("exp-list")

    list.innerHTML = ""

    const items = expences.map((e, index) => {
        return  `
            <tr class="bg-gray-700 hover:bg-gray-600 transition-all duration-200">
                <td class="px-4 py-2">${index + 1}</td>
                <td class="px-4 py-2">${e.title}</td>
                <td class="px-4 py-2">${e.category}</td>
                <td class="px-4 py-2">${e.price}</td>
                <td class="px-4 py-2">
                    <button onclick="delExpense(${index})" class="bg-red-600 hover:bg-red-500 active:bg-red-700 px-3 py-1 rounded-lg transition duration-300">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    })

    list.innerHTML += items.join("");
}

const optionChange = () => {
    let currOptval = optionsEl.value

    if (currOptval.toLowerCase() === "expense") {
        categoryOptEl.style.display = "inline";
        categoryInpEl.style.display = "inline";

        categoryOptEl.innerHTML = `
                                    <option value="Food">Food</option>
                                    <option value="Clothes">Clothes</option>
                                    <option value="Medicine">Medicine</option>
                                    <option value="Others">Others</option>
        `
    }

    else {
        categoryOptEl.style.display = "none";
        categoryInpEl.style.display = "none";
    }
}

const delExpense = (delIndex) => {
    expences.splice(delIndex, 1)
    
    const incomeValue = Number(incomeEl.innerText);

    const totalExpenses = expences.reduce((acc, e) => acc + Number(e.price), 0);
const balance = Number(incomeEl.innerText) - totalExpenses;
expEl.innerText = totalExpenses;
balanceEl.innerText = balance;

    renderExpense()
}