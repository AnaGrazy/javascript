let numero = 20
console.log(numero);

let numero2 // criação da variavel 

numero2 = 30 // atribuiçao da variavel 

numero2 = 60 // reatribuição de valores 


let texto = "false" // tyoe string
let booleano = false //ou true 
let indefinido // undefined
let nulo = null // nulo
let array = [] //arrays
let usuario = {
nome:"Fulano",
cpf:"08909809809",
idade: "23",
email:"email.gmail.com"
} //objeto 


console.log( typeof usuario);

//operadores


//soma

let soma = numero + numero2
let numero3 = "20"
let soma2 = numero + numero3 


//subtração 
let sub = numero - numero2 
console.log(sub)


//multiplicação
let mult = numero * numero2
console.log(mult)


//divisão 
let div = numero/numero2
console.log(div)



//concatenar 
let nome = "Charles"
console.log( `bem vindo, ${nome}`);

console.log(` o resultado da soma é ${soma}`);
console.log(` o resultado da subtração é ${sub}`);
console.log(` o resultado da divosão é ${div}`);
console.log(` o resultado da multiplicação é ${mult}`);


//Arrays

let primeirosnomes=["Pedro", "Guilherme", "Roberval", "Matheus"]
console.log(`Bom dia, ${primeirosnomes [3]}`)

let frutas=[ "Pera", "Uva", "Maçã", "Salada mista"]
console.log(frutas)

//Objeto
let endereço={
    rua:"rua A",
    numero: 123,
    cidade:"Fortaleza",
    logradouro:"lá na esquina",

}

console.log(`a rua que eu moro é: ${endereço.rua}`)