let user = localStorage.getItem("loggedInUser");

if(!user){
alert("Please login first");
window.location="auth.html";
}

/* Load saved transactions */

let transactions =
JSON.parse(localStorage.getItem("transactions_"+user)) || [];

/* Show data when page loads */

displayTransactions();
calculateBalance();
updateChart();


function addTransaction(){

let desc = document.getElementById("desc").value;
let amount = parseInt(document.getElementById("amount").value);
let type = document.getElementById("type").value;
let category = document.getElementById("category").value;

if(desc.trim()=="" || isNaN(amount) || amount<=0){
alert("Please enter valid details");
return;
}

let transaction = {
desc: desc,
amount: amount,
type: type,
category: category
};

transactions.push(transaction);

/* Save to storage */

saveTransactions();

displayTransactions();
calculateBalance();
updateChart();

document.getElementById("desc").value="";
document.getElementById("amount").value="";

}


function displayTransactions(){

let list = document.getElementById("list");
list.innerHTML="";

transactions.forEach((t,index)=>{

let li = document.createElement("li");

li.innerHTML =
t.desc + "(" + t.category + ") ₹" + t.amount +
" <button onclick='deleteTransaction("+index+")'>Delete</button>";

list.appendChild(li);

});

}


function deleteTransaction(index){
transactions.splice(index,1);
saveTransactions();
displayTransactions();
calculateBalance();
updateChart();
}


function calculateBalance(){
let income = 0;
let expense = 0;

transactions.forEach(t=>{
if(t.type=="income")
income += t.amount;
else
expense += t.amount;
});

document.getElementById("income").innerText = income;
document.getElementById("expense").innerText = expense;
}


/* Save transactions */

function saveTransactions(){
localStorage.setItem(
"transactions_"+user,
JSON.stringify(transactions)
);
}


/* Logout */

function logout(){
localStorage.removeItem("loggedInUser");
window.location.href="auth.html";
}


//Expense Filtering Module

function filterTransactions(){

let type = document.getElementById("filterType").value;
let category = document.getElementById("filterCategory").value;

let filtered = transactions.filter(t=>{

let typeMatch = (type==="all" || t.type===type);
let categoryMatch = (category==="all" || t.category===category);
return typeMatch && categoryMatch;
});

displayFilteredTransactions(filtered);
}


function displayFilteredTransactions(filtered){

let list = document.getElementById("list");
list.innerHTML="";

filtered.forEach((t,index)=>{

let li = document.createElement("li");

li.innerHTML =
t.desc + "(" + t.category + ") ₹" + t.amount;

list.appendChild(li);

});

}



//   Report Module

function generateReport(){
let totalExpense = 0;
let categoryTotals = {};

transactions.forEach(t=>{

if(t.type==="expense"){

totalExpense += t.amount;

if(!categoryTotals[t.category]){
categoryTotals[t.category] = 0;
}

categoryTotals[t.category] += t.amount;

}

});


document.getElementById("reportExpense").innerText = totalExpense;


let topCategory = "None";
let max = 0;

for(let cat in categoryTotals){

if(categoryTotals[cat] > max){

max = categoryTotals[cat];
topCategory = cat;
}
}

document.getElementById("topCategory").innerText = topCategory;

}