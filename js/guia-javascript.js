

// ==================================================
// 1. VARIÁVEIS, TIPOS E OPERADORES
// ==================================================

// Variáveis guardam informações.
const nome = "Ana"; // string: texto
let idade = 19; // number: número
const estudante = true; // boolean: verdadeiro ou falso
const endereco = null; // null: nenhum valor


console.log(nome);
console.log(idade);
console.log(estudante);

console.log(typeof nome)
console.log(typeof idade)
console.log(typeof estudante)

const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10 * 5;
const divisao = 10 / 5;

console.log(soma,subtracao,multiplicacao,divisao);


console.log(idade >=18);
console.log(idade ===18);
console.log(idade !==20);

const nota = 7;

if (nota >= 7) {
    console.log("aluno aprovado");
}
else {
    console.log("aluno em recuperação");
}
for (let numero = 0; numero <11; numero++) {
    console.log("Número:" , numero);
}
const num1 = 4;
const num2 = 3;

if (num1 % 2 == 0 &&num2 % 2 == 0) {
    console.log("o número é par")
}
else {
    console.log("o número é impar")
}

const numero1 = 5;
const numero2 = 10
const condicao = 2

function calculadora (numero1,numero2,condicao){
    if(condicao === 1){
        return numero1 + numero2;
    }
    if(condicao === 2){
        return numero1 - numero2;
    }
    if(condicao === 3){
        return numero1 * numero2;
    }
    if(condicao === 4){
        if(numero2 === 0 ){
            return "não é possivel dividir por zero"
        }
        return numero1 / numero2;
    }
    
}
const resultado = calculadora(1,2,condicao);

valor = 1000
function callimposte(valor){
if (valor <=1000){
    return valor * 0.15;
}
if(valor >1000 && valor <=20000){
    return valor *0.20;
}
if(valor >20000){
    return valor *0.25;
}
}