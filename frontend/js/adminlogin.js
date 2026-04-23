const form = document.getElementById("adminLoginForm");

form.addEventListener("submit", async (e) => {

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

try{

const res = await fetch("http://localhost:5000/api/admin/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
email,
password
})

});
const data = await res.json();

console.log(data);
alert(JSON.stringify(data));
if(data.token){

// SAVE SESSION
localStorage.setItem("adminToken", data.token);
localStorage.setItem("adminName", data.admin.name);

// REDIRECT
window.location.href = "admin.html";

}
else{

document.getElementById("message").innerText = data.message || "Login Failed";

}

}
catch(error){

document.getElementById("message").innerText = "Server Error";

}

});