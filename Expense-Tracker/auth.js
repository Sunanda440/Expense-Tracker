function signup(){

let username = document.getElementById("signupUsername").value;
let password = document.getElementById("signupPassword").value;

if(username=="" || password==""){
alert("Please enter username and password");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || [];

let userExists = users.find(user => user.username === username);

if(userExists){
alert("Username already exists");
return;
}

users.push({
username: username,
password: password
});

localStorage.setItem("users", JSON.stringify(users));

alert("Account created successfully!");

/* clear fields */
document.getElementById("signupUsername").value="";
document.getElementById("signupPassword").value="";

/* go back to home screen */
goHome();

}



function login(){

let username = document.getElementById("loginUsername").value;
let password = document.getElementById("loginPassword").value;

let users = JSON.parse(localStorage.getItem("users")) || [];

let validUser = users.find(user =>
user.username === username && user.password === password
);

if(validUser){

localStorage.setItem("loggedInUser", username);

window.location.href="index.html";

}else{

alert("Invalid username or password");

}

}



/* Show Login Form */

function showLogin(){

document.getElementById("home").style.display="none";
document.getElementById("signup").style.display="none";
document.getElementById("login").style.display="block";

}


/* Show Signup Form */

function showSignup(){

document.getElementById("home").style.display="none";
document.getElementById("login").style.display="none";
document.getElementById("signup").style.display="block";

}


/* Go Back To Main Screen */

function goHome(){

document.getElementById("login").style.display="none";
document.getElementById("signup").style.display="none";
document.getElementById("home").style.display="block";

}