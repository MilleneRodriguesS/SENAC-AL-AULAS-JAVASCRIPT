/**
 * Operadores de Comparação
 * 
 * Em JavaScript; os operadores de comparação são usados para comparar dois valores e retornar um valor booleano (true ou false) com base na comparação.
 * 
 * aqui estão os principais operadores de comparação:
 * 
 * Igualdade (==): Verifica se os dois valores são iguais, realizando coerção de tipo se necessário.
 * 
 * Estritamente igual (===): Verifica se os dois valores são iguais sem coerção de tipo
 * 
 * Desigualdade (=!): Verifica se os dois valores são desiguais, realizando coerção de tipo se necessário.
 * 
 * Estritamente Desigual (!==): Verifica se os dois valores são desiguais sem coerção de tipo.
 * 
 * Maior que (>): Verifica se o valor à esquerda é maior que o valor à direita.
 * 
 * Menor que (<): Veririca se o valor à esquerda é menor que o valor à direita.
 * 
 * Maior ou igual (>=): Verifica se o valor à esquerda é maior ou igual que o valor a direita.
 * 
 * Menor ou igual (<=): Verifica se o valor à esquerda é menor ou igual que o valor a direita.
 */

// igual (==)
console.log("Igual (==)")
console.log(5 == "5") // true, porque realiza coerção de tipo
console.log(5 == 5) //true
console.log(5 == 10) //false

// estritamente igual (===)
console.log("Igual (===)")
console.log(5 === "5")//false, porque não realiza coerção de tipo
console.log(5 === 5)// true
console.log(5 ===10)// false

//Desigualdade (!=)
console.log("Desigualdade (!=)")
console.log(5 != "5")// false, porque realiza coerção de tipo
console.log(5 !=10)//true
console.log(5 !=5)//false

//Estritamente Desigual (!==)
console.log("Estritamente Desigual (!==")
console.log(5 !== "5")//true, porque não realiza coerção de tipo
console.log(5 !==10)//true
console.log(5 !==5)//false

//Maior que (>)
console.log("Maior que (>)")
console.log(10 >5)//true
console.log(5 >10)//false
console.log(5 > 5)// false

//Menor que (<)
console.log("Menor que (<)")
console.log(5 < 10)//true
console.log(10 < 5)// false
console.log(5 < 5)//false

//Maior ou igual (>=)
console.log("Maior ou igual (>=)")
console.log(10 >= 5)//true
console.log(5 >= 10)//false
console.log(5 >= 5)//true

//Menor ou igual (<=)
console.log("Menor ou igual (<=)")
console.log(5 <= 10)//true
console.log(10 <= 5)//false
console.log(5 <= 5)//true