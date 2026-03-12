let chart;

function updateChart(){

let income = 0;
let expense = 0;

transactions.forEach(t=>{
if(t.type=="income")
income += t.amount;
else
expense += t.amount;
});

let ctx = document.getElementById("expenseChart").getContext("2d");

if(chart){
chart.destroy();
}

chart = new Chart(ctx,{
type:'pie',
data:{
labels:['Income','Expense'],
datasets:[{
data:[income,expense],
backgroundColor:['green','red']
}]
}
});

}
