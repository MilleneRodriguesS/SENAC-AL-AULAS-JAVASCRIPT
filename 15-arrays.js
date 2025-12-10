//Arrays são objetos que armazenam listas de valores em uma única variável

//Declaração de um array
let frutas = ["maçã", "banana", "laranja"]

// Acessando elementos do array
console.log(frutas[0]) // maçã
console.log(frutas[1, 2]) // banana

//Adicionando um elemento ao final do array
frutas.push("uva", "morango")
console.log(frutas) // ["maçã", "banana",...]

//Removendo o último elemento do array
let ultimaFruta = frutas.pop()
console.log(ultimaFruta)
