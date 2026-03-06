let botao = document.getElementById("botao");
botao.addEventListener("click", validarCPF);

function validarCPF(){

let cpf = document.getElementById("cpf").value;
cpf = cpf.replace(".", "");
cpf = cpf.replace(".", "");
cpf = cpf.replace("-", "");

if(cpf.length != 11){ document.getElementById("resultado").innerText = "CPF inválido";
return;
}

let soma = 0;
let resto = 0;

for(let i = 0; i < 9; i++){soma = soma + Number(cpf[i]) * (10 - i);}

resto = (soma * 10) % 11;

if(resto == 10){ resto = 0;}

if(resto != Number(cpf[9])){ document.getElementById("resultado").innerText = "CPF inválido";
return;
}

soma = 0;

for(let i = 0; i < 10; i++){soma = soma + Number(cpf[i]) * (11 - i);}

resto = (soma * 10) % 11;

if(resto == 10){ resto = 0;}

if(resto != Number(cpf[10])){ document.getElementById("resultado").innerText = "CPF inválido";
return;
}

document.getElementById("resultado").innerText = "CPF válido";
}