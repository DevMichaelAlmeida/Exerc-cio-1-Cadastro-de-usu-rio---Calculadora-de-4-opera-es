alert("Exercício 1: Cadastro de usuário - Calculadora de 4 operações")

const theFirstName = prompt("insira o primeiro nome do recruta: ")
const theLastName = prompt("insira o sobrenome do recruta: ")
const theFieldOfStudy = prompt("insira o campo de estudo do recruta: ")
const theYearOfBirth = parseFloat(prompt("insira o ano de nascimento do recruta: "))

const age = 2025 - theYearOfBirth

alert("nome completo do recruta: " + theFirstName + " " + theLastName + "\n" +
 "o campo de estudo do recruta: "  + theFieldOfStudy + "\n" +
 "a idade do recruta: " + age + " " + "anos"  
 )

const firstValue = parseFloat(prompt("insira o primeiro valor: "))
const secondValue = parseFloat(prompt("insira o segundo valor: "))

const sum = firstValue + secondValue
const subtraction =  firstValue - secondValue
const multiplication = firstValue * secondValue
const division =  firstValue / secondValue

alert(
    firstValue + " + " + secondValue + " = " + sum + "\n" +
     firstValue + " - " + secondValue + " = " + subtraction + "\n" +
      firstValue + " x " + secondValue + " = " + multiplication + "\n" +
       firstValue + " ÷ " + secondValue + " = " + division + "\n" 

)

/* dia 1 - reaprendendo a programar em javascript 

onebitcode -

oque é uma linguagem de programação?

é um conjunto de códigos que contem instruções para computador

oque é javascript?

é uma linguagem de programação de alto nível, interpretada, e multiparadigma e principal linguagem usada pelos navegadores web


tipos de dados: 

tipos primitivos: 

number numero, bigint numero muito grande, string listas de caracteres tipo palavras, boolean verdade ou falso, null é um valor nulo ou vazio, undefined, um valor que não foi criado e não existe

objetos e funções:

objeto é são estruturas de códigos como window e console, funções são processos de códigos que você consegue executar dentro do seu código

variáveis:

servem para armazenar os dados para podermos usa-los no nosso código 

pradao usar o const e so para variáveis que vão ser alteradas usar o let

operadores e expressões:

operadores são +, -, * = multiplicação, / = divisão, % = sobra da divisão

atribuição =, +=,-=,*=,/= e %=

encadeamento é o . que serve para fazer o encadeamento tipo console.error

encrementer ++  incrementa e soma um valor da variável e para decrementar e subtrair o valor da variável é só usar --

expressão é trecho de código que voce consegue avaliar e conseguir um resultado 

concatenação é quando há uma junção de string


recursos nativos:

são recursos ja do código como window, console,document entre outros...

let  name = "michael"

console.log(name)
console.error(name)
console.warn(name)

window.alert(name)
name = window.prompt(name + " insira seu nome:")
let confirmation = window.confirm(name + " confirma essa ação?")

console.log(name)
console.log(confirmation)

alert(name + " diz: olá mundo!")
prompt(name + " diz: olá?")
confirm(name + " diz: tem alguém aí? confirma?")

comparação de dados :

é usado para ter retornos de resultados booleanos no código (true ou false)

operadores são:

 ==, ===, = igual, sempre usar o segundo porque faz a comparação total e mais restrito


!=, !==, = desigual, sempre usar o segundo porque faz a comparação total e mais restrito



>, >=, <, <=, = igual, maior, menor

operadores lógicos 

e(and) && = só é verdadeiro(true) se os dois for true, então quase sempre é false


ou(or) || = só é falso se ambas forem falsas(false), então quase sempre é true

não(not) ! = inverte o resultado de verdadeiro para falso e vice e versa 


curso em video -


javascript é um clientside que funciona melhor ao lado do cliente por ser uma linguagem para navegadores, mas que também funciona ao lado do servidor com por exemplo node.js

  */