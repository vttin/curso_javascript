/*como criar variaveis em JavaScript 
-> variavel espaço na memoria
-> toda variavel precisa de nome e tipo
-> sintaxe: let <nome-variavel>
*/

/*let idade  caraivel idade criada, mas nenhum valor ou tipo foi passado para a variavel*/
let numero = 15 /*variavel chamada numero com  valor 15 associado -> tipo inteiro (ou int, interger)*/
let preco = 9.99 /*variavel tipo double (decimal) chamada preç0o com o valor 9.99 */
let nome = "JavaScript" /*variavel tipo string (texto) chamada nome com valor JavaScript */

/*Escrevendo textos no console*/

console.log("Hello World! :D");

/*Escreva no console, seu nome, idade e localização utilizando varaiveis*/
let nome2 = "Victor Brito de Menezes"
let idade2 = 17
let localizacao = "São Bernado do Campo"
console.log("Meu nome é " + nome2 + " e minha idade é " + idade2 + " eu moro em " + localizacao + ".") 

/*If - else 
    -> estrutura condicional: tomar decisões 
*/

let idade = 19

if (idade >= 18) {
    console.log("Maior de idade")
}else{
    console.log("Menor de idade")
}

/*Desenvolva um código que compare uma nota armazenada na variavel chamada "nota", se for maior ou igual a 5, p aluno esta aprovado, se for menor que 5 está reptvado*/

/*permitir q a entrada do usuario seja capturada*/

/*importando um modo q permiter ler a entrada do usuario*/
const readline = require("readline")
/*configuracao para ler os dados do teclado*/
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
/*perguntando a nota*/
rl.question("Digite a nota do aluno: ", function(nota){

    /*convertendo entrada para numero*/
    nota = Number(nota);

    if (nota >= 5) {
        console.log("Aprovado")
    }else{
        console.log("Reprovado")
    }

    rl.close();

})

