const destino = document.getElementById("destino");
const pessoas = document.getElementById("pessoas");
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const total = document.getElementById("valor-total");

function calcularTotal(){

let preco = Number(destino.value);
let hospedes = Number(pessoas.value);

let data1 = new Date(checkin.value);
let data2 = new Date(checkout.value);

if(!checkin.value || !checkout.value) return;

let dias = (data2 - data1) / (1000*60*60*24);

if(dias <= 0){
checkout.classList.add("input-error");
total.textContent = "Datas inválidas";
return;
}

checkout.classList.remove("input-error");

let valor = (preco * dias) * hospedes;

total.textContent = valor.toFixed(2);

}

destino.addEventListener("change", calcularTotal);
pessoas.addEventListener("input", calcularTotal);
checkin.addEventListener("change", calcularTotal);
checkout.addEventListener("change", calcularTotal);