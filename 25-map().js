/**
 * map() - percorre um array e aplica uma função a cada um dos seus elementos.
 */
const pessoas = [
    {nome: "Millene", idade: 17},
    {nome: "Rodrigo", idade: 18},
    {nome: "Luisa", idade: 16},
    {nome: "Mayris", idade: 23},
]

const nomes = pessoas.map((pessoa) => {
    return{
        nome: pessoa.nome 
    }
})

console.log(nomes)