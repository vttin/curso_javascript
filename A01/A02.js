/*trabalhando com metodos de console 

import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Qual é seu nome? ', (nome) => {
    console.log(`Olá, ${nome}`)

    rl.close()
})
*/

const { resolve } = require("path");

/*Usando let -> respeita escopo do bloco 
if(true){
    let nome = "Victor"
    console.log(nome);
}

console.log(nome)
*/

/*Usando var -> nao respeita escopo de bloco 
if (true){
    var nome = "JavaScript"
    console.log(nome);
}
console.log(nome)
*/

/*dentro de um for 
for (let i = 0; i < 3; i++){
    console.log("Dentro do for: ", i)
}
console.log("Fora do for:", i)
*/

/*IF ELSE 

let idade = 10
if (idade < 12) {
    console.log("Criança")   
} else if (idade < 18){
    console.log("Adolescente")
    
} else {
    console.log("Adulto")
}
*/


/*exercicio 1 */
/*importando readline 

const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite a nota p1: ", function(p1){
    rl.question("Digite a nota p2: ", function(p2){
        rl.question("Digite a nota p3: ", function(p3){
            rl.question("Digite a nota p4: ", function(p4){

                p1 = Number(p1)
                p2 = Number(p2)
                p3 = Number(p3)
                p4 = Number(p4)
                let media = (p1 + p2 + p3 + p4) / 4

                if(media >= 6){
                    console.log("Aprovado", media)
                }else{
                    console.log("Reprovado", media)
                }

                rl.close();

            })
        })
    })
})
*/

/*exercicio 2 
const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite a nota p1: ", function (p1) {
    rl.question("Digite a nota p2: ", function (p2) {
        rl.question("Digite a nota p3: ", function (p3) {
            rl.question("Digite a nota p4: ", function (p4) {
                rl.question("Digite o total de horas: ", function (chTotal) {
                    rl.question("Digite a quantidade de faltas: ", function (chFaltas) {

                        p1 = Number(p1)
                        p2 = Number(p2)
                        p3 = Number(p3)
                        p4 = Number(p4)
                        chTotal = Number(chTotal)
                        chFaltas = Number(chFaltas)
                        let media = (p1 + p2 + p3 + p4) / 4
                        let reprovar = (chFaltas / chTotal) * 100

                        if (reprovar >= 25) {
                            console.log("Reprovado por faltas", media)
                        } else if (media >= 6){
                            console.log("Aprovado", media)
                        }else{
                            console.log("Reprovado", media)
                        }

                        rl.close();

                    })
                })
            })
        })
    })
})
*/

/*exercicio 3 


const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite o id: ", function (id) {
    rl.question("Digite a senha : ", function (senha) {


        id = String(id)
        senha = String(senha)
        if (id == "admin" && senha == "admin123") {
            console.log("Login Realizado com sucesso!")
        } else {
            console.log("Login ou senha incorreto")
        }


        rl.close();

    })
})
*/

/*SWITCH CASE 
let codigo = 980;

switch (codigo) {
    case 980: console.log("Kindle")
        break;
    case 332: console.log("BYD Dolphin Mini")
        break;
    case 105: console.log("Aspirador robô")
        break;
    default: console.log("Item não encontrado. :(")
        break;
}
*/
/* let numero1 = 10
let numero2 = 5
let soma = "+"
let subtracao = "-"
let divisao = "/"
let multiplicacao = "*"

switch (multiplicacao) {
    case "+": console.log(numero1 + numero2)
        break;
    case "-": console.log(numero1 - numero2)
        break;
    case "/": console.log(numero1 / numero2)
        break;
    case "*": console.log(numero1 * numero2)
        break;
    default: console.log("Operação não encontrada")
        break;
}
*/


/** 
const readline = require("readline")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite o n1: ", function (numero1) {
    rl.question("Digite o n2 : ", function (numero2) {
        rl.question("Digite a operação : +, -, /, * :", function (operacao) {


        numero1 = Number(numero1)
        numero2 = Number(numero2)
        operacao = String(operacao)

        switch (operacao) {
            case "+": console.log(numero1 + numero2)
                break;
            case "-": console.log(numero1 - numero2)
                break;
            case "/": console.log(numero1 / numero2)
                break;
            case "*": console.log(numero1 * numero2)
                break;
            default: console.log("Operação não encontrada")
                break;
        }


        rl.close();

    })
})
})
*/
/*LOOP FOR */

/*Exercicio 1 
for (let i = 60; i >= 0; i--){
    console.log("Contagem Regressiva: ", i)
}
*/

/*Exercicio 2 
for (let i = 0; i <=20; i+=2){
        console.log("Numeros pares: ", i)  
}
*/

/*Exercicio 3 
for (let i = 1; i <=20; i+=2){
    console.log("Numeros impares: ", i)  
}
*/

/*Loop While 

import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let numero
while (numero < 10) {
    rl.question("Digite um número: ", function (numero) {
        numero = Number(numero)
        console.log("Numero inválido. Tente de novo")

        rl.close();
        
    })
}
*/
/*Função q conta o tempo em ms */
function delay(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

let i = 1

while (i <= 5){
    console.log(i); //escrever numero na tela
    i++ // incrementar o numero
    await delay(1000)
}