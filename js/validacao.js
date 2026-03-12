const email = document.getElementById("email");

function validarEmail(){

const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!regex.test(email.value)){
email.classList.add("input-error");
}else{
email.classList.remove("input-error");
}

}

email.addEventListener("input", validarEmail);