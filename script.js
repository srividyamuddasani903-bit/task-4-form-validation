const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const strength = document.getElementById("strength");
const success = document.getElementById("success");

password.addEventListener("input", function(){

let value = password.value;

if(value.length < 8){
strength.innerHTML = "Weak Password";
strength.style.color = "red";
}
else if(
value.match(/[A-Z]/) &&
value.match(/[a-z]/) &&
value.match(/[0-9]/)
){
strength.innerHTML = "Medium Password";
strength.style.color = "orange";
}
if(
value.match(/[A-Z]/) &&
value.match(/[a-z]/) &&
value.match(/[0-9]/) &&
value.match(/[^A-Za-z0-9]/) &&
value.length >=8
){
strength.innerHTML = "Strong Password";
strength.style.color = "green";
}

});

form.addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let pass=password.value;
let confirm=document.getElementById("confirmPassword").value;
let age=document.getElementById("age").value;

if(name==""){
alert("Enter Name");
return;
}

if(email==""){
alert("Enter Email");
return;
}

if(pass!=confirm){
alert("Passwords do not match");
return;
}

if(age<18){
alert("Age must be 18 or above");
return;
}

form.style.display="none";

success.innerHTML=`
<h2>Registration Successful! 🎉</h2>
<p><b>Name:</b> ${name}</p>
<p><b>Email:</b> ${email}</p>
<p><b>Age:</b> ${age}</p>
`;

});